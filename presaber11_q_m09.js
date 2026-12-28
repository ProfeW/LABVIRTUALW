/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 09:
   ESTEQUIOMETRÍA, REACTIVO LÍMITE Y RENDIMIENTO
   - Simulador Cyber-Lab: "EstequioFactory: Reactor de Producción" (Chart.js + Reto Infinito)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const SVG_REACTIVO_LIMITE = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-industry"></i> VISUALIZACIÓN MOLECULAR DEL REACTIVO LÍMITE (2 H₂ + O₂ → 2 H₂O)
        </div>
        <svg viewBox="0 0 820 155" width="100%" style="max-height:155px; display:block;">
            <rect x="20" y="18" width="330" height="120" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8"/>
            <text x="185" y="38" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">ANTES: 4 mol H₂ + 3 mol O₂</text>
            <text x="185" y="74" text-anchor="middle" fill="#e2e8f0" font-size="14">🔵🔵  🔵🔵  🔵🔵  🔵🔵  (4 H₂)</text>
            <text x="185" y="110" text-anchor="middle" fill="#fda4af" font-size="14">🔴🔴  🔴🔴  🔴🔴  (3 O₂)</text>
            <text x="395" y="84" text-anchor="middle" fill="#f59e0b" font-size="22" font-weight="800">→</text>
            <rect x="440" y="18" width="360" height="120" rx="10" fill="rgba(46,204,113,0.08)" stroke="#2ecc71"/>
            <text x="620" y="38" text-anchor="middle" fill="#2ecc71" font-size="12" font-weight="800">DESPUÉS: 4 mol H₂O + 1 mol O₂ SOBRANTE</text>
            <text x="620" y="74" text-anchor="middle" fill="#00f2fe" font-size="13">💧H₂O  💧H₂O  💧H₂O  💧H₂O</text>
            <text x="620" y="110" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">Límite: H₂ (0 sobra) | Exceso: O₂ (sobra 1 mol 🔴🔴)</text>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: ['Mol y Masa Molar (g/mol)', 'Relaciones Mol-Mol y Masa-Masa', 'Reactivo Límite (RL)', 'Reactivo en Exceso y Sobrante', 'Porcentaje de Rendimiento (%R)'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-industry"></i> 1. Estequiometría, Reactivo Límite y Rendimiento</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-scale-balanced" style="color:#38bdf8;"></i> Puente Mol-Mol</h4>
                    <p>Una ecuación balanceada relaciona <strong>MOLES</strong> (no gramos directamente). Siempre convierte primero los gramos a moles usando <strong>n = m / MM</strong>, aplica la relación de coeficientes y convierte de nuevo a gramos.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#ff3b6b;">
                    <h4><i class="fa-solid fa-hourglass-end" style="color:#ff3b6b;"></i> Reactivo Límite vs. Exceso</h4>
                    <p>El <strong>Reactivo Límite (RL)</strong> es el que se agota primero y <strong>determina la cantidad máxima de producto</strong>. Para hallarlo divide los moles disponibles de cada reactivo entre su coeficiente estequiométrico: el cociente menor es el RL.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-gauge-high" style="color:#2ecc71;"></i> Porcentaje de Rendimiento</h4>
                    <div style="background:rgba(46,204,113,0.12); border:1px solid rgba(46,204,113,0.35); border-radius:8px; padding:8px; text-align:center; font-family:'Fira Code',monospace; color:#2ecc71; font-weight:700; margin-bottom:6px;">
                        %R = (Rend. Real / Rend. Teórico) × 100
                    </div>
                    <p>En la práctica real siempre %R ≤ 100% por pérdidas o reacciones secundarias.</p>
                </div>
            </div>
            ${SVG_REACTIVO_LIMITE}
        `,
        ejemplos: [
            { titulo: 'Hallar reactivo límite y gramos de agua en 2 H₂ + O₂ → 2 H₂O', contenidoHtml: `<p><strong>Datos:</strong> 8 g de H₂ (MM = 2) y 32 g de O₂ (MM = 32).<br><strong>1. Moles:</strong> H₂ = 8/2 = 4 mol; O₂ = 32/32 = 1 mol.<br><strong>2. Cociente por coeficiente:</strong> H₂: 4/2 = 2; O₂: 1/1 = 1 → <strong>RL = O₂</strong>.<br><strong>3. Producto:</strong> 1 mol O₂ produce 2 mol H₂O = 2 × 18 = <strong>36 g H₂O</strong>. Sobran 2 mol (4 g) de H₂.</p>` },
            { titulo: 'Calcular porcentaje de rendimiento industrial', contenidoHtml: `<p>Si teóricamente debían obtenerse 50 g de NH₃ pero el reactor produjo 40 g reales: %R = (40 / 50) × 100 = <strong>80%</strong>.</p>` },
            { titulo: 'Identificar el reactivo límite desde una tabla experimental ICFES', contenidoHtml: `<p>Si en un experimento duplicas la masa del Reactivo A (manteniendo fijo B) y la masa de producto NO aumenta, significa que <strong>B era el reactivo límite</strong> y A estaba en exceso.</p>` }
        ],
        preguntasModelo: [
            {
                nivel: 4, competencia: 'uso',
                contexto: 'En la síntesis de amoníaco: N₂ + 3 H₂ → 2 NH₃ (MM: N₂=28, H₂=2, NH₃=17 g/mol), se mezclan 1 mol de N₂ con 6 moles de H₂.',
                enunciado: '¿Cuál es el reactivo límite y cuántos moles de NH₃ se forman como máximo?',
                opciones: ['RL: N₂; se forman 2 moles de NH₃ y sobran 3 moles de H₂.', 'RL: H₂; se forman 4 moles de NH₃.', 'No sobra ningún reactivo.', 'Se forman 7 moles de NH₃.'],
                correcta: 'A', explicacion: '1 mol N₂ solo requiere 3 mol H₂; como hay 6 mol H₂, N₂ se agota primero formando 2 mol NH₃ y sobrando 3 mol H₂.',
                distractores: { B: 'No hay suficiente N₂ para formar 4 mol NH₃.', C: 'Sobran 3 moles de H₂.', D: 'Los moles no se suman directamente.' }
            },
            {
                nivel: 6, competencia: 'explicacion',
                contexto: 'En una fábrica de vidrio se combinan 60 g de SiO₂ con exceso de carbono esperando teóricamente 40 g de producto, pero solo se obtienen 30 g.',
                enunciado: '¿Cuál fue el porcentaje de rendimiento del reactor?',
                opciones: ['75%', '50%', '133%', '30%'],
                correcta: 'A', explicacion: '(30 / 40) × 100 = 75%.',
                distractores: { B: 'Divide 30/60 usando el reactivo en vez del producto teórico.', C: 'Invierte la fracción; el rendimiento real no supera 100%.', D: 'Confunde gramos con porcentaje.' }
            },
            {
                nivel: 8, competencia: 'indagacion',
                contexto: 'Se realizan tres ensayos de la reacción A + B → C manteniendo fija la masa de B en 10 g:',
                visualHtml: `<table><thead><tr><th>Ensayo</th><th>Masa A (g)</th><th>Masa B (g)</th><th>Masa C formada (g)</th></tr></thead><tbody><tr><td>1</td><td>5</td><td>10</td><td>10</td></tr><tr><td>2</td><td>10</td><td>10</td><td>20</td></tr><tr><td>3</td><td>15</td><td>10</td><td>20</td></tr></tbody></table>`,
                enunciado: '¿Por qué al aumentar A de 10 g a 15 g en el Ensayo 3 la masa de producto C se mantuvo en 20 g?',
                opciones: ['Porque B (10 g) se agotó por completo al combinarse con 10 g de A, convirtiéndose en el reactivo límite y dejando 5 g de A sin reaccionar.', 'Porque la reacción dejó de ocurrir en el Ensayo 3.', 'Porque A destruye el producto C.', 'Porque C se evaporó en el Ensayo 3.'],
                correcta: 'A', explicacion: '10 g A + 10 g B = 20 g C exactos; al añadir 5 g extra de A ya no queda B para reaccionar.',
                distractores: { B: 'Sí ocurrió y formó 20 g de C.', C: 'A es reactivo, no destruye C.', D: 'La constancia en 20 g indica límite estequiométrico.' }
            }
        ]
    };

    const REAC_EF = [
        { nom: 'Síntesis Agua: 2 H₂ + O₂ → 2 H₂O', a: 'H₂', b: 'O₂', p: 'H₂O', ca: 2, cb: 1, cp: 2, mma: 2, mmb: 32, mmp: 18 },
        { nom: 'Haber: N₂ + 3 H₂ → 2 NH₃', a: 'N₂', b: 'H₂', p: 'NH₃', ca: 1, cb: 3, cp: 2, mma: 28, mmb: 2, mmp: 17 },
        { nom: 'Combustión: CH₄ + 2 O₂ → CO₂ + 2 H₂O', a: 'CH₄', b: 'O₂', p: 'CO₂', ca: 1, cb: 2, cp: 1, mma: 16, mmb: 32, mmp: 44 }
    ];

    const fase2 = {
        titulo: 'EstequioFactory: Reactor de Producción',
        descripcion: 'Dosifica las masas iniciales (g) de Reactivo A, Reactivo B y el % de rendimiento. Observa en vivo el reactivo límite, el producto real y el sobrante.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 310px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <select id="ef-sel" style="width:100%; padding:9px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(0,242,254,0.35);">
                            ${REAC_EF.map((r, i) => `<option value="${i}">${r.nom}</option>`).join('')}
                        </select>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span id="ef-la">Masa A</span><strong id="ef-ma-v" style="color:#38bdf8;">20 g</strong></div>
                            <input type="range" id="ef-ma" min="2" max="100" step="2" value="20" style="width:100%; accent-color:#38bdf8;">
                        </div>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span id="ef-lb">Masa B</span><strong id="ef-mb-v" style="color:#a855f7;">64 g</strong></div>
                            <input type="range" id="ef-mb" min="2" max="128" step="2" value="64" style="width:100%; accent-color:#a855f7;">
                        </div>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Rendimiento Reactor (%R)</span><strong id="ef-r-v" style="color:#2ecc71;">100%</strong></div>
                            <input type="range" id="ef-r" min="50" max="100" step="5" value="100" style="width:100%; accent-color:#2ecc71;">
                        </div>
                        <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(0,242,254,0.2); border-radius:10px; padding:12px; font-size:0.82rem; display:flex; flex-direction:column; gap:5px;">
                            <div>Reactivo Límite: <strong id="ef-rl" style="color:#ff3b6b;">—</strong></div>
                            <div>Producto Teórico: <strong id="ef-pt" style="color:#00f2fe;">—</strong></div>
                            <div>Producto Real (%R): <strong id="ef-pr" style="color:#2ecc71;">—</strong></div>
                            <div>Sobrante en Exceso: <strong id="ef-sob" style="color:#f59e0b;">—</strong></div>
                        </div>
                    </div>
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                        <div style="height:295px; position:relative;"><canvas id="ef-chart"></canvas></div>
                    </div>
                </div>
            `;

            const sel = document.getElementById('ef-sel');
            const ma = document.getElementById('ef-ma');
            const mb = document.getElementById('ef-mb');
            const rr = document.getElementById('ef-r');
            let chart = null;

            function update() {
                const r = REAC_EF[Number(sel.value)];
                const mA = Number(ma.value), mB = Number(mb.value), rend = Number(rr.value) / 100;
                document.getElementById('ef-la').textContent = `Masa ${r.a} (MM=${r.mma})`;
                document.getElementById('ef-lb').textContent = `Masa ${r.b} (MM=${r.mmb})`;
                document.getElementById('ef-ma-v').textContent = `${mA} g`;
                document.getElementById('ef-mb-v').textContent = `${mB} g`;
                document.getElementById('ef-r-v').textContent = `${Math.round(rend * 100)}%`;

                const nA = mA / r.mma, nB = mB / r.mmb;
                const xA = nA / r.ca, xB = nB / r.cb;
                const avance = Math.min(xA, xB);
                const rl = xA <= xB ? r.a : r.b;

                const nProdT = avance * r.cp;
                const mProdT = nProdT * r.mmp;
                const mProdR = mProdT * rend;
                const sobA = Math.max(0, (nA - avance * r.ca) * r.mma);
                const sobB = Math.max(0, (nB - avance * r.cb) * r.mmb);

                document.getElementById('ef-rl').textContent = rl;
                document.getElementById('ef-pt').textContent = `${mProdT.toFixed(1)} g de ${r.p}`;
                document.getElementById('ef-pr').textContent = `${mProdR.toFixed(1)} g de ${r.p}`;
                document.getElementById('ef-sob').textContent = sobA > 0.05 ? `${sobA.toFixed(1)} g de ${r.a}` : (sobB > 0.05 ? `${sobB.toFixed(1)} g de ${r.b}` : '0 g (Exacto)');

                if (chart) chart.destroy();
                chart = new Chart(document.getElementById('ef-chart').getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: [`Inicial ${r.a}`, `Inicial ${r.b}`, `Producto Real (${r.p})`, `Sobrante ${sobA > sobB ? r.a : r.b}`],
                        datasets: [{
                            label: 'Masa (gramos)',
                            data: [mA, mB, Number(mProdR.toFixed(1)), Number(Math.max(sobA, sobB).toFixed(1))],
                            backgroundColor: ['#38bdf8', '#a855f7', '#2ecc71', '#f59e0b'],
                            borderRadius: 6
                        }]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false, animation: false,
                        scales: {
                            x: { ticks: { color: '#cbd5e1' }, grid: { display: false } },
                            y: { beginAtZero: true, title: { display: true, text: 'Masa (g)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        },
                        plugins: { legend: { display: false } }
                    }
                });
            }

            sel.onchange = update; ma.oninput = update; mb.oninput = update; rr.oninput = update;
            update();
            return { setMode: () => {} };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'La masa molar del agua (H₂O) es 18 g/mol.', enunciado: '¿Cuántos moles hay en 36 g de agua pura?', opciones: ['2 moles', '1 mol', '0,5 moles', '18 moles'], correcta: 'A', explicacion: 'n = 36 g / 18 g/mol = 2 mol.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'En una receta química 2 A + B → C, si se agota completamente B mientras todavía queda mucho A en el reactor:', enunciado: '¿Por qué se detiene la formación del producto C?', opciones: ['Porque B es el reactivo límite y sin él los átomos sobrantes de A no pueden formar más C.', 'Porque A destruye el producto C.', 'Porque el reactor perdió toda su temperatura.', 'Porque el rendimiento superó 100%.'], correcta: 'A', explicacion: 'Al agotarse el reactivo límite la reacción se detiene.' },
        { nivel: 3, competencia: 'uso', contexto: 'Según 2 H₂ + O₂ → 2 H₂O:', enunciado: '¿Cuántos moles de O₂ se necesitan para reaccionar completamente con 6 moles de H₂?', opciones: ['3 moles de O₂.', '6 moles de O₂.', '12 moles de O₂.', '1 mol de O₂.'], correcta: 'A', explicacion: 'Relación 2 H₂ : 1 O₂ → 6 / 2 = 3 moles de O₂.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En la reacción C + O₂ → CO₂ (MM: C=12, O₂=32, CO₂=44 g/mol), se hacen reaccionar 24 g de C con 64 g de O₂.', enunciado: '¿Cuántos gramos de CO₂ se forman?', opciones: ['88 g', '44 g', '64 g', '24 g'], correcta: 'A', explicacion: '2 mol C + 2 mol O₂ → 2 mol CO₂ = 2 × 44 = 88 g.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Si un proceso industrial tiene rendimiento teórico de 80 kg pero solo obtiene 64 kg reales:', enunciado: '¿Cuál es el porcentaje de rendimiento?', opciones: ['80%', '64%', '125%', '20%'], correcta: 'A', explicacion: '(64 / 80) × 100 = 80%.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se mezclan 4 moles de H₂ con 4 moles de O₂ según 2 H₂ + O₂ → 2 H₂O.', enunciado: '¿Cuál es el reactivo límite y cuántos moles de exceso sobran?', opciones: ['RL: H₂; sobran 2 moles de O₂.', 'RL: O₂; sobran 2 moles de H₂.', 'No sobra nada.', 'Sobran 4 moles de agua.'], correcta: 'A', explicacion: '4 mol H₂ consumen solo 2 mol O₂ → sobran 4 − 2 = 2 mol O₂.' },
        { nivel: 7, competencia: 'uso', contexto: 'En CaCO₃ → CaO + CO₂ (MM: CaCO₃=100, CaO=56, CO₂=44 g/mol):', enunciado: '¿Cuántos gramos de CaO se obtienen al descomponer completamente 200 g de CaCO₃?', opciones: ['112 g', '56 g', '88 g', '200 g'], correcta: 'A', explicacion: '200 g = 2 mol CaCO₃ → 2 mol CaO = 2 × 56 = 112 g.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'En un reactor se combinan 10 g de H₂ (5 mol) con 32 g de O₂ (1 mol) para formar agua.', enunciado: '¿Por qué el H₂ NO es el reactivo límite a pesar de tener menor masa inicial (10 g vs. 32 g)?', opciones: ['Porque la estequiometría depende de los MOLES y no de los gramos: 10 g de H₂ equivalen a 5 moles, más del doble de los 2 moles requeridos por 1 mol de O₂.', 'Porque el oxígeno siempre es límite.', 'Porque 10 g es mayor que 32 g.', 'Porque el H₂ es más pesado que el O₂.'], correcta: 'A', explicacion: 'Su masa molar es 16 veces menor, por lo que 10 g de H₂ representan 5 moles (en exceso).' },
        { nivel: 9, competencia: 'indagacion', contexto: 'La tabla muestra resultados de 3 pruebas de X + 2Y → Z:', visualHtml: `<table><thead><tr><th>Prueba</th><th>Moles X</th><th>Moles Y</th><th>Moles Z formados</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>2</td><td>1</td></tr><tr><td>2</td><td>2</td><td>4</td><td>2</td></tr><tr><td>3</td><td>2</td><td>6</td><td>2</td></tr></tbody></table>`, enunciado: '¿Cuál es el reactivo límite en la Prueba 1 y en la Prueba 3 respectivamente?', opciones: ['En la Prueba 1 es Y; en la Prueba 3 es X.', 'En ambas es X.', 'En ambas es Y.', 'En la Prueba 1 es X; en la 3 es Y.'], correcta: 'A', explicacion: 'En Prueba 1 hay 2 mol Y (solo forma 1 mol Z, sobra X). En Prueba 3 hay 2 mol X (solo forma 2 mol Z, sobran 2 mol Y).' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En la síntesis N₂ + 3 H₂ → 2 NH₃ (MM: N₂=28, NH₃=17), reaccionan 28 g de N₂ con exceso de H₂ y un rendimiento real del 50%.', enunciado: '¿Cuántos gramos reales de NH₃ se obtienen?', opciones: ['17 g de NH₃.', '34 g de NH₃.', '68 g de NH₃.', '8,5 g de NH₃.'], correcta: 'A', explicacion: 'Teórico = 2 mol NH₃ = 34 g; al 50% de rendimiento real = 17 g.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'La masa molar del CO₂ es 44 g/mol.', enunciado: '¿Cuántos gramos pesan 0,5 moles de CO₂?', opciones: ['22 g', '44 g', '88 g', '11 g'], correcta: 'A', explicacion: '0,5 × 44 = 22 g.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Un fabricante desea que el reactivo más costoso de una síntesis se consuma al 100% sin desperdiciarse.', enunciado: '¿Cómo debe diseñar la proporción de reactivos en el reactor?', opciones: ['Colocar el reactivo costoso como reactivo límite y el más barato en ligero exceso.', 'Colocar el reactivo costoso en gran exceso.', 'Reducir el rendimiento al 10%.', 'No balancear la ecuación.'], correcta: 'A', explicacion: 'El reactivo límite se consume totalmente.' },
        { nivel: 3, competencia: 'uso', contexto: 'Según CH₄ + 2 O₂ → CO₂ + 2 H₂O:', enunciado: 'Si se queman 3 moles de CH₄ con exceso de O₂, ¿cuántos moles de H₂O se producen?', opciones: ['6 moles', '3 moles', '2 moles', '1,5 moles'], correcta: 'A', explicacion: '1 CH₄ → 2 H₂O, por tanto 3 × 2 = 6 moles H₂O.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En 2 Mg + O₂ → 2 MgO (MM: Mg=24, O₂=32, MgO=40), reaccionan 48 g de Mg con 32 g de O₂.', enunciado: '¿Cuántos gramos de MgO se producen?', opciones: ['80 g', '40 g', '48 g', '32 g'], correcta: 'A', explicacion: '2 mol Mg + 1 mol O₂ → 2 mol MgO = 2 × 40 = 80 g.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Una reacción debía producir 25 g teóricos de aspirina, pero el estudiante aisló 20 g puros.', enunciado: '¿Cuál fue el porcentaje de rendimiento?', opciones: ['80%', '75%', '125%', '20%'], correcta: 'A', explicacion: '(20 / 25) × 100 = 80%.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se mezclan 3 moles de N₂ con 3 moles de H₂ en N₂ + 3 H₂ → 2 NH₃.', enunciado: '¿Cuál es el reactivo límite y cuántos moles de NH₃ se producen?', opciones: ['RL: H₂; se producen 2 moles de NH₃ y sobran 2 moles de N₂.', 'RL: N₂; se producen 6 moles de NH₃.', 'Ambos se agotan.', 'Se producen 3 moles de NH₃.'], correcta: 'A', explicacion: '3 mol H₂ consumen 1 mol N₂ y forman 2 mol NH₃.' },
        { nivel: 7, competencia: 'uso', contexto: 'En 2 KClO₃ → 2 KCl + 3 O₂:', enunciado: '¿Cuántos moles de O₂ se liberan al descomponer 4 moles de KClO₃?', opciones: ['6 moles', '3 moles', '2 moles', '4 moles'], correcta: 'A', explicacion: 'Relación 2 : 3 → 4 × (3/2) = 6 moles O₂.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Un estudiante afirma que "si se obtuvieron 105% de rendimiento en una síntesis de sal húmeda, el experimento fue más eficiente que la teoría".', enunciado: '¿Qué explica realmente un rendimiento aparente mayor al 100%?', opciones: ['El producto aún contiene impurezas o humedad (agua retenida), inflando falsamente la masa pesada.', 'Se crearon átomos nuevos durante el calentamiento.', 'La masa molar cambió en el laboratorio.', 'La ley de Lavoisier no aplica en sales.'], correcta: 'A', explicacion: 'Un %R > 100% siempre indica contaminación o secado incompleto del producto.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'En la reacción 2 Fe + 3 Cl₂ → 2 FeCl₃ se prueban 4 moles de Fe con 3 moles de Cl₂.', enunciado: '¿Cuántos moles de FeCl₃ se forman y cuántos moles sobran del reactivo en exceso?', opciones: ['Se forman 2 moles de FeCl₃ y sobran 2 moles de Fe.', 'Se forman 4 moles de FeCl₃ y no sobra nada.', 'Se forman 3 moles de FeCl₃ y sobra 1 mol de Cl₂.', 'Se forman 6 moles de FeCl₃.'], correcta: 'A', explicacion: '3 mol Cl₂ reaccionan con 2 mol Fe dando 2 mol FeCl₃; sobran 4 − 2 = 2 mol Fe.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Para producir 112 g de CaO (MM = 56) mediante CaCO₃ → CaO + CO₂ (MM CaCO₃ = 100) en un horno con 80% de rendimiento:', enunciado: '¿Cuántos gramos de CaCO₃ deben ingresarse al horno?', opciones: ['250 g de CaCO₃.', '200 g de CaCO₃.', '160 g de CaCO₃.', '100 g de CaCO₃.'], correcta: 'A', explicacion: '112 g CaO = 2 mol reales; al 80% se necesitan 2 / 0,80 = 2,5 mol teóricos de CaCO₃ = 250 g.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 9, { fase1, fase2, fase3, fase4 });
    }
})();

