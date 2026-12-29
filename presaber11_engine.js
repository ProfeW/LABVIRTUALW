/* ==========================================================================
   PRESABER 11 - MOTOR PEDAGÓGICO, PROGRESO FIRESTORE, TRI (0-100),
   BANCO ALEATORIO ANTI-COPIA, IMPRESIÓN PDF Y EVALUACIÓN FINAL (25 PREG.)
   LabVirtual W - Estándar ICFES Saber 11°
   ========================================================================== */

window.PreSaber11Engine = (function () {
    const COMPETENCIAS = {
        uso: { nombre: 'Uso Comprensivo del Conocimiento Científico', peso: '30%', color: '#38bdf8' },
        explicacion: { nombre: 'Explicación de Fenómenos', peso: '30%', color: '#a855f7' },
        indagacion: { nombre: 'Indagación', peso: '40%', color: '#2ecc71' }
    };

    let state = {
        area: 'Química',
        areaKey: 'quimica',
        modulos: [],
        moduloActual: null,
        faseActual: 'f1',
        esEvaluacionFinal: false,
        preguntasActivas: { f3: [], f4: [], final: [] },
        sesionesExamen: { f3: null, f4: null, final: null },
        // Progreso por módulo: { [modNum]: { teoria, simulador, practica, evaluacion, puntaje_icfes, nota_5 } }
        progresoUsuario: {},
        mejorFinal: null // { puntaje_icfes, nota_5 }
    };

    const modulosCargados = {};

    /* ----------------------------------------------------------------------
       1. MOTOR DE CALIFICACIÓN TIPO TRI (Escala 0 a 100)
          - Funciona tanto para 10 preguntas (1 por nivel 1..10, suma = 100 exacto)
            como para la Evaluación Final de 25 preguntas (normalizado a 100).
       ---------------------------------------------------------------------- */
    function calcularPuntajeTRI(preguntas, respuestasUsuario) {
        let sumaAciertos = 0;
        let sumaPenalizaciones = 0;
        let pesoMaximoTotal = 0;
        let totalCorrectas = 0;

        const porCompetencia = {
            uso: { aciertos: 0, total: 0 },
            explicacion: { aciertos: 0, total: 0 },
            indagacion: { aciertos: 0, total: 0 }
        };

        const detalle = preguntas.map((q, idx) => {
            const L = Number(q.nivel) || ((idx % 10) + 1);
            const comp = q.competencia || 'indagacion';
            if (!porCompetencia[comp]) porCompetencia[comp] = { aciertos: 0, total: 0 };
            porCompetencia[comp].total += 1;

            const pesoPregunta = 4.5 + L;
            pesoMaximoTotal += pesoPregunta;

            const elegida = respuestasUsuario[idx];
            const correctaLetra = q._correctaActual || q.correcta;
            const esCorrecta = elegida === correctaLetra;

            let ganancia = 0;
            let penalizacion = 0;

            if (esCorrecta) {
                ganancia = pesoPregunta;
                sumaAciertos += ganancia;
                totalCorrectas += 1;
                porCompetencia[comp].aciertos += 1;
            } else if (L <= 4) {
                penalizacion = (5 - L) * 1.5;
                sumaPenalizaciones += penalizacion;
            }

            return { index: idx, nivel: L, competencia: comp, elegida, correcta: correctaLetra, esCorrecta, ganancia, penalizacion };
        });

        // Factor de escala: para 10 preguntas (Niveles 1..10) pesoMaximoTotal === 100 => factor === 1.0 exacto
        const factor = pesoMaximoTotal > 0 ? (100 / pesoMaximoTotal) : 1;
        const puntajeRaw = (sumaAciertos - sumaPenalizaciones) * factor;
        const puntajeFinal = Math.max(0, Math.min(100, Math.round(puntajeRaw)));
        const nota5 = Number((puntajeFinal / 20).toFixed(1));

        let nivelDesempeno = { num: 1, etiqueta: 'Nivel 1 (Insuficiente)', rango: '0–40', color: '#ff3b6b' };
        if (puntajeFinal >= 71) nivelDesempeno = { num: 4, etiqueta: 'Nivel 4 (Avanzado)', rango: '71–100', color: '#2ecc71' };
        else if (puntajeFinal >= 56) nivelDesempeno = { num: 3, etiqueta: 'Nivel 3 (Satisfactorio)', rango: '56–70', color: '#00f2fe' };
        else if (puntajeFinal >= 41) nivelDesempeno = { num: 2, etiqueta: 'Nivel 2 (Mínimo)', rango: '41–55', color: '#f59e0b' };

        return {
            puntajeFinal,
            nota5,
            sumaAciertos: Number((sumaAciertos * factor).toFixed(1)),
            sumaPenalizaciones: Number((sumaPenalizaciones * factor).toFixed(1)),
            totalCorrectas,
            totalPreguntas: preguntas.length,
            nivelDesempeno,
            porCompetencia,
            detalle
        };
    }

    /* ----------------------------------------------------------------------
       2. SELECCIÓN ALEATORIA ANTI-COPIA DESDE EL BANCO DE PREGUNTAS
       ---------------------------------------------------------------------- */
    function mezclarArray(arr) {
        const copia = [...arr];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    function seleccionar10PorNivel(banco) {
        if (!banco || !banco.length) return [];
        const seleccion = [];
        for (let lvl = 1; lvl <= 10; lvl++) {
            const candidatas = banco.filter(q => Number(q.nivel) === lvl);
            if (candidatas.length) {
                const elegida = candidatas[Math.floor(Math.random() * candidatas.length)];
                seleccion.push(Object.assign({}, elegida));
            }
        }
        // Si faltara algún nivel, completar al azar con las restantes
        if (seleccion.length < 10) {
            const faltantes = mezclarArray(banco).filter(q => !seleccion.some(s => s.enunciado === q.enunciado));
            while (seleccion.length < 10 && faltantes.length) {
                seleccion.push(Object.assign({}, faltantes.shift()));
            }
        }
        return seleccion;
    }

    /* ----------------------------------------------------------------------
       3. CONEXIÓN CON FIRESTORE (Progreso por Fase + Evaluaciones Oficiales)
       ---------------------------------------------------------------------- */
    function getDB() {
        if (typeof firebase === 'undefined') return null;
        if (!firebase.apps.length) {
            firebase.initializeApp({
                apiKey: "AIzaSyBNjJw7xUyNplALmQBQCapzNzr1C79vTDc",
                authDomain: "labvirtual-profew.firebaseapp.com",
                projectId: "labvirtual-profew",
                storageBucket: "labvirtual-profew.firebasestorage.app",
                messagingSenderId: "981474222295",
                appId: "1:981474222295:web:5f413bb53231afc4bb1092"
            });
        }
        return firebase.firestore();
    }

    function getUser() {
        const s = localStorage.getItem('usuario_labvirtual');
        return s ? JSON.parse(s) : null;
    }

    function calcularPorcentajeModulo(prog) {
        if (!prog) return 0;
        let p = 0;
        if (prog.teoria) p += 25;
        if (prog.simulador) p += 25;
        if (prog.practica) p += 25;
        if (prog.evaluacion) p += 25;
        return p;
    }

    async function marcarAvanceFase(numeroModulo, campoFase, extras = {}) {
        const user = getUser();
        if (!user) return;
        const prev = state.progresoUsuario[numeroModulo] || { teoria: false, simulador: false, practica: false, evaluacion: false };
        const actualizado = Object.assign({}, prev, { [campoFase]: true }, extras);
        state.progresoUsuario[numeroModulo] = actualizado;
        actualizarEstadisticasHub();

        const db = getDB();
        if (!db) return;
        const docId = `${user.usuario}_${state.areaKey}_m${numeroModulo}`;
        try {
            await db.collection('progreso_presaber11').doc(docId).set({
                usuario: user.usuario,
                nombre: user.nombre || user.usuario,
                area: state.areaKey,
                modulo: numeroModulo,
                teoria: !!actualizado.teoria,
                simulador: !!actualizado.simulador,
                practica: !!actualizado.practica,
                evaluacion: !!actualizado.evaluacion,
                puntaje_icfes: actualizado.puntaje_icfes ?? null,
                nota_5: actualizado.nota_5 ?? null,
                actualizado: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
        } catch (err) {
            console.warn('Aviso guardando progreso PreSaber 11:', err);
        }
    }

    async function cargarProgresoUsuario() {
        const user = getUser();
        if (!user) return;
        const db = getDB();
        if (!db) return;

        try {
            // 1. Cargar progreso detallado por fase desde 'progreso_presaber11'
            const snapProg = await db.collection('progreso_presaber11')
                .where('usuario', '==', user.usuario)
                .get();

            snapProg.forEach(doc => {
                const d = doc.data();
                if (d.area === state.areaKey && d.modulo) {
                    state.progresoUsuario[Number(d.modulo)] = {
                        teoria: !!d.teoria,
                        simulador: !!d.simulador,
                        practica: !!d.practica,
                        evaluacion: !!d.evaluacion,
                        puntaje_icfes: d.puntaje_icfes,
                        nota_5: d.nota_5
                    };
                }
            });

            // 2. Complementar con evaluaciones formales y evaluación final desde 'evaluaciones'
            const snapEval = await db.collection('evaluaciones')
                .where('usuario', '==', user.usuario)
                .get();

            const prefijo = `PreSaber 11 - ${state.area}`;
            snapEval.forEach(doc => {
                const d = doc.data();
                if (!d.tema || !d.tema.startsWith(prefijo)) return;
                const score = Number(d.puntaje_icfes ?? Math.round((Number(d.puntaje) || 0) * 20));
                const n5 = Number(d.puntaje || (score / 20)).toFixed(1);

                if (d.tipo === 'presaber11_final') {
                    if (!state.mejorFinal || score > state.mejorFinal.puntaje_icfes) {
                        state.mejorFinal = { puntaje_icfes: score, nota_5: n5 };
                    }
                } else if (d.modulo_numero) {
                    const num = Number(d.modulo_numero);
                    const prev = state.progresoUsuario[num] || { teoria: false, simulador: false, practica: false, evaluacion: false };
                    prev.evaluacion = true;
                    if (prev.puntaje_icfes == null || score > prev.puntaje_icfes) {
                        prev.puntaje_icfes = score;
                        prev.nota_5 = n5;
                    }
                    state.progresoUsuario[num] = prev;
                }
            });
        } catch (err) {
            console.warn('No se pudo cargar progreso previo de PreSaber 11:', err);
        }
    }

    async function guardarEvaluacionFirestore(tituloTema, moduloNum, tipoEval, resultadoTRI, examenId, estadoSeguridad = null) {
        const user = getUser();
        if (!user) return { ok: false, motivo: 'no_auth' };
        const db = getDB();
        if (!db) return { ok: false, motivo: 'no_db' };

        const cUso = resultadoTRI.porCompetencia?.uso || { aciertos: 0, total: 0 };
        const cExp = resultadoTRI.porCompetencia?.explicacion || { aciertos: 0, total: 0 };
        const cInd = resultadoTRI.porCompetencia?.indagacion || { aciertos: 0, total: 0 };

        const pctUso = cUso.total ? Math.round((cUso.aciertos / cUso.total) * 100) : 0;
        const pctExp = cExp.total ? Math.round((cExp.aciertos / cExp.total) * 100) : 0;
        const pctInd = cInd.total ? Math.round((cInd.aciertos / cInd.total) * 100) : 0;

        const docId = examenId || `ps11_${user.usuario}_${state.areaKey}_m${moduloNum}_${Date.now()}`;

        const payload = {
            examen_id: docId,
            usuario: user.usuario,
            nombre: user.nombre || user.usuario,
            grado: '11',
            area_presaber: state.area,
            modulo_numero: moduloNum,
            tema: tituloTema,
            puntaje: resultadoTRI.nota5,
            puntaje_icfes: resultadoTRI.puntajeFinal,
            nivel_icfes: resultadoTRI.nivelDesempeno.etiqueta,
            nivel_num: resultadoTRI.nivelDesempeno.num,
            aciertos: resultadoTRI.totalCorrectas,
            total_preguntas: resultadoTRI.totalPreguntas,
            competencias: resultadoTRI.porCompetencia,
            pct_uso: pctUso,
            pct_explicacion: pctExp,
            pct_indagacion: pctInd,
            tipo: tipoEval,
            fecha_texto: new Date().toLocaleDateString('es-CO') + ' ' + new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
            fecha: firebase.firestore.FieldValue.serverTimestamp()
        };

        if (estadoSeguridad && (estadoSeguridad.alerta_seguridad || estadoSeguridad.expulsado_por_fuga || estadoSeguridad.salidas_detectadas > 0)) {
            payload.alerta_seguridad = true;
            payload.expulsado_por_fuga = Boolean(estadoSeguridad.expulsado_por_fuga);
            payload.salidas_detectadas = estadoSeguridad.salidas_detectadas || 1;
            payload.motivo_alerta = estadoSeguridad.motivo_alerta || 'Cambio de pestaña / ventana durante el examen';
            payload.hora_incidente = estadoSeguridad.hora_incidente || new Date().toLocaleTimeString('es-CO');
        }

        try {
            // Escritura idempotente por examen_id: IMPOSIBLE duplicar el mismo envío
            await db.collection('evaluaciones').doc(docId).set(payload);
            if (tipoEval === 'presaber11_formal' && moduloNum) {
                const prevScore = state.progresoUsuario[moduloNum]?.puntaje_icfes ?? -1;
                const best = Math.max(prevScore, resultadoTRI.puntajeFinal);
                await marcarAvanceFase(moduloNum, 'evaluacion', {
                    puntaje_icfes: best,
                    nota_5: Number((best / 20).toFixed(1))
                });
            } else if (tipoEval === 'presaber11_final') {
                if (!state.mejorFinal || resultadoTRI.puntajeFinal > state.mejorFinal.puntaje_icfes) {
                    state.mejorFinal = { puntaje_icfes: resultadoTRI.puntajeFinal, nota_5: resultadoTRI.nota5.toFixed(1) };
                }
                actualizarEstadisticasHub();
            }
            return { ok: true };
        } catch (err) {
            console.error('Error guardando evaluación PreSaber 11:', err);
            return { ok: false, motivo: err.message };
        }
    }

    /* ----------------------------------------------------------------------
       4. CARGA BAJO DEMANDA DE MÓDULOS
       ---------------------------------------------------------------------- */
    function cargarScriptModulo(src) {
        return new Promise((resolve, reject) => {
            if (modulosCargados[src]) return resolve();
            const s = document.createElement('script');
            s.src = src + (src.includes('?') ? '&' : '?') + 'v=' + Date.now();
            s.onload = () => { modulosCargados[src] = true; resolve(); };
            s.onerror = () => reject(new Error('No se pudo cargar ' + src));
            document.head.appendChild(s);
        });
    }

    function registrarModulo(areaKey, numero, definicion) {
        const mod = state.modulos.find(m => m.numero === numero);
        if (mod && state.areaKey === areaKey) Object.assign(mod, definicion);
        window.__PS11_CACHE = window.__PS11_CACHE || {};
        window.__PS11_CACHE[`${areaKey}_${numero}`] = definicion;
    }

    async function asegurarModuloCargado(mod) {
        if (mod && mod.scriptSrc && !mod.fase1) {
            await cargarScriptModulo(mod.scriptSrc);
            const cached = window.__PS11_CACHE?.[`${state.areaKey}_${mod.numero}`];
            if (cached) Object.assign(mod, cached);
        }
    }

    /* ----------------------------------------------------------------------
       5. RENDERIZADO DEL HUB DE 15 MÓDULOS CON BARRITAS DE PROGRESO
       ---------------------------------------------------------------------- */
    function actualizarEstadisticasHub() {
        const activos = state.modulos.filter(m => m.estado === 'activo').length;
        let sumaAvance = 0;
        const scores = [];
        let evaluados = 0;

        state.modulos.forEach(m => {
            const prog = state.progresoUsuario[m.numero];
            if (prog) {
                sumaAvance += calcularPorcentajeModulo(prog);
                if (prog.evaluacion) evaluados++;
                if (prog.puntaje_icfes != null) scores.push(Number(prog.puntaje_icfes));
            }
        });

        const pctGlobal = Math.round(sumaAvance / (15 * 100) * 100);
        const promedio = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

        const elActivos = document.getElementById('stat-activos');
        const elComp = document.getElementById('stat-completados');
        const elProm = document.getElementById('stat-promedio');
        const elBar = document.getElementById('progress-fill');
        const elPct = document.getElementById('progress-pct');
        const elFinalBadge = document.getElementById('final-best-badge');

        if (elActivos) elActivos.textContent = `${activos}/15`;
        if (elComp) elComp.textContent = `${evaluados}/15`;
        if (elProm) elProm.textContent = scores.length ? `${promedio}/100` : '—';
        if (elBar) elBar.style.width = `${pctGlobal}%`;
        if (elPct) elPct.textContent = `${pctGlobal}%`;

        if (elFinalBadge && state.mejorFinal) {
            elFinalBadge.className = 'ps-mod-status done';
            elFinalBadge.innerHTML = `<i class="fa-solid fa-award"></i> Mejor: ${state.mejorFinal.puntaje_icfes}/100 (${state.mejorFinal.nota_5})`;
        }
    }

    function renderGridModulos(filtroTexto = '') {
        const grid = document.getElementById('ps-modules-grid');
        if (!grid) return;

        const q = filtroTexto.trim().toLowerCase();
        const lista = state.modulos.filter(m => {
            if (!q) return true;
            return m.titulo.toLowerCase().includes(q) || (m.descripcion || '').toLowerCase().includes(q) || String(m.numero).includes(q);
        });

        if (!lista.length) {
            grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; color:#94a3b8;">No se encontraron módulos para "${filtroTexto}".</div>`;
            return;
        }

        grid.innerHTML = lista.map(m => {
            const numStr = String(m.numero).padStart(2, '0');
            const isReady = m.estado === 'activo';
            const prog = state.progresoUsuario[m.numero] || { teoria: false, simulador: false, practica: false, evaluacion: false };
            const pct = calcularPorcentajeModulo(prog);

            let statusHtml = `<span class="ps-mod-status soon"><i class="fa-regular fa-clock"></i> Próximamente</span>`;
            if (prog.puntaje_icfes != null) {
                statusHtml = `<span class="ps-mod-status done"><i class="fa-solid fa-award"></i> ${prog.puntaje_icfes}/100</span>`;
            } else if (isReady) {
                statusHtml = `<span class="ps-mod-status ready"><i class="fa-solid fa-bolt"></i> Activo</span>`;
            }

            const dis = isReady ? '' : 'disabled';
            const chk = '<i class="fa-solid fa-circle-check ps-phase-check"></i>';

            return `
                <article class="ps-mod-card ${isReady ? 'disponible' : 'proximamente'}">
                    <div class="ps-mod-top">
                        <span class="ps-mod-num">MÓDULO ${numStr}</span>
                        ${statusHtml}
                    </div>
                    <h3 class="ps-mod-title">${m.titulo}</h3>
                    <p class="ps-mod-desc">${m.descripcion}</p>
                    <div class="ps-mod-prog">
                        <div class="ps-mod-prog-head">
                            <span>Progreso del módulo</span>
                            <span style="color:${pct === 100 ? '#2ecc71' : '#00f2fe'};">${pct}%</span>
                        </div>
                        <div class="ps-mod-prog-track">
                            <div class="ps-mod-prog-fill" style="width:${pct}%;"></div>
                        </div>
                    </div>
                    <div class="ps-phases-mini">
                        <button class="ps-phase-btn f1 ${prog.teoria ? 'completada' : ''}" ${dis} onclick="PreSaber11Engine.abrirModulo(${m.numero}, 'f1')">
                            <i class="fa-solid fa-book-open"></i> Teoría ${prog.teoria ? chk : ''}
                        </button>
                        <button class="ps-phase-btn f2 ${prog.simulador ? 'completada' : ''}" ${dis} onclick="PreSaber11Engine.abrirModulo(${m.numero}, 'f2')">
                            <i class="fa-solid fa-microchip"></i> Simulador ${prog.simulador ? chk : ''}
                        </button>
                        <button class="ps-phase-btn f3 ${prog.practica ? 'completada' : ''}" ${dis} onclick="PreSaber11Engine.abrirModulo(${m.numero}, 'f3')">
                            <i class="fa-solid fa-dumbbell"></i> Práctica ${prog.practica ? chk : ''}
                        </button>
                        <button class="ps-phase-btn f4 ${prog.evaluacion ? 'completada' : ''}" ${dis} onclick="PreSaber11Engine.abrirModulo(${m.numero}, 'f4')">
                            <i class="fa-solid fa-file-signature"></i> Evaluación ${prog.evaluacion ? chk : ''}
                        </button>
                    </div>
                </article>
            `;
        }).join('');
    }

    /* ----------------------------------------------------------------------
       6. ESPACIO DE TRABAJO DE MÓDULO + IMPRESIÓN PDF
       ---------------------------------------------------------------------- */
    function actualizarEncabezadoImpresion(subtitulo) {
        const el = document.getElementById('ps-print-header');
        if (!el) return;
        const user = getUser();
        const hoy = new Date().toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
        el.innerHTML = `
            <div>
                <strong>LabVirtual W — Guía PRESABER 11 (${state.area})</strong><br>
                <span>${subtitulo}</span>
            </div>
            <div style="text-align:right;">
                <strong>Estudiante:</strong> ${user ? user.nombre : 'Invitado'} (${user ? user.usuario : ''})<br>
                <span>Fecha: ${hoy}</span>
            </div>
        `;
    }

    function imprimirSeccionActual() {
        // Abrir todas las cajas/acordeones antes de imprimir para garantía total
        document.querySelectorAll('.ps-example-accordion').forEach(acc => acc.classList.add('open'));
        window.print();
    }

    async function abrirModulo(numero, fase = 'f1') {
        const mod = state.modulos.find(m => m.numero === numero);
        if (!mod || mod.estado !== 'activo') return;

        try {
            await asegurarModuloCargado(mod);
        } catch (err) {
            alert('Error al cargar el módulo: ' + err.message);
            return;
        }

        state.esEvaluacionFinal = false;
        state.moduloActual = mod;
        state.faseActual = fase;

        document.getElementById('ps-hub-view').style.display = 'none';
        document.getElementById('ps-workspace-view').style.display = 'block';
        document.querySelector('.ps-phase-tabs').style.display = 'grid';

        document.getElementById('ws-mod-title').textContent = `Módulo ${String(mod.numero).padStart(2, '0')}: ${mod.titulo}`;
        document.getElementById('ws-mod-obj').textContent = mod.objetivo || mod.descripcion;

        cambiarFase(fase);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function volverAlHub() {
        if (window.LabExamenSeguro) window.LabExamenSeguro.desactivar();
        state.esEvaluacionFinal = false;
        document.getElementById('ps-workspace-view').style.display = 'none';
        document.getElementById('ps-hub-view').style.display = 'block';
        actualizarEstadisticasHub();
        renderGridModulos(document.getElementById('ps-search-input')?.value || '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function cambiarFase(fase) {
        if (fase !== 'f4' && window.LabExamenSeguro) window.LabExamenSeguro.desactivar();
        state.faseActual = fase;
        document.querySelectorAll('.ps-tab-trigger').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.fase === fase);
        });

        const panel = document.getElementById('ps-phase-panel');
        const mod = state.moduloActual;
        if (!panel || !mod) return;

        if (fase === 'f1') {
            marcarAvanceFase(mod.numero, 'teoria');
            actualizarEncabezadoImpresion(`Módulo ${String(mod.numero).padStart(2, '0')}: ${mod.titulo} — Teoría y Ejemplos`);
            renderFase1Teoria(panel, mod);
        } else if (fase === 'f2') {
            marcarAvanceFase(mod.numero, 'simulador');
            actualizarEncabezadoImpresion(`Módulo ${String(mod.numero).padStart(2, '0')}: ${mod.titulo} — Simulador Cyber-Lab`);
            renderFase2Simulador(panel, mod);
        } else if (fase === 'f3') {
            actualizarEncabezadoImpresion(`Módulo ${String(mod.numero).padStart(2, '0')}: ${mod.titulo} — Evaluación de Práctica (10 Preguntas)`);
            renderFase3Practica(panel, mod);
        } else if (fase === 'f4') {
            actualizarEncabezadoImpresion(`Módulo ${String(mod.numero).padStart(2, '0')}: ${mod.titulo} — Evaluación Formal ICFES (10 Preguntas)`);
            renderFase4Formal(panel, mod);
        }
    }

    /* --- FASE 1: TEORÍA + BOTÓN IMPRIMIR PDF --- */
    function renderFase1Teoria(panel, mod) {
        const f1 = mod.fase1 || {};
        let html = `
            <div class="ps-action-bar">
                <div class="ps-comp-bar" style="margin:0;">
                    ${(f1.mapaSubtemas || []).map(s => `<span class="ps-comp-pill"><i class="fa-solid fa-diagram-project" style="color:var(--neon-cyan)"></i> ${s}</span>`).join('')}
                </div>
                <button class="ps-btn-print" onclick="PreSaber11Engine.imprimirSeccionActual()">
                    <i class="fa-solid fa-print"></i> Imprimir Teoría / PDF
                </button>
            </div>
        `;

        html += f1.teoriaHtml || `<p style="color:var(--text-secondary)">Contenido teórico en construcción.</p>`;

        if (f1.ejemplos && f1.ejemplos.length) {
            html += `<h3 class="ps-section-title"><i class="fa-solid fa-stairs"></i> Ejemplos Resueltos Paso a Paso</h3>`;
            html += f1.ejemplos.map((ej, i) => `
                <div class="ps-example-accordion ${i === 0 ? 'open' : ''}">
                    <div class="ps-example-head" onclick="this.parentElement.classList.toggle('open')">
                        <span><i class="fa-solid fa-lightbulb" style="color:var(--neon-amber); margin-right:8px;"></i> Ejemplo ${i + 1}: ${ej.titulo}</span>
                        <i class="fa-solid fa-chevron-down"></i>
                    </div>
                    <div class="ps-example-body">${ej.contenidoHtml}</div>
                </div>
            `).join('');
        }

        if (f1.preguntasModelo && f1.preguntasModelo.length) {
            html += `<h3 class="ps-section-title"><i class="fa-solid fa-bullseye"></i> Práctica Guiada: 3 Preguntas Modelo Tipo ICFES</h3>`;
            html += f1.preguntasModelo.map((q, idx) => renderTarjetaPregunta(q, idx, 'modelo', true)).join('');
        }

        panel.innerHTML = html;
        if (typeof f1.onMount === 'function') f1.onMount(panel);
    }

    /* --- FASE 2: SIMULADOR CYBER-LAB --- */
    function renderFase2Simulador(panel, mod) {
        const f2 = mod.fase2;
        if (!f2 || typeof f2.render !== 'function') {
            panel.innerHTML = `<div style="text-align:center; padding:50px; color:var(--text-secondary);">Simulador Cyber-Lab en preparación.</div>`;
            return;
        }

        panel.innerHTML = `
            <div class="ps-sim-modebar">
                <div>
                    <h3 style="font-size:1.2rem; color:#fff;"><i class="fa-solid fa-flask-vial" style="color:var(--neon-cyan)"></i> ${f2.titulo}</h3>
                    <p style="font-size:0.84rem; color:var(--text-secondary);">${f2.descripcion}</p>
                </div>
                <div class="ps-mode-pills">
                    <button class="ps-mode-pill active" id="btn-sim-libre"><i class="fa-solid fa-sliders"></i> Laboratorio Libre</button>
                    <button class="ps-mode-pill" id="btn-sim-reto"><i class="fa-solid fa-trophy"></i> Reto Evaluable (Infinito)</button>
                </div>
            </div>
            <div id="ps-sim-stage"></div>
        `;

        const stage = document.getElementById('ps-sim-stage');
        const btnLibre = document.getElementById('btn-sim-libre');
        const btnReto = document.getElementById('btn-sim-reto');
        const api = f2.render(stage);

        btnLibre.addEventListener('click', () => {
            btnLibre.classList.add('active'); btnReto.classList.remove('active');
            if (api && typeof api.setMode === 'function') api.setMode('libre');
        });
        btnReto.addEventListener('click', () => {
            btnReto.classList.add('active'); btnLibre.classList.remove('active');
            if (api && typeof api.setMode === 'function') api.setMode('reto');
        });
    }

    /* --- FASE 3: PRÁCTICA ALEATORIA (10 PREGUNTAS DEL BANCO) + IMPRIMIR --- */
    function renderFase3Practica(panel, mod) {
        const banco = mod.fase3 || [];
        if (!banco.length) {
            panel.innerHTML = `<p style="color:var(--text-secondary)">Banco de práctica en construcción.</p>`;
            return;
        }

        const seleccion = seleccionar10PorNivel(banco);
        state.preguntasActivas.f3 = seleccion;
        state.sesionesExamen.f3 = { id: `ps11_f3_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`, enviando: false, enviado: false };

        panel.innerHTML = `
            <div class="ps-action-bar">
                <div>
                    <h3 style="font-size:1.22rem; color:var(--neon-amber);"><i class="fa-solid fa-dumbbell"></i> Evaluación de Práctica (10 Preguntas Aleatorias • Banco de ${banco.length})</h3>
                    <p style="font-size:0.84rem; color:var(--text-secondary);">Preguntas seleccionadas al azar por nivel (1–10) y opciones mezcladas. Calificación con Motor TRI (0–100).</p>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button class="ps-btn-print" onclick="PreSaber11Engine.cambiarFase('f3')" title="Generar un nuevo conjunto aleatorio">
                        <i class="fa-solid fa-shuffle"></i> Nuevas Preguntas
                    </button>
                    <button class="ps-btn-print" onclick="PreSaber11Engine.imprimirSeccionActual()">
                        <i class="fa-solid fa-print"></i> Imprimir / PDF
                    </button>
                </div>
            </div>
            <div id="f3-questions">
                ${seleccion.map((q, idx) => renderTarjetaPregunta(q, idx, 'f3', false)).join('')}
            </div>
            <div style="text-align:center; margin-top:20px;">
                <button class="ps-btn-primary" id="btn-calificar-f3" onclick="PreSaber11Engine.calificarFase('f3')">
                    <i class="fa-solid fa-chart-line"></i> Calificar Práctica con Motor TRI
                </button>
            </div>
            <div id="f3-report-container"></div>
        `;
        montarGraficasPreguntas(seleccion, 'f3');
    }

    /* --- FASE 4: EVALUACIÓN FORMAL ALEATORIA (10 PREGUNTAS) + IMPRIMIR --- */
    function renderFase4Formal(panel, mod) {
        if (!getUser()) {
            panel.innerHTML = `<div style="text-align:center; padding:50px;"><a href="login.html" class="ps-btn-primary" style="text-decoration:none;">Iniciar Sesión</a></div>`;
            return;
        }
        const banco = mod.fase4 || [];
        if (!banco.length) {
            panel.innerHTML = `<p style="color:var(--text-secondary)">Evaluación formal en construcción.</p>`;
            return;
        }

        const seleccion = seleccionar10PorNivel(banco);
        state.preguntasActivas.f4 = seleccion;
        const u4 = getUser();
        state.sesionesExamen.f4 = {
            id: `ps11_${u4 ? u4.usuario : 'u'}_${state.areaKey}_m${mod.numero}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            enviando: false,
            enviado: false
        };

        panel.innerHTML = `
            <div class="ps-action-bar" style="background:rgba(46,204,113,0.08); border:1px solid rgba(46,204,113,0.3); border-radius:12px; padding:14px 18px;">
                <div>
                    <h3 style="font-size:1.18rem; color:var(--neon-green);"><i class="fa-solid fa-file-signature"></i> Evaluación Formal Calificable — Modo Examen Real ICFES</h3>
                    <p style="font-size:0.84rem; color:#cbd5e1; margin-top:3px;">
                        10 preguntas inéditas y aleatorias (Banco de ${banco.length}). Sin etiquetas de nivel ni competencia durante la prueba. Se registra en Firestore.
                    </p>
                </div>
                <button class="ps-btn-print" onclick="PreSaber11Engine.imprimirSeccionActual()">
                    <i class="fa-solid fa-print"></i> Imprimir Examen / PDF
                </button>
            </div>
            <div id="f4-questions">
                ${seleccion.map((q, idx) => renderTarjetaPregunta(q, idx, 'f4', false, true)).join('')}
            </div>
            <div style="text-align:center; margin-top:20px;">
                <button class="ps-btn-primary" id="btn-calificar-f4" onclick="PreSaber11Engine.calificarFase('f4')">
                    <i class="fa-solid fa-paper-plane"></i> Finalizar y Enviar Evaluación
                </button>
            </div>
            <div id="f4-report-container"></div>
        `;
        montarGraficasPreguntas(seleccion, 'f4');
        if (window.LabExamenSeguro) {
            window.LabExamenSeguro.activar({
                titulo: `Evaluación Formal — Módulo ${String(mod.numero).padStart(2, '0')}: ${mod.titulo}`,
                onExpulsar: (sec) => calificarFase('f4', true, sec)
            });
        }
    }

    /* --- EVALUACIÓN FINAL INTEGRADORA (25 PREGUNTAS ALEATORIAS) --- */
    async function abrirEvaluacionFinal() {
        const activos = state.modulos.filter(m => m.estado === 'activo');
        if (!activos.length) {
            alert('Aún no hay módulos activos en esta área para generar la Evaluación Final.');
            return;
        }

        // Cargar todos los módulos activos del área para armar el gran banco aleatorio
        try {
            await Promise.all(activos.map(m => asegurarModuloCargado(m)));
        } catch (err) {
            alert('Error cargando bancos de preguntas: ' + err.message);
            return;
        }

        const granBanco = [];
        const vistos = new Set();
        activos.forEach(m => {
            const todas = [...(m.fase3 || []), ...(m.fase4 || []), ...(m.bancoExtraFinal || [])];
            todas.forEach(q => {
                if (!vistos.has(q.enunciado)) {
                    vistos.add(q.enunciado);
                    granBanco.push(Object.assign({}, q, { _moduloOrigen: m.numero }));
                }
            });
        });

        const seleccion25 = mezclarArray(granBanco).slice(0, 25);
        state.preguntasActivas.final = seleccion25;
        const uFin = getUser();
        state.sesionesExamen.final = {
            id: `ps11_${uFin ? uFin.usuario : 'u'}_${state.areaKey}_FINAL_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            enviando: false,
            enviado: false
        };
        state.esEvaluacionFinal = true;
        state.moduloActual = null;

        document.getElementById('ps-hub-view').style.display = 'none';
        document.getElementById('ps-workspace-view').style.display = 'block';
        document.querySelector('.ps-phase-tabs').style.display = 'none';

        document.getElementById('ws-mod-title').textContent = `Evaluación Final Integradora — ${state.area} (${seleccion25.length} Preguntas)`;
        document.getElementById('ws-mod-obj').textContent = `Simulacro aleatorio tipo ICFES Saber 11° generado de un banco de ${granBanco.length} preguntas disponibles.`;
        actualizarEncabezadoImpresion(`Evaluación Final Integradora — ${state.area} (${seleccion25.length} Preguntas Aleatorias)`);

        const panel = document.getElementById('ps-phase-panel');
        panel.innerHTML = `
            <div class="ps-action-bar" style="background:rgba(0,242,254,0.08); border:1px solid rgba(0,242,254,0.3); border-radius:12px; padding:14px 18px;">
                <div>
                    <h3 style="font-size:1.18rem; color:var(--neon-cyan);"><i class="fa-solid fa-crown" style="color:#f59e0b;"></i> Simulacro Final PreSaber 11 — ${seleccion25.length} Preguntas Aleatorias</h3>
                    <p style="font-size:0.84rem; color:#cbd5e1; margin-top:3px;">
                        Cada intento selecciona un examen único e irrepetible con opciones mezcladas. Al finalizar se califica en escala TRI (0–100) y se registra en tu historial.
                    </p>
                </div>
                <button class="ps-btn-print" onclick="PreSaber11Engine.imprimirSeccionActual()">
                    <i class="fa-solid fa-print"></i> Imprimir Simulacro / PDF
                </button>
            </div>
            <div id="final-questions">
                ${seleccion25.map((q, idx) => renderTarjetaPregunta(q, idx, 'final', false, true)).join('')}
            </div>
            <div style="text-align:center; margin-top:20px;">
                <button class="ps-btn-primary" id="btn-calificar-final" onclick="PreSaber11Engine.calificarFase('final')">
                    <i class="fa-solid fa-paper-plane"></i> Finalizar y Enviar Evaluación Final
                </button>
            </div>
            <div id="final-report-container"></div>
        `;
        montarGraficasPreguntas(seleccion25, 'final');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (window.LabExamenSeguro) {
            window.LabExamenSeguro.activar({
                titulo: `Evaluación Final Integradora — ${state.area} (${seleccion25.length} Preguntas)`,
                onExpulsar: (sec) => calificarFase('final', true, sec)
            });
        }
    }

    function renderTarjetaPregunta(q, idx, prefix, esModelo = false, modoExamenReal = false) {
        const compInfo = COMPETENCIAS[q.competencia] || COMPETENCIAS.indagacion;
        const tagsHtml = modoExamenReal
            ? `<span class="ps-tag-comp" style="background:rgba(255,255,255,0.06); color:#94a3b8; border-color:rgba(255,255,255,0.12);"><i class="fa-solid fa-shield-halved"></i> Modo Examen ICFES</span>`
            : `<div class="ps-q-tags">
                ${q.nivel ? `<span class="ps-tag-lvl">Nivel ${q.nivel}/10</span>` : ''}
                <span class="ps-tag-comp">${compInfo.nombre}</span>
               </div>`;

        const letras = ['A', 'B', 'C', 'D'];
        let opcionesRender = q.opciones || [];
        if (!esModelo && opcionesRender.length === 4) {
            const idxCorrectoOrig = letras.indexOf(q.correcta);
            const pares = opcionesRender.map((texto, i) => ({ texto, esOk: i === idxCorrectoOrig }));
            for (let i = pares.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [pares[i], pares[j]] = [pares[j], pares[i]];
            }
            opcionesRender = pares.map(p => p.texto);
            q._correctaActual = letras[pares.findIndex(p => p.esOk)];
        } else {
            q._correctaActual = q.correcta;
        }

        const opcionesHtml = opcionesRender.map((opt, oi) => {
            const letra = letras[oi];
            return `
                <label class="ps-option-label" id="${prefix}-opt-${idx}-${letra}">
                    <input type="radio" name="${prefix}-q-${idx}" value="${letra}" onchange="PreSaber11Engine.marcarOpcion('${prefix}', ${idx}, '${letra}')">
                    <span><strong>${letra}.</strong> ${opt}</span>
                </label>
            `;
        }).join('');

        return `
            <div class="ps-q-card" id="${prefix}-card-${idx}">
                <div class="ps-q-meta">
                    <span class="ps-q-num">${esModelo ? 'PREGUNTA MODELO' : 'PREGUNTA'} ${idx + 1}</span>
                    ${tagsHtml}
                </div>
                ${q.contexto ? `<div class="ps-q-context">${q.contexto}</div>` : ''}
                ${q.visualHtml ? `<div class="ps-q-visual" id="${prefix}-vis-${idx}">${q.visualHtml}</div>` : ''}
                <div class="ps-q-stem">${q.enunciado}</div>
                <div class="ps-options-list">${opcionesHtml}</div>
                ${esModelo ? `
                    <div style="margin-top:14px;">
                        <button class="ps-btn-primary" style="padding:8px 18px; font-size:0.85rem;" onclick="PreSaber11Engine.validarPreguntaModelo(${idx})">
                            <i class="fa-solid fa-check-double"></i> Validar Respuesta
                        </button>
                    </div>
                ` : ''}
                <div class="ps-feedback-box" id="${prefix}-fb-${idx}"></div>
            </div>
        `;
    }

    function montarGraficasPreguntas(preguntas, prefix) {
        preguntas.forEach((q, idx) => {
            if (typeof q.onRenderVisual === 'function') {
                const el = document.getElementById(`${prefix}-vis-${idx}`);
                if (el) q.onRenderVisual(el);
            }
        });
    }

    function marcarOpcion(prefix, idx, letra) {
        ['A', 'B', 'C', 'D'].forEach(l => {
            const lbl = document.getElementById(`${prefix}-opt-${idx}-${l}`);
            if (lbl) lbl.classList.toggle('selected', l === letra);
        });
    }

    function validarPreguntaModelo(idx) {
        const q = state.moduloActual?.fase1?.preguntasModelo?.[idx];
        if (!q) return;
        const sel = document.querySelector(`input[name="modelo-q-${idx}"]:checked`);
        const fb = document.getElementById(`modelo-fb-${idx}`);
        if (!sel) {
            fb.className = 'ps-feedback-box show err';
            fb.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> Selecciona una opción (A, B, C o D) antes de validar.`;
            return;
        }

        const esCorrecta = sel.value === q.correcta;
        ['A', 'B', 'C', 'D'].forEach(l => {
            const lbl = document.getElementById(`modelo-opt-${idx}-${l}`);
            if (!lbl) return;
            lbl.classList.remove('correct', 'wrong');
            if (l === q.correcta) lbl.classList.add('correct');
            else if (l === sel.value && !esCorrecta) lbl.classList.add('wrong');
        });

        let distractoresHtml = '';
        if (q.distractores) {
            distractoresHtml = `<ul style="margin-top:8px; padding-left:18px;">` +
                Object.entries(q.distractores).map(([k, v]) => `<li><strong>Opción ${k}:</strong> ${v}</li>`).join('') +
                `</ul>`;
        }

        fb.className = `ps-feedback-box show ${esCorrecta ? 'ok' : 'err'}`;
        fb.innerHTML = `
            <div><strong>${esCorrecta ? '¡Correcto!' : `Incorrecto (marcaste ${sel.value}, la correcta es ${q.correcta}).`}</strong> ${q.explicacion || ''}</div>
            ${distractoresHtml}
        `;
    }

    async function calificarFase(prefix, forzadoPorFuga = false, secForzada = null) {
        const preguntas = state.preguntasActivas[prefix] || [];
        if (!preguntas.length) return;

        // BLINDAJE ANTI-ENVÍO DUPLICADO: solo se permite enviar cada examen una única vez
        const sesion = state.sesionesExamen[prefix];
        if (sesion && (sesion.enviando || sesion.enviado)) {
            return;
        }

        const respuestas = [];
        let sinResponder = 0;
        for (let i = 0; i < preguntas.length; i++) {
            const sel = document.querySelector(`input[name="${prefix}-q-${i}"]:checked`);
            if (!sel) sinResponder++;
            respuestas.push(sel ? sel.value : null);
        }

        if (!forzadoPorFuga && sinResponder > 0) {
            alert(`Te faltan ${sinResponder} pregunta(s) por responder antes de calificar.`);
            return;
        }

        const estadoSeg = secForzada || ((prefix === 'f4' || prefix === 'final') && window.LabExamenSeguro ? window.LabExamenSeguro.getEstado() : null);
        if ((prefix === 'f4' || prefix === 'final') && !forzadoPorFuga && window.LabExamenSeguro) {
            window.LabExamenSeguro.desactivar();
        }

        if (sesion) sesion.enviando = true;
        const btn = document.getElementById(`btn-calificar-${prefix}`);
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Registrando resultado...';
        }

        const res = calcularPuntajeTRI(preguntas, respuestas);

        preguntas.forEach((q, idx) => {
            const elegida = respuestas[idx];
            const correctaLetra = q._correctaActual || q.correcta;
            const ok = elegida === correctaLetra;
            ['A', 'B', 'C', 'D'].forEach(l => {
                const lbl = document.getElementById(`${prefix}-opt-${idx}-${l}`);
                if (!lbl) return;
                const inp = lbl.querySelector('input');
                if (inp) inp.disabled = true;
                if (l === correctaLetra) lbl.classList.add('correct');
                else if (l === elegida && !ok) lbl.classList.add('wrong');
            });

            const fb = document.getElementById(`${prefix}-fb-${idx}`);
            const compInfo = COMPETENCIAS[q.competencia] || COMPETENCIAS.indagacion;
            if (fb) {
                fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                fb.innerHTML = `
                    <div style="margin-bottom:4px;">
                        <strong>${ok ? '✔ Acierto' : `✘ Error (Elegiste ${elegida} • Correcta: ${correctaLetra})`}</strong>
                        &nbsp;|&nbsp; Nivel ${q.nivel}/10 &nbsp;|&nbsp; ${compInfo.nombre}
                    </div>
                    <div>${q.explicacion || ''}</div>
                `;
            }
        });

        let estadoGuardadoHtml = '';
        if (prefix === 'f3' && state.moduloActual) {
            await marcarAvanceFase(state.moduloActual.numero, 'practica');
            estadoGuardadoHtml = `<div style="margin-top:14px; padding:10px 14px; border-radius:10px; background:rgba(0,242,254,0.12); border:1px solid #00f2fe; color:#e0f2fe; font-size:0.88rem;">
                <i class="fa-solid fa-circle-check"></i> Práctica completada: tu barra de progreso del Módulo ${state.moduloActual.numero} se ha actualizado en Firestore.
            </div>`;
        } else if (prefix === 'f4' && state.moduloActual) {
            const mod = state.moduloActual;
            const titulo = `PreSaber 11 - ${state.area} - Módulo ${String(mod.numero).padStart(2, '0')}: ${mod.titulo}`;
            const saved = await guardarEvaluacionFirestore(titulo, mod.numero, 'presaber11_formal', res, sesion ? sesion.id : null, estadoSeg);
            const bannerFuga = forzadoPorFuga
                ? `<div style="margin-top:12px; padding:12px 16px; border-radius:10px; background:rgba(239,68,68,0.18); border:1px solid #ef4444; color:#fecaca; font-weight:700;"><i class="fa-solid fa-triangle-exclamation"></i> EXAMEN CERRADO AUTOMÁTICAMENTE POR SALIDA DE PESTAÑA. Se envió una alerta al docente en Calificaciones.</div>`
                : '';
            estadoGuardadoHtml = bannerFuga + (saved.ok
                ? `<div style="margin-top:14px; padding:12px 16px; border-radius:10px; background:rgba(46,204,113,0.15); border:1px solid #2ecc71; color:#d1fae5; font-weight:600; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <span><i class="fa-solid fa-cloud-arrow-up"></i> ¡Evaluación Formal registrada una única vez en Calificaciones (ID: ${sesion ? sesion.id.slice(-6) : 'OK'})!</span>
                    <button class="ps-btn-print" onclick="PreSaber11Engine.cambiarFase('f4')"><i class="fa-solid fa-shuffle"></i> Presentar Nuevo Examen Diferente</button>
                   </div>`
                : `<div style="margin-top:14px; padding:12px 16px; border-radius:10px; background:rgba(245,158,11,0.15); border:1px solid #f59e0b; color:#fef3c7;">
                    <i class="fa-solid fa-triangle-exclamation"></i> Resultado calculado localmente. Revisa tu conexión para sincronizar.
                   </div>`);
        } else if (prefix === 'final') {
            const titulo = `PreSaber 11 - ${state.area} - Evaluación Final (${preguntas.length} Preguntas)`;
            const saved = await guardarEvaluacionFirestore(titulo, 0, 'presaber11_final', res, sesion ? sesion.id : null, estadoSeg);
            const bannerFuga = forzadoPorFuga
                ? `<div style="margin-top:12px; padding:12px 16px; border-radius:10px; background:rgba(239,68,68,0.18); border:1px solid #ef4444; color:#fecaca; font-weight:700;"><i class="fa-solid fa-triangle-exclamation"></i> SIMULACRO FINAL CERRADO POR SALIDA DE PESTAÑA. Se envió una alerta al docente en Calificaciones.</div>`
                : '';
            estadoGuardadoHtml = bannerFuga + (saved.ok
                ? `<div style="margin-top:14px; padding:12px 16px; border-radius:10px; background:rgba(46,204,113,0.15); border:1px solid #2ecc71; color:#d1fae5; font-weight:600; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                    <span><i class="fa-solid fa-cloud-arrow-up"></i> ¡Evaluación Final (${preguntas.length} preguntas) registrada en Calificaciones!</span>
                    <button class="ps-btn-print" onclick="PreSaber11Engine.abrirEvaluacionFinal()"><i class="fa-solid fa-shuffle"></i> Generar Nuevo Simulacro Diferente</button>
                   </div>`
                : '');
        }

        if (sesion) {
            sesion.enviando = false;
            sesion.enviado = true;
        }
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Examen Enviado (Envío Único)';
        }

        const compRows = Object.entries(res.porCompetencia).map(([k, v]) => {
            const info = COMPETENCIAS[k] || { nombre: k, color: '#38bdf8' };
            const pct = v.total ? Math.round((v.aciertos / v.total) * 100) : 0;
            return `
                <div style="margin-bottom:10px;">
                    <div style="display:flex; justify-content:space-between; font-size:0.86rem; margin-bottom:4px;">
                        <span>${info.nombre}</span>
                        <strong style="color:${info.color}">${v.aciertos}/${v.total} (${pct}%)</strong>
                    </div>
                    <div class="ps-progress-track">
                        <div class="ps-progress-fill" style="width:${pct}%; background:${info.color};"></div>
                    </div>
                </div>
            `;
        }).join('');

        const rep = document.getElementById(`${prefix}-report-container`);
        if (rep) {
            const etiquetaTitulo = prefix === 'final' ? 'Evaluación Final Integradora' : (prefix === 'f4' ? 'Evaluación Formal' : 'Práctica');
            rep.innerHTML = `
                <div class="ps-tri-report">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                        <h3 style="font-size:1.35rem; color:#fff; display:flex; align-items:center; gap:10px;">
                            <i class="fa-solid fa-award" style="color:${res.nivelDesempeno.color}"></i>
                            Reporte de Desempeño TRI — ${etiquetaTitulo}
                        </h3>
                        <button class="ps-btn-print" onclick="PreSaber11Engine.imprimirSeccionActual()">
                            <i class="fa-solid fa-print"></i> Imprimir Resultados / PDF
                        </button>
                    </div>
                    <div class="ps-tri-score-hero">
                        <div class="ps-tri-box">
                            <div class="big" style="color:${res.nivelDesempeno.color}">${res.puntajeFinal} / 100</div>
                            <div class="lbl">Puntaje TRI ICFES</div>
                        </div>
                        <div class="ps-tri-box">
                            <div class="big" style="font-size:1.25rem; color:${res.nivelDesempeno.color}">${res.nivelDesempeno.etiqueta}</div>
                            <div class="lbl">Desempeño (${res.nivelDesempeno.rango})</div>
                        </div>
                        <div class="ps-tri-box">
                            <div class="big">${res.nota5.toFixed(1)} / 5.0</div>
                            <div class="lbl">Nota Equivalente</div>
                        </div>
                        <div class="ps-tri-box">
                            <div class="big">${res.totalCorrectas} / ${res.totalPreguntas}</div>
                            <div class="lbl">Aciertos (Penalización: -${res.sumaPenalizaciones})</div>
                        </div>
                    </div>
                    <h4 style="font-size:1rem; color:var(--neon-cyan); margin-bottom:12px;">Desglose por Competencias ICFES</h4>
                    ${compRows}
                    ${estadoGuardadoHtml}
                </div>
            `;
            rep.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    /* ----------------------------------------------------------------------
       7. INICIALIZACIÓN DEL PORTAL
       ---------------------------------------------------------------------- */
    async function init(config) {
        state.area = config.area || 'Química';
        state.areaKey = config.areaKey || 'quimica';
        state.modulos = config.modulos || [];

        await cargarProgresoUsuario();
        actualizarEstadisticasHub();
        renderGridModulos('');

        const searchInput = document.getElementById('ps-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => renderGridModulos(e.target.value));
        }
    }

    return {
        init,
        registrarModulo,
        calcularPuntajeTRI,
        abrirModulo,
        abrirEvaluacionFinal,
        volverAlHub,
        cambiarFase,
        imprimirSeccionActual,
        marcarOpcion,
        validarPreguntaModelo,
        calificarFase
    };
})();
