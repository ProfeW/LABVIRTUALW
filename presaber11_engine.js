/* ==========================================================================
   PRESABER 11 - MOTOR PEDAGÓGICO, TRI (0-100) Y CONEXIÓN FIRESTORE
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
        progresoUsuario: {} // { modNum: { puntaje_icfes, nivel_icfes, nota_5 } }
    };

    /* ----------------------------------------------------------------------
       1. MOTOR DE CALIFICACIÓN TIPO TRI (Escala 0 a 100 por Niveles 1 a 10)
          - Peso por Acierto: W_L = 4.5 + L
          - Penalización si falla L <= 4: P_L = (5 - L) * 1.5
          - Puntaje Final: max(0, round(sum(W_aciertos) - sum(P_errores)))
       ---------------------------------------------------------------------- */
    function calcularPuntajeTRI(preguntas, respuestasUsuario) {
        let sumaAciertos = 0;
        let sumaPenalizaciones = 0;
        let totalCorrectas = 0;

        const porCompetencia = {
            uso: { aciertos: 0, total: 0 },
            explicacion: { aciertos: 0, total: 0 },
            indagacion: { aciertos: 0, total: 0 }
        };

        const detalle = preguntas.map((q, idx) => {
            const L = Number(q.nivel) || (idx + 1);
            const comp = q.competencia || 'indagacion';
            if (!porCompetencia[comp]) porCompetencia[comp] = { aciertos: 0, total: 0 };
            porCompetencia[comp].total += 1;

            const elegida = respuestasUsuario[idx];
            const correctaLetra = q._correctaActual || q.correcta;
            const esCorrecta = elegida === correctaLetra;

            let ganancia = 0;
            let penalizacion = 0;

            if (esCorrecta) {
                ganancia = 4.5 + L;
                sumaAciertos += ganancia;
                totalCorrectas += 1;
                porCompetencia[comp].aciertos += 1;
            } else if (L <= 4) {
                penalizacion = (5 - L) * 1.5;
                sumaPenalizaciones += penalizacion;
            }

            return {
                index: idx,
                nivel: L,
                competencia: comp,
                elegida,
                correcta: q.correcta,
                esCorrecta,
                ganancia,
                penalizacion
            };
        });

        const puntajeRaw = sumaAciertos - sumaPenalizaciones;
        const puntajeFinal = Math.max(0, Math.round(puntajeRaw));
        const nota5 = Number((puntajeFinal / 20).toFixed(1));

        let nivelDesempeno = { num: 1, etiqueta: 'Nivel 1 (Insuficiente)', rango: '0–40', color: '#ff3b6b' };
        if (puntajeFinal >= 71) {
            nivelDesempeno = { num: 4, etiqueta: 'Nivel 4 (Avanzado)', rango: '71–100', color: '#2ecc71' };
        } else if (puntajeFinal >= 56) {
            nivelDesempeno = { num: 3, etiqueta: 'Nivel 3 (Satisfactorio)', rango: '56–70', color: '#00f2fe' };
        } else if (puntajeFinal >= 41) {
            nivelDesempeno = { num: 2, etiqueta: 'Nivel 2 (Mínimo)', rango: '41–55', color: '#f59e0b' };
        }

        return {
            puntajeFinal,
            nota5,
            sumaAciertos: Number(sumaAciertos.toFixed(1)),
            sumaPenalizaciones: Number(sumaPenalizaciones.toFixed(1)),
            totalCorrectas,
            totalPreguntas: preguntas.length,
            nivelDesempeno,
            porCompetencia,
            detalle
        };
    }

    /* ----------------------------------------------------------------------
       2. CONEXIÓN CON FIRESTORE (Progreso + Guardado Fase 4 en 'evaluaciones')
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

    async function cargarProgresoUsuario() {
        const userStr = localStorage.getItem('usuario_labvirtual');
        if (!userStr) return;
        const user = JSON.parse(userStr);
        const db = getDB();
        if (!db) return;

        try {
            const snap = await db.collection('evaluaciones')
                .where('usuario', '==', user.usuario)
                .get();

            const prefijo = `PreSaber 11 - ${state.area}`;
            snap.forEach(doc => {
                const d = doc.data();
                if (d.tema && d.tema.startsWith(prefijo) && d.modulo_numero) {
                    const num = Number(d.modulo_numero);
                    const prev = state.progresoUsuario[num];
                    const score = Number(d.puntaje_icfes ?? Math.round((Number(d.puntaje) || 0) * 20));
                    if (!prev || score > prev.puntaje_icfes) {
                        state.progresoUsuario[num] = {
                            puntaje_icfes: score,
                            nivel_icfes: d.nivel_icfes || (score >= 71 ? 'Nivel 4' : score >= 56 ? 'Nivel 3' : score >= 41 ? 'Nivel 2' : 'Nivel 1'),
                            nota_5: Number(d.puntaje || (score / 20)).toFixed(1)
                        };
                    }
                }
            });
        } catch (err) {
            console.warn('No se pudo cargar progreso previo de PreSaber 11:', err);
        }
    }

    async function guardarEvaluacionFormalFirestore(modulo, resultadoTRI) {
        const userStr = localStorage.getItem('usuario_labvirtual');
        if (!userStr) {
            return { ok: false, motivo: 'no_auth' };
        }
        const user = JSON.parse(userStr);
        const db = getDB();
        if (!db) {
            return { ok: false, motivo: 'no_db' };
        }

        const payload = {
            usuario: user.usuario,
            nombre: user.nombre || user.usuario,
            grado: '11',
            area_presaber: state.area,
            modulo_numero: modulo.numero,
            tema: `PreSaber 11 - ${state.area} - Módulo ${String(modulo.numero).padStart(2, '0')}: ${modulo.titulo}`,
            puntaje: resultadoTRI.nota5, // Escala 0.0 - 5.0 compatible con resultados.html
            puntaje_icfes: resultadoTRI.puntajeFinal, // Escala 0 - 100 TRI
            nivel_icfes: resultadoTRI.nivelDesempeno.etiqueta,
            aciertos: resultadoTRI.totalCorrectas,
            total_preguntas: resultadoTRI.totalPreguntas,
            competencias: resultadoTRI.porCompetencia,
            tipo: 'presaber11_formal',
            fecha: firebase.firestore.FieldValue.serverTimestamp()
        };

        try {
            await db.collection('evaluaciones').add(payload);
            state.progresoUsuario[modulo.numero] = {
                puntaje_icfes: resultadoTRI.puntajeFinal,
                nivel_icfes: resultadoTRI.nivelDesempeno.etiqueta,
                nota_5: resultadoTRI.nota5.toFixed(1)
            };
            actualizarEstadisticasHub();
            return { ok: true };
        } catch (err) {
            console.error('Error guardando Evaluación Formal PreSaber 11:', err);
            return { ok: false, motivo: err.message };
        }
    }

    /* ----------------------------------------------------------------------
       3. RENDERIZADO DEL HUB DE 15 MÓDULOS
       ---------------------------------------------------------------------- */
    function actualizarEstadisticasHub() {
        const activos = state.modulos.filter(m => m.estado === 'activo').length;
        const completados = Object.keys(state.progresoUsuario).length;
        const scores = Object.values(state.progresoUsuario).map(p => p.puntaje_icfes);
        const promedio = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
        const pct = Math.round((completados / 15) * 100);

        const elActivos = document.getElementById('stat-activos');
        const elComp = document.getElementById('stat-completados');
        const elProm = document.getElementById('stat-promedio');
        const elBar = document.getElementById('progress-fill');
        const elPct = document.getElementById('progress-pct');

        if (elActivos) elActivos.textContent = `${activos}/15`;
        if (elComp) elComp.textContent = `${completados}/15`;
        if (elProm) elProm.textContent = scores.length ? `${promedio}/100` : '—';
        if (elBar) elBar.style.width = `${pct}%`;
        if (elPct) elPct.textContent = `${pct}%`;
    }

    function renderGridModulos(filtroTexto = '') {
        const grid = document.getElementById('ps-modules-grid');
        if (!grid) return;

        const q = filtroTexto.trim().toLowerCase();
        const lista = state.modulos.filter(m => {
            if (!q) return true;
            return (
                m.titulo.toLowerCase().includes(q) ||
                (m.descripcion || '').toLowerCase().includes(q) ||
                String(m.numero).includes(q)
            );
        });

        if (!lista.length) {
            grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; color:#94a3b8;">
                <i class="fa-solid fa-magnifying-glass" style="font-size:2rem; margin-bottom:10px; opacity:0.5;"></i>
                <p>No se encontraron módulos que coincidan con "${filtroTexto}".</p>
            </div>`;
            return;
        }

        grid.innerHTML = lista.map(m => {
            const numStr = String(m.numero).padStart(2, '0');
            const isReady = m.estado === 'activo';
            const prog = state.progresoUsuario[m.numero];

            let statusHtml = `<span class="ps-mod-status soon"><i class="fa-regular fa-clock"></i> Próximamente</span>`;
            if (prog) {
                statusHtml = `<span class="ps-mod-status done"><i class="fa-solid fa-award"></i> ${prog.puntaje_icfes}/100</span>`;
            } else if (isReady) {
                statusHtml = `<span class="ps-mod-status ready"><i class="fa-solid fa-bolt"></i> Activo</span>`;
            }

            const dis = isReady ? '' : 'disabled';

            return `
                <article class="ps-mod-card ${isReady ? 'disponible' : 'proximamente'}">
                    <div class="ps-mod-top">
                        <span class="ps-mod-num">MÓDULO ${numStr}</span>
                        ${statusHtml}
                    </div>
                    <h3 class="ps-mod-title">${m.titulo}</h3>
                    <p class="ps-mod-desc">${m.descripcion}</p>
                    <div class="ps-phases-mini">
                        <button class="ps-phase-btn f1" ${dis} onclick="PreSaber11Engine.abrirModulo(${m.numero}, 'f1')">
                            <i class="fa-solid fa-book-open"></i> Teoría
                        </button>
                        <button class="ps-phase-btn f2" ${dis} onclick="PreSaber11Engine.abrirModulo(${m.numero}, 'f2')">
                            <i class="fa-solid fa-microchip"></i> Simulador
                        </button>
                        <button class="ps-phase-btn f3" ${dis} onclick="PreSaber11Engine.abrirModulo(${m.numero}, 'f3')">
                            <i class="fa-solid fa-dumbbell"></i> Práctica
                        </button>
                        <button class="ps-phase-btn f4" ${dis} onclick="PreSaber11Engine.abrirModulo(${m.numero}, 'f4')">
                            <i class="fa-solid fa-file-signature"></i> Evaluación
                        </button>
                    </div>
                </article>
            `;
        }).join('');
    }

    /* ----------------------------------------------------------------------
       4. ESPACIO DE TRABAJO DE UN MÓDULO (4 FASES)
       ---------------------------------------------------------------------- */
    const modulosCargados = {};

    function cargarScriptModulo(src) {
        return new Promise((resolve, reject) => {
            if (modulosCargados[src]) return resolve();
            const s = document.createElement('script');
            s.src = src + (src.includes('?') ? '&' : '?') + 'v=20261228';
            s.onload = () => { modulosCargados[src] = true; resolve(); };
            s.onerror = () => reject(new Error('No se pudo cargar ' + src));
            document.head.appendChild(s);
        });
    }

    function registrarModulo(areaKey, numero, definicion) {
        const mod = state.modulos.find(m => m.numero === numero);
        if (mod && state.areaKey === areaKey) {
            Object.assign(mod, definicion);
        }
        window.__PS11_CACHE = window.__PS11_CACHE || {};
        window.__PS11_CACHE[`${areaKey}_${numero}`] = definicion;
    }

    async function abrirModulo(numero, fase = 'f1') {
        const mod = state.modulos.find(m => m.numero === numero);
        if (!mod || mod.estado !== 'activo') return;

        // Cargar script del módulo bajo demanda si aún no tiene fase1 en memoria
        if (mod.scriptSrc && !mod.fase1) {
            try {
                await cargarScriptModulo(mod.scriptSrc);
                const cached = window.__PS11_CACHE?.[`${state.areaKey}_${numero}`];
                if (cached) Object.assign(mod, cached);
            } catch (err) {
                alert('Error al cargar el módulo: ' + err.message);
                return;
            }
        }

        state.moduloActual = mod;
        state.faseActual = fase;

        document.getElementById('ps-hub-view').style.display = 'none';
        const ws = document.getElementById('ps-workspace-view');
        ws.style.display = 'block';

        document.getElementById('ws-mod-title').textContent = `Módulo ${String(mod.numero).padStart(2, '0')}: ${mod.titulo}`;
        document.getElementById('ws-mod-obj').textContent = mod.objetivo || mod.descripcion;

        cambiarFase(fase);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function volverAlHub() {
        document.getElementById('ps-workspace-view').style.display = 'none';
        document.getElementById('ps-hub-view').style.display = 'block';
        renderGridModulos(document.getElementById('ps-search-input')?.value || '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function cambiarFase(fase) {
        state.faseActual = fase;
        document.querySelectorAll('.ps-tab-trigger').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.fase === fase);
        });

        const panel = document.getElementById('ps-phase-panel');
        const mod = state.moduloActual;
        if (!panel || !mod) return;

        if (fase === 'f1') renderFase1Teoria(panel, mod);
        else if (fase === 'f2') renderFase2Simulador(panel, mod);
        else if (fase === 'f3') renderFase3Practica(panel, mod);
        else if (fase === 'f4') renderFase4Formal(panel, mod);
    }

    /* --- FASE 1: TEORÍA + EJEMPLOS + 3 PREGUNTAS MODELO --- */
    function renderFase1Teoria(panel, mod) {
        const f1 = mod.fase1 || {};
        let html = '';

        if (f1.mapaSubtemas && f1.mapaSubtemas.length) {
            html += `<div class="ps-comp-bar" style="margin-top:0; margin-bottom:20px;">
                ${f1.mapaSubtemas.map(s => `<span class="ps-comp-pill"><i class="fa-solid fa-diagram-project" style="color:var(--neon-cyan)"></i> ${s}</span>`).join('')}
            </div>`;
        }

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

    /* --- FASE 2: SIMULADOR CYBER-LAB (DOBLE MODO) --- */
    function renderFase2Simulador(panel, mod) {
        const f2 = mod.fase2;
        if (!f2 || typeof f2.render !== 'function') {
            panel.innerHTML = `<div style="text-align:center; padding:50px; color:var(--text-secondary);">
                <i class="fa-solid fa-microchip" style="font-size:3rem; color:var(--neon-cyan); margin-bottom:14px;"></i>
                <h3>Simulador Cyber-Lab en preparación</h3>
            </div>`;
            return;
        }

        panel.innerHTML = `
            <div class="ps-sim-modebar">
                <div>
                    <h3 style="font-size:1.2rem; color:#fff;"><i class="fa-solid fa-flask-vial" style="color:var(--neon-cyan)"></i> ${f2.titulo || 'Simulador Interactivo Cyber-Lab'}</h3>
                    <p style="font-size:0.84rem; color:var(--text-secondary);">${f2.descripcion || 'Alterna entre exploración libre y retos algorítmicos evaluables.'}</p>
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
            btnLibre.classList.add('active');
            btnReto.classList.remove('active');
            if (api && typeof api.setMode === 'function') api.setMode('libre');
        });
        btnReto.addEventListener('click', () => {
            btnReto.classList.add('active');
            btnLibre.classList.remove('active');
            if (api && typeof api.setMode === 'function') api.setMode('reto');
        });
    }

    /* --- FASE 3: PRÁCTICA (10 PREGUNTAS NIVEL 1-10 CON ETIQUETAS VISIBLES) --- */
    function renderFase3Practica(panel, mod) {
        const preguntas = mod.fase3 || [];
        if (!preguntas.length) {
            panel.innerHTML = `<p style="color:var(--text-secondary)">Banco de práctica en construcción.</p>`;
            return;
        }

        panel.innerHTML = `
            <div style="margin-bottom:18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                <div>
                    <h3 style="font-size:1.25rem; color:var(--neon-amber);"><i class="fa-solid fa-dumbbell"></i> Evaluación de Práctica (10 Preguntas • Niveles 1–10)</h3>
                    <p style="font-size:0.86rem; color:var(--text-secondary);">Calificación con Motor TRI (0–100). Aquí puedes ver el nivel y la competencia evaluada en cada pregunta.</p>
                </div>
            </div>
            <div id="f3-questions">
                ${preguntas.map((q, idx) => renderTarjetaPregunta(q, idx, 'f3', false)).join('')}
            </div>
            <div style="text-align:center; margin-top:20px;">
                <button class="ps-btn-primary" id="btn-calificar-f3" onclick="PreSaber11Engine.calificarFase('f3')">
                    <i class="fa-solid fa-chart-line"></i> Calificar Práctica con Motor TRI
                </button>
            </div>
            <div id="f3-report-container"></div>
        `;
        montarGraficasPreguntas(preguntas, 'f3');
    }

    /* --- FASE 4: EVALUACIÓN FORMAL CALIFICABLE (MODO EXAMEN REAL ICFES) --- */
    function renderFase4Formal(panel, mod) {
        const userStr = localStorage.getItem('usuario_labvirtual');
        const preguntas = mod.fase4 || [];

        if (!userStr) {
            panel.innerHTML = `
                <div style="text-align:center; padding:50px 20px;">
                    <i class="fa-solid fa-lock" style="font-size:3rem; color:var(--neon-amber); margin-bottom:14px;"></i>
                    <h3 style="margin-bottom:8px;">Inicia sesión para presentar la Evaluación Formal</h3>
                    <p style="color:var(--text-secondary); margin-bottom:20px; max-width:520px; margin-inline:auto;">
                        La Fase 4 registra tu puntaje oficial TRI (0–100) y tu nota equivalente en el sistema de calificaciones de LabVirtual W.
                    </p>
                    <a href="login.html" class="ps-btn-primary" style="text-decoration:none;"><i class="fa-solid fa-right-to-bracket"></i> Ir a Iniciar Sesión</a>
                </div>
            `;
            return;
        }

        if (!preguntas.length) {
            panel.innerHTML = `<p style="color:var(--text-secondary)">Evaluación formal en construcción.</p>`;
            return;
        }

        panel.innerHTML = `
            <div style="margin-bottom:18px; padding:16px 20px; border-radius:12px; background:rgba(46,204,113,0.08); border:1px solid rgba(46,204,113,0.3);">
                <h3 style="font-size:1.22rem; color:var(--neon-green);"><i class="fa-solid fa-file-signature"></i> Evaluación Formal Calificable — Modo Examen Real ICFES</h3>
                <p style="font-size:0.86rem; color:#cbd5e1; margin-top:4px;">
                    10 preguntas inéditas (Niveles 1 al 10). Durante la prueba no se muestran etiquetas de dificultad ni competencia. Al finalizar, tu puntaje TRI se registrará automáticamente en la base de calificaciones.
                </p>
            </div>
            <div id="f4-questions">
                ${preguntas.map((q, idx) => renderTarjetaPregunta(q, idx, 'f4', false, true)).join('')}
            </div>
            <div style="text-align:center; margin-top:20px;">
                <button class="ps-btn-primary" id="btn-calificar-f4" onclick="PreSaber11Engine.calificarFase('f4')">
                    <i class="fa-solid fa-paper-plane"></i> Finalizar y Enviar Evaluación
                </button>
            </div>
            <div id="f4-report-container"></div>
        `;
        montarGraficasPreguntas(preguntas, 'f4');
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
        const mod = state.moduloActual;
        const q = mod?.fase1?.preguntasModelo?.[idx];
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

    async function calificarFase(prefix) {
        const mod = state.moduloActual;
        const preguntas = prefix === 'f3' ? mod.fase3 : mod.fase4;
        if (!preguntas || !preguntas.length) return;

        const respuestas = [];
        let sinResponder = 0;
        for (let i = 0; i < preguntas.length; i++) {
            const sel = document.querySelector(`input[name="${prefix}-q-${i}"]:checked`);
            if (!sel) sinResponder++;
            respuestas.push(sel ? sel.value : null);
        }

        if (sinResponder > 0) {
            alert(`Te faltan ${sinResponder} pregunta(s) por responder antes de calificar.`);
            return;
        }

        const res = calcularPuntajeTRI(preguntas, respuestas);

        // Deshabilitar botón para evitar envíos duplicados
        const btn = document.getElementById(`btn-calificar-${prefix}`);
        if (btn) btn.disabled = true;

        // Mostrar revisión pregunta por pregunta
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

        // Guardar en Firestore si es Fase 4
        let estadoGuardadoHtml = '';
        if (prefix === 'f4') {
            const saved = await guardarEvaluacionFormalFirestore(mod, res);
            if (saved.ok) {
                estadoGuardadoHtml = `<div style="margin-top:14px; padding:12px 16px; border-radius:10px; background:rgba(46,204,113,0.15); border:1px solid #2ecc71; color:#d1fae5; font-weight:600;">
                    <i class="fa-solid fa-cloud-arrow-up"></i> ¡Evaluación Formal registrada exitosamente en tu historial de Calificaciones (Firestore)!
                </div>`;
            } else {
                estadoGuardadoHtml = `<div style="margin-top:14px; padding:12px 16px; border-radius:10px; background:rgba(245,158,11,0.15); border:1px solid #f59e0b; color:#fef3c7; font-weight:600;">
                    <i class="fa-solid fa-triangle-exclamation"></i> Resultado calculado localmente. Verifica tu conexión para sincronizar con Firestore.
                </div>`;
            }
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
            rep.innerHTML = `
                <div class="ps-tri-report">
                    <h3 style="font-size:1.35rem; color:#fff; display:flex; align-items:center; gap:10px;">
                        <i class="fa-solid fa-award" style="color:${res.nivelDesempeno.color}"></i>
                        Reporte de Desempeño TRI — ${prefix === 'f4' ? 'Evaluación Formal' : 'Práctica'}
                    </h3>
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
       5. INICIALIZACIÓN DEL PORTAL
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
        volverAlHub,
        cambiarFase,
        marcarOpcion,
        validarPreguntaModelo,
        calificarFase
    };
})();

