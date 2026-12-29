/* ==========================================================================
   BIOLOGÍA GRADO 11° — MOTOR INTERACTIVO POR PERIODOS (LabVirtual W)
   - 4 Periodos Académicos + Menú lateral de subtemas
   - Teoría ampliada (tipografía grande y legible), SVG interactivos, Chart.js
   - Videos de YouTube embebidos + botón de respaldo
   - Mini-Test de 5 preguntas por subtema (Niveles 1-5 + retroalimentación)
   - Evaluación Final de Periodo (25 preguntas, Modo Examen Real + TRI 0-100)
   - Integrado con window.LabExamenSeguro y window.enviarCalificacionPeriodo(payload)
   ========================================================================== */

(function () {
    const COMPETENCIAS = {
        uso: { nombre: 'Uso Comprensivo del Conocimiento', color: '#38bdf8' },
        explicacion: { nombre: 'Explicación de Fenómenos', color: '#c084fc' },
        indagacion: { nombre: 'Indagación', color: '#2ecc71' }
    };

    const state = {
        periodos: {}, // 1..4 -> { numero, titulo, descripcion, subtemas: [], extrasEval: [] }
        periodoActual: 1,
        subtemaActualId: null,
        enEvaluacionFinal: false,
        preguntasMacro: [],
        sesionMacro: null,
        chartsActivos: []
    };

    function getUser() {
        try { return JSON.parse(localStorage.getItem('usuario_labvirtual') || 'null'); } catch { return null; }
    }

    function getDB() {
        if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length) {
            return firebase.firestore();
        }
        return null;
    }

    function limpiarCharts() {
        state.chartsActivos.forEach(c => { try { c.destroy(); } catch (e) {} });
        state.chartsActivos = [];
    }

    function mezclar(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    // =========================================================================
    // MOTOR TRI (0-100) PARA 25 PREGUNTAS (Niveles 1 a 10)
    // =========================================================================
    function calcularTRI25(preguntas, respuestas) {
        let pesoMax = 0;
        let pesoObtenido = 0;
        let penalizacion = 0;
        let aciertos = 0;
        const porComp = {
            uso: { aciertos: 0, total: 0 },
            explicacion: { aciertos: 0, total: 0 },
            indagacion: { aciertos: 0, total: 0 }
        };

        preguntas.forEach((q, i) => {
            const L = Math.min(10, Math.max(1, Number(q.nivel) || 5));
            const W = 4.5 + L;
            pesoMax += W;

            const comp = porComp[q.competencia] ? q.competencia : 'indagacion';
            porComp[comp].total += 1;

            const correcta = q._correctaActual || q.correcta;
            if (respuestas[i] === correcta) {
                aciertos += 1;
                pesoObtenido += W;
                porComp[comp].aciertos += 1;
            } else if (L <= 4) {
                penalizacion += (5 - L) * 0.6; // Escala proporcional a 25 preguntas
            }
        });

        const base100 = pesoMax > 0 ? (pesoObtenido / pesoMax) * 100 : 0;
        const puntajeFinal = Math.max(0, Math.min(100, Math.round(base100 - penalizacion)));
        const nota5 = Number((puntajeFinal / 20).toFixed(1));

        let nivel = { num: 1, etiqueta: 'Nivel 1 — Insuficiente', rango: '0–40', color: '#ef4444' };
        if (puntajeFinal >= 71) nivel = { num: 4, etiqueta: 'Nivel 4 — Avanzado', rango: '71–100', color: '#2ecc71' };
        else if (puntajeFinal >= 56) nivel = { num: 3, etiqueta: 'Nivel 3 — Satisfactorio', rango: '56–70', color: '#38bdf8' };
        else if (puntajeFinal >= 41) nivel = { num: 2, etiqueta: 'Nivel 2 — Mínimo', rango: '41–55', color: '#f59e0b' };

        return {
            puntajeFinal,
            nota5,
            nivel,
            aciertos,
            total: preguntas.length,
            penalizacion: Number(penalizacion.toFixed(1)),
            porComp
        };
    }

    // =========================================================================
    // FUNCIÓN GLOBAL DE ENVÍO DE CALIFICACIÓN DE PERIODO A FIRESTORE
    // =========================================================================
    window.enviarCalificacionPeriodo = async function (payload) {
        const user = getUser();
        const db = getDB();
        if (!user || !db) {
            return { ok: false, motivo: !user ? 'sin_sesion' : 'sin_firestore' };
        }
        const docId = payload.examen_id || `bio11_p${payload.periodo}_${user.usuario}_${Date.now()}`;
        const cUso = payload.competencias?.uso || { aciertos: 0, total: 0 };
        const cExp = payload.competencias?.explicacion || { aciertos: 0, total: 0 };
        const cInd = payload.competencias?.indagacion || { aciertos: 0, total: 0 };

        const docData = {
            examen_id: docId,
            usuario: user.usuario,
            nombre: user.nombre || user.usuario,
            grado: '11',
            periodo: String(payload.periodo),
            tema: `Biología 11 - Periodo ${payload.periodo}: ${payload.tituloPeriodo} (Evaluación Final 25 Preg.)`,
            puntaje: payload.nota5,
            puntaje_icfes: payload.puntajeTRI,
            nivel_icfes: payload.nivelEtiqueta,
            aciertos: payload.aciertos,
            total_preguntas: payload.total,
            pct_uso: cUso.total ? Math.round((cUso.aciertos / cUso.total) * 100) : 0,
            pct_explicacion: cExp.total ? Math.round((cExp.aciertos / cExp.total) * 100) : 0,
            pct_indagacion: cInd.total ? Math.round((cInd.aciertos / cInd.total) * 100) : 0,
            tipo: 'biologia11_periodo',
            fecha_texto: new Date().toLocaleDateString('es-CO') + ' ' + new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
            fecha: firebase.firestore.FieldValue.serverTimestamp()
        };

        if (payload.seguridad && (payload.seguridad.alerta_seguridad || payload.seguridad.expulsado_por_fuga || payload.seguridad.salidas_detectadas > 0)) {
            docData.alerta_seguridad = true;
            docData.expulsado_por_fuga = Boolean(payload.seguridad.expulsado_por_fuga);
            docData.salidas_detectadas = payload.seguridad.salidas_detectadas || 1;
            docData.motivo_alerta = payload.seguridad.motivo_alerta || 'Cambio de pestaña durante evaluación de periodo';
            docData.hora_incidente = payload.seguridad.hora_incidente || new Date().toLocaleTimeString('es-CO');
        }

        try {
            await db.collection('evaluaciones').doc(docId).set(docData);
            return { ok: true, id: docId };
        } catch (err) {
            console.error('Error guardando calificación de periodo:', err);
            return { ok: false, motivo: err.message };
        }
    };

    // =========================================================================
    // RENDERIZADO DE INTERFAZ: PERIODOS, MENÚ LATERAL, SUBTEMAS Y MACRO-TEST
    // =========================================================================
    function registrarPeriodo(num, data) {
        state.periodos[Number(num)] = data;
    }

    function seleccionarPeriodo(num) {
        if (window.LabExamenSeguro) window.LabExamenSeguro.desactivar();
        state.periodoActual = Number(num);
        state.enEvaluacionFinal = false;

        document.querySelectorAll('.bio-period-card').forEach(card => {
            card.classList.toggle('active', Number(card.dataset.periodo) === state.periodoActual);
        });

        const p = state.periodos[state.periodoActual];
        if (!p) return;

        renderSidebar(p);
        if (p.subtemas && p.subtemas.length) {
            seleccionarSubtema(p.subtemas[0].id);
        }
    }

    function renderSidebar(p) {
        const sb = document.getElementById('bio-sidebar');
        if (!sb) return;

        const extraTallerP3 = p.numero === 3
            ? `<a href="biologia11_biotecnologia.html" class="bio-side-item" style="border-color:rgba(243,156,18,0.45); background:rgba(243,156,18,0.1); margin-top:8px;">
                <i class="fa-solid fa-film" style="color:#f59e0b;"></i>
                <span>Taller Audiovisual: Biotecnología</span>
               </a>`
            : '';

        sb.innerHTML = `
            <div class="bio-side-head">
                <span class="bio-side-badge">PERIODO ${p.numero}</span>
                <h3>${p.titulo}</h3>
                <p>${p.subtemas.length} subtemas interactivos</p>
            </div>
            <div class="bio-side-list">
                ${p.subtemas.map(s => `
                    <button class="bio-side-item" data-sub="${s.id}" onclick="Bio11Engine.seleccionarSubtema('${s.id}')">
                        <span class="bio-side-code">${s.codigo}</span>
                        <span>${s.titulo}</span>
                    </button>
                `).join('')}
                ${extraTallerP3}
            </div>
            <button class="bio-eval-final-btn" id="btn-abrir-macro" onclick="Bio11Engine.abrirEvaluacionPeriodo(${p.numero})">
                <i class="fa-solid fa-file-signature"></i>
                <div>
                    <strong>Evaluación Final del Periodo ${p.numero}</strong>
                    <small>25 Preguntas Tipo ICFES • TRI (0–100)</small>
                </div>
            </button>
        `;
    }

    function seleccionarSubtema(subId) {
        if (window.LabExamenSeguro) window.LabExamenSeguro.desactivar();
        limpiarCharts();
        state.enEvaluacionFinal = false;
        state.subtemaActualId = subId;

        const p = state.periodos[state.periodoActual];
        if (!p) return;
        const sub = p.subtemas.find(x => x.id === subId);
        if (!sub) return;

        document.querySelectorAll('.bio-side-item').forEach(el => {
            el.classList.toggle('active', el.dataset.sub === subId);
        });
        const btnMacro = document.getElementById('btn-abrir-macro');
        if (btnMacro) btnMacro.classList.remove('active');

        const main = document.getElementById('bio-main-content');
        const ejemplosHtml = (sub.ejemplos || []).map((ej, idx) => `
            <div class="bio-example-box">
                <div class="bio-example-title"><i class="fa-solid fa-lightbulb"></i> Ejemplo Aplicado ${idx + 1}: ${ej.titulo}</div>
                <div class="bio-example-body">${ej.html}</div>
            </div>
        `).join('');

        const listaVideos = Array.isArray(sub.videos) && sub.videos.length
            ? sub.videos
            : (sub.video ? [sub.video] : []);

        const videoHtml = listaVideos.length ? `
            <section class="bio-section-block bio-video-block">
                <h3 class="bio-h3"><i class="fa-brands fa-youtube" style="color:#ff4d4d;"></i> ${listaVideos.length > 1 ? 'Videos Educativos de Apoyo' : 'Video de Apoyo'}</h3>
                <div class="bio-videos-grid">
                    ${listaVideos.map(v => {
                        const embedUrl = v.embedId ? `https://www.youtube-nocookie.com/embed/${v.embedId}?rel=0` : '';
                        const directUrl = v.embedId
                            ? `https://www.youtube.com/watch?v=${v.embedId}`
                            : `https://www.youtube.com/results?search_query=${encodeURIComponent(v.busqueda || v.titulo)}`;
                        return `
                            <div class="bio-video-card">
                                <div class="bio-video-card-head">
                                    <div>
                                        <h4>${v.titulo}</h4>
                                        <span class="bio-video-canal"><i class="fa-solid fa-circle-check"></i> ${v.canal || 'Canal Educativo'}</span>
                                    </div>
                                </div>
                                ${embedUrl ? `
                                    <div class="bio-video-frame">
                                        <iframe src="${embedUrl}" title="${v.titulo}" frameborder="0"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
                                    </div>
                                ` : ''}
                                <div style="display:flex; justify-content:flex-end; margin-top:auto;">
                                    <a href="${directUrl}" target="_blank" rel="noopener noreferrer" class="bio-btn-outline" style="padding:6px 12px; font-size:0.86rem;">
                                        <i class="fa-brands fa-youtube" style="color:#ff4d4d;"></i> Abrir en YouTube
                                    </a>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </section>
        ` : '';

        const miniTestHtml = (sub.miniTest || []).map((q, idx) => renderPreguntaCard(q, idx, 'mini', false)).join('');

        const galeriaHtml = (sub.imagenes && sub.imagenes.length) ? `
            <section class="bio-section-block">
                <h3 class="bio-h3"><i class="fa-solid fa-images" style="color:#2ecc71;"></i> Ilustraciones Científicas (Haz clic para ampliar)</h3>
                <div class="bio-gallery">
                    ${sub.imagenes.map((im) => `
                        <figure class="bio-fig ${im.fondoClaro ? 'light-bg' : ''} ${im.cover ? 'cover-img' : ''}"
                                onclick="Bio11Engine.abrirLightbox('${im.src.replace(/'/g, "\\'")}', '${(im.titulo + ': ' + im.pie).replace(/'/g, "\\'")}', ${im.fondoClaro ? 'true' : 'false'})">
                            <div class="bio-fig-imgwrap">
                                <img src="${im.src}" alt="${im.titulo}" loading="lazy">
                                <span class="bio-fig-zoom"><i class="fa-solid fa-magnifying-glass-plus"></i> Ampliar</span>
                            </div>
                            <figcaption><strong>${im.titulo}:</strong> ${im.pie}</figcaption>
                        </figure>
                    `).join('')}
                </div>
            </section>
        ` : '';

        main.innerHTML = `
            <div class="bio-content-header">
                <div>
                    <span class="bio-pill-period">Periodo ${p.numero} • Subtema ${sub.codigo}</span>
                    <h2>${sub.titulo}</h2>
                    <p class="bio-sub-resumen">${sub.resumen || ''}</p>
                </div>
                <button class="bio-btn-outline bio-no-print" onclick="window.print()">
                    <i class="fa-solid fa-print"></i> Imprimir / PDF
                </button>
            </div>

            ${galeriaHtml}

            <section class="bio-section-block">
                ${sub.teoriaHtml || ''}
            </section>

            ${sub.graficoHtml ? `
                <section class="bio-section-block bio-visual-stage" id="bio-visual-stage">
                    <h3 class="bio-h3"><i class="fa-solid fa-diagram-project" style="color:#1abc9c;"></i> Gráfico Interactivo del Tema</h3>
                    ${sub.graficoHtml}
                </section>
            ` : ''}

            ${ejemplosHtml ? `
                <section class="bio-section-block">
                    <h3 class="bio-h3"><i class="fa-solid fa-flask" style="color:#f59e0b;"></i> Ejemplos Aplicados Paso a Paso</h3>
                    <div class="bio-examples-grid">${ejemplosHtml}</div>
                </section>
            ` : ''}

            ${videoHtml}

            <section class="bio-section-block bio-minitest-block">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
                    <div>
                        <h3 class="bio-h3" style="margin-bottom:4px;"><i class="fa-solid fa-list-check" style="color:#2ecc71;"></i> Mini-Test de Validación (5 Preguntas Tipo ICFES)</h3>
                        <p style="color:#cbd5e1; font-size:0.98rem;">Comprueba tu comprensión antes de pasar al siguiente subtema. Selecciona una opción y pulsa <strong>Validar</strong>.</p>
                    </div>
                </div>
                <div id="bio-minitest-list">${miniTestHtml}</div>
            </section>
        `;

        if (typeof sub.onRender === 'function') {
            try { sub.onRender(main, state.chartsActivos); } catch (e) { console.error(e); }
        }
        (sub.miniTest || []).forEach((q, idx) => {
            if (typeof q.onRenderVisual === 'function') {
                const el = document.getElementById(`mini-vis-${idx}`);
                if (el) q.onRenderVisual(el, state.chartsActivos);
            }
        });

        main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function renderPreguntaCard(q, idx, prefix, modoExamenReal) {
        const comp = COMPETENCIAS[q.competencia] || COMPETENCIAS.indagacion;
        const badges = modoExamenReal
            ? `<span class="bio-q-badge" style="background:rgba(255,255,255,0.08); color:#cbd5e1;"><i class="fa-solid fa-shield-halved"></i> Modo Examen ICFES</span>`
            : `<div class="bio-q-badges">
                <span class="bio-q-badge lvl">Nivel ${q.nivel || 1}</span>
                <span class="bio-q-badge" style="border-color:${comp.color}; color:${comp.color};">${comp.nombre}</span>
               </div>`;

        const letras = ['A', 'B', 'C', 'D'];
        let opts = q.opciones || [];
        if (modoExamenReal && opts.length === 4) {
            const idxOk = letras.indexOf(q.correcta);
            const pares = mezclar(opts.map((t, i) => ({ t, ok: i === idxOk })));
            opts = pares.map(x => x.t);
            q._correctaActual = letras[pares.findIndex(x => x.ok)];
        } else {
            q._correctaActual = q.correcta;
        }

        return `
            <div class="bio-q-card" id="${prefix}-card-${idx}">
                <div class="bio-q-top">
                    <span class="bio-q-num">PREGUNTA ${idx + 1}</span>
                    ${badges}
                </div>
                ${q.contexto ? `<div class="bio-q-context">${q.contexto}</div>` : ''}
                ${q.visualHtml ? `<div class="bio-q-visual" id="${prefix}-vis-${idx}">${q.visualHtml}</div>` : ''}
                <div class="bio-q-stem">${q.enunciado}</div>
                <div class="bio-q-options">
                    ${opts.map((opt, oi) => {
                        const L = letras[oi];
                        return `<label class="bio-opt" id="${prefix}-opt-${idx}-${L}">
                            <input type="radio" name="${prefix}-q-${idx}" value="${L}" onchange="Bio11Engine.marcarOpt('${prefix}', ${idx}, '${L}')">
                            <span><strong>${L}.</strong> ${opt}</span>
                        </label>`;
                    }).join('')}
                </div>
                ${!modoExamenReal ? `
                    <div style="margin-top:14px;">
                        <button class="bio-btn-primary" style="padding:9px 20px; font-size:0.95rem;" onclick="Bio11Engine.validarMini(${idx})">
                            <i class="fa-solid fa-check-double"></i> Validar Respuesta
                        </button>
                    </div>
                ` : ''}
                <div class="bio-fb-box" id="${prefix}-fb-${idx}"></div>
            </div>
        `;
    }

    function marcarOpt(prefix, idx, letra) {
        ['A', 'B', 'C', 'D'].forEach(l => {
            const el = document.getElementById(`${prefix}-opt-${idx}-${l}`);
            if (el) el.classList.toggle('selected', l === letra);
        });
    }

    function validarMini(idx) {
        const p = state.periodos[state.periodoActual];
        const sub = p?.subtemas?.find(x => x.id === state.subtemaActualId);
        const q = sub?.miniTest?.[idx];
        if (!q) return;

        const sel = document.querySelector(`input[name="mini-q-${idx}"]:checked`);
        const fb = document.getElementById(`mini-fb-${idx}`);
        if (!sel) {
            fb.className = 'bio-fb-box show err';
            fb.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> Selecciona una opción (A, B, C o D) antes de validar.`;
            return;
        }
        const ok = sel.value === q.correcta;
        ['A', 'B', 'C', 'D'].forEach(l => {
            const el = document.getElementById(`mini-opt-${idx}-${l}`);
            if (!el) return;
            el.classList.remove('correct', 'wrong');
            if (l === q.correcta) el.classList.add('correct');
            else if (l === sel.value && !ok) el.classList.add('wrong');
        });

        const distHtml = q.distractores
            ? `<ul style="margin-top:8px; padding-left:20px;">` + Object.entries(q.distractores).map(([k, v]) => `<li><strong>Opción ${k}:</strong> ${v}</li>`).join('') + `</ul>`
            : '';

        fb.className = `bio-fb-box show ${ok ? 'ok' : 'err'}`;
        fb.innerHTML = `
            <div><strong>${ok ? '✔ ¡Correcto!' : `✘ Incorrecto (elegiste ${sel.value}; la correcta es ${q.correcta}).`}</strong> ${q.explicacion || ''}</div>
            ${distHtml}
        `;
    }

    // =========================================================================
    // EVALUACIÓN FINAL DEL PERIODO (MACRO-TEST DE 25 PREGUNTAS)
    // =========================================================================
    function abrirEvaluacionPeriodo(numPeriodo) {
        const user = getUser();
        if (!user) {
            alert('Debes iniciar sesión para presentar la Evaluación Final del Periodo.');
            window.location.href = 'login.html';
            return;
        }
        limpiarCharts();
        const p = state.periodos[Number(numPeriodo)];
        if (!p) return;

        // Recopilar banco del periodo (subtemas + extrasEval) y completar exactamente 25 preguntas equilibradas
        const pool = [];
        (p.subtemas || []).forEach(s => {
            (s.miniTest || []).forEach(q => pool.push(Object.assign({}, q, { _origen: s.codigo })));
        });
        (p.extrasEval || []).forEach(q => pool.push(Object.assign({}, q)));

        // Seleccionar 25 buscando 30% uso (7-8), 30% explicacion (7-8), 40% indagacion (10)
        const byComp = {
            uso: mezclar(pool.filter(q => q.competencia === 'uso')),
            explicacion: mezclar(pool.filter(q => q.competencia === 'explicacion')),
            indagacion: mezclar(pool.filter(q => q.competencia === 'indagacion'))
        };
        const sel = [];
        const take = (arr, n) => {
            while (arr.length && n > 0) { sel.push(arr.shift()); n--; }
        };
        take(byComp.indagacion, 10);
        take(byComp.uso, 8);
        take(byComp.explicacion, 7);

        const sobrantes = mezclar([...byComp.indagacion, ...byComp.uso, ...byComp.explicacion]);
        while (sel.length < 25 && sobrantes.length) sel.push(sobrantes.shift());

        // Asignar niveles 1..10 escalonados para el motor TRI
        const seleccion25 = mezclar(sel).slice(0, 25).map((q, idx) => Object.assign({}, q, {
            nivel: q.nivelEval || ((idx % 10) + 1)
        }));

        state.enEvaluacionFinal = true;
        state.preguntasMacro = seleccion25;
        state.sesionMacro = {
            id: `bio11_p${p.numero}_${user.usuario}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            enviando: false,
            enviado: false
        };

        document.querySelectorAll('.bio-side-item').forEach(el => el.classList.remove('active'));
        const btnMacro = document.getElementById('btn-abrir-macro');
        if (btnMacro) btnMacro.classList.add('active');

        const main = document.getElementById('bio-main-content');
        main.innerHTML = `
            <div class="bio-content-header" style="border-color:rgba(46,204,113,0.45);">
                <div>
                    <span class="bio-pill-period" style="background:rgba(46,204,113,0.2); color:#2ecc71;">MODO EXAMEN REAL ICFES • PERIODO ${p.numero}</span>
                    <h2>Evaluación Final: ${p.titulo} (${seleccion25.length} Preguntas)</h2>
                    <p class="bio-sub-resumen">Prueba calificable en escala TRI (0–100) con Modo Examen Seguro activo. Las preguntas y opciones se generan en orden aleatorio.</p>
                </div>
            </div>
            <div id="bio-macro-questions">
                ${seleccion25.map((q, idx) => renderPreguntaCard(q, idx, 'macro', true)).join('')}
            </div>
            <div style="text-align:center; margin-top:26px;">
                <button class="bio-btn-primary" id="btn-enviar-macro" style="padding:14px 32px; font-size:1.08rem;" onclick="Bio11Engine.calificarMacro(false)">
                    <i class="fa-solid fa-paper-plane"></i> Finalizar y Enviar Evaluación del Periodo ${p.numero}
                </button>
            </div>
            <div id="bio-macro-report"></div>
        `;

        seleccion25.forEach((q, idx) => {
            if (typeof q.onRenderVisual === 'function') {
                const el = document.getElementById(`macro-vis-${idx}`);
                if (el) q.onRenderVisual(el, state.chartsActivos);
            }
        });

        main.scrollIntoView({ behavior: 'smooth', block: 'start' });

        if (window.LabExamenSeguro) {
            window.LabExamenSeguro.activar({
                titulo: `Biología 11° — Evaluación Final Periodo ${p.numero} (25 Preguntas)`,
                onExpulsar: (sec) => calificarMacro(true, sec)
            });
        }
    }

    async function calificarMacro(forzadoPorFuga = false, secForzada = null) {
        const sesion = state.sesionMacro;
        if (!sesion || sesion.enviando || sesion.enviado) return;

        const preguntas = state.preguntasMacro || [];
        const respuestas = [];
        let faltan = 0;
        for (let i = 0; i < preguntas.length; i++) {
            const sel = document.querySelector(`input[name="macro-q-${i}"]:checked`);
            if (!sel) faltan++;
            respuestas.push(sel ? sel.value : null);
        }

        if (!forzadoPorFuga && faltan > 0) {
            alert(`Te faltan ${faltan} pregunta(s) por responder antes de enviar.`);
            return;
        }

        const estadoSeg = secForzada || (window.LabExamenSeguro ? window.LabExamenSeguro.getEstado() : null);
        if (!forzadoPorFuga && window.LabExamenSeguro) window.LabExamenSeguro.desactivar();

        sesion.enviando = true;
        const btn = document.getElementById('btn-enviar-macro');
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Calificando y enviando a Firestore...';
        }

        const res = calcularTRI25(preguntas, respuestas);

        preguntas.forEach((q, idx) => {
            const eleg = respuestas[idx];
            const okLetra = q._correctaActual || q.correcta;
            const ok = eleg === okLetra;
            ['A', 'B', 'C', 'D'].forEach(l => {
                const el = document.getElementById(`macro-opt-${idx}-${l}`);
                if (!el) return;
                const inp = el.querySelector('input');
                if (inp) inp.disabled = true;
                if (l === okLetra) el.classList.add('correct');
                else if (l === eleg && !ok) el.classList.add('wrong');
            });
            const fb = document.getElementById(`macro-fb-${idx}`);
            const comp = COMPETENCIAS[q.competencia] || COMPETENCIAS.indagacion;
            if (fb) {
                fb.className = `bio-fb-box show ${ok ? 'ok' : 'err'}`;
                fb.innerHTML = `<strong>${ok ? '✔ Acierto' : `✘ Error (Elegiste ${eleg || 'sin responder'} • Correcta: ${okLetra})`}</strong> • Nivel ${q.nivel}/10 • ${comp.nombre}<div style="margin-top:4px;">${q.explicacion || ''}</div>`;
            }
        });

        const p = state.periodos[state.periodoActual];
        const saved = await window.enviarCalificacionPeriodo({
            examen_id: sesion.id,
            periodo: p.numero,
            tituloPeriodo: p.titulo,
            puntajeTRI: res.puntajeFinal,
            nota5: res.nota5,
            nivelEtiqueta: res.nivel.etiqueta,
            aciertos: res.aciertos,
            total: res.total,
            competencias: res.porComp,
            seguridad: estadoSeg
        });

        sesion.enviando = false;
        sesion.enviado = true;
        if (btn) btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Evaluación Enviada';

        const compRows = Object.entries(res.porComp).map(([k, v]) => {
            const c = COMPETENCIAS[k];
            const pct = v.total ? Math.round((v.aciertos / v.total) * 100) : 0;
            return `<div style="margin-bottom:12px;">
                <div style="display:flex; justify-content:space-between; font-size:0.96rem; margin-bottom:4px;">
                    <span>${c.nombre}</span><strong style="color:${c.color};">${v.aciertos}/${v.total} (${pct}%)</strong>
                </div>
                <div style="height:10px; background:rgba(255,255,255,0.08); border-radius:999px; overflow:hidden;">
                    <div style="height:100%; width:${pct}%; background:${c.color};"></div>
                </div>
            </div>`;
        }).join('');

        const rep = document.getElementById('bio-macro-report');
        rep.innerHTML = `
            <div class="bio-report-card">
                <h3><i class="fa-solid fa-award" style="color:${res.nivel.color};"></i> Reporte TRI — Periodo ${p.numero}</h3>
                ${forzadoPorFuga ? `<div style="margin:12px 0; padding:12px 16px; border-radius:10px; background:rgba(239,68,68,0.2); border:1px solid #ef4444; color:#fecaca; font-weight:700;"><i class="fa-solid fa-triangle-exclamation"></i> Examen cerrado automáticamente por salida de pestaña. Alerta registrada en Calificaciones.</div>` : ''}
                <div class="bio-report-grid">
                    <div class="bio-rep-kpi"><div class="big" style="color:${res.nivel.color};">${res.puntajeFinal} / 100</div><div class="lbl">Puntaje TRI</div></div>
                    <div class="bio-rep-kpi"><div class="big" style="font-size:1.25rem; color:${res.nivel.color};">${res.nivel.etiqueta}</div><div class="lbl">Desempeño (${res.nivel.rango})</div></div>
                    <div class="bio-rep-kpi"><div class="big">${res.nota5.toFixed(1)} / 5.0</div><div class="lbl">Nota Equivalente</div></div>
                    <div class="bio-rep-kpi"><div class="big">${res.aciertos} / ${res.total}</div><div class="lbl">Aciertos (Penalización: -${res.penalizacion})</div></div>
                </div>
                <h4 style="color:#1abc9c; margin:16px 0 10px; font-size:1.08rem;">Desglose por Competencias ICFES</h4>
                ${compRows}
                <div style="margin-top:16px; padding:12px 16px; border-radius:10px; background:${saved.ok ? 'rgba(46,204,113,0.16)' : 'rgba(245,158,11,0.16)'}; border:1px solid ${saved.ok ? '#2ecc71' : '#f59e0b'}; color:#fff; font-weight:600;">
                    ${saved.ok ? '<i class="fa-solid fa-cloud-arrow-up"></i> ¡Calificación guardada exitosamente en Calificaciones (Firestore)!' : '<i class="fa-solid fa-triangle-exclamation"></i> Resultado calculado localmente (verifica conexión para sincronizar).'}
                </div>
            </div>
        `;
        rep.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function abrirLightbox(src, cap, fondoClaro) {
        let lb = document.getElementById('bio-lightbox-modal');
        if (!lb) {
            lb = document.createElement('div');
            lb.id = 'bio-lightbox-modal';
            lb.className = 'bio-lightbox';
            lb.onclick = () => lb.classList.remove('open');
            lb.innerHTML = `
                <button class="bio-btn-outline" style="position:fixed; top:18px; right:22px;" onclick="document.getElementById('bio-lightbox-modal').classList.remove('open')">
                    <i class="fa-solid fa-xmark"></i> Cerrar
                </button>
                <img id="bio-lb-img" src="" alt="Vista ampliada" onclick="event.stopPropagation()">
                <div class="bio-lightbox-cap" id="bio-lb-cap"></div>
            `;
            document.body.appendChild(lb);
        }
        lb.classList.toggle('dark-lb', !fondoClaro);
        document.getElementById('bio-lb-img').src = src;
        document.getElementById('bio-lb-cap').textContent = cap;
        lb.classList.add('open');
    }

    function init() {
        const pParam = new URLSearchParams(window.location.search).get('p');
        const inicial = ['1', '2', '3', '4'].includes(pParam) ? Number(pParam) : 1;
        seleccionarPeriodo(inicial);
    }

    window.Bio11Engine = {
        registrarPeriodo,
        seleccionarPeriodo,
        seleccionarSubtema,
        marcarOpt,
        validarMini,
        abrirEvaluacionPeriodo,
        calificarMacro,
        abrirLightbox,
        init
    };
})();

