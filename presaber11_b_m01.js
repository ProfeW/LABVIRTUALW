/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 01:
   LA CÉLULA, TEORÍA CELULAR Y ORGANELOS
   - Simulador Bio-Cyber-Lab: "BioCell 3D & Diagnóstico de Organelos"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Postulados de la Teoría Celular', 'Procariota vs. Eucariota', 'Célula Animal vs. Vegetal', 'Estructura y Función de Organelos', 'Diagnóstico por Inhibidores'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-microscope"></i> 1. Fundamentos Celulares y Organelos</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-cubes" style="color:#2ecc71;"></i> Teoría Celular</h4>
                    <p>Todo ser vivo está formado por células (<strong>unidad estructural</strong>), en ellas ocurren todas las funciones vitales (<strong>unidad funcional</strong>) y toda célula proviene de otra preexistente (<strong>unidad de origen</strong>).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-bacteria" style="color:#38bdf8;"></i> Procariota vs. Eucariota</h4>
                    <p><strong>Procariotas (bacterias):</strong> sin núcleo ni organelos membranosos, ADN circular libre, pero SÍ tienen membrana y ribosomas.<br><strong>Eucariotas:</strong> núcleo definido y organelos especializados.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-seedling" style="color:#f59e0b;"></i> Animal vs. Vegetal</h4>
                    <p>La célula vegetal posee <strong>pared celular de celulosa</strong>, <strong>cloroplastos</strong> (fotosíntesis) y <strong>gran vacuola central</strong> (turgencia). La animal destaca por lisosomas y centríolos.</p>
                </div>
            </div>
            <div class="ps-svg-box">
                <svg viewBox="0 0 740 220" style="width:100%; max-width:740px;">
                    <text x="180" y="20" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">CÉLULA ANIMAL</text>
                    <ellipse cx="180" cy="122" rx="130" ry="82" fill="#0f2536" stroke="#38bdf8" stroke-width="3"/>
                    <circle cx="155" cy="115" r="32" fill="#3b235c" stroke="#c084fc" stroke-width="2.5"/><text x="155" y="119" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">Núcleo</text>
                    <ellipse cx="242" cy="95" rx="26" ry="12" fill="#9a3412" stroke="#fb923c" stroke-width="2"/><text x="242" y="99" text-anchor="middle" fill="#fff" font-size="9">Mitoc.</text>
                    <rect x="210" y="138" width="48" height="20" rx="6" fill="#854d0e" stroke="#facc15" stroke-width="2"/><text x="234" y="152" text-anchor="middle" fill="#fff" font-size="9">Golgi</text>
                    <circle cx="105" cy="152" r="15" fill="#991b1b" stroke="#f87171" stroke-width="2"/><text x="105" y="156" text-anchor="middle" fill="#fff" font-size="8.5">Liso.</text>

                    <text x="555" y="20" text-anchor="middle" fill="#2ecc71" font-size="13" font-weight="800">CÉLULA VEGETAL</text>
                    <rect x="425" y="38" width="260" height="168" rx="18" fill="#0d2818" stroke="#2ecc71" stroke-width="6"/>
                    <rect x="515" y="60" width="135" height="95" rx="18" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/><text x="582" y="112" text-anchor="middle" fill="#e0f2fe" font-size="11" font-weight="700">Gran Vacuola</text>
                    <circle cx="470" cy="88" r="24" fill="#3b235c" stroke="#c084fc" stroke-width="2"/><text x="470" y="92" text-anchor="middle" fill="#fff" font-size="9">Núcleo</text>
                    <ellipse cx="472" cy="160" rx="28" ry="13" fill="#15803d" stroke="#4ade80" stroke-width="2"/><text x="472" y="164" text-anchor="middle" fill="#fff" font-size="8.5">Cloropl.</text>
                    <ellipse cx="615" cy="176" rx="24" ry="11" fill="#9a3412" stroke="#fb923c" stroke-width="2"/><text x="615" y="180" text-anchor="middle" fill="#fff" font-size="8.5">Mitoc.</text>
                </svg>
            </div>
        `,
        ejemplos: [
            { titulo: 'Relación abundancia de organelos ↔ función del tejido', contenidoHtml: '<p>Célula muscular → miles de <strong>mitocondrias</strong> (demanda de ATP). Célula pancreática → abundante <strong>RER y Aparato de Golgi</strong> (síntesis y secreción de insulina).</p>' },
            { titulo: 'Diagnóstico con inhibidor selectivo de Golgi', contenidoHtml: '<p>Si un fármaco bloquea el Aparato de Golgi, los ribosomas siguen fabricando proteínas, pero estas <strong>se acumulan dentro de la célula</strong> y nunca se secretan al exterior.</p>' }
        ],
        preguntasModelo: [
            {
                nivel: 2, competencia: 'uso',
                contexto: 'Al microscopio se observa un organismo unicelular con pared celular, ribosomas, ADN circular libre y ausencia total de núcleo y mitocondrias.',
                enunciado: '¿A qué grupo biológico pertenece este organismo?',
                opciones: ['Procariota (bacteria).', 'Eucariota animal.', 'Eucariota vegetal.', 'Hongo multicelular.'],
                correcta: 'A', explicacion: 'ADN circular sin membrana nuclear ni organelos membranosos define a una célula procariota.',
                distractores: { B: 'Las animales tienen núcleo y carecen de pared.', C: 'Las vegetales tienen núcleo y cloroplastos.', D: 'Los hongos son eucariotas con núcleo.' }
            },
            {
                nivel: 5, competencia: 'explicacion',
                contexto: 'Un herbicida experimental destruye selectivamente los cloroplastos sin afectar las mitocondrias ni el núcleo.',
                enunciado: '¿Qué proceso se detiene inmediatamente en las hojas tratadas?',
                opciones: ['La síntesis de glucosa a partir de CO₂ y energía lumínica (fotosíntesis).', 'La replicación del ADN nuclear.', 'La respiración celular en mitocondrias de forma instantánea.', 'La formación de ribosomas bacterianos.'],
                correcta: 'A', explicacion: 'Los cloroplastos son el sitio exclusivo de la fotosíntesis.',
                distractores: { B: 'Ocurre en el núcleo.', C: 'Las mitocondrias siguen respirando mientras quede glucosa.', D: 'No hay ribosomas bacterianos externos.' }
            },
            {
                nivel: 8, competencia: 'indagacion',
                contexto: 'Un investigador marca aminoácidos radiactivos para rastrear la ruta de una hormona proteica secretada al exterior celular.',
                enunciado: '¿En qué orden secuencial aparecerá la marca radiactiva?',
                opciones: ['Ribosomas/RER → Aparato de Golgi → Vesículas secretoras → Exterior celular.', 'Lisosomas → Vacuola → Núcleo → Mitocondria.', 'Cloroplasto → Membrana → Núcleo.', 'Aparato de Golgi → Núcleo → Ribosomas.'],
                correcta: 'A', explicacion: 'La vía secretora clásica va del RER (síntesis) al Golgi (empaque) y luego a vesículas de exocitosis.',
                distractores: { B: 'Los lisosomas degradan, no secretan hormonas.', C: 'Los cloroplastos hacen fotosíntesis.', D: 'El orden está invertido.' }
            }
        ]
    };

    // =========================================================================
    // FASE 2: SIMULADOR BIO-CYBER-LAB — BioCell 3D & Diagnóstico de Organelos
    // =========================================================================
    const PERFILES_CEL = {
        muscular: { nombre: 'Célula Muscular Cardíaca', desc: 'Altísima densidad de mitocondrias para contracción continua.', atp: 95, prot: 55, foto: 0, dig: 65, turg: 40, orgs: ['nucleo', 'mitocondria', 'rer', 'golgi', 'lisosoma'] },
        pancreatica: { nombre: 'Célula Pancreática Secretora', desc: 'Abundante RER y Golgi para fabricar y exportar insulina.', atp: 75, prot: 96, foto: 0, dig: 70, turg: 40, orgs: ['nucleo', 'mitocondria', 'rer', 'golgi', 'lisosoma'] },
        vegetal: { nombre: 'Célula Vegetal Foliar', desc: 'Cloroplastos activos, gran vacuola central y pared celular.', atp: 85, prot: 70, foto: 95, dig: 50, turg: 95, orgs: ['nucleo', 'mitocondria', 'cloroplasto', 'rer', 'golgi', 'vacuola'] },
        bacteria: { nombre: 'Bacteria (Procariota)', desc: 'Sin núcleo ni organelos membranosos; solo ribosomas, ADN circular y pared.', atp: 60, prot: 65, foto: 0, dig: 30, turg: 70, orgs: ['ribosoma'] }
    };

    const RETOS_M1 = [
        { sintoma: 'Una célula pancreática sintetiza insulina en sus ribosomas, pero las proteínas quedan atrapadas adentro y NO logran empaquetarse ni salir al exterior.', correcta: 'golgi', exp: 'El Aparato de Golgi clasifica y empaqueta proteínas en vesículas para su secreción.' },
        { sintoma: 'Una célula muscular pierde el 90% de su producción de ATP aunque dispone de abundante glucosa y oxígeno.', correcta: 'mitocondria', exp: 'La mitocondria ejecuta la respiración celular aerobia que genera la mayor parte del ATP.' },
        { sintoma: 'Las células de una hoja verde dejan de liberar oxígeno bajo luz solar y no fijan CO₂.', correcta: 'cloroplasto', exp: 'El cloroplasto contiene la clorofila y enzimas de la fotosíntesis.' },
        { sintoma: 'En un tejido animal se acumulan desechos macromoleculares y organelos viejos sin digerir dentro del citoplasma.', correcta: 'lisosoma', exp: 'Los lisosomas contienen enzimas hidrolíticas encargadas de la digestión y reciclaje celular.' },
        { sintoma: 'Una célula vegetal pierde su rigidez y firmeza interna (turgencia) al vaciarse su principal reservorio de agua.', correcta: 'vacuola', exp: 'La gran vacuola central almacena agua y mantiene la presión de turgencia vegetal.' },
        { sintoma: 'Una célula eucariota detiene por completo la transcripción de ARNm y pierde el control genético de todas sus proteínas.', correcta: 'nucleo', exp: 'El núcleo resguarda el ADN y dirige la transcripción génica.' }
    ];

    const fase2 = {
        titulo: 'BioCell 3D & Diagnóstico de Organelos',
        descripcion: 'Selecciona distintos tipos celulares, apaga/daña organelos para observar en tiempo real la caída metabólica (ATP, secreción, fotosíntesis, turgencia) o resuelve casos clínicos en el Reto Infinito.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b1-libre">
                    <div style="display:grid; grid-template-columns: 310px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <label style="font-size:0.8rem; color:#2ecc71; font-weight:800;">TIPO DE CÉLULA</label>
                            <select id="b1-tipo" style="padding:9px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="vegetal">Célula Vegetal Foliar</option>
                                <option value="muscular">Célula Muscular Cardíaca</option>
                                <option value="pancreatica">Célula Pancreática Secretora</option>
                                <option value="bacteria">Bacteria (Procariota)</option>
                            </select>
                            <div id="b1-desc" style="font-size:0.82rem; color:#cbd5e1;"></div>
                            <div style="border-top:1px solid rgba(255,255,255,0.1); padding-top:10px;">
                                <div style="font-size:0.78rem; color:#f59e0b; font-weight:800; margin-bottom:8px;">INHIBIR / DAÑAR ORGANELO (SIMULAR FALLA)</div>
                                <div id="b1-toggles" style="display:grid; grid-template-columns:1fr 1fr; gap:6px;"></div>
                                <button id="b1-reset" class="ps-btn-print" style="width:100%; justify-content:center; margin-top:10px;"><i class="fa-solid fa-rotate-left"></i> Restaurar Todos</button>
                            </div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:18px;">
                            <div id="b1-svg" style="background:#060c14; border-radius:12px; padding:10px; margin-bottom:14px;"></div>
                            <div id="b1-bars" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px;"></div>
                            <div id="b1-diag" class="ps-feedback-box show ok" style="margin-top:12px; font-size:0.86rem;"></div>
                        </div>
                    </div>
                </div>
                <div id="b1-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-stethoscope"></i> MODO RETO INFINITO: DIAGNÓSTICO CELULAR</strong>
                        <span id="b1-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b1-rsintoma" style="background:rgba(255,255,255,0.05); border-left:4px solid #00f2fe; padding:14px; border-radius:8px; font-size:0.98rem; margin-bottom:14px;"></div>
                    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;" id="b1-ropts"></div>
                    <div id="b1-rfb" class="ps-feedback-box"></div>
                    <button id="b1-rnext" class="ps-btn-primary" style="margin-top:12px;"><i class="fa-solid fa-shuffle"></i> Siguiente Caso Clínico</button>
                </div>
            `;

            let tipo = 'vegetal';
            let danados = new Set();
            let retoAct = null, aciertos = 0;

            const ORGS_META = {
                nucleo: 'Núcleo', mitocondria: 'Mitocondria', cloroplasto: 'Cloroplasto',
                rer: 'Retículo Rugoso', golgi: 'Aparato de Golgi', lisosoma: 'Lisosoma',
                vacuola: 'Gran Vacuola', ribosoma: 'Ribosomas'
            };

            function renderLibre() {
                const p = PERFILES_CEL[tipo];
                document.getElementById('b1-desc').textContent = p.desc;
                const togBox = document.getElementById('b1-toggles');
                togBox.innerHTML = p.orgs.map(o => {
                    const off = danados.has(o);
                    return `<button class="ps-phase-btn" data-o="${o}" style="padding:7px; font-size:0.78rem; border-color:${off ? '#ef4444' : 'rgba(46,204,113,0.4)'}; color:${off ? '#fca5a5' : '#e2e8f0'}; background:${off ? 'rgba(239,68,68,0.18)' : 'rgba(255,255,255,0.04)'};">
                        ${off ? '✘' : '✔'} ${ORGS_META[o]}
                    </button>`;
                }).join('');
                togBox.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const o = b.dataset.o;
                        if (danados.has(o)) danados.delete(o); else danados.add(o);
                        renderLibre();
                    };
                });

                let atp = p.atp, prot = p.prot, foto = p.foto, dig = p.dig, turg = p.turg;
                const alertas = [];
                if (danados.has('mitocondria')) { atp = Math.max(8, atp - 82); alertas.push('Falla en Mitocondria → caída crítica de ATP (solo 2 ATP por glucólisis).'); }
                if (danados.has('cloroplasto')) { foto = 0; atp = Math.max(15, atp - 30); alertas.push('Falla en Cloroplasto → se detiene la fotosíntesis y liberación de O₂.'); }
                if (danados.has('golgi')) { prot = Math.max(10, prot - 75); alertas.push('Falla en Golgi → proteínas sintetizadas no pueden empaquetarse ni secretarse.'); }
                if (danados.has('rer') || danados.has('ribosoma')) { prot = 5; alertas.push('Falla en Ribosomas/RER → se detiene la síntesis de proteínas.'); }
                if (danados.has('lisosoma')) { dig = 5; alertas.push('Falla en Lisosomas → acumulación tóxica de desechos celulares.'); }
                if (danados.has('vacuola')) { turg = 12; alertas.push('Falla en Gran Vacuola → pérdida de turgencia y marchitamiento celular.'); }
                if (danados.has('nucleo')) { prot = 10; atp = Math.min(atp, 30); alertas.push('Falla en Núcleo → sin transcripción de ADN, la célula pierde control vital.'); }

                const bar = (lbl, val, col) => `<div style="background:rgba(255,255,255,0.04); padding:10px; border-radius:10px;">
                    <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:5px;"><span>${lbl}</span><strong style="color:${col};">${val}%</strong></div>
                    <div class="ps-progress-track"><div class="ps-progress-fill" style="width:${val}%; background:${col};"></div></div>
                </div>`;
                document.getElementById('b1-bars').innerHTML =
                    bar('Producción de ATP', atp, '#f59e0b') +
                    bar('Secreción Proteica', prot, '#38bdf8') +
                    bar('Fotosíntesis (O₂)', foto, '#2ecc71') +
                    bar('Digestión / Turgencia', tipo === 'vegetal' ? turg : dig, '#c084fc');

                const esVeg = tipo === 'vegetal';
                const esBac = tipo === 'bacteria';
                document.getElementById('b1-svg').innerHTML = `
                    <svg viewBox="0 0 560 185" style="width:100%; max-height:190px; display:block; margin:auto;">
                        ${esVeg ? `<rect x="70" y="15" width="420" height="155" rx="22" fill="#0d2818" stroke="#2ecc71" stroke-width="6"/>` :
                          esBac ? `<rect x="130" y="42" width="300" height="100" rx="50" fill="#1e293b" stroke="#f59e0b" stroke-width="4"/>` :
                                  `<ellipse cx="280" cy="92" rx="200" ry="76" fill="#0f2536" stroke="#38bdf8" stroke-width="4"/>`}
                        ${!esBac ? `<circle cx="190" cy="90" r="32" fill="${danados.has('nucleo') ? '#450a0a' : '#3b235c'}" stroke="${danados.has('nucleo') ? '#ef4444' : '#c084fc'}" stroke-width="2.5"/><text x="190" y="94" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Núcleo</text>` : `<path d="M210,92 Q245,65 280,92 T350,92" fill="none" stroke="#c084fc" stroke-width="3"/><text x="280" y="122" text-anchor="middle" fill="#e9d5ff" font-size="10">ADN circular libre</text>`}
                        ${p.orgs.includes('mitocondria') ? `<ellipse cx="320" cy="60" rx="30" ry="13" fill="${danados.has('mitocondria') ? '#450a0a' : '#9a3412'}" stroke="${danados.has('mitocondria') ? '#ef4444' : '#fb923c'}" stroke-width="2.5"/><text x="320" y="64" text-anchor="middle" fill="#fff" font-size="9.5">Mitoc.</text>` : ''}
                        ${p.orgs.includes('golgi') ? `<rect x="295" y="112" width="60" height="22" rx="7" fill="${danados.has('golgi') ? '#450a0a' : '#854d0e'}" stroke="${danados.has('golgi') ? '#ef4444' : '#facc15'}" stroke-width="2.5"/><text x="325" y="127" text-anchor="middle" fill="#fff" font-size="9.5">Golgi</text>` : ''}
                        ${p.orgs.includes('cloroplasto') ? `<ellipse cx="415" cy="62" rx="32" ry="14" fill="${danados.has('cloroplasto') ? '#450a0a' : '#15803d'}" stroke="${danados.has('cloroplasto') ? '#ef4444' : '#4ade80'}" stroke-width="2.5"/><text x="415" y="66" text-anchor="middle" fill="#fff" font-size="9.5">Cloropl.</text>` : ''}
                        ${p.orgs.includes('vacuola') ? `<rect x="382" y="92" width="84" height="58" rx="14" fill="${danados.has('vacuola') ? '#450a0a' : '#0c4a6e'}" stroke="${danados.has('vacuola') ? '#ef4444' : '#38bdf8'}" stroke-width="2.5"/><text x="424" y="125" text-anchor="middle" fill="#e0f2fe" font-size="9.5">Vacuola</text>` : ''}
                        ${p.orgs.includes('lisosoma') ? `<circle cx="405" cy="95" r="18" fill="${danados.has('lisosoma') ? '#450a0a' : '#991b1b'}" stroke="#f87171" stroke-width="2.5"/><text x="405" y="99" text-anchor="middle" fill="#fff" font-size="9">Liso.</text>` : ''}
                    </svg>
                `;
                const diag = document.getElementById('b1-diag');
                diag.className = `ps-feedback-box show ${alertas.length ? 'err' : 'ok'}`;
                diag.innerHTML = alertas.length ? `<strong><i class="fa-solid fa-triangle-exclamation"></i> Diagnóstico Metabólico:</strong><br>• ${alertas.join('<br>• ')}` : `<i class="fa-solid fa-circle-check"></i> <strong>${p.nombre}:</strong> todos los organelos operan en homeostasis normal.`;
            }

            function nuevoReto() {
                retoAct = RETOS_M1[Math.floor(Math.random() * RETOS_M1.length)];
                document.getElementById('b1-rsintoma').textContent = retoAct.sintoma;
                document.getElementById('b1-rfb').className = 'ps-feedback-box';
                const opts = ['mitocondria', 'cloroplasto', 'golgi', 'lisosoma', 'vacuola', 'nucleo'];
                const box = document.getElementById('b1-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-o="${o}">${ORGS_META[o]}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.o === retoAct.correcta;
                        if (ok) aciertos++;
                        document.getElementById('b1-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b1-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Diagnóstico correcto!' : `✘ Incorrecto (era ${ORGS_META[retoAct.correcta]}).`}</strong> ${retoAct.exp}`;
                    };
                });
            }

            document.getElementById('b1-tipo').onchange = (e) => { tipo = e.target.value; danados.clear(); renderLibre(); };
            document.getElementById('b1-reset').onclick = () => { danados.clear(); renderLibre(); };
            document.getElementById('b1-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();

            return {
                setMode: (m) => {
                    document.getElementById('b1-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b1-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Toda célula viva, sea procariota o eucariota, necesita fabricar enzimas y proteínas estructurales.', enunciado: '¿Qué estructura está presente en TODAS las células sin excepción?', opciones: ['Ribosomas y membrana plasmática.', 'Cloroplastos.', 'Núcleo con membrana nuclear.', 'Gran vacuola central.'], correcta: 'A', explicacion: 'Todas las células (procariotas y eucariotas) poseen membrana plasmática y ribosomas.' },
        { nivel: 2, competencia: 'uso', contexto: 'Un estudiante compara dos células bajo el microscopio:', visualHtml: `<table class="ps-table"><thead><tr><th>Estructura</th><th>Muestra 1</th><th>Muestra 2</th></tr></thead><tbody><tr><td>Pared celular</td><td>Sí</td><td>No</td></tr><tr><td>Cloroplastos</td><td>Sí</td><td>No</td></tr><tr><td>Núcleo</td><td>Sí</td><td>Sí</td></tr></tbody></table>`, enunciado: '¿Qué tipos de células son la Muestra 1 y la Muestra 2?', opciones: ['Muestra 1: eucariota vegetal; Muestra 2: eucariota animal.', 'Muestra 1: bacteria; Muestra 2: vegetal.', 'Ambas son procariotas.', 'Muestra 1: animal; Muestra 2: bacteria.'], correcta: 'A', explicacion: 'Ambas tienen núcleo (eucariotas); solo la 1 tiene pared y cloroplastos (vegetal).' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Las células del músculo cardíaco nunca dejan de contraerse durante toda la vida.', enunciado: '¿Por qué contienen miles de mitocondrias en comparación con una célula de grasa?', opciones: ['Porque requieren un suministro continuo y masivo de ATP mediante respiración aerobia.', 'Porque las mitocondrias almacenan grasa.', 'Porque el corazón realiza fotosíntesis.', 'Porque las células cardíacas carecen de núcleo.'], correcta: 'A', explicacion: 'Alta demanda mecánica implica alta demanda de ATP mitocondrial.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Un fármaco inhibe la función de los lisosomas en glóbulos blancos (macrófagos).', enunciado: '¿Qué efecto se observará cuando estos macrófagos fagociten bacterias?', opciones: ['Ingerirán las bacterias en vesículas, pero no podrán digerirlas ni destruirlas internamente.', 'Producirán más glucosa por fotosíntesis.', 'Se transformarán en células vegetales.', 'Multiplicarán su ADN dos veces más rápido.'], correcta: 'A', explicacion: 'Los lisosomas aportan las enzimas digestivas que degradan patógenos fagocitados.' },
        { nivel: 5, competencia: 'indagacion', contexto: 'Se mide el porcentaje de área ocupada por organelos en 3 tejidos:', visualHtml: `<table class="ps-table"><thead><tr><th>Tejido</th><th>RER</th><th>Golgi</th><th>Mitocondria</th></tr></thead><tbody><tr><td>A</td><td>45%</td><td>22%</td><td>10%</td></tr><tr><td>B</td><td>5%</td><td>4%</td><td>40%</td></tr></tbody></table>`, enunciado: '¿Qué función especializada desempeña el Tejido A?', opciones: ['Síntesis y secreción intensa de proteínas (como enzimas digestivas u hormonas).', 'Contracción muscular explosiva.', 'Fotosíntesis.', 'Almacenamiento exclusivo de celulosa.'], correcta: 'A', explicacion: 'RER + Golgi muy desarrollados es la firma de células secretoras de proteínas.' },
        { nivel: 6, competencia: 'explicacion', contexto: 'Las células de las raíces subterráneas de un árbol son células vegetales, pero carecen de cloroplastos.', enunciado: '¿Por qué las raíces no tienen cloroplastos y cómo obtienen su energía?', opciones: ['Porque bajo tierra no llega luz para fotosintetizar; obtienen ATP respirando en sus mitocondrias la glucosa que baja de las hojas.', 'Porque las raíces no están vivas.', 'Porque las raíces son procariotas.', 'Porque no necesitan ATP.'], correcta: 'A', explicacion: 'Las hojas fotosintetizan y envían azúcares por el floema a las raíces, que respiran aeróbicamente.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Un experimento retira el núcleo de una ameba (célula eucariota) y observa que deja de reproducirse y muere días después; si se le implanta otro núcleo a tiempo, sobrevive.', enunciado: '¿Qué conclusión respalda directamente este experimento?', opciones: ['El núcleo es indispensable para dirigir el metabolismo a largo plazo y la reproducción celular.', 'La membrana plasmática controla toda la herencia.', 'Las amebas pueden vivir indefinidamente sin ADN.', 'Los ribosomas fabrican ADN nuevo.'], correcta: 'A', explicacion: 'El rescate funcional al reimplantar el núcleo demuestra su papel rector genético.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Un antibiótico bloquea específicamente la formación de pared celular bacteriana (peptidoglicano).', enunciado: '¿Por qué este antibiótico destruye bacterias sin dañar las células humanas?', opciones: ['Porque las células humanas animales carecen de pared celular.', 'Porque las células humanas no tienen membrana plasmática.', 'Porque las bacterias no tienen ADN.', 'Porque los humanos tienen pared de celulosa.'], correcta: 'A', explicacion: 'Las células animales no poseen pared celular, por lo que el fármaco es selectivo.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se trata un cultivo de levaduras con un inhibidor del Aparato de Golgi y se mide la enzima invertasa dentro y fuera de la célula:', visualHtml: `<table class="ps-table"><thead><tr><th>Condición</th><th>Enzima intracelular</th><th>Enzima secretada afuera</th></tr></thead><tbody><tr><td>Control</td><td>15 unidades</td><td>85 unidades</td></tr><tr><td>Con inhibidor</td><td>92 unidades</td><td>4 unidades</td></tr></tbody></table>`, enunciado: '¿Qué demuestra la tabla sobre el efecto del inhibidor?', opciones: ['La síntesis proteica en ribosomas continuó, pero se bloqueó el empaquetamiento y exportación celular.', 'Se detuvo por completo la producción de la enzima.', 'La enzima se destruyó afuera.', 'El inhibidor aumentó la secreción.'], correcta: 'A', explicacion: 'El total sigue ~96–100 unidades, pero quedó retenido adentro al fallar el Golgi.' },
        { nivel: 10, competencia: 'uso', contexto: 'Al comparar mitocondrias y cloroplastos con bacterias actuales se encuentra que ambos organelos tienen ADN circular propio y ribosomas tipo 70S.', enunciado: '¿Qué implica esta evidencia respecto al origen de la célula eucariota?', opciones: ['Respalda la teoría endosimbiótica: mitocondrias y cloroplastos derivan de procariotas ancestrales incorporados por simbiosis.', 'Demuestra que las bacterias provienen de mitocondrias humanas.', 'Confirma la generación espontánea.', 'Indica que las plantas no son eucariotas.'], correcta: 'A', explicacion: 'ADN circular y ribosomas 70S son rasgos procariotas conservados por endosimbiosis.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Según la teoría celular moderna, ninguna célula surge espontáneamente de materia inerte.', enunciado: '¿Cuál postulado expresa esta idea?', opciones: ['Toda célula proviene de otra célula preexistente.', 'Todas las células tienen cloroplastos.', 'Solo los animales tienen células.', 'Las células no se dividen.'], correcta: 'A', explicacion: 'Es el tercer postulado (unidad de origen).' },
        { nivel: 2, competencia: 'uso', contexto: 'Un paciente tiene una mutación que impide la síntesis de lípidos y la detoxificación de fármacos en las células del hígado.', enunciado: '¿Qué organelo hepático está directamente comprometido?', opciones: ['Retículo Endoplasmático Liso (REL).', 'Cloroplasto.', 'Pared celular.', 'Centríolo.'], correcta: 'A', explicacion: 'El REL sintetiza lípidos y detoxifica sustancias en hepatocitos.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Si a una planta en maceta se le deja de regar por varios días, sus hojas y tallos jóvenes se doblan hacia abajo.', enunciado: '¿Qué cambio en un organelo explica este marchitamiento?', opciones: ['La gran vacuola central pierde agua, reduciendo la presión de turgencia contra la pared celular.', 'El núcleo desaparece.', 'Los ribosomas se evaporan.', 'Las mitocondrias se vuelven sólidas.'], correcta: 'A', explicacion: 'La firmeza de tejidos vegetales jóvenes depende de la turgencia de la vacuola.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se analizan cuatro organismos unicelulares recolectados de una laguna:', visualHtml: `<table class="ps-table"><thead><tr><th>Organismo</th><th>Núcleo</th><th>Cloroplasto</th><th>Mitocondria</th></tr></thead><tbody><tr><td>1</td><td>No</td><td>No</td><td>No</td></tr><tr><td>2</td><td>Sí</td><td>Sí</td><td>Sí</td></tr><tr><td>3</td><td>Sí</td><td>No</td><td>Sí</td></tr></tbody></table>`, enunciado: '¿Cuál organismo es un protista eucariota heterótrofo (como una ameba o paramecio)?', opciones: ['El Organismo 3 (tiene núcleo y mitocondria, pero carece de cloroplastos).', 'El Organismo 1.', 'El Organismo 2.', 'Ninguno.'], correcta: 'A', explicacion: 'Núcleo + mitocondria sin cloroplasto identifica a un eucariota heterótrofo.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Los espermatozoides poseen una pieza intermedia repleta de mitocondrias justo antes de la cola (flagelo).', enunciado: '¿Cuál es la ventaja funcional de esta ubicación?', opciones: ['Proveer ATP inmediato y cercano al flagelo para impulsar su movimiento hacia el óvulo.', 'Realizar fotosíntesis durante el recorrido.', 'Digestionar el óvulo antes de llegar.', 'Almacenar celulosa.'], correcta: 'A', explicacion: 'El movimiento flagelar consume gran cantidad de ATP local.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un técnico olvida teñir una muestra de bacterias y una muestra de células epiteliales humanas. Aun así, distingue fácilmente las bacterias al microscopio.', enunciado: '¿Qué diferencia estructural observable permite distinguirlas?', opciones: ['Las bacterias son mucho más pequeñas (~1–5 µm) y carecen de núcleo visible, mientras las epiteliales son grandes (~30 µm) y muestran núcleo definido.', 'Las bacterias son 10 veces más grandes que las humanas.', 'Las células humanas tienen pared de celulosa verde.', 'Las bacterias tienen múltiples núcleos grandes.'], correcta: 'A', explicacion: 'Tamaño diminuto y ausencia de núcleo diferencian procariotas de eucariotas.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Al aplicar un tóxico que perfora las membranas de los lisosomas dentro de una célula animal, la célula se autodestruye rápidamente.', enunciado: '¿Por qué ocurre esta autodestrucción celular (autólisis)?', opciones: ['Porque las enzimas digestivas liberadas al citoplasma degradan las propias estructuras vitales de la célula.', 'Porque los lisosomas liberan oxígeno explosivo.', 'Porque el tóxico crea cloroplastos.', 'Porque aumenta el ATP en exceso.'], correcta: 'A', explicacion: 'Las hidrolasas ácidas lisosomales destruyen proteínas y membranas internas si se liberan.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Los glóbulos rojos maduros de los mamíferos expulsan su núcleo durante su maduración para tener más espacio para la hemoglobina.', enunciado: '¿Qué consecuencia biológica tiene la ausencia de núcleo en estas células?', opciones: ['No pueden dividirse ni sintetizar proteínas nuevas, por lo que tienen una vida limitada (~120 días).', 'Se convierten en bacterias.', 'Pueden vivir eternamente sin renovarse.', 'Se multiplican por mitosis en la sangre.'], correcta: 'A', explicacion: 'Sin ADN nuclear no hay transcripción ni división celular; deben renovarse en la médula ósea.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se mide la tasa de síntesis proteica tras agregar un bloqueador de ribosomas en bacterias (Grupo A) y en células vegetales (Grupo B):', visualHtml: `<table class="ps-table"><thead><tr><th>Grupo</th><th>Síntesis antes</th><th>Síntesis después</th></tr></thead><tbody><tr><td>A (Bacterias)</td><td>100%</td><td>5%</td></tr><tr><td>B (Vegetales)</td><td>100%</td><td>98%</td></tr></tbody></table>`, enunciado: '¿Qué explica que el bloqueador afecte al Grupo A pero casi no al Grupo B?', opciones: ['Los ribosomas procariotas (70S) tienen estructura distinta a los ribosomas citoplasmáticos eucariotas (80S), permitiendo inhibición selectiva.', 'Las células vegetales no tienen ribosomas.', 'Las bacterias no fabrican proteínas.', 'El bloqueador solo funciona en la oscuridad.'], correcta: 'A', explicacion: 'Es el fundamento de muchos antibióticos (como tetraciclinas) que atacan ribosomas 70S.' },
        { nivel: 10, competencia: 'uso', contexto: 'Una célula secretora de moco en el intestino presenta una falla en el citoesqueleto que impide el desplazamiento de vesículas desde el Golgi hacia la membrana.', enunciado: '¿Qué proceso integrado se interrumpe?', opciones: ['La exocitosis del moco hacia la luz intestinal, acumulándose vesículas en el citoplasma.', 'La replicación del ADN en el núcleo.', 'La absorción de luz solar.', 'La formación de pared celular.'], correcta: 'A', explicacion: 'Las vesículas secretoras viajan sobre microtúbulos del citoesqueleto para fusionarse con la membrana.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 1, { fase1, fase2, fase3, fase4 });
})();

