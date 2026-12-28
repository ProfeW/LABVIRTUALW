/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 07:
   FUNCIONES QUÍMICAS INORGÁNICAS Y NOMENCLATURA
   - Simulador Cyber-Lab: "Alquimia Inorgánica: Mapa de Rutas" (Libre + Reto Infinito)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const SVG_MAPA_FUNCIONES = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-route"></i> MAPA DE RUTAS DE FORMACIÓN DE FUNCIONES INORGÁNICAS
        </div>
        <svg viewBox="0 0 840 230" width="100%" style="max-height:230px; display:block;">
            <!-- Ruta Metal -->
            <rect x="20" y="25" width="130" height="44" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8"/><text x="85" y="52" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">METAL (Na, Ca)</text>
            <text x="195" y="42" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">+ O₂ →</text>
            <rect x="240" y="25" width="160" height="44" rx="8" fill="rgba(245,158,11,0.18)" stroke="#f59e0b"/><text x="320" y="45" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">ÓXIDO BÁSICO</text><text x="320" y="60" text-anchor="middle" fill="#cbd5e1" font-size="10">Na₂O, CaO</text>
            <text x="448" y="42" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">+ H₂O →</text>
            <rect x="495" y="25" width="165" height="44" rx="8" fill="rgba(46,204,113,0.18)" stroke="#2ecc71"/><text x="577" y="45" text-anchor="middle" fill="#2ecc71" font-size="11.5" font-weight="800">HIDRÓXIDO (BASE)</text><text x="577" y="60" text-anchor="middle" fill="#cbd5e1" font-size="10">NaOH, Ca(OH)₂</text>

            <!-- Ruta No Metal -->
            <rect x="20" y="155" width="130" height="44" rx="8" fill="rgba(168,85,247,0.18)" stroke="#a855f7"/><text x="85" y="182" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="800">NO METAL (S, C)</text>
            <text x="195" y="172" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">+ O₂ →</text>
            <rect x="240" y="155" width="160" height="44" rx="8" fill="rgba(255,59,107,0.18)" stroke="#ff3b6b"/><text x="320" y="175" text-anchor="middle" fill="#fda4af" font-size="11.5" font-weight="800">ÓXIDO ÁCIDO</text><text x="320" y="190" text-anchor="middle" fill="#cbd5e1" font-size="10">SO₃, CO₂</text>
            <text x="448" y="172" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">+ H₂O →</text>
            <rect x="495" y="155" width="165" height="44" rx="8" fill="rgba(255,59,107,0.22)" stroke="#ff3b6b"/><text x="577" y="175" text-anchor="middle" fill="#ff3b6b" font-size="11.5" font-weight="800">OXÁCIDO (ÁCIDO)</text><text x="577" y="190" text-anchor="middle" fill="#cbd5e1" font-size="10">H₂SO₄, H₂CO₃</text>

            <!-- Convergencia a SAL + AGUA -->
            <line x1="660" y1="47" x2="705" y2="112" stroke="#2ecc71" stroke-width="2.5"/>
            <line x1="660" y1="177" x2="705" y2="112" stroke="#ff3b6b" stroke-width="2.5"/>
            <rect x="705" y="84" width="120" height="58" rx="10" fill="rgba(0,242,254,0.18)" stroke="#00f2fe" stroke-width="2"/>
            <text x="765" y="108" text-anchor="middle" fill="#00f2fe" font-size="12.5" font-weight="800">SAL + H₂O</text>
            <text x="765" y="128" text-anchor="middle" fill="#cbd5e1" font-size="10">Na₂SO₄, CaCO₃</text>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: ['Estados de Oxidación', 'Óxidos Básicos vs. Ácidos', 'Hidróxidos (Bases)', 'Hidrácidos y Oxácidos', 'Sales Neutras y Neutralización'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-sitemap"></i> 1. Reglas de Estados de Oxidación y Funciones Inorgánicas</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-plus-minus" style="color:#38bdf8;"></i> Reglas Clave de Oxidación</h4>
                    <ul style="padding-left:18px;">
                        <li>Elemento libre (O₂, Fe, Cl₂) = <strong>0</strong>.</li>
                        <li>Hidrógeno (H) = <strong>+1</strong> (excepto hidruros metálicos −1).</li>
                        <li>Oxígeno (O) = <strong>−2</strong> (excepto peróxidos −1).</li>
                        <li>Grupo 1 = <strong>+1</strong>; Grupo 2 = <strong>+2</strong>.</li>
                        <li>La suma total en un compuesto neutro siempre es <strong>0</strong>.</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-tags" style="color:#a855f7;"></i> Reconocimiento Rápido por Fórmula</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Óxido:</strong> Elemento + O (CaO básico; SO₂ ácido).</li>
                        <li><strong>Hidróxido (Base):</strong> Metal + (OH)<sub>n</sub> (NaOH, Mg(OH)₂).</li>
                        <li><strong>Ácido:</strong> Inicia con H (HCl hidrácido; H₂SO₄ oxácido).</li>
                        <li><strong>Sal:</strong> Metal + No Metal (NaCl haloidea) o Metal + Oxoanión (Na₂SO₄ oxisal).</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-cloud-rain" style="color:#2ecc71;"></i> Conexión Cotidiana ICFES</h4>
                    <p>Los óxidos ácidos (SO₃, NO₂, CO₂) emitidos por combustión reaccionan con el agua lluvia formando <strong>oxácidos</strong> (H₂SO₄, HNO₃, H₂CO₃) → <strong>lluvia ácida</strong>. Los antiácidos como Mg(OH)₂ son hidróxidos que neutralizan el HCl estomacal formando sal + agua.</p>
                </div>
            </div>
            ${SVG_MAPA_FUNCIONES}
        `,
        ejemplos: [
            {
                titulo: 'Hallar el estado de oxidación del Azufre en H₂SO₄',
                contenidoHtml: `<p><strong>Ecuación de neutralidad:</strong> 2(+1) + S + 4(−2) = 0 → +2 + S − 8 = 0 → <strong>S = +6</strong> (Ácido sulfúrico).</p>`
            },
            {
                titulo: 'Predecir el producto de un óxido con agua',
                contenidoHtml: `<p><strong>Caso 1:</strong> CaO (óxido básico) + H₂O → <strong>Ca(OH)₂</strong> (Hidróxido de calcio).</p><p style="margin-top:6px;"><strong>Caso 2:</strong> SO₃ (óxido ácido) + H₂O → <strong>H₂SO₄</strong> (Ácido sulfúrico).</p>`
            },
            {
                titulo: 'Identificar la función de 4 compuestos en una ecuación de neutralización',
                contenidoHtml: `<p>En <strong>2 NaOH + H₂SO₄ → Na₂SO₄ + 2 H₂O</strong>: NaOH es <strong>Hidróxido</strong>, H₂SO₄ es <strong>Oxácido</strong> y Na₂SO₄ es una <strong>Oxisal neutra</strong>.</p>`
            }
        ],
        preguntasModelo: [
            {
                nivel: 3, competencia: 'uso',
                contexto: 'El ácido nítrico (HNO₃) es un componente importante en la fabricación de fertilizantes y en la lluvia ácida.',
                enunciado: '¿Cuál es el estado de oxidación del Nitrógeno (N) en HNO₃?',
                opciones: ['+5', '+3', '+6', '−3'],
                correcta: 'A', explicacion: 'H(+1) + N + 3·O(−2) = 0 → +1 + N − 6 = 0 → N = +5.',
                distractores: { B: 'Correspondería a HNO₂.', C: 'Excede el grupo 15 del nitrógeno.', D: 'Es el estado en NH₃.' }
            },
            {
                nivel: 5, competencia: 'explicacion',
                contexto: 'Al disolver óxido de calcio (CaO, cal viva) en agua, el papel tornasol rojo se torna azul intenso (carácter básico).',
                enunciado: '¿Qué compuesto se formó al reaccionar CaO con H₂O?',
                opciones: ['Hidróxido de calcio, Ca(OH)₂.', 'Ácido cálcico, H₂CaO₂.', 'Sal de calcio, CaCl₂.', 'Calcio metálico puro y gas oxígeno.'],
                correcta: 'A', explicacion: 'Óxido básico (metal + O) + H₂O siempre produce un hidróxido (base).',
                distractores: { B: 'Los metales forman hidróxidos, no oxácidos.', C: 'No hay cloro en los reactivos.', D: 'No ocurre descomposición elemental.' }
            },
            {
                nivel: 7, competencia: 'indagacion',
                contexto: 'Se hacen reaccionar dos óxidos (X₂O y YO₃) por separado con agua y se mide el pH resultante:',
                visualHtml: `<table><thead><tr><th>Óxido</th><th>pH al disolver en H₂O</th></tr></thead><tbody><tr><td>X₂O</td><td>12,5 (Básico)</td></tr><tr><td>YO₃</td><td>1,8 (Ácido)</td></tr></tbody></table>`,
                enunciado: '¿Qué puede concluirse sobre los elementos X e Y?',
                opciones: ['X es un metal (forma óxido básico → hidróxido) e Y es un no metal (forma óxido ácido → oxácido).', 'Ambos son metales alcalinos.', 'X es un gas noble e Y es un metal.', 'Ambos son no metales.'],
                correcta: 'A', explicacion: 'Óxido metálico + H₂O da pH básico (>7); óxido no metálico + H₂O da pH ácido (<7).',
                distractores: { B: 'Dos metales darían pH básico en ambos.', C: 'Los gases nobles no forman óxidos básicos.', D: 'Dos no metales darían pH ácido en ambos.' }
            }
        ]
    };

    const RUTAS_ALQ = {
        Na: { tipo: 'Metal (Grupo 1, +1)', ox: 'Na₂O (Óxido de sodio — Básico)', hid: 'NaOH (Hidróxido de sodio — Base)', sal: 'NaCl (Cloruro de sodio — Sal)' },
        Ca: { tipo: 'Metal (Grupo 2, +2)', ox: 'CaO (Óxido de calcio — Básico)', hid: 'Ca(OH)₂ (Hidróxido de calcio — Base)', sal: 'CaSO₄ (Sulfato de calcio — Oxisal)' },
        S:  { tipo: 'No Metal (Grupo 16, +6)', ox: 'SO₃ (Trióxido de azufre — Ácido)', hid: 'H₂SO₄ (Ácido sulfúrico — Oxácido)', sal: 'Na₂SO₄ (Sulfato de sodio — Oxisal)' },
        C:  { tipo: 'No Metal (Grupo 14, +4)', ox: 'CO₂ (Dióxido de carbono — Ácido)', hid: 'H₂CO₃ (Ácido carbónico — Oxácido)', sal: 'CaCO₃ (Carbonato de calcio — Oxisal)' }
    };

    const RETOS_FUNC = [
        { f: 'Mg(OH)₂', t: 'Hidróxido', exp: 'Metal + grupo (OH) → Hidróxido de magnesio.' },
        { f: 'H₂SO₄', t: 'Oxácido', exp: 'H + No metal + O → Ácido sulfúrico (oxácido).' },
        { f: 'HCl', t: 'Hidrácido', exp: 'H + No metal sin oxígeno → Ácido clorhídrico (hidrácido).' },
        { f: 'Fe₂O₃', t: 'Óxido Básico', exp: 'Metal (Fe) + O → Óxido básico.' },
        { f: 'SO₂', t: 'Óxido Ácido', exp: 'No metal (S) + O → Óxido ácido.' },
        { f: 'KNO₃', t: 'Sal', exp: 'Metal (K) + oxoanión (NO₃⁻) → Oxisal neutra.' },
        { f: 'NaCl', t: 'Sal', exp: 'Metal (Na) + No metal (Cl) → Sal haloidea.' },
        { f: 'CO₂', t: 'Óxido Ácido', exp: 'No metal (C) + O → Óxido ácido.' },
        { f: 'Al(OH)₃', t: 'Hidróxido', exp: 'Metal (Al) + 3(OH) → Hidróxido de aluminio.' },
        { f: 'HNO₃', t: 'Oxácido', exp: 'H + N + O → Ácido nítrico.' }
    ];

    const fase2 = {
        titulo: 'Alquimia Inorgánica: Mapa de Rutas',
        descripcion: 'Selecciona un metal o no metal y aplica reacciones secuenciales (+ O₂, + H₂O, + Neutralización) para iluminar la ruta de formación.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 300px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <div id="aq-reto-box" style="display:none; background:rgba(245,158,11,0.12); border:1px solid #f59e0b; border-radius:10px; padding:12px;">
                            <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:#f59e0b; font-weight:800; margin-bottom:6px;">
                                <span><i class="fa-solid fa-trophy"></i> CLASIFICADOR EXPRESS</span>
                                <span id="aq-streak">Racha: 0</span>
                            </div>
                            <div id="aq-f-show" style="font-size:2rem; font-weight:800; text-align:center; color:#00f2fe; margin:8px 0; font-family:'Fira Code',monospace;">H₂SO₄</div>
                            <select id="aq-pred" style="width:100%; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); margin-bottom:8px;">
                                <option value="">Clasifica la función química...</option>
                                <option value="Óxido Básico">Óxido Básico</option>
                                <option value="Óxido Ácido">Óxido Ácido</option>
                                <option value="Hidróxido">Hidróxido (Base)</option>
                                <option value="Hidrácido">Hidrácido</option>
                                <option value="Oxácido">Oxácido</option>
                                <option value="Sal">Sal</option>
                            </select>
                            <div style="display:flex; gap:8px;">
                                <button id="aq-check" class="ps-btn-primary" style="flex:1; padding:8px; font-size:0.82rem; justify-content:center;">Comprobar</button>
                                <button id="aq-next" style="padding:8px 12px; border-radius:8px; background:rgba(0,242,254,0.15); color:#00f2fe; border:1px solid #00f2fe; cursor:pointer; font-weight:700; font-size:0.8rem;">Nuevo</button>
                            </div>
                            <div id="aq-fb" class="ps-feedback-box" style="margin-top:8px; padding:10px; font-size:0.8rem;"></div>
                        </div>

                        <div id="aq-libre-box" style="display:flex; flex-direction:column; gap:10px;">
                            <label style="font-size:0.8rem; color:#94a3b8;">Elemento inicial:</label>
                            <select id="aq-el" style="width:100%; padding:9px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(0,242,254,0.35);">
                                <option value="Na">Sodio (Na — Metal +1)</option>
                                <option value="Ca">Calcio (Ca — Metal +2)</option>
                                <option value="S">Azufre (S — No Metal +6)</option>
                                <option value="C">Carbono (C — No Metal +4)</option>
                            </select>
                            <button class="ps-btn-primary" style="justify-content:center; padding:9px; font-size:0.84rem;" id="aq-step1">Paso 1: Reaccionar con + O₂</button>
                            <button class="ps-btn-print" style="justify-content:center;" id="aq-step2">Paso 2: Reaccionar con + H₂O</button>
                            <button class="ps-btn-print" style="justify-content:center;" id="aq-step3">Paso 3: Neutralizar (+ Ácido/Base)</button>
                        </div>
                    </div>

                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:20px; display:flex; flex-direction:column; gap:14px;">
                        <div style="font-size:0.82rem; color:#00f2fe; font-weight:700;">RUTA DE SÍNTESIS ACTIVA</div>
                        <div id="aq-flow" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:12px;"></div>
                    </div>
                </div>
            `;

            const selEl = document.getElementById('aq-el');
            let paso = 0, reto = null, racha = 0;

            function renderFlow() {
                const k = selEl.value, r = RUTAS_ALQ[k];
                const cards = [
                    { t: '0. Elemento', v: `${k} (${r.tipo})`, on: true, c: '#38bdf8' },
                    { t: '1. + O₂ → Óxido', v: r.ox, on: paso >= 1, c: '#f59e0b' },
                    { t: '2. + H₂O → Base/Ácido', v: r.hid, on: paso >= 2, c: '#a855f7' },
                    { t: '3. Neutralización → Sal', v: r.sal, on: paso >= 3, c: '#2ecc71' }
                ];
                document.getElementById('aq-flow').innerHTML = cards.map(c => `
                    <div style="padding:14px; border-radius:12px; background:${c.on ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)'}; border:1px solid ${c.on ? c.c : 'rgba(255,255,255,0.08)'}; opacity:${c.on ? 1 : 0.45};">
                        <div style="font-size:0.74rem; color:${c.c}; font-weight:800; margin-bottom:6px;">${c.t}</div>
                        <div style="font-size:0.9rem; color:#fff; font-weight:700;">${c.v}</div>
                    </div>
                `).join('');
            }

            function nuevoReto() {
                reto = RETOS_FUNC[Math.floor(Math.random() * RETOS_FUNC.length)];
                document.getElementById('aq-f-show').textContent = reto.f;
                document.getElementById('aq-pred').value = '';
                document.getElementById('aq-fb').className = 'ps-feedback-box';
            }

            selEl.onchange = () => { paso = 0; renderFlow(); };
            document.getElementById('aq-step1').onclick = () => { paso = 1; renderFlow(); };
            document.getElementById('aq-step2').onclick = () => { paso = 2; renderFlow(); };
            document.getElementById('aq-step3').onclick = () => { paso = 3; renderFlow(); };

            document.getElementById('aq-check').onclick = () => {
                if (!reto) return;
                const p = document.getElementById('aq-pred').value;
                const fb = document.getElementById('aq-fb');
                if (p === reto.t) {
                    racha++; document.getElementById('aq-streak').textContent = `Racha: ${racha}`;
                    fb.className = 'ps-feedback-box show ok'; fb.innerHTML = `✔ ¡Correcto! ${reto.exp}`;
                } else {
                    racha = 0; document.getElementById('aq-streak').textContent = `Racha: 0`;
                    fb.className = 'ps-feedback-box show err'; fb.innerHTML = `✘ Es <strong>${reto.t}</strong>. ${reto.exp}`;
                }
            };
            document.getElementById('aq-next').onclick = nuevoReto;
            renderFlow();

            return {
                setMode: (m) => {
                    document.getElementById('aq-reto-box').style.display = m === 'reto' ? 'block' : 'none';
                    document.getElementById('aq-libre-box').style.display = m === 'libre' ? 'flex' : 'none';
                    if (m === 'reto' && !reto) nuevoReto();
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'El compuesto NaOH es muy utilizado en la fabricación de jabones.', enunciado: '¿A qué función química inorgánica pertenece el NaOH?', opciones: ['Hidróxido (Base).', 'Oxácido.', 'Óxido ácido.', 'Sal haloidea.'], correcta: 'A', explicacion: 'Metal + grupo OH⁻ identifica un hidróxido.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'El CO₂ liberado por vehículos se disuelve en el agua de lluvia generando ácido carbónico (H₂CO₃).', enunciado: '¿Por qué el CO₂ se clasifica como óxido ácido?', opciones: ['Porque está formado por un no metal (C) y oxígeno, y al reaccionar con agua produce un ácido.', 'Porque contiene átomos de hidrógeno.', 'Porque es un metal alcalino.', 'Porque neutraliza ácidos formando agua.'], correcta: 'A', explicacion: 'Óxido de no metal + H₂O → oxácido.' },
        { nivel: 3, competencia: 'uso', contexto: 'En el compuesto K₂Cr₂O₇ (dicromato de potasio), K = +1 y O = −2.', enunciado: '¿Cuál es el estado de oxidación del Cromo (Cr)?', opciones: ['+6', '+3', '+7', '+2'], correcta: 'A', explicacion: '2(+1) + 2·Cr + 7(−2) = 0 → 2Cr = 12 → Cr = +6.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'La tabla muestra 4 compuestos:', visualHtml: `<table><thead><tr><th>Compuesto</th><th>HCl</th><th>CaO</th><th>Mg(OH)₂</th><th>NaNO₃</th></tr></thead><tbody><tr><td><strong>Función</strong></td><td>?</td><td>?</td><td>?</td><td>?</td></tr></tbody></table>`, enunciado: '¿Cuál es la clasificación correcta en orden?', opciones: ['Hidrácido, óxido básico, hidróxido, sal.', 'Oxácido, óxido ácido, sal, hidróxido.', 'Sal, hidróxido, ácido, óxido.', 'Hidrácido, óxido ácido, sal, base.'], correcta: 'A', explicacion: 'HCl (hidrácido), CaO (óxido básico), Mg(OH)₂ (hidróxido), NaNO₃ (oxisal).' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Cuando se quema cinta de magnesio en aire se forma un polvo blanco (MgO) que al agregarse en agua forma Mg(OH)₂.', enunciado: '¿Qué secuencia de funciones se produjo?', opciones: ['Metal → Óxido básico → Hidróxido.', 'No metal → Óxido ácido → Oxácido.', 'Metal → Sal → Ácido.', 'Hidróxido → Óxido → Metal.'], correcta: 'A', explicacion: '2Mg + O₂ → 2MgO; MgO + H₂O → Mg(OH)₂.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un estudiante analiza el compuesto FeCl₃ y el FeCl₂.', enunciado: '¿Qué estados de oxidación presenta el Hierro en FeCl₃ y FeCl₂ sabiendo que Cl = −1?', opciones: ['+3 en FeCl₃ (cloruro férrico) y +2 en FeCl₂ (cloruro ferroso).', '+1 en ambos.', '+3 en FeCl₂ y +2 en FeCl₃.', '−3 y −2.'], correcta: 'A', explicacion: 'En FeCl₃: Fe + 3(−1) = 0 → +3; en FeCl₂: Fe + 2(−1) = 0 → +2.' },
        { nivel: 7, competencia: 'uso', contexto: 'La reacción de neutralización entre KOH y HCl produce sal y agua: KOH + HCl → X + H₂O.', enunciado: '¿Cuál es la fórmula y función del producto X?', opciones: ['KCl (sal haloidea).', 'KClO₃ (oxisal).', 'KH (hidruro).', 'K₂O (óxido básico).'], correcta: 'A', explicacion: 'El catión K⁺ y el anión Cl⁻ forman KCl (cloruro de potasio).' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Un óxido de nitrógeno (NO₂) emitido por motores diésel sube a las nubes y reacciona con agua formando HNO₃.', enunciado: '¿Qué impacto ambiental directo explica esta reacción?', opciones: ['Formación de lluvia ácida que acidifica suelos y cuerpos de agua.', 'Formación de hidróxidos básicos que fertilizan lagos.', 'Aumento de oxígeno puro en ríos.', 'Neutralización de gases nobles.'], correcta: 'A', explicacion: 'Los óxidos de nitrógeno y azufre forman oxácidos fuertes (HNO₃, H₂SO₄) responsables de la lluvia ácida.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'En el ion sulfato (SO₄²⁻), la suma de estados de oxidación debe igualar la carga del ion (−2).', enunciado: '¿Cuál es el estado de oxidación del Azufre en SO₄²⁻?', opciones: ['+6', '+4', '+2', '−2'], correcta: 'A', explicacion: 'S + 4(−2) = −2 → S − 8 = −2 → S = +6.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un técnico tiene dos polvos blancos (CaO y P₄O₁₀) sin etiqueta. Disuelve una pizca de cada uno en agua con fenolftaleína (incolora en ácido, fucsia en base).', visualHtml: `<table><thead><tr><th>Muestra</th><th>Color con fenolftaleína</th></tr></thead><tbody><tr><td>Polvo 1</td><td>Fucsia intenso</td></tr><tr><td>Polvo 2</td><td>Incoloro (pH 2)</td></tr></tbody></table>`, enunciado: '¿Cómo identifica correctamente cada polvo?', opciones: ['Polvo 1 es CaO (óxido básico → Ca(OH)₂ fucsia) y Polvo 2 es P₄O₁₀ (óxido ácido → H₃PO₄ incoloro).', 'Polvo 1 es P₄O₁₀ y Polvo 2 es CaO.', 'Ambos son hidróxidos.', 'No se pueden distinguir con indicadores de pH.'], correcta: 'A', explicacion: 'CaO + H₂O → Ca(OH)₂ (base, fucsia); P₄O₁₀ + 6H₂O → 4H₃PO₄ (ácido, incoloro).' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El compuesto H₂SO₄ es el ácido de las baterías de automóvil.', enunciado: '¿Qué función química representa H₂SO₄?', opciones: ['Oxácido.', 'Hidróxido.', 'Óxido básico.', 'Sal haloidea.'], correcta: 'A', explicacion: 'Contiene H, no metal (S) y oxígeno → oxácido.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'La leche de magnesia contiene Mg(OH)₂ y se toma para aliviar la acidez estomacal (HCl).', enunciado: '¿Por qué funciona el Mg(OH)₂ contra el HCl?', opciones: ['Porque es un hidróxido (base) que neutraliza al ácido formando sal (MgCl₂) y agua.', 'Porque es un ácido más fuerte que el HCl.', 'Porque es un óxido ácido.', 'Porque congela el estómago.'], correcta: 'A', explicacion: 'Base + Ácido → Sal + Agua (neutralización).' },
        { nivel: 3, competencia: 'uso', contexto: 'En el permanganato de potasio (KMnO₄), K = +1 y O = −2.', enunciado: '¿Cuál es el estado de oxidación del Manganeso (Mn)?', opciones: ['+7', '+4', '+2', '+5'], correcta: 'A', explicacion: '+1 + Mn + 4(−2) = 0 → Mn = +7.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Identifica la función de: SO₃, LiOH, HBr, CaCO₃.', visualHtml: `<table><thead><tr><th>SO₃</th><th>LiOH</th><th>HBr</th><th>CaCO₃</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>3</td><td>4</td></tr></tbody></table>`, enunciado: 'El orden correcto es:', opciones: ['Óxido ácido, hidróxido, hidrácido, sal.', 'Óxido básico, sal, oxácido, base.', 'Sal, óxido, base, ácido.', 'Oxácido, hidróxido, sal, óxido.'], correcta: 'A', explicacion: 'SO₃ (óxido ácido), LiOH (hidróxido), HBr (hidrácido), CaCO₃ (oxisal).' },
        { nivel: 5, competencia: 'explicacion', contexto: 'El óxido de sodio (Na₂O) reacciona violentamente con agua.', enunciado: '¿Cuál es el producto esperado?', opciones: ['NaOH (hidróxido de sodio).', 'H₂NaO (ácido sódico).', 'NaCl (sal común).', 'Gas sodio puro.'], correcta: 'A', explicacion: 'Na₂O + H₂O → 2 NaOH.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'El Cobre forma dos óxidos: Cu₂O y CuO.', enunciado: '¿Cuáles son los estados de oxidación del Cu en Cu₂O y CuO respectivamente?', opciones: ['+1 y +2.', '+2 y +1.', '+2 y +4.', '−1 y −2.'], correcta: 'A', explicacion: 'En Cu₂O: 2Cu − 2 = 0 → +1. En CuO: Cu − 2 = 0 → +2.' },
        { nivel: 7, competencia: 'uso', contexto: 'En la reacción Ca(OH)₂ + H₂CO₃ → X + 2 H₂O:', enunciado: '¿Cuál es la fórmula de la sal X formada?', opciones: ['CaCO₃', 'Ca₂CO₃', 'Ca(CO₃)₂', 'CaO'], correcta: 'A', explicacion: 'Ca²⁺ + CO₃²⁻ → CaCO₃ (carbonato de calcio).' },
        { nivel: 8, competencia: 'explicacion', contexto: 'En la fórmula del peróxido de hidrógeno (agua oxigenada, H₂O₂), el H tiene estado +1.', enunciado: '¿Cuál es el estado de oxidación excepcional del Oxígeno en H₂O₂?', opciones: ['−1', '−2', '+2', '0'], correcta: 'A', explicacion: '2(+1) + 2·O = 0 → O = −1 (regla de peróxidos).' },
        { nivel: 9, competencia: 'indagacion', contexto: 'En el ion nitrato (NO₃⁻), la carga total es −1.', enunciado: '¿Cuál es el estado de oxidación del Nitrógeno en NO₃⁻?', opciones: ['+5', '+3', '+6', '−1'], correcta: 'A', explicacion: 'N + 3(−2) = −1 → N = +5.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un suelo agrícola está demasiado ácido (pH 4,5) por exceso de fertilizantes. Un agrónomo aplica cal agrícola (CaO o Ca(OH)₂).', enunciado: '¿Qué fundamento químico explica la corrección del pH del suelo?', opciones: ['El CaO forma Ca(OH)₂ con la humedad del suelo, un hidróxido básico que neutraliza los ácidos del terreno formando sales y agua.', 'El CaO es un óxido ácido que baja aún más el pH.', 'El calcio evapora el agua lluvia.', 'El CaO es un gas noble inerte.'], correcta: 'A', explicacion: 'Óxido básico / hidróxido neutraliza la acidez del suelo elevando el pH hacia la neutralidad.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 7, { fase1, fase2, fase3, fase4 });
    }
})();

