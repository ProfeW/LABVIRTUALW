/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 03:
   TABLA PERIÓDICA Y ENLACES QUÍMICOS
   - Fase 1: Teoría + Mapa de calor SVG + Escala ΔEN + Imagen Conductividad + 3 Ejemplos + 3 Modelo
   - Fase 2: Simulador Cyber-Lab "ElectroBond: Laboratorio de Enlaces" (Libre + Reto Infinito)
   - Fase 3: Banco 20 preguntas Práctica (2 variantes por nivel 1-10)
   - Fase 4: Banco 20 preguntas Evaluación Formal inéditas (2 variantes por nivel 1-10)
   ========================================================================== */

(function () {
    const SVG_TENDENCIAS_PERIODICAS = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-table-cells"></i> MAPA DE CALOR DE TENDENCIAS PERIÓDICAS Y ESCALA DE ELECTRONEGATIVIDAD (ΔEN)
        </div>
        <svg viewBox="0 0 850 265" width="100%" style="max-height:265px; display:block;">
            <defs>
                <linearGradient id="gradEN" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stop-color="#1e3a8a"/>
                    <stop offset="50%" stop-color="#7c3aed"/>
                    <stop offset="100%" stop-color="#ff3b6b"/>
                </linearGradient>
                <marker id="mC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 Z" fill="#00f2fe"/></marker>
                <marker id="mA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 Z" fill="#f59e0b"/></marker>
            </defs>

            <!-- Bloque silueta tabla periódica -->
            <path d="M 60 45 L 115 45 L 115 80 L 340 80 L 340 45 L 430 45 L 430 165 L 60 165 Z" fill="url(#gradEN)" fill-opacity="0.72" stroke="#94a3b8" stroke-width="1.5"/>
            <text x="88" y="152" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">Fr (0,7)</text>
            <text x="392" y="65" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">F (4,0)</text>
            <text x="245" y="128" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Metales ← | → No Metales</text>

            <!-- Flechas Electronegatividad y Energía de Ionización -->
            <line x1="75" y1="28" x2="415" y2="28" stroke="#00f2fe" stroke-width="2.5" marker-end="url(#mC)"/>
            <text x="245" y="18" text-anchor="middle" fill="#00f2fe" font-size="11.5" font-weight="700">↑ Electronegatividad y Energía de Ionización →</text>

            <!-- Flechas Radio Atómico -->
            <line x1="415" y1="185" x2="75" y2="185" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#mA)"/>
            <text x="245" y="203" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">← ↑ Radio Atómico y Carácter Metálico (crece hacia Fr)</text>

            <!-- Escala ΔEN a la derecha -->
            <rect x="475" y="25" width="355" height="215" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
            <text x="652" y="50" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">CLASIFICACIÓN POR ΔEN</text>

            <rect x="495" y="68" width="315" height="36" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/>
            <text x="510" y="90" fill="#38bdf8" font-size="12" font-weight="800">0,0 – 0,4 : Covalente Apolar</text>
            <text x="800" y="90" text-anchor="end" fill="#cbd5e1" font-size="10.5">Ej: Cl₂, CH₄</text>

            <rect x="495" y="114" width="315" height="36" rx="8" fill="rgba(168,85,247,0.18)" stroke="#a855f7"/>
            <text x="510" y="136" fill="#c084fc" font-size="12" font-weight="800">0,5 – 1,7 : Covalente Polar</text>
            <text x="800" y="136" text-anchor="end" fill="#cbd5e1" font-size="10.5">Ej: H₂O, HCl</text>

            <rect x="495" y="160" width="315" height="36" rx="8" fill="rgba(255,59,107,0.18)" stroke="#ff3b6b"/>
            <text x="510" y="182" fill="#fda4af" font-size="12" font-weight="800">&gt; 1,7 : Iónico (Transferencia e⁻)</text>
            <text x="800" y="182" text-anchor="end" fill="#cbd5e1" font-size="10.5">Ej: NaCl, MgO</text>

            <text x="652" y="222" text-anchor="middle" fill="#2ecc71" font-size="11" font-weight="700">Metal + Metal → Enlace Metálico (mar de e⁻ libres)</text>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: [
            'Grupos (Familias) y Periodos',
            'Propiedades Periódicas (Radio, EN, EI)',
            'Enlace Iónico vs. Covalente Polar y Apolar',
            'Enlace Metálico y Conductividad Eléctrica',
            'Predicción de Propiedades sin Memorizar'
        ],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-table-cells"></i> 1. Organización Periódica y Propiedades Periódicas</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-arrows-left-right" style="color:#38bdf8;"></i> Grupos vs. Periodos</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Periodo (fila horizontal, 1–7):</strong> indica cuántos <em>niveles de energía</em> (capas) tiene el átomo.</li>
                        <li><strong>Grupo (columna vertical, 1–18):</strong> agrupa elementos con igual número de <em>electrones de valencia</em> y propiedades químicas muy semejantes.</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-magnet" style="color:#a855f7;"></i> Electronegatividad (EN) y Energía de Ionización (EI)</h4>
                    <p>La <strong>electronegatividad</strong> mide la fuerza con que un átomo atrae electrones compartidos en un enlace. Crece hacia arriba y a la derecha (máxima en Flúor = 4,0). La <strong>energía de ionización</strong> sigue la misma tendencia: cuesta mucha energía arrancar electrones a no metales pequeños.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-bolt" style="color:#2ecc71;"></i> Propiedades Macroscópicas según el Enlace</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Iónicos (NaCl, CaCl₂):</strong> sólidos cristalinos de alto punto de fusión; NO conducen en sólido, pero <strong>SÍ conducen disueltos en agua</strong> (iones libres).</li>
                        <li><strong>Covalentes (azúcar, agua, aceite):</strong> moléculas discretas con puntos de fusión menores; en general NO conducen electricidad en solución acuosa.</li>
                        <li><strong>Metálicos (Cu, Fe):</strong> conducen electricidad en estado sólido gracias al "mar de electrones" móviles.</li>
                    </ul>
                </div>
            </div>

            ${SVG_TENDENCIAS_PERIODICAS}

            <figure class="ps-img-figure">
                <img src="img_ps11_m03_conductividad.jpg" alt="Prueba de conductividad eléctrica en solución acuosa iónica encendiendo un bombillo">
                <figcaption><strong>Figura 1. Prueba de conductividad en agua:</strong> Al disolver un compuesto iónico (como NaCl) en agua, sus iones Na⁺ y Cl⁻ quedan libres para moverse hacia los electrodos, cerrando el circuito y encendiendo el bombillo. Una solución covalente molecular (como agua con azúcar) NO enciende el bombillo.</figcaption>
            </figure>
        `,
        ejemplos: [
            {
                titulo: 'Predecir el tipo de enlace usando ΔEN',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Se tienen las electronegatividades: Na = 0,9; H = 2,1; C = 2,5; Cl = 3,0; O = 3,5.</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — NaCl:</strong> ΔEN = |3,0 − 0,9| = <strong>2,1</strong> (&gt; 1,7) → <strong>Enlace Iónico</strong> (Na cede 1 e⁻ a Cl).</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — H₂O:</strong> ΔEN = |3,5 − 2,1| = <strong>1,4</strong> (entre 0,5 y 1,7) → <strong>Covalente Polar</strong> (el oxígeno atrae con más fuerza el par compartido).</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — CH₄:</strong> ΔEN = |2,5 − 2,1| = <strong>0,4</strong> (≤ 0,4) → <strong>Covalente Apolar</strong> (compartición casi equitativa).</p>
                `
            },
            {
                titulo: 'Deducir el tipo de enlace a partir de propiedades experimentales',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Una sustancia blanca S tiene punto de fusión de 801 °C, es soluble en agua, NO conduce electricidad en estado sólido, pero conduce fuertemente al disolverse en agua.</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — Descartar metálico:</strong> Un metal conduciría en estado sólido y no se disolvería en agua.</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Descartar covalente molecular:</strong> Un sólido covalente (como sacarosa) funde bajo (~186 °C) y no produce iones conductores en agua.</p>
                    <p style="margin-top:6px;"><strong>Conclusión:</strong> La sustancia S es un <strong>compuesto iónico</strong> (red cristalina de iones fijos en sólido que se liberan al disolverse).</p>
                `
            },
            {
                titulo: 'Comparar radio atómico y carácter metálico usando solo la posición en la tabla',
                contenidoHtml: `
                    <p><strong>Situación:</strong> En el Periodo 3 aparecen de izquierda a derecha: Na (Grupo 1), Mg (Grupo 2), Si (Grupo 14) y Cl (Grupo 17).</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — Tendencia del radio atómico en un mismo periodo:</strong> Al avanzar a la derecha aumenta la carga nuclear (protones) en la misma capa, contrayendo la nube electrónica. Así: <strong>Na &gt; Mg &gt; Si &gt; Cl</strong>.</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Electronegatividad:</strong> Sigue la tendencia opuesta: <strong>Cl &gt; Si &gt; Mg &gt; Na</strong>.</p>
                `
            }
        ],
        preguntasModelo: [
            {
                nivel: 3,
                competencia: 'uso',
                contexto: 'Un estudiante analiza el compuesto KBr sabiendo que el Potasio (K, Grupo 1) tiene EN = 0,8 y el Bromo (Br, Grupo 17) tiene EN = 2,8.',
                enunciado: '¿Qué tipo de enlace se forma entre K y Br y qué ocurre con los electrones de valencia?',
                opciones: [
                    'Enlace iónico (ΔEN = 2,0), donde el potasio transfiere 1 electrón al bromo formando K⁺ y Br⁻.',
                    'Enlace covalente apolar, donde ambos comparten equitativamente 2 electrones.',
                    'Enlace metálico, porque el bromo es un metal alcalino.',
                    'Enlace covalente polar, donde el potasio atrae con mayor fuerza al electrón del bromo.'
                ],
                correcta: 'A',
                explicacion: 'ΔEN = 2,8 − 0,8 = 2,0 (> 1,7). Un metal alcalino (K) cede su electrón de valencia a un halógeno (Br), formando enlace iónico.',
                distractores: {
                    B: 'Covalente apolar requiere ΔEN ≤ 0,4.',
                    C: 'El bromo es un no metal (Grupo 17).',
                    D: 'El bromo es mucho más electronegativo que el potasio, no al revés.'
                }
            },
            {
                nivel: 5,
                competencia: 'explicacion',
                contexto: 'Al conectar un circuito con bombillo a un vaso con sal de cocina (NaCl) sólida seca, el bombillo permanece apagado; pero al agregar agua destilada y disolver la sal, el bombillo se enciende intensamente.',
                enunciado: '¿Por qué la sal disuelta conduce electricidad mientras la sal sólida no lo hace?',
                opciones: [
                    'Porque en estado sólido los iones están fijos en la red cristalina, mientras al disolverse en agua los iones Na⁺ y Cl⁻ quedan libres para desplazarse y transportar carga.',
                    'Porque el agua destilada pura conduce mejor la electricidad que cualquier metal.',
                    'Porque al disolverse el NaCl se convierte en cobre metálico.',
                    'Porque en estado sólido la sal no contiene iones sino átomos neutros.'
                ],
                correcta: 'A',
                explicacion: 'La conducción eléctrica requiere portadores de carga móviles. En el cristal sólido los iones están inmovilizados; en solución acuosa se disocian y se mueven libremente.',
                distractores: {
                    B: 'El agua destilada pura es muy mala conductora eléctrica.',
                    C: 'La disolución es un proceso físico; no crea nuevos elementos.',
                    D: 'El NaCl sólido ya está formado por iones Na⁺ y Cl⁻, solo que fijos en la red.'
                }
            },
            {
                nivel: 7,
                competencia: 'indagacion',
                contexto: 'Un estudiante realiza pruebas de laboratorio a tres sólidos desconocidos (X, Y, Z) y registra la tabla:',
                visualHtml: `
                    <table>
                        <thead><tr><th>Sólido</th><th>Punto de fusión (°C)</th><th>Conduce en sólido</th><th>Conduce disuelto en agua</th></tr></thead>
                        <tbody>
                            <tr><td>X</td><td>1.085</td><td>Sí</td><td>Insoluble</td></tr>
                            <tr><td>Y</td><td>770</td><td>No</td><td>Sí</td></tr>
                            <tr><td>Z</td><td>115</td><td>No</td><td>No</td></tr>
                        </tbody>
                    </table>
                `,
                enunciado: 'Según la evidencia experimental, ¿qué tipo de enlace predomina en X, Y y Z respectivamente?',
                opciones: [
                    'X: metálico; Y: iónico; Z: covalente molecular.',
                    'X: iónico; Y: metálico; Z: covalente polar.',
                    'X: covalente; Y: metálico; Z: iónico.',
                    'X: metálico; Y: covalente; Z: iónico.'
                ],
                correcta: 'A',
                explicacion: 'X conduce en sólido y es insoluble (metálico); Y tiene alto Tf, no conduce sólido pero sí en agua (iónico); Z tiene bajo Tf y no conduce en ningún estado (covalente molecular).',
                distractores: {
                    B: 'Los compuestos iónicos NO conducen en estado sólido.',
                    C: 'Los covalentes moleculares no conducen en sólido ni tienen Tf tan alto.',
                    D: 'Invierte Y y Z contradiciendo la prueba de conductividad en agua.'
                }
            }
        ]
    };

    // =========================================================================
    // FASE 2: SIMULADOR CYBER-LAB — ELECTROBOND: LABORATORIO DE ENLACES
    // =========================================================================
    const EL_BOND = [
        { sim: 'Na', nom: 'Sodio', en: 0.9, val: 1, metal: true },
        { sim: 'K',  nom: 'Potasio', en: 0.8, val: 1, metal: true },
        { sim: 'Mg', nom: 'Magnesio', en: 1.2, val: 2, metal: true },
        { sim: 'Ca', nom: 'Calcio', en: 1.0, val: 2, metal: true },
        { sim: 'Cu', nom: 'Cobre', en: 1.9, val: 2, metal: true },
        { sim: 'Fe', nom: 'Hierro', en: 1.8, val: 2, metal: true },
        { sim: 'H',  nom: 'Hidrógeno', en: 2.1, val: 1, metal: false },
        { sim: 'C',  nom: 'Carbono', en: 2.5, val: 4, metal: false },
        { sim: 'N',  nom: 'Nitrógeno', en: 3.0, val: 5, metal: false },
        { sim: 'O',  nom: 'Oxígeno', en: 3.5, val: 6, metal: false },
        { sim: 'Cl', nom: 'Cloro', en: 3.0, val: 7, metal: false },
        { sim: 'F',  nom: 'Flúor', en: 4.0, val: 7, metal: false }
    ];

    function clasificarEnlace(a, b) {
        if (a.metal && b.metal) {
            return { tipo: 'Metálico', dEN: Math.abs(a.en - b.en).toFixed(1), conduceAgua: false, conduceSolido: true, color: '#f59e0b', desc: 'Ambos son metales: forman una red de cationes inmersos en un mar de electrones deslocalizados.' };
        }
        const d = Math.abs(a.en - b.en);
        if (d > 1.7 || (a.metal !== b.metal && d >= 1.5)) {
            return { tipo: 'Iónico', dEN: d.toFixed(1), conduceAgua: true, conduceSolido: false, color: '#ff3b6b', desc: 'Transferencia completa de electrones del metal al no metal. Al disolverse en agua libera iones conductores.' };
        }
        if (d >= 0.5) {
            return { tipo: 'Covalente Polar', dEN: d.toFixed(1), conduceAgua: false, conduceSolido: false, color: '#a855f7', desc: 'Compartición desigual de electrones: el átomo más electronegativo atrae con más fuerza la nube electrónica (δ⁻ / δ⁺).' };
        }
        return { tipo: 'Covalente Apolar', dEN: d.toFixed(1), conduceAgua: false, conduceSolido: false, color: '#38bdf8', desc: 'Compartición equitativa de electrones entre no metales de electronegatividad muy similar.' };
    }

    const fase2 = {
        titulo: 'ElectroBond: Laboratorio de Enlaces y Conductividad',
        descripcion: 'Combina dos elementos, observa la transferencia o compartición de electrones en tiempo real y prueba si la solución acuosa enciende el bombillo.',
        render: function (stage) {
            const opts = EL_BOND.map((el, i) => `<option value="${i}">${el.sim} — ${el.nom} (EN: ${el.en} • ${el.metal ? 'Metal' : 'No metal'})</option>`).join('');
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 310px 1fr; gap:18px; align-items:start;">
                    <!-- Controles -->
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:14px;">
                        <div id="eb-reto-box" style="display:none; background:rgba(245,158,11,0.12); border:1px solid #f59e0b; border-radius:10px; padding:12px;">
                            <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:#f59e0b; font-weight:800; margin-bottom:6px;">
                                <span><i class="fa-solid fa-trophy"></i> RETO ELECTROBOND</span>
                                <span id="eb-streak">Racha: 0</span>
                            </div>
                            <p id="eb-mision" style="font-size:0.84rem; color:#fff; line-height:1.45; margin-bottom:8px;"></p>
                            <select id="eb-pred" style="width:100%; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); margin-bottom:8px;">
                                <option value="">Predice el tipo de enlace...</option>
                                <option value="Iónico">Iónico</option>
                                <option value="Covalente Polar">Covalente Polar</option>
                                <option value="Covalente Apolar">Covalente Apolar</option>
                                <option value="Metálico">Metálico</option>
                            </select>
                            <div style="display:flex; gap:8px;">
                                <button id="eb-check" class="ps-btn-primary" style="flex:1; padding:8px; font-size:0.82rem; justify-content:center;">Comprobar</button>
                                <button id="eb-next" style="padding:8px 12px; border-radius:8px; background:rgba(0,242,254,0.15); color:#00f2fe; border:1px solid #00f2fe; cursor:pointer; font-weight:700; font-size:0.8rem;">Nuevo</button>
                            </div>
                            <div id="eb-fb" class="ps-feedback-box" style="margin-top:8px; padding:10px; font-size:0.8rem;"></div>
                        </div>

                        <div id="eb-libre-ctrls" style="display:flex; flex-direction:column; gap:12px;">
                            <div>
                                <label style="font-size:0.8rem; color:#94a3b8; display:block; margin-bottom:5px;">Elemento A:</label>
                                <select id="eb-el-a" style="width:100%; padding:9px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(0,242,254,0.35);">${opts}</select>
                            </div>
                            <div>
                                <label style="font-size:0.8rem; color:#94a3b8; display:block; margin-bottom:5px;">Elemento B:</label>
                                <select id="eb-el-b" style="width:100%; padding:9px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(168,85,247,0.4);">${opts}</select>
                            </div>
                            <label style="display:flex; align-items:center; gap:10px; background:rgba(46,204,113,0.1); border:1px solid rgba(46,204,113,0.35); padding:10px 12px; border-radius:10px; cursor:pointer; font-size:0.86rem; font-weight:700;">
                                <input type="checkbox" id="eb-agua-switch" style="transform:scale(1.25); accent-color:#2ecc71;">
                                <span><i class="fa-solid fa-droplet" style="color:#38bdf8;"></i> Prueba de Conductividad en Agua</span>
                            </label>
                        </div>

                        <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px; font-size:0.84rem;">
                            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                                <span style="color:#94a3b8;">ΔEN Calculada:</span>
                                <strong id="eb-den" style="color:#00f2fe; font-family:'Fira Code',monospace;">2.1</strong>
                            </div>
                            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                                <span style="color:#94a3b8;">Enlace:</span>
                                <strong id="eb-tipo" style="color:#ff3b6b;">Iónico</strong>
                            </div>
                            <p id="eb-desc" style="color:#cbd5e1; font-size:0.78rem; line-height:1.45; margin-top:6px;"></p>
                        </div>
                    </div>

                    <!-- Visualización Canvas (Enlace + Circuito Eléctrico Virtual) -->
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                        <canvas id="eb-canvas" width="600" height="330" style="width:100%; height:330px; background:#060a14; border-radius:12px; display:block;"></canvas>
                    </div>
                </div>
            `;

            const selA = document.getElementById('eb-el-a');
            const selB = document.getElementById('eb-el-b');
            const swAgua = document.getElementById('eb-agua-switch');
            selA.value = '0';  // Na
            selB.value = '10'; // Cl

            const canvas = document.getElementById('eb-canvas');
            const ctx = canvas.getContext('2d');
            let t = 0, reto = null, racha = 0;

            function getPair() {
                if (reto && document.getElementById('eb-reto-box').style.display === 'block') return [reto.a, reto.b];
                return [EL_BOND[Number(selA.value)], EL_BOND[Number(selB.value)]];
            }

            function updateInfo() {
                const [a, b] = getPair();
                const info = clasificarEnlace(a, b);
                document.getElementById('eb-den').textContent = info.dEN;
                const tipoEl = document.getElementById('eb-tipo');
                tipoEl.textContent = (document.getElementById('eb-reto-box').style.display === 'block' && !reto?.revelado) ? '??? (Predice)' : info.tipo;
                tipoEl.style.color = info.color;
                document.getElementById('eb-desc').textContent = (document.getElementById('eb-reto-box').style.display === 'block' && !reto?.revelado) ? 'Analiza las electronegatividades y la prueba de conductividad.' : info.desc;
            }

            function draw() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const [a, b] = getPair();
                const info = clasificarEnlace(a, b);
                const enAgua = swAgua.checked;

                // Mitad izquierda: Cámara de Enlace Molecular
                const ax = 115, bx = 265, cy = 165;
                ctx.strokeStyle = 'rgba(255,255,255,0.08)';
                ctx.strokeRect(14, 14, 345, 302);
                ctx.fillStyle = '#94a3b8';
                ctx.font = 'bold 11px Poppins';
                ctx.textAlign = 'left';
                ctx.fillText('INTERACCIÓN DE ELECTRONES DE VALENCIA', 26, 34);

                // Átomo A
                ctx.beginPath(); ctx.arc(ax, cy, 46, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.fill();
                ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.stroke();
                ctx.fillStyle = '#fff'; ctx.font = 'bold 24px Poppins'; ctx.textAlign = 'center';
                ctx.fillText(a.sim, ax, cy + 8);
                ctx.font = '11px Poppins'; ctx.fillStyle = '#94a3b8';
                ctx.fillText(`EN = ${a.en}`, ax, cy + 68);

                // Átomo B
                ctx.beginPath(); ctx.arc(bx, cy, 46, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(168,85,247,0.18)'; ctx.fill();
                ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 2.5; ctx.stroke();
                ctx.fillStyle = '#fff'; ctx.font = 'bold 24px Poppins';
                ctx.fillText(b.sim, bx, cy + 8);
                ctx.font = '11px Poppins'; ctx.fillStyle = '#94a3b8';
                ctx.fillText(`EN = ${b.en}`, bx, cy + 68);

                // Animación del electrón según tipo de enlace
                if (info.tipo === 'Iónico') {
                    const dir = a.en < b.en ? 1 : -1;
                    const prog = (t % 120) / 120;
                    const ex = dir === 1 ? ax + 46 + prog * (bx - ax - 92) : bx - 46 - prog * (bx - ax - 92);
                    ctx.beginPath(); ctx.arc(ex, cy - 18, 7, 0, Math.PI * 2);
                    ctx.fillStyle = '#ff3b6b'; ctx.fill();
                    ctx.fillStyle = '#fda4af'; ctx.font = 'bold 12px Poppins';
                    ctx.fillText(dir === 1 ? 'e⁻ transferido →' : '← e⁻ transferido', (ax + bx) / 2, cy - 55);
                } else if (info.tipo === 'Metálico') {
                    for (let i = 0; i < 8; i++) {
                        const ex = 55 + ((t * 2 + i * 38) % 265);
                        const ey = 95 + Math.sin(t * 0.06 + i) * 65 + 45;
                        ctx.beginPath(); ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
                        ctx.fillStyle = '#f59e0b'; ctx.fill();
                    }
                    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 11px Poppins';
                    ctx.fillText('Mar de electrones libres', (ax + bx) / 2, cy - 68);
                } else {
                    // Covalente polar o apolar (electrón oscila entre ambos, sesgado al más EN si es polar)
                    const sesgo = info.tipo === 'Covalente Polar' ? (b.en > a.en ? 22 : -22) : 0;
                    const mid = (ax + bx) / 2 + sesgo;
                    const ex = mid + Math.cos(t * 0.08) * 26;
                    const ey = cy + Math.sin(t * 0.08) * 18;
                    ctx.beginPath(); ctx.arc(ex, ey, 6.5, 0, Math.PI * 2);
                    ctx.fillStyle = '#00f2fe'; ctx.fill();
                    ctx.fillStyle = '#bae6fd'; ctx.font = 'bold 11px Poppins';
                    ctx.fillText(info.tipo === 'Covalente Polar' ? 'Par compartido (desigual)' : 'Par compartido equitativo', (ax + bx) / 2, cy - 62);
                }

                // Mitad derecha: Circuito de Conductividad en Agua
                ctx.strokeStyle = 'rgba(255,255,255,0.08)';
                ctx.strokeRect(374, 14, 212, 302);
                ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 11px Poppins'; ctx.textAlign = 'center';
                ctx.fillText('CIRCUITO DE CONDUCTIVIDAD', 480, 34);

                const enciende = enAgua && info.conduceAgua;
                // Bombillo
                ctx.beginPath(); ctx.arc(480, 88, 22, 0, Math.PI * 2);
                ctx.fillStyle = enciende ? '#fde047' : 'rgba(148,163,184,0.15)';
                ctx.fill();
                ctx.strokeStyle = enciende ? '#facc15' : '#64748b'; ctx.lineWidth = 2.5; ctx.stroke();
                if (enciende) {
                    const g = ctx.createRadialGradient(480, 88, 6, 480, 88, 52);
                    g.addColorStop(0, 'rgba(250,204,21,0.55)'); g.addColorStop(1, 'rgba(250,204,21,0)');
                    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(480, 88, 52, 0, Math.PI * 2); ctx.fill();
                }

                // Cables y electrodos
                ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(458, 92); ctx.lineTo(445, 92); ctx.lineTo(445, 225); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(502, 92); ctx.lineTo(515, 92); ctx.lineTo(515, 225); ctx.stroke();

                // Vaso con agua
                ctx.strokeStyle = '#cbd5e1'; ctx.strokeRect(415, 165, 130, 110);
                if (enAgua) {
                    ctx.fillStyle = enciende ? 'rgba(56,189,248,0.28)' : 'rgba(56,189,248,0.14)';
                    ctx.fillRect(417, 190, 126, 83);
                    if (enciende) {
                        for (let i = 0; i < 6; i++) {
                            const ix = 435 + ((t + i * 25) % 90);
                            const iy = 205 + (i % 3) * 22;
                            ctx.fillStyle = i % 2 === 0 ? '#ff3b6b' : '#2ecc71';
                            ctx.font = 'bold 12px Poppins';
                            ctx.fillText(i % 2 === 0 ? '+' : '−', ix, iy);
                        }
                    }
                }
                ctx.fillStyle = enciende ? '#2ecc71' : '#94a3b8';
                ctx.font = 'bold 11px Poppins';
                ctx.fillText(enAgua ? (enciende ? '💡 ¡CONDUCE! (Iones libres)' : '⚫ NO conduce en agua') : 'Activa prueba de agua', 480, 298);

                t++;
                if (document.getElementById('eb-canvas')) requestAnimationFrame(draw);
            }

            function nuevoReto() {
                const i1 = Math.floor(Math.random() * EL_BOND.length);
                let i2 = Math.floor(Math.random() * EL_BOND.length);
                const a = EL_BOND[i1], b = EL_BOND[i2];
                const info = clasificarEnlace(a, b);
                reto = { a, b, info, revelado: false };
                swAgua.checked = true;
                document.getElementById('eb-mision').innerHTML =
                    `Pareja: <strong>${a.nom} (${a.sim}, EN=${a.en})</strong> + <strong>${b.nom} (${b.sim}, EN=${b.en})</strong>. Conductividad en agua: <strong>${info.conduceAgua ? 'SÍ enciende' : 'NO enciende'}</strong>. ¿Qué enlace forman?`;
                document.getElementById('eb-pred').value = '';
                document.getElementById('eb-fb').className = 'ps-feedback-box';
                updateInfo();
            }

            selA.onchange = updateInfo;
            selB.onchange = updateInfo;
            document.getElementById('eb-check').onclick = () => {
                if (!reto) return;
                const pred = document.getElementById('eb-pred').value;
                const fb = document.getElementById('eb-fb');
                if (!pred) { fb.className = 'ps-feedback-box show err'; fb.textContent = 'Elige un tipo de enlace.'; return; }
                reto.revelado = true;
                updateInfo();
                if (pred === reto.info.tipo) {
                    racha++;
                    document.getElementById('eb-streak').textContent = `Racha: ${racha}`;
                    fb.className = 'ps-feedback-box show ok';
                    fb.innerHTML = `✔ ¡Correcto! <strong>${reto.info.tipo}</strong> (ΔEN = ${reto.info.dEN}). ${reto.info.desc}`;
                } else {
                    racha = 0;
                    document.getElementById('eb-streak').textContent = `Racha: 0`;
                    fb.className = 'ps-feedback-box show err';
                    fb.innerHTML = `✘ Era <strong>${reto.info.tipo}</strong> (ΔEN = ${reto.info.dEN}). ${reto.info.desc}`;
                }
            };
            document.getElementById('eb-next').onclick = nuevoReto;

            updateInfo();
            draw();

            return {
                setMode: (mode) => {
                    document.getElementById('eb-reto-box').style.display = mode === 'reto' ? 'block' : 'none';
                    document.getElementById('eb-libre-ctrls').style.display = mode === 'libre' ? 'flex' : 'none';
                    if (mode === 'reto' && !reto) nuevoReto();
                    updateInfo();
                }
            };
        }
    };

    // =========================================================================
    // FASE 3 (20 PREGUNTAS) Y FASE 4 (20 PREGUNTAS) — BANCO ANTI-COPIA
    // =========================================================================
    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'En la tabla periódica, el Sodio (Na) está en el Grupo 1 y el Cloro (Cl) en el Grupo 17.', enunciado: '¿Qué tipo de enlace forman al combinarse Na y Cl?', opciones: ['Enlace iónico (metal + no metal con alta ΔEN).', 'Enlace covalente apolar.', 'Enlace metálico puro.', 'Puente de hidrógeno únicamente.'], correcta: 'A', explicacion: 'Na (metal alcalino) cede 1 e⁻ a Cl (halógeno), formando el compuesto iónico NaCl.' },
        { nivel: 1, competencia: 'uso', contexto: 'El gas oxígeno (O₂) está formado por dos átomos idénticos de oxígeno (EN = 3,5).', enunciado: '¿Cuál es el tipo de enlace presente en la molécula de O₂?', opciones: ['Covalente apolar (ΔEN = 0,0).', 'Iónico puro.', 'Covalente polar.', 'Metálico.'], correcta: 'A', explicacion: 'Al ser dos átomos idénticos de no metal, ΔEN = 0 y comparten electrones equitativamente (covalente apolar).' },

        { nivel: 2, competencia: 'explicacion', contexto: 'Los cables eléctricos domésticos se fabrican con cobre (Cu) recubierto de plástico (polímero covalente).', enunciado: '¿Por qué el cobre conduce electricidad en estado sólido mientras el plástico actúa como aislante?', opciones: ['Porque el enlace metálico del cobre posee electrones móviles libres, mientras los enlaces covalentes del plástico mantienen los electrones localizados.', 'Porque el cobre tiene mayor electronegatividad que el flúor.', 'Porque el plástico está compuesto de iones metálicos fijos.', 'Porque el cobre se funde al pasar corriente eléctrica.'], correcta: 'A', explicacion: 'El mar de electrones deslocalizados del enlace metálico permite el flujo eléctrico; en polímeros covalentes los electrones están fuertemente localizados.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Observa la fotografía de una solución acuosa encendiendo un bombillo:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m03_conductividad.jpg" alt="Prueba de conductividad"></figure>`, enunciado: 'Si el vaso contiene agua pura y se le añade una sustancia desconocida logrando encender el bombillo, ¿qué tipo de sustancia se agregó con mayor probabilidad?', opciones: ['Un compuesto iónico soluble (electrolito) como KCl o NaCl.', 'Azúcar de mesa (sacarosa, covalente molecular).', 'Aceite vegetal (covalente apolar insoluble).', 'Arena de cuarzo (SiO₂ insoluble).'], correcta: 'A', explicacion: 'Solo un electrolito que libere iones móviles en agua permite cerrar el circuito eléctrico y encender el bombillo.' },

        { nivel: 3, competencia: 'uso', contexto: 'La tabla muestra electronegatividades de cuatro elementos:', visualHtml: `<table><thead><tr><th>Elemento</th><th>Mg</th><th>H</th><th>C</th><th>O</th></tr></thead><tbody><tr><td><strong>EN</strong></td><td>1,2</td><td>2,1</td><td>2,5</td><td>3,5</td></tr></tbody></table>`, enunciado: 'Según la tabla, ¿cuál compuesto presenta enlace iónico y cuál covalente polar?', opciones: ['MgO es iónico (ΔEN = 2,3) y H₂O es covalente polar (ΔEN = 1,4).', 'CH₄ es iónico y MgO es covalente apolar.', 'H₂O es iónico y MgO es metálico.', 'Todos los compuestos formados son covalentes apolares.'], correcta: 'A', explicacion: 'MgO: |3,5 − 1,2| = 2,3 (>1,7, iónico). H₂O: |3,5 − 2,1| = 1,4 (covalente polar).' },
        { nivel: 3, competencia: 'uso', contexto: 'Cuatro elementos del Periodo 2 se ordenan por Z creciente: Li (3), C (6), N (7), F (9).', enunciado: '¿Cuál de estos cuatro elementos tiene la MAYOR electronegatividad y cuál el MAYOR radio atómico?', opciones: ['Mayor EN: Flúor (F); Mayor radio atómico: Litio (Li).', 'Mayor EN: Litio (Li); Mayor radio atómico: Flúor (F).', 'Mayor EN: Carbono (C); Mayor radio: Nitrógeno (N).', 'Todos tienen igual radio porque están en el Periodo 2.'], correcta: 'A', explicacion: 'En un mismo periodo, EN aumenta hacia la derecha (máxima en F) y el radio atómico aumenta hacia la izquierda (máximo en Li).' },

        { nivel: 4, competencia: 'indagacion', contexto: 'Un estudiante disuelve por separado 5 g de sal (NaCl) y 5 g de azúcar (C₁₂H₂₂O₁₁) en 100 mL de agua destilada y mide la conductividad eléctrica:', visualHtml: `<table><thead><tr><th>Muestra</th><th>Solubilidad en agua</th><th>Conductividad (µS/cm)</th></tr></thead><tbody><tr><td>Agua destilada</td><td>—</td><td>2</td></tr><tr><td>Agua + Azúcar</td><td>Alta</td><td>3</td></tr><tr><td>Agua + Sal</td><td>Alta</td><td>12.500</td></tr></tbody></table>`, enunciado: '¿Qué conclusión científica se deduce directamente de la tabla?', opciones: [
            'Que una sustancia se disuelva en agua NO garantiza que conduzca electricidad; solo lo hace si se disocia en iones (como la sal).',
            'El azúcar no se disuelve en agua y por eso no conduce.',
            'El agua destilada es el principal responsable de la conductividad de 12.500 µS/cm.',
            'Toda sustancia soluble en agua posee enlace iónico.'
        ], correcta: 'A', explicacion: 'Tanto azúcar como sal son solubles, pero el azúcar se disuelve como moléculas neutras (no conduce) mientras la sal se disocia en iones Na⁺ y Cl⁻.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se tienen los puntos de fusión de cuatro sustancias puras:', visualHtml: `<table><thead><tr><th>Sustancia</th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody><tr><td><strong>Tf (°C)</strong></td><td>-182</td><td>0</td><td>801</td><td>2.852</td></tr></tbody></table>`, enunciado: 'Sabiendo que las fuerzas electrostáticas en redes iónicas son muy fuertes, ¿cuáles sustancias corresponden con mayor probabilidad a compuestos iónicos?', opciones: ['C y D (801 °C y 2.852 °C).', 'A y B (−182 °C y 0 °C).', 'Solo A.', 'Solo B y C.'], correcta: 'A', explicacion: 'Los compuestos iónicos (como NaCl = 801 °C y MgO = 2.852 °C) requieren altísima energía térmica para romper su red cristalina.' },

        { nivel: 5, competencia: 'explicacion', contexto: 'El agua (H₂O) es líquida a 25 °C (Te = 100 °C), mientras el sulfuro de hidrógeno (H₂S), de mayor masa molar, es un gas a 25 °C (Te = -60 °C).', enunciado: '¿Por qué el agua tiene un punto de ebullición tan alto en comparación con el H₂S?', opciones: [
            'Porque la alta electronegatividad del oxígeno permite formar fuertes puentes de hidrógeno entre moléculas de agua.',
            'Porque el agua tiene enlace iónico entre H y O.',
            'Porque el azufre es más electronegativo que el oxígeno.',
            'Porque el agua tiene mayor masa molar que el H₂S.'
        ], correcta: 'A', explicacion: 'El enlace O–H es muy polar y forma puentes de hidrógeno intermoleculares que exigen mucha energía para vaporizar el agua.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'El aceite vegetal (moléculas apolares) no se mezcla con el agua (moléculas polares), pero sí se disuelve fácilmente en hexano (apolar).', enunciado: '¿Qué principio químico explica esta diferencia de solubilidad?', opciones: [
            '"Lo semejante disuelve a lo semejante": las moléculas polares interactúan fuertemente entre sí y excluyen a las apolares, que solo se mezclan bien con solventes apolares.',
            'El aceite tiene enlace metálico que repele el agua.',
            'El agua descompone químicamente al hexano.',
            'El aceite tiene mayor densidad que el agua y por eso no se mezcla.'
        ], correcta: 'A', explicacion: 'La polaridad del enlace determina las interacciones intermoleculares: polar con polar y apolar con apolar.' },

        { nivel: 6, competencia: 'indagacion', contexto: 'La tabla muestra propiedades de dos elementos desconocidos pertenecientes al mismo grupo de la tabla periódica:', visualHtml: `<table><thead><tr><th>Elemento</th><th>Periodo</th><th>Radio atómico (pm)</th><th>Energía de ionización (kJ/mol)</th></tr></thead><tbody><tr><td>Q</td><td>2</td><td>152</td><td>520</td></tr><tr><td>R</td><td>4</td><td>227</td><td>419</td></tr></tbody></table>`, enunciado: '¿Por qué la energía de ionización de R es menor que la de Q?', opciones: [
            'Porque R tiene más capas electrónicas (mayor radio), haciendo que su electrón de valencia esté más lejos del núcleo y sea más fácil de arrancar.',
            'Porque R tiene menos protones que Q.',
            'Porque R es un gas noble del periodo 4.',
            'Porque los átomos más grandes atraen con mayor fuerza a sus electrones externos.'
        ], correcta: 'A', explicacion: 'Al bajar en un grupo aumenta el número de niveles y el apantallamiento, reduciendo la atracción sobre el electrón externo y disminuyendo la energía de ionización.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un químico sintetiza el compuesto XF₂ donde X es un metal del Grupo 2 y F es Flúor (Grupo 17).', enunciado: '¿Por qué la fórmula requiere DOS átomos de Flúor por cada átomo de X?', opciones: [
            'Porque X pierde 2 electrones (X²⁺) y cada átomo de Flúor solo puede aceptar 1 electrón (F⁻) para completar su octeto, manteniendo neutralidad eléctrica.',
            'Porque el flúor necesita perder 2 electrones para estabilizarse.',
            'Porque X es un gas noble con valencia 2.',
            'Porque siempre se combinan 2 átomos de cualquier no metal.'
        ], correcta: 'A', explicacion: 'X²⁺ + 2 F⁻ → XF₂: la suma de cargas (+2) + 2(−1) = 0.' },

        { nivel: 7, competencia: 'uso', contexto: 'Un elemento E del Grupo 16 se combina con un metal M del Grupo 1.', enunciado: '¿Cuál será la fórmula química más probable del compuesto iónico formado?', opciones: ['M₂E', 'ME₂', 'ME', 'M₂E₃'], correcta: 'A', explicacion: 'M (Grupo 1) forma M⁺; E (Grupo 16) gana 2 e⁻ formando E²⁻. Para equilibrar cargas se requieren 2 M⁺ por cada E²⁻ → M₂E.' },
        { nivel: 7, competencia: 'uso', contexto: 'La molécula de dióxido de carbono (O=C=O) tiene enlaces C=O polares (ΔEN = 1,0), pero su geometría es lineal y simétrica.', enunciado: '¿Por qué el CO₂ resulta ser una molécula globalmente APOLAR a pesar de tener enlaces polares?', opciones: [
            'Porque los dos dipolos de enlace tienen igual magnitud y direcciones opuestas (180°), cancelándose vectorialmente entre sí.',
            'Porque el carbono y el oxígeno tienen exactamente la misma electronegatividad.',
            'Porque los enlaces dobles nunca pueden ser polares.',
            'Porque el CO₂ es un compuesto iónico en estado gaseoso.'
        ], correcta: 'A', explicacion: 'La simetría lineal (O←C→O) hace que el momento dipolar neto sea cero.' },

        { nivel: 8, competencia: 'explicacion', contexto: 'Los cristales de NaCl son muy duros pero quebradizos: si se golpean con un martillo se fracturan en láminas planas, mientras un trozo de cobre se aplana sin romperse (es maleable).', enunciado: '¿Qué diferencia estructural explica que el cristal iónico se quiebre y el metal se deforme sin romperse?', opciones: [
            'Al golpear el cristal iónico se desplazan filas de iones enfrentando cargas iguales (+ con +, − con −) que se repelen y fracturan el cristal; en el metal el mar de electrones mantiene unidos los cationes al deslizarse.',
            'El cobre no tiene enlaces químicos entre sus átomos.',
            'La sal de cocina es blanda porque tiene enlaces covalentes débiles.',
            'El martillo convierte el cobre en líquido temporalmente.'
        ], correcta: 'A', explicacion: 'El desplazamiento de planos en un cristal iónico genera repulsión electrostática brusca (fragilidad); en metales, los electrones deslocalizados amortiguan el desplazamiento (maleabilidad).' },
        { nivel: 8, competencia: 'explicacion', contexto: 'El cloruro de hidrógeno puro (HCl gaseoso) es covalente polar y no conduce electricidad, pero al burbujearse en agua forma ácido clorhídrico que sí conduce fuertemente.', enunciado: '¿Por qué el HCl gaseoso no conduce pero su solución acuosa sí?', opciones: [
            'Porque en agua el HCl se ioniza completamente en H₃O⁺ y Cl⁻, generando iones móviles en la solución.',
            'Porque el agua transforma el HCl en un metal líquido.',
            'Porque en gas las moléculas de HCl no contienen cloro.',
            'Porque el agua pura siempre conduce igual con cualquier gas.'
        ], correcta: 'A', explicacion: 'Los ácidos fuertes covalentes polares se ionizan al interactuar con el agua, produciendo electrolitos fuertes.' },

        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante compara la solubilidad en agua y en hexano de tres sustancias (P, Q, R):', visualHtml: `<table><thead><tr><th>Sustancia</th><th>En agua (polar)</th><th>En hexano (apolar)</th><th>Conductividad en agua</th></tr></thead><tbody><tr><td>P</td><td>Soluble</td><td>Insoluble</td><td>Alta</td></tr><tr><td>Q</td><td>Soluble</td><td>Insoluble</td><td>Nula</td></tr><tr><td>R</td><td>Insoluble</td><td>Soluble</td><td>Nula</td></tr></tbody></table>`, enunciado: '¿Cuál clasificación concuerda con toda la evidencia de la tabla?', opciones: [
            'P: iónica; Q: covalente polar (ej. glucosa); R: covalente apolar (ej. cera/aceite).',
            'P: covalente apolar; Q: iónica; R: metálica.',
            'P: metálica; Q: apolar; R: iónica.',
            'Todas son sustancias iónicas.'
        ], correcta: 'A', explicacion: 'P es polar/iónica y conduce (iónica); Q es polar pero no se disocia en iones (covalente polar); R solo se disuelve en hexano apolar (covalente apolar).' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se gráfica la primera energía de ionización frente al número atómico Z del 1 al 10:', visualHtml: `<svg viewBox="0 0 460 155" width="100%" style="max-height:155px; display:block; margin:auto;"><line x1="45" y1="130" x2="430" y2="130" stroke="#64748b" stroke-width="2"/><line x1="45" y1="15" x2="45" y2="130" stroke="#64748b" stroke-width="2"/><polyline points="75,65 110,20 145,105 180,82 215,88 250,72 285,55 320,62 355,42 395,28" fill="none" stroke="#00f2fe" stroke-width="2.5"/><circle cx="110" cy="20" r="4.5" fill="#2ecc71"/><text x="110" y="13" text-anchor="middle" fill="#2ecc71" font-size="10" font-weight="700">He (Z=2)</text><circle cx="145" cy="105" r="4.5" fill="#ff3b6b"/><text x="145" y="122" text-anchor="middle" fill="#fda4af" font-size="10" font-weight="700">Li (Z=3)</text><circle cx="395" cy="28" r="4.5" fill="#2ecc71"/><text x="395" y="20" text-anchor="middle" fill="#2ecc71" font-size="10" font-weight="700">Ne (Z=10)</text></svg>`, enunciado: '¿Por qué ocurre una caída tan drástica de energía de ionización al pasar de He (Z=2) a Li (Z=3)?', opciones: [
            'Porque el tercer electrón del Litio inicia un nuevo nivel de energía (2s¹) más alejado del núcleo y apantallado por la capa interna 1s².',
            'Porque el Litio tiene menos protones que el Helio.',
            'Porque el Helio es un metal alcalino reactivo.',
            'Porque la energía de ionización siempre disminuye al aumentar Z.'
        ], correcta: 'A', explicacion: 'Al abrir una nueva capa externa (n=2), el electrón 2s¹ está lejos y apantallado, requiriendo mucha menos energía para removerlo.' },

        { nivel: 10, competencia: 'indagacion', contexto: 'Un laboratorio quiere demostrar experimentalmente que un compuesto cristalino blanco es iónico y no covalente polar (como la sacarosa). Dispone de agua destilada, un circuito con bombillo, un mechero y un termómetro.', enunciado: '¿Cuál diseño experimental permite distinguir ambos tipos de enlace de forma concluyente y controlada?', opciones: [
            'Disolver igual masa de cada sólido en igual volumen de agua destilada a 25 °C y medir si enciende el bombillo del circuito; el iónico encenderá el bombillo y el covalente no.',
            'Observar el color y tamaño de los cristales a simple vista.',
            'Pesar 10 g de cada sólido en la balanza analítica.',
            'Mezclar ambos sólidos en el mismo vaso con agua y ver si se disuelven.'
        ], correcta: 'A', explicacion: 'La prueba de conductividad en solución acuosa controlada (misma masa, mismo volumen de agua destilada) diferencia directamente electrolitos iónicos de moléculas covalentes.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un estudiante predice que "entre mayor sea la diferencia de electronegatividad entre dos átomos, menor será el punto de fusión del compuesto formado". Se le entrega la tabla:', visualHtml: `<table><thead><tr><th>Compuesto</th><th>ΔEN</th><th>Punto de fusión (°C)</th></tr></thead><tbody><tr><td>CH₄</td><td>0,4</td><td>-182</td></tr><tr><td>HCl</td><td>0,9</td><td>-114</td></tr><tr><td>NaCl</td><td>2,1</td><td>801</td></tr><tr><td>MgO</td><td>2,3</td><td>2.852</td></tr></tbody></table>`, enunciado: '¿Qué demuestra la tabla respecto a la predicción del estudiante?', opciones: [
            'La tabla REFUTA la predicción: a mayor ΔEN aumenta el carácter iónico y las fuerzas electrostáticas, elevando fuertemente el punto de fusión.',
            'La tabla confirma la predicción porque el CH₄ tiene el mayor punto de fusión.',
            'La tabla no guarda relación entre ΔEN y punto de fusión.',
            'La tabla prueba que el MgO es un gas a temperatura ambiente.'
        ], correcta: 'A', explicacion: 'Al crecer ΔEN de 0,4 a 2,3, el punto de fusión sube de −182 °C a 2.852 °C, exactamente lo opuesto a la predicción.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El potasio (K) pertenece al Grupo 1 y el yodo (I) al Grupo 17 de la tabla periódica.', enunciado: '¿Qué tipo de compuesto se forma entre K e I?', opciones: ['Compuesto iónico (KI).', 'Compuesto covalente apolar.', 'Aleación metálica.', 'Gas noble monoatómico.'], correcta: 'A', explicacion: 'Metal del Grupo 1 + no metal del Grupo 17 forman enlace iónico (KI).' },
        { nivel: 1, competencia: 'uso', contexto: 'La molécula de nitrógeno atmosférico (N₂) está formada por dos átomos iguales de nitrógeno.', enunciado: '¿Qué enlace une a los dos átomos de nitrógeno en N₂?', opciones: ['Enlace covalente apolar (triple enlace).', 'Enlace iónico.', 'Enlace metálico.', 'Enlace covalente polar.'], correcta: 'A', explicacion: 'Dos átomos idénticos de no metal tienen ΔEN = 0 → covalente apolar.' },

        { nivel: 2, competencia: 'explicacion', contexto: 'El cloruro de calcio (CaCl₂) se usa para derretir hielo en carreteras y es muy soluble en agua.', enunciado: '¿Por qué una solución acuosa de CaCl₂ conduce bien la corriente eléctrica?', opciones: ['Porque al disolverse se disocia en iones Ca²⁺ y Cl⁻ libres que transportan carga.', 'Porque el agua convierte el calcio en alambre sólido.', 'Porque el CaCl₂ es un líquido covalente apolar.', 'Porque los neutrones del cloro viajan por el cable.'], correcta: 'A', explicacion: 'CaCl₂ es iónico; en agua libera iones móviles Ca²⁺ y 2 Cl⁻.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'El aluminio es ampliamente usado en líneas de transmisión eléctrica de alta tensión.', enunciado: '¿Qué característica del enlace metálico permite que el aluminio sea dúctil y buen conductor?', opciones: ['Sus electrones de valencia deslocalizados se mueven libremente por toda la red metálica.', 'Sus átomos forman moléculas individuales aisladas.', 'Posee la mayor electronegatividad de la tabla periódica.', 'Está formado por aniones y cationes fijos que no se deslizan.'], correcta: 'A', explicacion: 'El mar de electrones móviles del enlace metálico confiere conductividad, ductilidad y maleabilidad.' },

        { nivel: 3, competencia: 'uso', contexto: 'Dadas las electronegatividades: Ca = 1,0; S = 2,5; H = 2,1; F = 4,0:', visualHtml: `<table><thead><tr><th>Elemento</th><th>Ca</th><th>H</th><th>S</th><th>F</th></tr></thead><tbody><tr><td><strong>EN</strong></td><td>1,0</td><td>2,1</td><td>2,5</td><td>4,0</td></tr></tbody></table>`, enunciado: '¿Cuál enlace presenta MAYOR carácter iónico (mayor ΔEN)?', opciones: ['Ca–F (ΔEN = 3,0).', 'H–F (ΔEN = 1,9).', 'H–S (ΔEN = 0,4).', 'Ca–S (ΔEN = 1,5).'], correcta: 'A', explicacion: 'Ca–F tiene la mayor diferencia de electronegatividad: |4,0 − 1,0| = 3,0.' },
        { nivel: 3, competencia: 'uso', contexto: 'En el Grupo 17 (Halógenos) se ubican de arriba hacia abajo: F, Cl, Br, I.', enunciado: '¿Cuál de estos cuatro halógenos tiene el MENOR radio atómico y la MAYOR electronegatividad?', opciones: ['Flúor (F).', 'Yodo (I).', 'Bromo (Br).', 'Cloro (Cl).'], correcta: 'A', explicacion: 'Al subir en un grupo disminuye el número de capas (menor radio) y aumenta la electronegatividad (máxima en F).' },

        { nivel: 4, competencia: 'indagacion', contexto: 'Observa la prueba de conductividad en laboratorio:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m03_conductividad.jpg" alt="Circuito con solución conductora"></figure>`, enunciado: 'Si reemplazamos la solución del vaso por etanol puro (C₂H₅OH, enlace covalente), ¿qué sucederá con el bombillo?', opciones: ['El bombillo permanecerá apagado porque el etanol es molecular y no genera iones libres.', 'El bombillo brillará el doble porque el etanol es inflamable.', 'El bombillo parpadeará porque el etanol es metálico.', 'El bombillo se fundirá por exceso de cationes.'], correcta: 'A', explicacion: 'El etanol es covalente molecular y no se disocia en iones; por tanto no conduce electricidad.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'La tabla muestra el comportamiento de tres líquidos frente a una varilla cargada eléctricamente (que atrae chorros de líquidos polares):', visualHtml: `<table><thead><tr><th>Líquido</th><th>Desviación del chorro</th></tr></thead><tbody><tr><td>Líquido 1 (H₂O)</td><td>Fuerte desviación</td></tr><tr><td>Líquido 2 (Acetona)</td><td>Desviación moderada</td></tr><tr><td>Líquido 3 (Hexano)</td><td>Ninguna desviación</td></tr></tbody></table>`, enunciado: '¿Qué propiedad molecular se evidencia directamente en este experimento?', opciones: ['Líquido 1 y 2 son polares (tienen dipolo eléctrico), mientras el Líquido 3 es apolar.', 'El Líquido 3 es un compuesto iónico.', 'El agua no tiene enlaces covalentes.', 'El hexano tiene mayor polaridad que el agua.'], correcta: 'A', explicacion: 'Un campo eléctrico desvía chorros de moléculas con momento dipolar neto (polares) y no desvía moléculas apolares.' },

        { nivel: 5, competencia: 'explicacion', contexto: 'El diamante y el grafito están hechos exclusivamente de átomos de carbono unidos por enlaces covalentes, pero el diamante es aislante y durísimo mientras el grafito es blando y conduce electricidad.', enunciado: '¿Por qué dos formas del mismo elemento tienen propiedades tan distintas?', opciones: ['Porque difieren en el arreglo tridimensional de sus enlaces covalentes: el diamante forma una red 3D rígida sin electrones libres y el grafito forma láminas con electrones deslocalizados.', 'Porque el grafito contiene hierro mezclado y el diamante contiene vidrio.', 'Porque los átomos de carbono del diamante tienen más protones.', 'Porque el diamante tiene enlace iónico.'], correcta: 'A', explicacion: 'Son alótropos: la estructura de enlace (tetraédrica 3D vs. láminas hexagonales con e⁻ π móviles) determina sus propiedades físicas.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'El amoníaco (NH₃) es muy soluble en agua, mientras el metano (CH₄) es prácticamente insoluble en agua.', enunciado: '¿Cuál es la razón molecular de esta diferencia?', opciones: ['El NH₃ es polar y forma puentes de hidrógeno con el agua, mientras el CH₄ es simétrico y apolar.', 'El CH₄ es un compuesto iónico insoluble.', 'El NH₃ tiene mayor masa molar que el agua.', 'El metano es un metal gaseoso.'], correcta: 'A', explicacion: 'La polaridad y capacidad de formar puentes de hidrógeno del NH₃ lo hacen altamente afín al agua.' },

        { nivel: 6, competencia: 'indagacion', contexto: 'Un elemento X está en el Grupo 13 (3 e⁻ de valencia) y un elemento Y en el Grupo 16 (6 e⁻ de valencia).', visualHtml: `<table><thead><tr><th>Elemento</th><th>Grupo</th><th>Ion esperado</th></tr></thead><tbody><tr><td>X</td><td>13</td><td>X³⁺</td></tr><tr><td>Y</td><td>16</td><td>Y²⁻</td></tr></tbody></table>`, enunciado: '¿Cuál es la fórmula empírica eléctricamente neutra del compuesto iónico entre X e Y?', opciones: ['X₂Y₃', 'X₃Y₂', 'XY', 'XY₃'], correcta: 'A', explicacion: '2(X³⁺) = +6 y 3(Y²⁻) = −6 → carga neta 0 → X₂Y₃ (ej. Al₂O₃).' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un estudiante analiza el radio iónico de dos especies del mismo periodo: Cl (neutro) y Cl⁻ (anión).', enunciado: '¿Por qué el anión Cl⁻ tiene un radio mayor que el átomo neutro de Cl?', opciones: ['Porque al ganar 1 electrón aumenta la repulsión electrón-electrón en la misma capa externa sin aumentar la carga positiva del núcleo.', 'Porque al volverse anión gana una nueva capa de protones.', 'Porque el Cl⁻ pierde protones y se expande.', 'Porque los aniones siempre tienen menor masa.'], correcta: 'A', explicacion: 'Más electrones con los mismos 17 protones incrementan la repulsión interelectrónica, expandiendo el radio.' },

        { nivel: 7, competencia: 'uso', contexto: 'Se tienen tres sustancias: NaF (iónico), H₂O (covalente polar) y N₂ (covalente apolar).', enunciado: '¿Cuál es el orden correcto de MENOR a MAYOR punto de ebullición?', opciones: ['N₂ < H₂O < NaF', 'NaF < H₂O < N₂', 'H₂O < N₂ < NaF', 'N₂ < NaF < H₂O'], correcta: 'A', explicacion: 'Fuerzas de dispersión débiles en N₂ (−196 °C) < puentes de hidrógeno en H₂O (100 °C) < atracción iónica fuerte en NaF (1.695 °C).' },
        { nivel: 7, competencia: 'uso', contexto: 'El cloruro de sodio (NaCl) fundido (líquido a 850 °C) se somete a una prueba de conductividad eléctrica sin agua.', enunciado: '¿Conducirá electricidad el NaCl fundido?', opciones: ['Sí, porque al fundirse la red cristalina se rompe y los iones Na⁺ y Cl⁻ pueden moverse libremente.', 'No, porque sin agua nunca existen iones.', 'No, porque el calor destruye la carga eléctrica de los iones.', 'Sí, pero solo porque se transforma en sodio metálico puro.'], correcta: 'A', explicacion: 'Tanto fundidos como disueltos en agua, los compuestos iónicos tienen iones móviles que conducen corriente.' },

        { nivel: 8, competencia: 'explicacion', contexto: 'Los gases nobles (Grupo 18: He, Ne, Ar) existen en la naturaleza como átomos individuales y rara vez forman compuestos químicos.', enunciado: '¿Qué característica de su estructura electrónica explica su bajísima reactividad?', opciones: ['Tienen su nivel de valencia completamente lleno (dueto en He, octeto en los demás), lo que les da altísima estabilidad y energía de ionización.', 'No poseen protones en su núcleo.', 'Son metales con electronegatividad igual a 4,0.', 'Solo existen en estado sólido a temperatura ambiente.'], correcta: 'A', explicacion: 'Una capa de valencia completa hace energéticamente desfavorable ganar, perder o compartir electrones.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Al comparar los metales alcalinos Li, Na y K al contacto con agua, el Potasio (K) reacciona mucho más violentamente que el Litio (Li).', enunciado: '¿Qué tendencia periódica explica la mayor reactividad del Potasio?', opciones: ['El Potasio tiene mayor radio atómico y menor energía de ionización, por lo que cede su electrón de valencia con mucha mayor facilidad.', 'El Potasio tiene mayor electronegatividad que el Litio.', 'El Litio tiene más capas electrónicas que el Potasio.', 'El Potasio es un no metal del Grupo 1.'], correcta: 'A', explicacion: 'A menor energía de ionización en metales, más fácil es oxidarse (perder e⁻) y más vigorosa es la reacción.' },

        { nivel: 9, competencia: 'indagacion', contexto: 'Un investigador mide la temperatura de fusión de tres haluros de sodio:', visualHtml: `<table><thead><tr><th>Compuesto</th><th>NaF</th><th>NaCl</th><th>NaI</th></tr></thead><tbody><tr><td><strong>Radio del anión (pm)</strong></td><td>133</td><td>181</td><td>220</td></tr><tr><td><strong>Punto de fusión (°C)</strong></td><td>993</td><td>801</td><td>661</td></tr></tbody></table>`, enunciado: '¿Qué relación se observa en la tabla entre el tamaño del anión y la fuerza de la red iónica?', opciones: ['Al aumentar el radio del anión, aumenta la distancia entre cargas opuestas, debilitando la atracción electrostática y disminuyendo el punto de fusión.', 'A mayor tamaño del anión, más fuerte es el enlace iónico.', 'El punto de fusión no depende del tamaño de los iones.', 'NaI es un gas covalente a temperatura ambiente.'], correcta: 'A', explicacion: 'Por la ley de Coulomb, la energía reticular es inversamente proporcional a la distancia entre iones.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se tienen 4 elementos ubicados en un fragmento de la tabla periódica (W arriba-izquierda, X arriba-derecha, Y abajo-izquierda, Z abajo-derecha).', visualHtml: `<table><thead><tr><th>—</th><th>Grupo 2</th><th>Grupo 16</th></tr></thead><tbody><tr><td><strong>Periodo 2</strong></td><td>W</td><td>X</td></tr><tr><td><strong>Periodo 4</strong></td><td>Y</td><td>Z</td></tr></tbody></table>`, enunciado: '¿Qué pareja formará el enlace con MAYOR carácter iónico?', opciones: ['Y y X (el metal más grande y menos electronegativo con el no metal más pequeño y más electronegativo).', 'W y Z.', 'X y Z.', 'W y Y.'], correcta: 'A', explicacion: 'Y (abajo-izq) tiene la menor EN y X (arriba-der) la mayor EN → máxima ΔEN.' },

        { nivel: 10, competencia: 'indagacion', contexto: 'En una práctica se prueba si una muestra desconocida es grafito (covalente conductor), hierro (metálico) o NaCl (iónico). Se realizan dos pruebas:', visualHtml: `<table><thead><tr><th>Prueba</th><th>Resultado Muestra M</th></tr></thead><tbody><tr><td>Conductividad en sólido</td><td>Conduce</td></tr><tr><td>Prueba de martillo (maleabilidad)</td><td>Se quiebra en polvo oscuro</td></tr></tbody></table>`, enunciado: '¿A cuál de las tres sustancias corresponde la Muestra M según ambas pruebas?', opciones: ['Grafito, porque conduce electricidad en sólido pero es quebradizo (no maleable como el hierro ni aislante sólido como el NaCl).', 'Hierro metálico, porque conduce en sólido.', 'NaCl, porque se quiebra al golpearlo.', 'No es posible distinguirlo con esas dos pruebas.'], correcta: 'A', explicacion: 'Combinando las dos pruebas: NaCl queda descartado porque no conduce en sólido; el hierro queda descartado porque es maleable y no se pulveriza.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un estudiante afirma que "todos los compuestos formados entre un no metal y otro no metal son insolubles en agua".', enunciado: '¿Cuál contraejemplo experimental refuta directamente esa afirmación?', opciones: ['El etanol (C₂H₅OH) o la glucosa (C₆H₁₂O₆), que están formados solo por no metales (C, H, O) pero son altamente solubles en agua por ser polares.', 'El cloruro de sodio (NaCl), que se disuelve en agua.', 'El aceite vegetal, que flota sobre el agua.', 'El hierro metálico, que no se disuelve en agua.'], correcta: 'A', explicacion: 'Los compuestos covalentes polares (como etanol, azúcar o amoníaco) están formados únicamente por no metales y son muy solubles en agua.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 3, { fase1, fase2, fase3, fase4 });
    }
})();

