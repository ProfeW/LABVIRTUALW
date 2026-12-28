/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 04:
   SUSTANCIAS PURAS, MEZCLAS Y MÉTODOS DE SEPARACIÓN
   - Fase 1: Teoría + Montajes SVG + Imagen Destilación + 3 Ejemplos + 3 Modelo
   - Fase 2: Simulador Cyber-Lab "SeparaTech: Planta de Purificación" (Libre + Reto Infinito)
   - Fase 3: Banco 20 preguntas Práctica (2 variantes por nivel 1-10)
   - Fase 4: Banco 20 preguntas Evaluación Formal inéditas (2 variantes por nivel 1-10)
   ========================================================================== */

(function () {
    const SVG_MONTAJES_SEPARACION = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-filter"></i> MONTAJES CLÁSICOS DE SEPARACIÓN EVALUADOS EN EL ICFES
        </div>
        <svg viewBox="0 0 850 220" width="100%" style="max-height:220px; display:block;">
            <!-- 1. FILTRACIÓN -->
            <g transform="translate(20,10)">
                <rect x="0" y="0" width="250" height="198" rx="12" fill="rgba(56,189,248,0.08)" stroke="#38bdf8"/>
                <text x="125" y="24" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">1. FILTRACIÓN</text>
                <polygon points="85,48 165,48 133,100 117,100" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                <line x1="96" y1="66" x2="154" y2="66" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4,2"/>
                <circle cx="115" cy="59" r="3.5" fill="#f59e0b"/><circle cx="132" cy="58" r="3.5" fill="#f59e0b"/>
                <line x1="125" y1="100" x2="125" y2="148" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,3"/>
                <rect x="92" y="128" width="66" height="44" rx="4" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                <rect x="94" y="146" width="62" height="24" fill="rgba(56,189,248,0.4)"/>
                <text x="125" y="188" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Sólido INSOLUBLE + Líquido</text>
            </g>

            <!-- 2. DECANTACIÓN -->
            <g transform="translate(300,10)">
                <rect x="0" y="0" width="250" height="198" rx="12" fill="rgba(168,85,247,0.08)" stroke="#a855f7"/>
                <text x="125" y="24" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="800">2. EMBUDO DECANTACIÓN</text>
                <polygon points="90,42 160,42 132,124 118,124" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                <polygon points="96,55 154,55 147,82 103,82" fill="rgba(245,158,11,0.55)"/>
                <polygon points="103,82 147,82 132,122 118,122" fill="rgba(56,189,248,0.55)"/>
                <rect x="115" y="126" width="20" height="7" fill="#ff3b6b"/>
                <rect x="95" y="145" width="60" height="28" rx="3" fill="none" stroke="#cbd5e1" stroke-width="1.8"/>
                <text x="195" y="72" fill="#f59e0b" font-size="10">Menos denso</text>
                <text x="195" y="106" fill="#38bdf8" font-size="10">Más denso</text>
                <text x="125" y="188" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Líquidos INMISCIBLES (≠ densidad)</text>
            </g>

            <!-- 3. DESTILACIÓN -->
            <g transform="translate(580,10)">
                <rect x="0" y="0" width="250" height="198" rx="12" fill="rgba(46,204,113,0.08)" stroke="#2ecc71"/>
                <text x="125" y="24" text-anchor="middle" fill="#2ecc71" font-size="13" font-weight="800">3. DESTILACIÓN</text>
                <circle cx="65" cy="128" r="28" fill="rgba(168,85,247,0.35)" stroke="#cbd5e1" stroke-width="2"/>
                <line x1="65" y1="100" x2="65" y2="68" stroke="#cbd5e1" stroke-width="4"/>
                <line x1="65" y1="74" x2="185" y2="112" stroke="#00f2fe" stroke-width="6" stroke-opacity="0.5"/>
                <line x1="65" y1="74" x2="185" y2="112" stroke="#cbd5e1" stroke-width="2"/>
                <polygon points="175,165 215,165 203,124 187,124" fill="rgba(0,242,254,0.35)" stroke="#cbd5e1" stroke-width="2"/>
                <text x="65" y="170" text-anchor="middle" fill="#ff3b6b" font-size="10">🔥 Calor</text>
                <text x="130" y="78" text-anchor="middle" fill="#00f2fe" font-size="10">Condensador</text>
                <text x="125" y="188" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Líquidos MISCIBLES (≠ P. Ebullición)</text>
            </g>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: [
            'Sustancias Puras (Elementos y Compuestos)',
            'Mezclas Homogéneas vs. Heterogéneas',
            'Filtración, Imantación y Decantación',
            'Destilación Simple y Fraccionada',
            'Evaporación y Cromatografía'
        ],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-cubes"></i> 1. Clasificación de la Materia</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-gem" style="color:#38bdf8;"></i> Sustancias Puras</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Elementos:</strong> un solo tipo de átomo (Fe, O₂, Au). No se descomponen en sustancias más simples.</li>
                        <li><strong>Compuestos:</strong> dos o más elementos unidos químicamente en proporción fija (H₂O, NaCl, CO₂). Solo se separan por <em>métodos químicos</em> (ej. electrólisis).</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-blender" style="color:#a855f7;"></i> Mezclas (Separables por Métodos Físicos)</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Homogéneas (soluciones):</strong> una sola fase uniforme (agua con sal, aire, alcohol + agua). Sus componentes NO se distinguen a simple vista ni se separan por filtración.</li>
                        <li><strong>Heterogéneas:</strong> dos o más fases visibles (agua + aceite, arena + agua, hierro + azufre).</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-list-check" style="color:#2ecc71;"></i> Propiedad Física Clave de Cada Método</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Imantación:</strong> magnetismo (hierro).</li>
                        <li><strong>Filtración:</strong> tamaño de partícula + insolubilidad.</li>
                        <li><strong>Decantación:</strong> inmiscibilidad + diferencia de densidad.</li>
                        <li><strong>Evaporación:</strong> volatilidad (recuperar sólido disuelto).</li>
                        <li><strong>Destilación:</strong> diferencia de punto de ebullición (recuperar líquidos miscibles).</li>
                        <li><strong>Cromatografía:</strong> afinidad por fase móvil vs. estacionaria (pigmentos/tintas).</li>
                    </ul>
                </div>
            </div>

            ${SVG_MONTAJES_SEPARACION}

            <figure class="ps-img-figure">
                <img src="img_ps11_m04_destilacion.jpg" alt="Montaje completo de destilación simple en laboratorio con balón, condensador Liebig y matraz receptor">
                <figcaption><strong>Figura 1. Montaje real de destilación simple:</strong> Al calentar una mezcla homogénea de líquidos miscibles (ej. agua + etanol), primero hierve el componente de <em>menor punto de ebullición</em> (etanol a 78 °C), su vapor pasa por el condensador refrigerado con agua y se recoge líquido puro en el matraz receptor.</figcaption>
            </figure>
        `,
        ejemplos: [
            {
                titulo: 'Diseñar la secuencia óptima para separar: Hierro + Arena + Sal + Agua',
                contenidoHtml: `
                    <p><strong>Paso 1 — Imantación:</strong> Pasar un imán para extraer las limaduras de hierro (propiedad magnética).</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Filtración:</strong> Pasar el resto por papel filtro; la <strong>arena</strong> (sólido insoluble) queda retenida en el filtro, mientras el agua salada atraviesa completamente el papel.</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — Evaporación (o Destilación):</strong> Calentar el filtrado: el agua se evapora (o se recupera con condensador en destilación) y queda la <strong>sal sólida cristalizada</strong>.</p>
                `
            },
            {
                titulo: 'Elegir entre Decantación y Destilación según una tabla de propiedades',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Mezcla 1 = Agua (Te=100 °C) + Etanol (Te=78 °C, soluble en agua). Mezcla 2 = Agua (d=1,0) + Aceite (d=0,85, insoluble en agua).</p>
                    <p style="margin-top:6px;"><strong>Análisis Mezcla 1:</strong> Son miscibles (una sola fase) → NO sirve decantar; se usa <strong>Destilación</strong> aprovechando la diferencia de 22 °C en sus puntos de ebullición.</p>
                    <p style="margin-top:6px;"><strong>Análisis Mezcla 2:</strong> Son inmiscibles (dos capas) → se usa <strong>Embudo de Decantación</strong>: primero sale el agua por la llave inferior al ser más densa.</p>
                `
            },
            {
                titulo: 'Detectar un error experimental en un procedimiento de separación (Indagación)',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Un estudiante quiere recuperar sal pura de agua de mar y propone "filtrar el agua de mar con un papel filtro muy fino".</p>
                    <p style="margin-top:6px;"><strong>Error detectado:</strong> La sal está <strong>disuelta</strong> a nivel iónico (mezcla homogénea); los iones Na⁺ y Cl⁻ son miles de veces más pequeños que los poros del papel filtro y lo atraviesan sin retenerse. El método correcto es <strong>evaporación o destilación</strong>.</p>
                `
            }
        ],
        preguntasModelo: [
            {
                nivel: 3,
                competencia: 'uso',
                contexto: 'En un accidente de laboratorio se derramó aceite vegetal (d = 0,85 g/mL, insoluble en agua) dentro de un frasco con agua destilada (d = 1,00 g/mL).',
                enunciado: '¿Cuál es el método más rápido y adecuado para separar ambos líquidos sin calentarlos?',
                opciones: [
                    'Decantación con embudo de separación, drenando primero el agua por la parte inferior.',
                    'Filtración con papel filtro estándar.',
                    'Imantación con imán de neodimio.',
                    'Tamizado con malla metálica.'
                ],
                correcta: 'A',
                explicacion: 'Dos líquidos inmiscibles de distinta densidad forman dos capas separables mediante embudo de decantación; el más denso (agua) sale primero por abajo.',
                distractores: {
                    B: 'Ambos líquidos atraviesan el papel filtro.',
                    C: 'Ninguno de los dos es ferromagnético.',
                    D: 'El tamizado separa sólidos de distinto tamaño.'
                }
            },
            {
                nivel: 5,
                competencia: 'indagacion',
                contexto: 'Un estudiante tiene una mezcla de Arena (insoluble), Sal (soluble en agua) y Agua. Decide primero EVAPORAR toda el agua y luego FILTRAR la mezcla seca de arena y sal.',
                enunciado: '¿Por qué fallará el procedimiento del estudiante?',
                opciones: [
                    'Porque al evaporar primero el agua, la sal cristaliza mezclada con la arena y dos sólidos secos de tamaño similar no pueden separarse por filtración.',
                    'Porque la arena se evapora junto con el agua a 100 °C.',
                    'Porque la sal se queda retenida en el papel filtro cuando está disuelta.',
                    'Porque el procedimiento sí funciona perfectamente.'
                ],
                correcta: 'A',
                explicacion: 'El orden es crucial: primero debe FILTRAR (retiene arena, pasa agua+sal) y después EVAPORAR el filtrado para obtener sal pura.',
                distractores: {
                    B: 'La arena (SiO₂) funde a ~1700 °C, jamás se evapora a 100 °C.',
                    C: 'La sal disuelta atraviesa el papel filtro.',
                    D: 'Al evaporar primero pierde el solvente necesario para disolver la sal.'
                }
            },
            {
                nivel: 7,
                competencia: 'indagacion',
                contexto: 'La tabla muestra las propiedades de tres líquidos miscibles entre sí (forman una sola fase homogénea):',
                visualHtml: `
                    <table>
                        <thead><tr><th>Líquido</th><th>Punto de ebullición (°C)</th><th>Densidad (g/mL)</th><th>Soluble en agua</th></tr></thead>
                        <tbody>
                            <tr><td>Acetona</td><td>56</td><td>0,79</td><td>Sí</td></tr>
                            <tr><td>Etanol</td><td>78</td><td>0,79</td><td>Sí</td></tr>
                            <tr><td>Agua</td><td>100</td><td>1,00</td><td>—</td></tr>
                        </tbody>
                    </table>
                `,
                enunciado: 'Si se somete esta mezcla a destilación fraccionada calentando gradualmente, ¿en qué orden se recogerán los líquidos puros en el matraz receptor?',
                opciones: [
                    'Primero acetona (56 °C), luego etanol (78 °C) y finalmente queda agua (100 °C).',
                    'Primero agua (100 °C), luego etanol (78 °C) y por último acetona (56 °C).',
                    'Primero etanol y acetona juntos porque tienen la misma densidad.',
                    'No se pueden separar por destilación porque son solubles entre sí.'
                ],
                correcta: 'A',
                explicacion: 'En destilación fraccionada hierve y destila primero el componente más volátil (menor punto de ebullición): 56 °C → 78 °C → 100 °C.',
                distractores: {
                    B: 'Orden inverso.',
                    C: 'La destilación depende del punto de ebullición, no de la densidad.',
                    D: 'Precisamente la destilación sirve para líquidos miscibles.'
                }
            }
        ]
    };

    // =========================================================================
    // FASE 2: SIMULADOR CYBER-LAB — SEPARATECH: PLANTA DE PURIFICACIÓN
    // =========================================================================
    const EQUIPOS = [
        { id: 'iman',    nom: 'Imantación',     ico: 'fa-magnet',          color: '#ff3b6b', desc: 'Extrae hierro metálico' },
        { id: 'filtro',  nom: 'Filtración',     ico: 'fa-filter',          color: '#38bdf8', desc: 'Retiene sólidos insolubles (arena)' },
        { id: 'decant',  nom: 'Decantación',    ico: 'fa-vial',            color: '#f59e0b', desc: 'Separa líquidos inmiscibles (aceite)' },
        { id: 'evap',    nom: 'Evaporación',    ico: 'fa-fire',            color: '#a855f7', desc: 'Cristaliza sólido disuelto (sal)' },
        { id: 'destil',  nom: 'Destilación',    ico: 'fa-flask-vial',      color: '#2ecc71', desc: 'Separa líquidos miscibles (etanol/agua)' },
        { id: 'croma',   nom: 'Cromatografía',  ico: 'fa-palette',         color: '#00f2fe', desc: 'Separa pigmentos/tintas' }
    ];

    const RETOS_SEPARA = [
        {
            mezcla: 'Agua + Arena + Sal disuelta',
            tabla: [['Arena', 'Insoluble', '2,65', '1710 °C'], ['Sal (NaCl)', 'Soluble en agua', '2,16', '1413 °C'], ['Agua', 'Solvente', '1,00', '100 °C']],
            ruta: ['filtro', 'evap'],
            alt: ['filtro', 'destil'],
            explicacion: 'Paso 1: Filtración (retiene la arena insoluble). Paso 2: Evaporación o Destilación (separa la sal disuelta del agua).'
        },
        {
            mezcla: 'Limaduras de Hierro + Aceite + Agua',
            tabla: [['Hierro', 'Insoluble (magnético)', '7,87', '2862 °C'], ['Aceite', 'Insoluble en agua', '0,85', '210 °C'], ['Agua', 'Solvente', '1,00', '100 °C']],
            ruta: ['iman', 'decant'],
            alt: ['filtro', 'decant'],
            explicacion: 'Paso 1: Imantación (extrae el hierro sin mojar el filtro). Paso 2: Decantación (separa agua y aceite por inmiscibilidad y densidad).'
        },
        {
            mezcla: 'Arena + Etanol + Agua (miscibles)',
            tabla: [['Arena', 'Insoluble', '2,65', '1710 °C'], ['Etanol', 'Miscible en agua', '0,79', '78 °C'], ['Agua', 'Solvente', '1,00', '100 °C']],
            ruta: ['filtro', 'destil'],
            alt: null,
            explicacion: 'Paso 1: Filtración (retiene arena). Paso 2: Destilación (separa etanol a 78 °C del agua a 100 °C).'
        },
        {
            mezcla: 'Hierro + Arena + Agua con Sal',
            tabla: [['Hierro', 'Insoluble (magnético)', '7,87', '2862 °C'], ['Arena', 'Insoluble', '2,65', '1710 °C'], ['Sal', 'Soluble', '2,16', '1413 °C']],
            ruta: ['iman', 'filtro', 'evap'],
            alt: ['iman', 'filtro', 'destil'],
            explicacion: 'Paso 1: Imantación (hierro) → Paso 2: Filtración (arena) → Paso 3: Evaporación/Destilación (sal).'
        }
    ];

    const fase2 = {
        titulo: 'SeparaTech: Planta de Purificación Secuencial',
        descripcion: 'Arma una línea de separación (Paso 1 → Paso 2 → Paso 3) y observa en vivo qué separa cada equipo y qué ocurre cuando un equipo no sirve para la mezcla.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 320px 1fr; gap:18px; align-items:start;">
                    <!-- Banco de Equipos -->
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <div style="font-size:0.84rem; color:#00f2fe; font-weight:700;"><i class="fa-solid fa-toolbox"></i> BANCO DE 6 EQUIPOS (Clic para agregar)</div>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;" id="st-equipos">
                            ${EQUIPOS.map(eq => `
                                <button class="ps-phase-btn" style="flex-direction:column; padding:10px 6px; gap:4px;" onclick="window.__stAddStep('${eq.id}')">
                                    <i class="fa-solid ${eq.ico}" style="color:${eq.color}; font-size:1.15rem;"></i>
                                    <span style="font-size:0.78rem;">${eq.nom}</span>
                                </button>
                            `).join('')}
                        </div>

                        <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px;">
                            <div style="font-size:0.78rem; color:#94a3b8; margin-bottom:8px; font-weight:700;">LÍNEA ARMADA (máx. 3 pasos):</div>
                            <div id="st-pipeline" style="display:flex; flex-direction:column; gap:6px; min-height:70px;"></div>
                        </div>

                        <div style="display:flex; gap:8px;">
                            <button id="st-run" class="ps-btn-primary" style="flex:1; justify-content:center; padding:10px; font-size:0.85rem;">
                                <i class="fa-solid fa-play"></i> Ejecutar Planta
                            </button>
                            <button id="st-clear" class="ps-btn-print" style="padding:10px 12px;"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>

                    <!-- Zona de Proceso y Diagnóstico -->
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:14px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                            <div>
                                <span id="st-mode-tag" style="font-size:0.76rem; color:#f59e0b; font-weight:800; text-transform:uppercase;">MEZCLA COMPLEJA DE LABORATORIO</span>
                                <h4 id="st-mezcla-title" style="font-size:1.15rem; color:#fff; margin-top:2px;">Agua + Aceite + Arena + Sal + Hierro</h4>
                            </div>
                            <button id="st-next-reto" style="display:none; padding:8px 14px; border-radius:8px; background:rgba(0,242,254,0.15); color:#00f2fe; border:1px solid #00f2fe; cursor:pointer; font-weight:700; font-size:0.82rem;">
                                Nuevo Reto <i class="fa-solid fa-arrow-right"></i>
                            </button>
                        </div>

                        <div id="st-tabla-box" class="ps-q-visual" style="display:none; margin:0;"></div>

                        <div id="st-visual-tank" style="background:#060a14; border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:16px; min-height:175px;">
                            <div style="font-size:0.8rem; color:#94a3b8; margin-bottom:10px;"><i class="fa-solid fa-vials" style="color:#00f2fe;"></i> COMPONENTES ACTUALES EN EL VASO:</div>
                            <div id="st-chips" style="display:flex; flex-wrap:wrap; gap:8px;"></div>
                            <div id="st-log" style="margin-top:14px; display:flex; flex-direction:column; gap:8px; font-size:0.84rem;"></div>
                        </div>
                    </div>
                </div>
            `;

            let mode = 'libre';
            let pasos = [];
            let retoActual = null;
            const libreComp = ['Hierro (magnético)', 'Arena (insoluble)', 'Aceite (inmiscible)', 'Sal (disuelta)', 'Agua (solvente)'];

            function renderChips(lista) {
                document.getElementById('st-chips').innerHTML = lista.map(c =>
                    `<span style="padding:5px 12px; border-radius:999px; background:rgba(0,242,254,0.12); border:1px solid rgba(0,242,254,0.35); color:#e0f2fe; font-size:0.82rem; font-weight:600;">${c}</span>`
                ).join('');
            }

            function renderPipeline() {
                const box = document.getElementById('st-pipeline');
                if (!pasos.length) {
                    box.innerHTML = `<span style="color:#64748b; font-size:0.8rem; font-style:italic;">Haz clic en los equipos arriba para agregar Paso 1, Paso 2...</span>`;
                    return;
                }
                box.innerHTML = pasos.map((id, i) => {
                    const eq = EQUIPOS.find(e => e.id === id);
                    return `<div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.05); padding:7px 10px; border-radius:8px; border-left:3px solid ${eq.color}; font-size:0.82rem;">
                        <span><strong>Paso ${i + 1}:</strong> ${eq.nom}</span>
                        <i class="fa-solid ${eq.ico}" style="color:${eq.color};"></i>
                    </div>`;
                }).join('');
            }

            window.__stAddStep = (id) => {
                if (pasos.length >= 3) return;
                pasos.push(id);
                renderPipeline();
            };

            document.getElementById('st-clear').onclick = () => {
                pasos = [];
                renderPipeline();
                document.getElementById('st-log').innerHTML = '';
                if (mode === 'libre') renderChips(libreComp);
            };

            document.getElementById('st-run').onclick = () => {
                const log = document.getElementById('st-log');
                if (!pasos.length) {
                    log.innerHTML = `<div class="ps-feedback-box show err">Agrega al menos un equipo a la línea antes de ejecutar.</div>`;
                    return;
                }

                if (mode === 'libre') {
                    let actuales = [...libreComp];
                    let msgs = [];
                    pasos.forEach((id, i) => {
                        if (id === 'iman') {
                            if (actuales.includes('Hierro (magnético)')) {
                                actuales = actuales.filter(x => x !== 'Hierro (magnético)');
                                msgs.push(`<div class="ps-feedback-box show ok" style="margin:0; padding:10px;"><strong>Paso ${i + 1} (Imantación):</strong> ✔ Se extrajo el <strong>Hierro</strong> por atracción magnética.</div>`);
                            } else msgs.push(`<div class="ps-feedback-box show err" style="margin:0; padding:10px;"><strong>Paso ${i + 1} (Imantación):</strong> Sin efecto; ya no queda material magnético.</div>`);
                        } else if (id === 'filtro') {
                            if (actuales.includes('Arena (insoluble)')) {
                                actuales = actuales.filter(x => x !== 'Arena (insoluble)');
                                msgs.push(`<div class="ps-feedback-box show ok" style="margin:0; padding:10px;"><strong>Paso ${i + 1} (Filtración):</strong> ✔ El papel filtro retuvo la <strong>Arena</strong>. <em>Nota: la sal disuelta atravesó el papel junto con el agua.</em></div>`);
                            } else {
                                msgs.push(`<div class="ps-feedback-box show err" style="margin:0; padding:10px;"><strong>Paso ${i + 1} (Filtración):</strong> ✘ Error pedagógico: la sal está disuelta a nivel iónico y atraviesa los poros del papel filtro sin separarse.</div>`);
                            }
                        } else if (id === 'decant') {
                            if (actuales.includes('Aceite (inmiscible)')) {
                                actuales = actuales.filter(x => x !== 'Aceite (inmiscible)');
                                msgs.push(`<div class="ps-feedback-box show ok" style="margin:0; padding:10px;"><strong>Paso ${i + 1} (Decantación):</strong> ✔ Se separó la capa superior de <strong>Aceite</strong> (menos denso e inmiscible).</div>`);
                            } else msgs.push(`<div class="ps-feedback-box show err" style="margin:0; padding:10px;"><strong>Paso ${i + 1} (Decantación):</strong> No hay líquidos inmiscibles por separar.</div>`);
                        } else if (id === 'evap' || id === 'destil') {
                            if (actuales.includes('Sal (disuelta)') && actuales.includes('Agua (solvente)')) {
                                actuales = actuales.filter(x => x !== 'Sal (disuelta)');
                                msgs.push(`<div class="ps-feedback-box show ok" style="margin:0; padding:10px;"><strong>Paso ${i + 1} (${id === 'evap' ? 'Evaporación' : 'Destilación'}):</strong> ✔ Se recuperó la <strong>Sal cristalizada</strong> separándola del agua.</div>`);
                            } else msgs.push(`<div class="ps-feedback-box show err" style="margin:0; padding:10px;"><strong>Paso ${i + 1}:</strong> No hay fase acuosa salina por separar.</div>`);
                        } else {
                            msgs.push(`<div class="ps-feedback-box show err" style="margin:0; padding:10px;"><strong>Paso ${i + 1} (Cromatografía):</strong> Esta técnica es para pigmentos/tintas, no para esta mezcla.</div>`);
                        }
                    });
                    renderChips(actuales.length ? actuales : ['¡Separación completada!']);
                    log.innerHTML = msgs.join('');
                } else if (retoActual) {
                    const str = pasos.join(',');
                    const ok = str === retoActual.ruta.join(',') || (retoActual.alt && str === retoActual.alt.join(','));
                    log.innerHTML = ok
                        ? `<div class="ps-feedback-box show ok" style="margin:0;"><strong>✔ ¡Ruta óptima validada!</strong> ${retoActual.explicacion}</div>`
                        : `<div class="ps-feedback-box show err" style="margin:0;"><strong>✘ Revisa el orden o los equipos:</strong> ${retoActual.explicacion}</div>`;
                }
            };

            function cargarReto() {
                retoActual = RETOS_SEPARA[Math.floor(Math.random() * RETOS_SEPARA.length)];
                pasos = [];
                renderPipeline();
                document.getElementById('st-log').innerHTML = '';
                document.getElementById('st-mode-tag').textContent = 'MISIÓN DE DISEÑO EXPERIMENTAL (MENOR NÚMERO DE PASOS)';
                document.getElementById('st-mezcla-title').textContent = retoActual.mezcla;
                renderChips(retoActual.mezcla.split(' + '));
                const tBox = document.getElementById('st-tabla-box');
                tBox.style.display = 'block';
                tBox.innerHTML = `<table><thead><tr><th>Componente</th><th>Solubilidad</th><th>Densidad (g/mL)</th><th>P. Ebullición</th></tr></thead><tbody>${retoActual.tabla.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>`;
            }

            document.getElementById('st-next-reto').onclick = cargarReto;
            renderChips(libreComp);
            renderPipeline();

            return {
                setMode: (m) => {
                    mode = m;
                    pasos = [];
                    renderPipeline();
                    document.getElementById('st-log').innerHTML = '';
                    if (m === 'reto') {
                        document.getElementById('st-next-reto').style.display = 'inline-block';
                        cargarReto();
                    } else {
                        document.getElementById('st-next-reto').style.display = 'none';
                        document.getElementById('st-tabla-box').style.display = 'none';
                        document.getElementById('st-mode-tag').textContent = 'MEZCLA COMPLEJA DE LABORATORIO';
                        document.getElementById('st-mezcla-title').textContent = 'Agua + Aceite + Arena + Sal + Hierro';
                        renderChips(libreComp);
                    }
                }
            };
        }
    };

    // =========================================================================
    // FASE 3 (20 PREGUNTAS) Y FASE 4 (20 PREGUNTAS) — FUERTE ÉNFASIS INDAGACIÓN
    // =========================================================================
    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'En una cocina se mezclan agua y sal hasta que la sal desaparece por completo formando un líquido transparente uniforme.', enunciado: '¿Cómo se clasifica esta mezcla?', opciones: ['Mezcla homogénea (solución).', 'Mezcla heterogénea.', 'Elemento puro.', 'Compuesto químico puro.'], correcta: 'A', explicacion: 'Al disolverse completamente formando una sola fase uniforme, es una mezcla homogénea.' },
        { nivel: 1, competencia: 'uso', contexto: 'El agua destilada (H₂O) tiene siempre 2 átomos de hidrógeno por cada átomo de oxígeno y hierve a exactamente 100 °C a 1 atm.', enunciado: '¿Por qué el agua destilada es un compuesto y NO una mezcla?', opciones: ['Porque sus elementos están unidos químicamente en proporción fija y solo se separan por métodos químicos.', 'Porque es transparente y líquida.', 'Porque puede separarse en hidrógeno y oxígeno usando un papel filtro.', 'Porque está formada por un solo tipo de átomo.'], correcta: 'A', explicacion: 'Un compuesto tiene composición definida y enlaces químicos que no se rompen por métodos físicos.' },

        { nivel: 2, competencia: 'explicacion', contexto: 'Para preparar café tinto tradicional en colador de tela se vierte agua caliente sobre café molido.', enunciado: '¿Qué método de separación física ocurre en el colador de tela?', opciones: ['Filtración, reteniendo el sólido insoluble (borra) y dejando pasar el líquido con sustancias disueltas.', 'Destilación fraccionada.', 'Decantación por imanes.', 'Sublimación del café.'], correcta: 'A', explicacion: 'El colador actúa como medio filtrante que retiene partículas sólidas insolubles.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'En un taller mecánico se mezclaron accidentalmente limaduras de hierro con aserrín de madera.', enunciado: '¿Qué método permite separar ambos sólidos secos en segundos?', opciones: ['Imantación, aprovechando el magnetismo del hierro.', 'Evaporación al sol.', 'Destilación simple.', 'Cromatografía en papel.'], correcta: 'A', explicacion: 'El hierro es ferromagnético y el aserrín no; un imán los separa limpiamente.' },

        { nivel: 3, competencia: 'uso', contexto: 'Observa el montaje de laboratorio de la imagen:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m04_destilacion.jpg" alt="Montaje de destilación simple"></figure>`, enunciado: '¿Para cuál de las siguientes mezclas es ideal este montaje de destilación?', opciones: ['Agua (Te = 100 °C) y etanol (Te = 78 °C), líquidos miscibles con diferente punto de ebullición.', 'Arena y limaduras de hierro.', 'Agua y aceite de cocina.', 'Piedras y gravilla seca.'], correcta: 'A', explicacion: 'La destilación separa líquidos miscibles (soluciones) aprovechando sus distintos puntos de ebullición.' },
        { nivel: 3, competencia: 'uso', contexto: 'Un estudiante analiza una tinta negra de marcador usando papel absorbente y alcohol como solvente, observando que se separa en bandas azul, roja y amarilla.', enunciado: '¿Qué técnica utilizó y qué concluye sobre la tinta negra?', opciones: ['Cromatografía en papel; la tinta negra es una mezcla homogénea de varios pigmentos.', 'Filtración; la tinta es un elemento puro.', 'Decantación; la tinta es un compuesto iónico.', 'Evaporación; el alcohol crea pigmentos nuevos.'], correcta: 'A', explicacion: 'La cromatografía separa pigmentos según su distinta afinidad por el solvente (fase móvil) y el papel (fase estacionaria).' },

        { nivel: 4, competencia: 'indagacion', contexto: 'Se tienen los siguientes datos de dos líquidos X y Y que NO se mezclan entre sí:', visualHtml: `<table><thead><tr><th>Líquido</th><th>Densidad (g/mL)</th><th>Miscibilidad</th></tr></thead><tbody><tr><td>X</td><td>0,78</td><td>Inmiscible con Y</td></tr><tr><td>Y</td><td>1,32</td><td>Inmiscible con X</td></tr></tbody></table>`, enunciado: 'Al colocar la mezcla en un embudo de decantación y abrir la llave inferior, ¿qué líquido sale primero?', opciones: ['El líquido Y (1,32 g/mL), porque al ser más denso se ubica en la capa inferior.', 'El líquido X (0,78 g/mL), porque es más liviano.', 'Salen mezclados al mismo tiempo.', 'Ninguno sale porque son inmiscibles.'], correcta: 'A', explicacion: 'En un embudo de decantación, el líquido más denso queda abajo y es el primero en drenar al abrir la llave.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Un laboratorio desea recuperar TANTO el agua pura COMO la sal de una muestra de agua de mar.', enunciado: '¿Por qué es preferible la destilación simple sobre la evaporación en cápsula abierta?', opciones: ['Porque la destilación condensa y recupera el vapor de agua pura en otro recipiente, mientras la evaporación abierta pierde el agua al aire.', 'Porque la evaporación no separa la sal del agua.', 'Porque la destilación no necesita calor.', 'Porque la sal también se evapora en cápsula abierta.'], correcta: 'A', explicacion: 'Ambas dejan la sal sólida, pero solo la destilación posee condensador para recuperar el solvente puro.' },

        { nivel: 5, competencia: 'explicacion', contexto: 'Durante la destilación de una mezcla de agua (100 °C) y acetona (56 °C), el termómetro ubicado en la cabeza del balón permanece estable en 56 °C durante varios minutos mientras cae líquido en el matraz receptor.', enunciado: '¿Qué indica esa lectura constante de 56 °C en el termómetro?', opciones: ['Que la acetona está hirviendo y destilando pura mientras la temperatura no sube hasta que se agote casi toda la acetona.', 'Que el agua está hirviendo primero a 56 °C.', 'Que el termómetro está dañado.', 'Que no está ocurriendo ningún cambio de estado.'], correcta: 'A', explicacion: 'El componente más volátil (acetona, 56 °C) destila primero a su punto de ebullición constante.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al intentar separar una mezcla de agua con azúcar usando papel filtro, el líquido filtrado sigue sabiendo exactamente igual de dulce.', enunciado: '¿Por qué la filtración no logró separar el azúcar del agua?', opciones: ['Porque las moléculas de azúcar disueltas son mucho más pequeñas que los poros del papel filtro y lo atraviesan completamente.', 'Porque el azúcar se convirtió en agua al tocar el papel.', 'Porque el agua se quedó atrapada en el papel filtro.', 'Porque el azúcar es más denso que el papel.'], correcta: 'A', explicacion: 'La filtración solo retiene partículas sólidas insolubles en suspensión, no solutos disueltos.' },

        { nivel: 6, competencia: 'indagacion', contexto: 'Una muestra contiene: Polvo de azufre (insoluble en agua), Sal de mesa (soluble en agua) y Agua. Se proponen 4 secuencias:', visualHtml: `<table><thead><tr><th>Secuencia</th><th>Paso 1</th><th>Paso 2</th></tr></thead><tbody><tr><td>1</td><td>Filtración</td><td>Evaporación del filtrado</td></tr><tr><td>2</td><td>Evaporación</td><td>Filtración</td></tr><tr><td>3</td><td>Decantación</td><td>Imantación</td></tr><tr><td>4</td><td>Imantación</td><td>Cromatografía</td></tr></tbody></table>`, enunciado: '¿Cuál secuencia permite obtener por separado el azufre puro y la sal pura?', opciones: ['Secuencia 1: primero filtra el azufre insoluble y luego evapora el agua para cristalizar la sal.', 'Secuencia 2.', 'Secuencia 3.', 'Secuencia 4.'], correcta: 'A', explicacion: 'La filtración separa el azufre insoluble y la evaporación posterior recupera la sal disuelta.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'En una planta potabilizadora se añade sulfato de aluminio al agua turbia con arcilla muy fina suspendida para que las partículas se agrupen y caigan al fondo del tanque.', enunciado: '¿Qué procesos consecutivos se están aplicando para clarificar el agua?', opciones: ['Floculación/sedimentación seguida de decantación y filtración en lechos de arena.', 'Destilación fraccionada únicamente.', 'Imantación y electrólisis.', 'Sublimación inversa.'], correcta: 'A', explicacion: 'Agrupar partículas finas para que se asienten (coagulación-sedimentación) facilita luego decantar y filtrar.' },

        { nivel: 7, competencia: 'uso', contexto: 'Se tiene una mezcla sólida de Sal (soluble en agua, insoluble en alcohol) y Naftaleno (insoluble en agua, soluble en alcohol).', visualHtml: `<table><thead><tr><th>Sólido</th><th>Solubilidad en Agua</th><th>Solubilidad en Alcohol</th></tr></thead><tbody><tr><td>Sal</td><td>Alta</td><td>Nula</td></tr><tr><td>Naftaleno</td><td>Nula</td><td>Alta</td></tr></tbody></table>`, enunciado: '¿Cuál procedimiento separa eficazmente ambos sólidos?', opciones: ['Agregar agua para disolver solo la sal, filtrar el naftaleno sólido y evaporar el agua del filtrado para recuperar la sal.', 'Filtrar directamente los dos sólidos secos sin agregar solvente.', 'Usar un embudo de decantación con los sólidos secos.', 'Pasar un imán sobre los sólidos.'], correcta: 'A', explicacion: 'La extracción selectiva por solubilidad (disolución selectiva + filtración + evaporación) separa sólidos con solubilidad opuesta.' },
        { nivel: 7, competencia: 'uso', contexto: 'En una refinería de petróleo crudo se obtienen gasolina, queroseno, diésel y asfalto en una misma torre industrial.', enunciado: '¿Qué método de separación industrial se emplea en la torre de refinación y en qué propiedad se basa?', opciones: ['Destilación fraccionada, basada en los diferentes rangos de punto de ebullición de los hidrocarburos.', 'Filtración simple, basada en el color de cada combustible.', 'Decantación, basada en el magnetismo del petróleo.', 'Evaporación solar al aire libre.'], correcta: 'A', explicacion: 'El petróleo es una mezcla compleja de hidrocarburos miscibles que se separan por destilación fraccionada según su punto de ebullición.' },

        { nivel: 8, competencia: 'explicacion', contexto: 'En un montaje de destilación simple, un estudiante conecta la manguera de agua fría por la entrada SUPERIOR del condensador y la salida por la parte INFERIOR, observando que el condensador queda medio vacío de agua y se escapa vapor.', enunciado: '¿Por qué el agua de refrigeración debe entrar siempre por la parte INFERIOR del condensador y salir por la SUPERIOR?', opciones: ['Para llenar completamente la camisa del condensador contra la gravedad y lograr intercambio térmico a contracorriente más eficiente.', 'Porque el agua fría solo fluye hacia abajo por gravedad.', 'Para mezclar el agua de refrigeración con el vapor destilado.', 'Porque el vidrio se rompe si entra por abajo.'], correcta: 'A', explicacion: 'El flujo ascendente asegura que el condensador esté siempre lleno de agua fría y maximiza la condensación del vapor.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Una muestra de agua potable parece totalmente transparente (una fase), pero al evaporarla completamente deja un ligero residuo blanco de sales minerales en el fondo del vaso.', enunciado: '¿Qué demuestra este residuo blanco sobre el agua potable?', opciones: ['Que el agua potable es una mezcla homogénea (solución de sales minerales) y no una sustancia pura.', 'Que el agua se descompuso químicamente en sal al hervir.', 'Que el vaso de vidrio se derritió parcialmente.', 'Que es una mezcla heterogénea con arena.'], correcta: 'A', explicacion: 'Las sales disueltas invisibles a simple vista confirman que el agua potable es una mezcla homogénea.' },

        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante busca separar una mezcla de Cloroformo (d = 1,49 g/mL, insoluble en agua, Te = 61 °C), Agua (d = 1,00 g/mL, Te = 100 °C) y Arena (insoluble en ambos).', visualHtml: `<table><thead><tr><th>Sustancia</th><th>Estado</th><th>Densidad (g/mL)</th><th>Solubilidad</th></tr></thead><tbody><tr><td>Arena</td><td>Sólido</td><td>2,65</td><td>Insoluble</td></tr><tr><td>Agua</td><td>Líquido</td><td>1,00</td><td>Inmiscible con cloroformo</td></tr><tr><td>Cloroformo</td><td>Líquido</td><td>1,49</td><td>Inmiscible con agua</td></tr></tbody></table>`, enunciado: '¿Cuál ruta permite recuperar las tres sustancias puras con menor gasto energético?', opciones: [
            'Paso 1: Filtración (separa arena). Paso 2: Embudo de decantación (drena primero cloroformo abajo y queda agua arriba).',
            'Paso 1: Evaporación a 120 °C. Paso 2: Imantación.',
            'Paso 1: Decantación (sale primero el agua abajo). Paso 2: Cromatografía.',
            'Paso 1: Destilación a 100 °C directamente con la arena adentro.'
        ], correcta: 'A', explicacion: 'Filtración remueve la arena sin calor, y decantación separa cloroformo (1,49 abajo) y agua (1,00 arriba) sin gastar energía térmica.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'En una cromatografía de 3 tintas (A, B y una muestra sospechosa M), se obtienen las siguientes alturas de manchas (Rf):', visualHtml: `<svg viewBox="0 0 420 155" width="100%" style="max-height:155px; display:block; margin:auto;"><rect x="60" y="12" width="300" height="125" fill="#f8fafc" stroke="#64748b" stroke-width="2"/><line x1="60" y1="118" x2="360" y2="118" stroke="#94a3b8" stroke-dasharray="4,3"/><line x1="60" y1="24" x2="360" y2="24" stroke="#38bdf8" stroke-dasharray="4,3"/><circle cx="130" cy="75" r="7" fill="#ef4444"/><circle cx="130" cy="45" r="7" fill="#3b82f6"/><circle cx="210" cy="90" r="7" fill="#eab308"/><circle cx="210" cy="45" r="7" fill="#3b82f6"/><circle cx="290" cy="75" r="7" fill="#ef4444"/><circle cx="290" cy="45" r="7" fill="#3b82f6"/><text x="130" y="133" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Tinta A</text><text x="210" y="133" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Tinta B</text><text x="290" y="133" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Muestra M</text></svg>`, enunciado: 'Con base en el cromatograma, ¿con qué tinta coincide la Muestra M?', opciones: ['Con la Tinta A, porque presenta exactamente los mismos dos pigmentos a las mismas alturas (rojo y azul).', 'Con la Tinta B, porque ambas tienen un punto azul.', 'Con ninguna, porque es una sustancia pura de un solo pigmento.', 'Es una mezcla de Tinta A y Tinta B porque tiene pigmento amarillo.'], correcta: 'A', explicacion: 'Muestra M reproduce exactamente las dos bandas (roja y azul) a idéntico Rf que la Tinta A.' },

        { nivel: 10, competencia: 'indagacion', contexto: 'Se quiere separar una mezcla de dos líquidos miscibles cuyos puntos de ebullición son muy cercanos: Líquido 1 (78 °C) y Líquido 2 (82 °C). Un estudiante usa destilación simple y observa que el destilado sigue siendo una mezcla.', enunciado: '¿Qué modificación instrumental resuelve el problema experimental?', opciones: ['Añadir una columna de fraccionamiento (destilación fraccionada) para lograr múltiples ciclos de vaporización-condensación y separar líquidos con puntos de ebullición cercanos.', 'Cambiar el balón por un embudo de decantación.', 'Agregar papel filtro dentro del condensador.', 'Subir la temperatura bruscamente a 150 °C.'], correcta: 'A', explicacion: 'Cuando la diferencia de puntos de ebullición es menor a ~25 °C, la destilación simple es insuficiente y se requiere destilación fraccionada.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un estudiante realiza una prueba de pureza de un sólido blanco midiendo su punto de fusión en 3 muestras tomadas de distintas zonas del frasco: 78–84 °C, 75–81 °C y 80–86 °C.', enunciado: '¿Qué conclusión rigurosa respaldan estos datos experimentales?', opciones: ['El sólido es una mezcla heterogénea (o impura), porque funde en un rango amplio y variable según la zona muestreada.', 'El sólido es un compuesto puro cuyo punto de fusión exacto es 80 °C.', 'El sólido es un elemento metálico puro.', 'La variación se debe a que todos los compuestos puros cambian su punto de fusión en cada zona.'], correcta: 'A', explicacion: 'Una sustancia pura tiene punto de fusión agudo y constante en cualquier porción; rangos amplios y variables entre zonas evidencian una mezcla no uniforme.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El aire limpio y seco contiene aproximadamente 78% nitrógeno (N₂), 21% oxígeno (O₂) y 1% argón y otros gases uniformemente distribuidos.', enunciado: '¿Cómo se clasifica el aire limpio?', opciones: ['Mezcla homogénea gaseosa.', 'Compuesto químico puro.', 'Elemento puro.', 'Mezcla heterogénea.'], correcta: 'A', explicacion: 'Está formado por varios gases no unidos químicamente en una sola fase uniforme.' },
        { nivel: 1, competencia: 'uso', contexto: 'En un vaso se mezclan agua y arena; tras agitar unos segundos, la arena se deposita en el fondo.', enunciado: '¿Cómo se clasifica este sistema?', opciones: ['Mezcla heterogénea.', 'Mezcla homogénea.', 'Sustancia pura compuesta.', 'Elemento metálico.'], correcta: 'A', explicacion: 'Se distinguen claramente dos fases (líquida y sólida).' },

        { nivel: 2, competencia: 'explicacion', contexto: 'En las salinas marítimas de Manaure (La Guajira) se extiende agua de mar en grandes piscinas poco profundas bajo el sol y el viento para obtener sal marina.', enunciado: '¿Qué método físico de separación se aprovecha en las salinas?', opciones: ['Evaporación (cristalización solar).', 'Filtración por gravedad.', 'Imantación.', 'Cromatografía.'], correcta: 'A', explicacion: 'El calor solar evapora el agua dejando cristalizada la sal disuelta.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Al preparar una vinagreta casera con vinagre (acuoso) y aceite de oliva, tras dejarla reposar el aceite queda arriba y el vinagre abajo.', enunciado: '¿Por qué se separan en dos capas visibles?', opciones: ['Porque son líquidos inmiscibles y el aceite tiene menor densidad que el vinagre.', 'Porque el vinagre reacciona convirtiendo el aceite en gas.', 'Porque ambos tienen exactamente la misma densidad.', 'Porque el aceite es un sólido insoluble.'], correcta: 'A', explicacion: 'Inmiscibilidad + menor densidad del aceite hacen que flote sobre la fase acuosa.' },

        { nivel: 3, competencia: 'uso', contexto: 'La tabla clasifica cuatro materiales cotidianos:', visualHtml: `<table><thead><tr><th>Material</th><th>Composición</th></tr></thead><tbody><tr><td>1</td><td>Alambre de cobre (Cu)</td></tr><tr><td>2</td><td>Agua oxigenada pura (H₂O₂)</td></tr><tr><td>3</td><td>Bronce (aleación uniforme Cu + Sn)</td></tr><tr><td>4</td><td>Ensalada de frutas</td></tr></tbody></table>`, enunciado: '¿Cuál corresponde respectivamente a elemento, compuesto, mezcla homogénea y mezcla heterogénea?', opciones: ['1: elemento; 2: compuesto; 3: mezcla homogénea; 4: mezcla heterogénea.', '1: compuesto; 2: elemento; 3: heterogénea; 4: homogénea.', '1: mezcla; 2: compuesto; 3: elemento; 4: heterogénea.', '1: elemento; 2: mezcla; 3: compuesto; 4: heterogénea.'], correcta: 'A', explicacion: 'Cu = elemento, H₂O₂ = compuesto, bronce = aleación (mezcla homogénea), ensalada = heterogénea.' },
        { nivel: 3, competencia: 'uso', contexto: 'En un laboratorio se requiere separar sangre en plasma líquido y glóbulos rojos sólidos suspendidos muy finos en pocos minutos.', enunciado: '¿Qué método de separación acelera la sedimentación de partículas suspendidas según su densidad?', opciones: ['Centrifugación.', 'Imantación.', 'Destilación simple.', 'Sublimación.'], correcta: 'A', explicacion: 'La centrifugación aplica fuerza centrífuga intensa para separar sólidos finos en suspensión (células) del líquido (plasma).' },

        { nivel: 4, competencia: 'indagacion', contexto: 'Observa el montaje de laboratorio:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m04_destilacion.jpg" alt="Destilación simple"></figure>`, enunciado: 'Si en el balón se calienta una mezcla de agua (100 °C) y metanol (65 °C), ¿qué sustancia se recoge primero en el matraz receptor a la derecha?', opciones: ['Metanol, porque tiene menor punto de ebullición (65 °C) y se vaporiza antes que el agua.', 'Agua, porque tiene mayor punto de ebullición.', 'Una mezcla 50/50 desde los 25 °C.', 'Ninguna, porque el condensador impide que salga líquido.'], correcta: 'A', explicacion: 'El líquido de menor punto de ebullición (metanol, 65 °C) hierve primero, se condensa y cae en el matraz receptor.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se busca separar una mezcla de dos sólidos: Yodo (sublima a 114 °C) y Arena (no sublima, Tf = 1710 °C).', enunciado: '¿Qué método físico separa limpiamente el yodo de la arena sin usar agua?', opciones: ['Calentamiento suave para sublimar el yodo y recoger sus cristales en una superficie fría superior.', 'Filtración en seco.', 'Decantación en embudo.', 'Imantación.'], correcta: 'A', explicacion: 'La sublimación aprovecha que el yodo pasa directo de sólido a gas y vuelve a cristalizar al enfriarse, dejando la arena intacta.' },

        { nivel: 5, competencia: 'explicacion', contexto: 'Un estudiante separa agua con sal por evaporación, pero otro compañero afirma que "la evaporación es un cambio químico porque el agua desaparece y aparece sal sólida".', enunciado: '¿Por qué es incorrecta la afirmación del compañero?', opciones: ['Porque tanto el agua como la sal conservan su identidad química; solo ocurrió un cambio de estado del agua y cristalización física de la sal.', 'Porque la sal se destruye al evaporar el agua.', 'Porque la evaporación produce gas hidrógeno inflamable.', 'Porque sí es un cambio químico irreversible.'], correcta: 'A', explicacion: 'La separación de mezclas por métodos físicos no altera las fórmulas químicas de los componentes.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al pasar una mezcla de agua con aceite y tierra por un papel filtro, la tierra queda en el filtro pero el agua y el aceite pasan juntos al vaso inferior.', enunciado: '¿Qué paso adicional debe realizarse sobre el líquido filtrado para completar la separación?', opciones: ['Pasar el filtrado a un embudo de decantación para separar el agua del aceite por diferencia de densidad.', 'Volver a filtrar con el mismo papel.', 'Usar un imán en el vaso inferior.', 'Tamizar el líquido filtrado.'], correcta: 'A', explicacion: 'Una vez retirada la tierra insoluble por filtración, agua y aceite (inmiscibles) se separan por decantación.' },

        { nivel: 6, competencia: 'indagacion', contexto: 'Un grupo tiene una mezcla de 3 componentes cuyas propiedades se muestran en la tabla:', visualHtml: `<table><thead><tr><th>Componente</th><th>Estado</th><th>Soluble en agua</th><th>Magnético</th></tr></thead><tbody><tr><td>P</td><td>Sólido</td><td>No</td><td>Sí</td></tr><tr><td>Q</td><td>Sólido</td><td>No</td><td>No</td></tr><tr><td>R</td><td>Sólido</td><td>Sí</td><td>No</td></tr></tbody></table>`, enunciado: '¿Qué secuencia permite aislar los tres sólidos puros?', opciones: ['1) Imantación (separa P); 2) Agregar agua y filtrar (separa Q); 3) Evaporar el agua del filtrado (recupera R).', '1) Agregar agua y decantar; 2) Destilar.', '1) Filtrar en seco; 2) Imantar.', '1) Evaporar primero; 2) Filtrar.'], correcta: 'A', explicacion: 'Imán extrae P; agua disuelve solo R, permitiendo filtrar Q insoluble y luego evaporar para recuperar R.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se requiere separar alcohol (Te = 78 °C) de agua (Te = 100 °C). Un alumno propone enfriar la mezcla a 5 °C y usar un embudo de decantación.', enunciado: '¿Por qué NO funcionará la propuesta del alumno?', opciones: ['Porque agua y alcohol son totalmente miscibles a 5 °C y forman una sola fase homogénea que no puede decantarse.', 'Porque el agua se congela a 5 °C.', 'Porque el alcohol hierve a 5 °C.', 'Porque el embudo de decantación solo sirve para sólidos.'], correcta: 'A', explicacion: 'La decantación exige líquidos inmiscibles (dos fases); agua y etanol forman una sola fase homogénea.' },

        { nivel: 7, competencia: 'uso', contexto: 'El agua pura (H₂O) se somete a electrólisis (paso de corriente eléctrica continua) obteniéndose gas hidrógeno (H₂) y gas oxígeno (O₂).', enunciado: '¿Por qué la electrólisis NO se clasifica como un método físico de separación de mezclas?', opciones: ['Porque el agua es un compuesto puro y la electrólisis rompe sus enlaces químicos generando nuevas sustancias (cambio químico).', 'Porque el hidrógeno y el oxígeno se separan por filtración.', 'Porque no requiere energía eléctrica.', 'Porque el agua es una mezcla homogénea de H₂ y O₂.'], correcta: 'A', explicacion: 'Descomponer un compuesto en sus elementos implica romper enlaces químicos (método químico, no físico).' },
        { nivel: 7, competencia: 'uso', contexto: 'Un químico forense compara un extracto de clorofila de hojas verdes mediante cromatografía en papel, observando bandas verde oscuro, verde claro y amarillo-naranja.', enunciado: '¿Qué propiedad determina qué pigmento asciende más alto en el papel cromatográfico?', opciones: ['Su mayor solubilidad/afinidad por el solvente (fase móvil) y menor retención por el papel (fase estacionaria).', 'Su mayor magnetismo.', 'Su mayor punto de fusión.', 'Su color más oscuro.'], correcta: 'A', explicacion: 'Los componentes más afines a la fase móvil viajan más rápido y alcanzan mayor altura.' },

        { nivel: 8, competencia: 'explicacion', contexto: 'Al destilar vino (agua + etanol + pigmentos no volátiles), el líquido incoloro que sale primero tiene un olor intenso a alcohol y el residuo del balón queda oscuro y concentrado.', enunciado: '¿Por qué los pigmentos del vino no pasan al matraz receptor durante la destilación?', opciones: ['Porque los pigmentos son sólidos disueltos no volátiles (no se evaporan a 78–100 °C) y permanecen en el balón.', 'Porque el condensador absorbe los colores.', 'Porque los pigmentos se destruyen por el agua fría.', 'Porque los pigmentos son más volátiles que el etanol.'], correcta: 'A', explicacion: 'Solo los componentes volátiles se vaporizan y condensan; los solutos no volátiles quedan en el balón.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Para extraer cafeína de granos de café húmedos se utiliza un solvente orgánico inmiscible con el agua donde la cafeína es mucho más soluble que en el agua.', enunciado: '¿Qué combinación de técnicas se está aplicando?', opciones: ['Extracción líquido-líquido seguida de decantación en embudo de separación.', 'Tamizado y sublimación.', 'Imantación y filtración.', 'Electrólisis directa.'], correcta: 'A', explicacion: 'La cafeína migra al solvente orgánico por mayor solubilidad y luego ambas fases inmiscibles se decantan.' },

        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante analiza dos líquidos incoloros (Muestra 1 y Muestra 2) mediante destilación simple y registra la temperatura del vapor a medida que destilan:', visualHtml: `<table><thead><tr><th>Volumen destilado (mL)</th><th>10</th><th>20</th><th>30</th><th>40</th><th>50</th></tr></thead><tbody><tr><td><strong>Muestra 1 (°C)</strong></td><td>78</td><td>78</td><td>78</td><td>78</td><td>78</td></tr><tr><td><strong>Muestra 2 (°C)</strong></td><td>65</td><td>72</td><td>84</td><td>93</td><td>100</td></tr></tbody></table>`, enunciado: '¿Qué concluye correctamente la evidencia de la tabla?', opciones: ['La Muestra 1 es una sustancia pura (ebullición constante a 78 °C) y la Muestra 2 es una mezcla homogénea de líquidos.', 'Ambas son sustancias puras.', 'La Muestra 2 es agua pura y la Muestra 1 es una mezcla.', 'Ambas son mezclas heterogéneas.'], correcta: 'A', explicacion: 'Temperatura de destilación constante (78 °C) indica sustancia pura; aumento progresivo (65→100 °C) indica mezcla de líquidos.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'En un río contaminado con aceite flotante y arena arrastrada por la corriente, una comunidad construye barreras flotantes superficiales y luego pasa el agua por tanques de arena fina y grava.', enunciado: '¿Qué dos principios físicos de separación replican estas barreras y tanques?', opciones: ['Decantación superficial (por menor densidad e inmiscibilidad del aceite) y filtración (para retener sólidos suspendidos).', 'Destilación y sublimación.', 'Imantación y cromatografía.', 'Evaporación y electrólisis.'], correcta: 'A', explicacion: 'Las barreras retienen el aceite flotante inmiscible y los lechos de grava/arena filtran los sólidos suspendidos.' },

        { nivel: 10, competencia: 'indagacion', contexto: 'Un equipo de laboratorio intenta separar una mezcla de sal (NaCl) y arena (SiO₂) pesando 10,0 g de mezcla inicial. Tras agregar agua, filtrar y evaporar el filtrado, obtienen 3,8 g de sal seca y 6,0 g de arena seca (total 9,8 g).', visualHtml: `<table><thead><tr><th>Masa inicial mezcla</th><th>Sal recuperada</th><th>Arena recuperada</th><th>Total recuperado</th></tr></thead><tbody><tr><td>10,0 g</td><td>3,8 g</td><td>6,0 g</td><td>9,8 g</td></tr></tbody></table>`, enunciado: '¿Cuál explicación experimental es más válida para la diferencia de 0,2 g faltantes?', opciones: ['Pérdidas mecánicas normales durante la transferencia (trazas de arena retenidas en el vaso o sal adherida al papel filtro húmedo), sin violar la conservación de la masa.', 'Que 0,2 g de arena se evaporaron al calentar el agua.', 'Que la filtración destruyó materia por cambio químico.', 'Que el agua pesaba −0,2 g.'], correcta: 'A', explicacion: 'En separaciones reales siempre ocurren pequeñas pérdidas mecánicas en recipientes y papel filtro (rendimiento 98%); la materia se conserva.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un investigador tiene una mezcla líquida de Hexano (Te = 69 °C, insoluble en agua, d = 0,66), Acetona (Te = 56 °C, soluble en agua y hexano) y Agua (Te = 100 °C, d = 1,00).', enunciado: 'Si decide usar destilación fraccionada directamente sobre todo el sistema, ¿cuál componente se obtendrá primero en la parte superior de la columna?', opciones: ['La acetona (56 °C), por poseer el punto de ebullición más bajo de los tres líquidos.', 'El agua (100 °C), por ser la más densa.', 'El hexano (69 °C), por flotar arriba.', 'Ninguno puede destilarse si hay hexano presente.'], correcta: 'A', explicacion: 'En destilación fraccionada el orden de salida sigue el punto de ebullición creciente: primero acetona (56 °C), luego hexano (69 °C), finalmente agua (100 °C).' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 4, { fase1, fase2, fase3, fase4 });
    }
})();

