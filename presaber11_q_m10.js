/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 10:
   ESTADO GASEOSO Y LEYES DE LOS GASES
   - Simulador Cyber-Lab: "GasesLab: Pistón Cinético" (Canvas colisiones + Chart.js + Reto)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const SVG_LEYES_GASES = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-wind"></i> GRÁFICAS FUNDAMENTALES DE LOS GASES IDEALES (PV = nRT)
        </div>
        <svg viewBox="0 0 840 180" width="100%" style="max-height:180px; display:block;">
            <!-- Boyle -->
            <g transform="translate(20,10)">
                <rect x="0" y="0" width="250" height="160" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8"/>
                <text x="125" y="22" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">BOYLE (T cte): P₁V₁ = P₂V₂</text>
                <line x1="40" y1="130" x2="220" y2="130" stroke="#64748b" stroke-width="1.8"/>
                <line x1="40" y1="35" x2="40" y2="130" stroke="#64748b" stroke-width="1.8"/>
                <path d="M 55 42 Q 95 115 210 124" fill="none" stroke="#00f2fe" stroke-width="3"/>
                <text x="28" y="85" fill="#cbd5e1" font-size="11">P</text><text x="130" y="148" text-anchor="middle" fill="#cbd5e1" font-size="11">V (Inversa: hipérbola)</text>
            </g>
            <!-- Charles -->
            <g transform="translate(295,10)">
                <rect x="0" y="0" width="250" height="160" rx="10" fill="rgba(168,85,247,0.08)" stroke="#a855f7"/>
                <text x="125" y="22" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="800">CHARLES (P cte): V₁/T₁ = V₂/T₂</text>
                <line x1="40" y1="130" x2="220" y2="130" stroke="#64748b" stroke-width="1.8"/>
                <line x1="40" y1="35" x2="40" y2="130" stroke="#64748b" stroke-width="1.8"/>
                <line x1="40" y1="130" x2="210" y2="42" stroke="#c084fc" stroke-width="3"/>
                <text x="28" y="85" fill="#cbd5e1" font-size="11">V</text><text x="130" y="148" text-anchor="middle" fill="#cbd5e1" font-size="11">T en Kelvin (Directa)</text>
            </g>
            <!-- Gay-Lussac -->
            <g transform="translate(570,10)">
                <rect x="0" y="0" width="250" height="160" rx="10" fill="rgba(46,204,113,0.08)" stroke="#2ecc71"/>
                <text x="125" y="22" text-anchor="middle" fill="#2ecc71" font-size="12" font-weight="800">GAY-LUSSAC (V cte): P₁/T₁ = P₂/T₂</text>
                <line x1="40" y1="130" x2="220" y2="130" stroke="#64748b" stroke-width="1.8"/>
                <line x1="40" y1="35" x2="40" y2="130" stroke="#64748b" stroke-width="1.8"/>
                <line x1="40" y1="130" x2="210" y2="42" stroke="#2ecc71" stroke-width="3"/>
                <text x="28" y="85" fill="#cbd5e1" font-size="11">P</text><text x="130" y="148" text-anchor="middle" fill="#cbd5e1" font-size="11">T en Kelvin (Directa)</text>
            </g>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: ['Teoría Cinético-Molecular', 'Escala Absoluta Kelvin (K = °C + 273)', 'Ley de Boyle (P vs. V)', 'Ley de Charles (V vs. T)', 'Gay-Lussac y Ecuación PV = nRT'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-wind"></i> 1. Teoría Cinético-Molecular y Leyes de los Gases</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-gauge" style="color:#38bdf8;"></i> Origen de la Presión</h4>
                    <p>La <strong>presión (P)</strong> de un gas resulta de la frecuencia y fuerza de los <strong>choques elásticos</strong> de sus moléculas contra las paredes del recipiente. Al subir la temperatura (T en Kelvin), aumenta la velocidad molecular y los choques son más fuertes.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-temperature-three-quarters" style="color:#a855f7;"></i> Regla Obligatoria: ¡Siempre en Kelvin!</h4>
                    <div style="background:rgba(168,85,247,0.14); border:1px solid rgba(168,85,247,0.4); border-radius:8px; padding:8px; text-align:center; font-family:'Fira Code',monospace; color:#e9d5ff; font-weight:700; margin-bottom:6px;">
                        T (K) = T (°C) + 273 &nbsp;|&nbsp; P·V = n·R·T
                    </div>
                    <p>Nunca apliques proporciones con °C: pasar de 27 °C (300 K) a 327 °C (600 K) duplica el volumen a presión constante.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-compress" style="color:#2ecc71;"></i> Fenómenos Cotidianos ICFES</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Jeringa tapada (Boyle):</strong> al reducir V a la mitad, P se duplica.</li>
                        <li><strong>Globo al sol (Charles):</strong> al subir T, el globo se expande (↑ V).</li>
                        <li><strong>Aerosol al fuego (Gay-Lussac):</strong> a V fijo, ↑ T dispara P hasta estallar.</li>
                    </ul>
                </div>
            </div>
            ${SVG_LEYES_GASES}
            <figure class="ps-img-figure">
                <img src="img_ps11_m10_gases.jpg" alt="Jeringa de vidrio con émbolo móvil acoplada a manómetro de presión en laboratorio">
                <figcaption><strong>Figura 1. Montaje experimental para la Ley de Boyle:</strong> Al empujar el émbolo disminuyendo el volumen del gas encerrado a temperatura constante, las moléculas chocan con mayor frecuencia contra las paredes y el manómetro registra un aumento inversamente proporcional de presión.</figcaption>
            </figure>
        `,
        ejemplos: [
            { titulo: 'Ley de Boyle: Compresión en una jeringa (T constante)', contenidoHtml: `<p>Un gas ocupa 4 L a 1 atm. Si comprimimos el pistón hasta 2 L sin cambiar T: P₂ = (1 × 4) / 2 = <strong>2 atm</strong>.</p>` },
            { titulo: 'Ley de Charles: Expansión de un globo (P constante)', contenidoHtml: `<p>Un globo tiene V₁ = 3 L a 27 °C (T₁ = 300 K). Si se calienta hasta 127 °C (T₂ = 400 K): V₂ = 3 × (400 / 300) = <strong>4 L</strong>.</p>` },
            { titulo: 'Ecuación del Gas Ideal (PV = nRT)', contenidoHtml: `<p>1 mol de gas ideal a 0 °C (273 K) y 1 atm ocupa V = (1 × 0,082 × 273) / 1 = <strong>22,4 L</strong> (volumen molar en condiciones normales).</p>` }
        ],
        preguntasModelo: [
            {
                nivel: 3, competencia: 'uso',
                contexto: 'Un buzo libera una burbuja de aire de 2 mL en el fondo del mar (3 atm). Al subir a la superficie (1 atm) a temperatura constante:',
                enunciado: '¿Cuál será el volumen de la burbuja al llegar a la superficie?',
                opciones: ['6 mL (al caer la presión a 1/3, el volumen se triplica).', '0,67 mL.', '2 mL (no cambia).', '3 mL.'],
                correcta: 'A', explicacion: 'P₁V₁ = P₂V₂ → 3 × 2 = 1 × V₂ → V₂ = 6 mL.',
                distractores: { B: 'Aplica proporción directa en vez de inversa.', C: 'Ignora la ley de Boyle.', D: 'Suma en vez de multiplicar.' }
            },
            {
                nivel: 5, competencia: 'explicacion',
                contexto: 'Las latas de aerosol advierten: "No arrojar al fuego ni exponer a más de 50 °C".',
                enunciado: '¿Qué explica a nivel molecular el riesgo de explosión al calentar un recipiente rígido cerrado?',
                opciones: ['Al aumentar T aumenta la energía cinética y la fuerza/frecuencia de choques contra las paredes fijas, elevando peligrosamente la presión (Gay-Lussac).', 'El volumen del metal se reduce a cero.', 'Las moléculas del gas se multiplican por fisión.', 'La presión disminuye hasta implosionar.'],
                correcta: 'A', explicacion: 'A volumen constante, P es directamente proporcional a T (Kelvin).',
                distractores: { B: 'El metal rígido mantiene V casi constante.', C: 'No cambia el número de moles.', D: 'La presión aumenta, no disminuye.' }
            },
            {
                nivel: 7, competencia: 'indagacion',
                contexto: 'Se registra la presión de un gas a volumen variable (T = 300 K fija):',
                visualHtml: `<table><thead><tr><th>Volumen (L)</th><th>1,0</th><th>2,0</th><th>4,0</th></tr></thead><tbody><tr><td><strong>Presión (atm)</strong></td><td>8,0</td><td>4,0</td><td>2,0</td></tr></tbody></table>`,
                enunciado: '¿Qué valor de presión se espera si el volumen se expande hasta 8,0 L a la misma temperatura?',
                opciones: ['1,0 atm (el producto P·V es constante = 8,0).', '4,0 atm.', '0,5 atm.', '16,0 atm.'],
                correcta: 'A', explicacion: 'P·V = 8,0 constante → P = 8,0 / 8,0 = 1,0 atm.',
                distractores: { B: 'Corresponde a 2,0 L.', C: 'Corresponde a 16,0 L.', D: 'Multiplica en vez de dividir.' }
            }
        ]
    };

    const fase2 = {
        titulo: 'GasesLab: Pistón Cinético Molecular',
        descripcion: 'Mueve el pistón (Volumen), calienta/enfría (Temperatura K) o inyecta moles (n). Observa las colisiones elásticas y el cálculo en vivo de P = nRT/V.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 300px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Volumen (Pistón)</span><strong id="gl-v-v" style="color:#38bdf8;">4.0 L</strong></div>
                            <input type="range" id="gl-v" min="1" max="8" step="0.5" value="4" style="width:100%; accent-color:#38bdf8;">
                        </div>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Temperatura</span><strong id="gl-t-v" style="color:#f59e0b;">300 K (27 °C)</strong></div>
                            <input type="range" id="gl-t" min="150" max="600" step="25" value="300" style="width:100%; accent-color:#f59e0b;">
                        </div>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Moles de Gas (n)</span><strong id="gl-n-v" style="color:#2ecc71;">1.0 mol</strong></div>
                            <input type="range" id="gl-n" min="0.5" max="2.5" step="0.5" value="1" style="width:100%; accent-color:#2ecc71;">
                        </div>
                        <div style="background:rgba(0,0,0,0.5); border:1px solid rgba(0,242,254,0.3); border-radius:10px; padding:14px; text-align:center;">
                            <div style="font-size:0.74rem; color:#94a3b8; text-transform:uppercase;">Presión Manométrica (P = nRT/V)</div>
                            <div id="gl-p-read" style="font-size:2rem; font-weight:800; color:#00f2fe; font-family:'Fira Code',monospace;">6.15 atm</div>
                        </div>
                    </div>

                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                        <canvas id="gl-canvas" width="540" height="270" style="width:100%; height:270px; background:#060a14; border-radius:10px; display:block;"></canvas>
                    </div>
                </div>
            `;

            const rngV = document.getElementById('gl-v');
            const rngT = document.getElementById('gl-t');
            const rngN = document.getElementById('gl-n');
            const canvas = document.getElementById('gl-canvas');
            const ctx = canvas.getContext('2d');

            const parts = Array.from({ length: 40 }, () => ({
                x: 60 + Math.random() * 200,
                y: 40 + Math.random() * 190,
                vx: (Math.random() - 0.5) * 3,
                vy: (Math.random() - 0.5) * 3
            }));

            function updateReadout() {
                const V = Number(rngV.value), T = Number(rngT.value), n = Number(rngN.value);
                const P = (n * 0.08206 * T) / V;
                document.getElementById('gl-v-v').textContent = `${V.toFixed(1)} L`;
                document.getElementById('gl-t-v').textContent = `${T} K (${T - 273} °C)`;
                document.getElementById('gl-n-v').textContent = `${n.toFixed(1)} mol`;
                document.getElementById('gl-p-read').textContent = `${P.toFixed(2)} atm`;
            }

            function loop() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const V = Number(rngV.value), T = Number(rngT.value), n = Number(rngN.value);
                const wallX = 40 + (V / 8) * 440;
                const count = Math.round(n * 16);
                const speedScale = Math.sqrt(T / 300) * 1.4;

                // Cilindro y pistón móvil
                ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
                ctx.strokeRect(30, 25, 470, 220);
                ctx.fillStyle = 'rgba(56,189,248,0.12)';
                ctx.fillRect(32, 27, wallX - 32, 216);
                ctx.fillStyle = '#f59e0b';
                ctx.fillRect(wallX, 25, 14, 220);

                for (let i = 0; i < count; i++) {
                    const p = parts[i];
                    p.x += p.vx * speedScale;
                    p.y += p.vy * speedScale;
                    if (p.x < 38) { p.x = 38; p.vx = Math.abs(p.vx); }
                    if (p.x > wallX - 8) { p.x = wallX - 8; p.vx = -Math.abs(p.vx); }
                    if (p.y < 33) { p.y = 33; p.vy = Math.abs(p.vy); }
                    if (p.y > 237) { p.y = 237; p.vy = -Math.abs(p.vy); }

                    ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
                    ctx.fillStyle = T > 420 ? '#ff3b6b' : (T < 240 ? '#38bdf8' : '#00f2fe');
                    ctx.fill();
                }

                if (document.getElementById('gl-canvas')) requestAnimationFrame(loop);
            }

            rngV.oninput = updateReadout; rngT.oninput = updateReadout; rngN.oninput = updateReadout;
            updateReadout();
            loop();
            return { setMode: () => {} };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'La temperatura de un salón de laboratorio es 27 °C.', enunciado: '¿A cuánto equivale 27 °C en la escala absoluta Kelvin?', opciones: ['300 K', '246 K', '27 K', '327 K'], correcta: 'A', explicacion: '27 + 273 = 300 K.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Observa la jeringa de vidrio con manómetro en laboratorio:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m10_gases.jpg" alt="Jeringa de ley de Boyle"></figure>`, enunciado: 'Al empujar el émbolo reduciendo el volumen a la mitad (T constante), ¿qué ocurre con la presión marcada en el manómetro?', opciones: ['Se duplica (ley de Boyle).', 'Se reduce a la mitad.', 'Permanece constante.', 'Cae a cero.'], correcta: 'A', explicacion: 'P y V son inversamente proporcionales a T constante.' },
        { nivel: 3, competencia: 'uso', contexto: 'Un globo inflado ocupa 2,0 L a 300 K (P constante) y se calienta hasta 450 K.', enunciado: '¿Cuál será el nuevo volumen del globo?', opciones: ['3,0 L', '1,33 L', '4,0 L', '2,0 L'], correcta: 'A', explicacion: 'V₂ = 2,0 × (450 / 300) = 3,0 L.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En una llanta de bicicleta rígida (V constante), la presión es 2,0 atm a 300 K. Al rodar al sol sube a 330 K.', enunciado: '¿Cuál es la nueva presión en la llanta?', opciones: ['2,2 atm', '1,8 atm', '4,0 atm', '2,0 atm'], correcta: 'A', explicacion: 'P₂ = 2,0 × (330 / 300) = 2,2 atm (Gay-Lussac).' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al meter una botella plástica cerrada vacía en el congelador, esta se aplasta hacia adentro.', enunciado: '¿Qué ley de los gases explica este fenómeno?', opciones: ['Al enfriar el aire interno disminuye su energía cinética y presión/volumen (Charles/Gay-Lussac), y la presión atmosférica externa comprime la botella.', 'El plástico se derrite con el frío.', 'El aire se convirtió en hierro.', 'La presión interna aumentó al enfriarse.'], correcta: 'A', explicacion: 'Al caer T, cae la presión interna respecto a la atmósfera externa.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Una gráfica muestra una línea recta que pasa por el origen (0,0) al graficar Volumen (eje Y) vs. Temperatura en Kelvin (eje X).', enunciado: '¿Qué ley representa y qué variable permaneció constante?', opciones: ['Ley de Charles (Presión constante).', 'Ley de Boyle (Temperatura constante).', 'Ley de Gay-Lussac (Volumen constante).', 'Ley de conservación de la masa.'], correcta: 'A', explicacion: 'V ∝ T (K) a presión constante es la Ley de Charles.' },
        { nivel: 7, competencia: 'uso', contexto: 'Un gas ocupa 6 L a 2 atm y 300 K. Se lleva a 4 atm y 600 K.', enunciado: 'Aplicando la ley combinada (P₁V₁/T₁ = P₂V₂/T₂), ¿cuál es el volumen final V₂?', opciones: ['6 L (duplicar P y duplicar T se compensan exactamente).', '12 L.', '3 L.', '24 L.'], correcta: 'A', explicacion: 'V₂ = (2 × 6 × 600) / (300 × 4) = 6 L.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'En un cilindro rígido con 1 mol de gas a 300 K se inyecta 1 mol adicional del mismo gas manteniendo T = 300 K.', enunciado: '¿Cómo cambia la presión interna según la teoría cinético-molecular?', opciones: ['La presión se duplica porque hay el doble de moléculas chocando contra las paredes a la misma velocidad promedio.', 'La presión no cambia.', 'La presión se reduce a la mitad.', 'La temperatura se duplica automáticamente.'], correcta: 'A', explicacion: 'P = nRT/V: duplicar n a V y T fijos duplica P.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se mide el volumen de un globo meteorológico a diferentes altitudes:', visualHtml: `<table><thead><tr><th>Altitud (km)</th><th>Presión externa (atm)</th><th>Volumen globo (L)</th></tr></thead><tbody><tr><td>0</td><td>1,0</td><td>100</td></tr><tr><td>5</td><td>0,5</td><td>200</td></tr><tr><td>10</td><td>0,25</td><td>400</td></tr></tbody></table>`, enunciado: 'Si el globo explota al alcanzar 800 L, ¿a qué presión externa explotará (suponiendo T constante)?', opciones: ['0,125 atm', '0,50 atm', '0,05 atm', '2,0 atm'], correcta: 'A', explicacion: 'P·V = 100 constante → P = 100 / 800 = 0,125 atm.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un estudiante calcula el volumen final de un gas de 2 L al calentarlo de 20 °C a 40 °C haciendo V₂ = 2 × (40/20) = 4 L.', enunciado: '¿Cuál fue el error conceptual grave del estudiante?', opciones: ['Usó grados Celsius en vez de Kelvin; en realidad pasó de 293 K a 313 K, por lo que el volumen apenas sube a ~2,14 L.', 'Debió dividir 20/40.', 'La ley de Charles no aplica a gases.', 'El volumen debió bajar a 1 L.'], correcta: 'A', explicacion: 'Las leyes de los gases solo son proporcionales en escala absoluta Kelvin (K = °C + 273).' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El punto de congelación del agua es 0 °C.', enunciado: '¿A cuánto equivale 0 °C en escala Kelvin?', opciones: ['273 K', '0 K', '−273 K', '100 K'], correcta: 'A', explicacion: '0 + 273 = 273 K.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Al inflar un balón de fútbol con bomba manual, el balón se vuelve cada vez más duro.', enunciado: '¿Qué variable aumentó directamente al bombear aire dentro del balón?', opciones: ['El número de moles de gas (n) y con ello la presión interna (P).', 'La temperatura del balón bajó a 0 K.', 'El volumen se redujo a la mitad.', 'La masa molar del aire se triplicó.'], correcta: 'A', explicacion: 'Más moléculas en el mismo volumen generan más choques → mayor P.' },
        { nivel: 3, competencia: 'uso', contexto: 'Un gas confinado ocupa 10 L a 1 atm (T constante) y se comprime hasta 5 atm.', enunciado: '¿Cuál es el nuevo volumen?', opciones: ['2 L', '50 L', '5 L', '0,5 L'], correcta: 'A', explicacion: 'V₂ = (1 × 10) / 5 = 2 L.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Un gas en cilindro rígido tiene P = 3 atm a 200 K y se calienta a 400 K.', enunciado: '¿Cuál es su nueva presión?', opciones: ['6 atm', '1,5 atm', '3 atm', '12 atm'], correcta: 'A', explicacion: 'Al duplicar T (K) a V fijo, P se duplica: 6 atm.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al sumergir un globo inflado en nitrógeno líquido (−196 °C), el globo se encoge drásticamente; al sacarlo al aire ambiente vuelve a inflarse solo.', enunciado: '¿Qué ley explica esta contracción reversible a presión atmosférica constante?', opciones: ['Ley de Charles (V proporcional a T en Kelvin).', 'Ley de conservación de protones.', 'Sublimación del caucho.', 'Ley de Henry.'], correcta: 'A', explicacion: 'Al bajar T bruscamente, el volumen del gas cae proporcionalmente (Charles).' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Una curva descendente en forma de hipérbola relaciona Presión (Y) vs. Volumen (X).', enunciado: '¿Qué ley representa esa isoterma?', opciones: ['Ley de Boyle (T constante).', 'Ley de Charles (P constante).', 'Ley de Gay-Lussac (V constante).', 'Ley de Avogadro.'], correcta: 'A', explicacion: 'P vs V a T constante dibuja una hipérbola (isoterma de Boyle).' },
        { nivel: 7, competencia: 'uso', contexto: 'Un cilindro contiene 2 moles de gas ideal a 300 K en un volumen de 10 L (R = 0,082 atm·L/mol·K).', enunciado: '¿Cuál es la presión aproximada del gas?', opciones: ['4,92 atm', '2,46 atm', '9,84 atm', '1,00 atm'], correcta: 'A', explicacion: 'P = (2 × 0,082 × 300) / 10 = 4,92 atm.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Los neumáticos de un automóvil se recomiendan calibrar "en frío" antes de un viaje largo por autopista.', enunciado: '¿Por qué la lectura del manómetro sería más alta justo después de rodar 2 horas en autopista?', opciones: ['Porque la fricción calienta el aire dentro de la llanta (V casi fijo), elevando su presión según Gay-Lussac.', 'Porque entra aire extra por la válvula.', 'Porque la llanta se vuelve más grande.', 'Porque la gravedad disminuye en movimiento.'], correcta: 'A', explicacion: '↑ T en volumen constante → ↑ P.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Dos recipientes idénticos de 5 L a 300 K contienen: Recipiente 1 = 1 mol de He (4 g); Recipiente 2 = 1 mol de CO₂ (44 g).', enunciado: 'Tratándolos como gases ideales, ¿cómo se comparan sus presiones?', opciones: ['Tienen exactamente la MISMA presión, porque P = nRT/V depende del número de moles (1 mol) y no de la masa molar.', 'El CO₂ tiene 11 veces más presión.', 'El He tiene 11 veces más presión.', 'El He tiene presión cero.'], correcta: 'A', explicacion: 'Mismos n, R, T y V producen idéntica presión.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Al analizar 2 moles de un gas real a presiones extremadamente altas (500 atm) y temperaturas muy bajas, su comportamiento se desvía de PV = nRT.', enunciado: '¿Por qué fallan los supuestos del gas ideal en esas condiciones extremas?', opciones: ['Porque las moléculas están tan juntas que su volumen propio y las fuerzas de atracción intermoleculares ya no son despreciables.', 'Porque cambia el valor de la constante R.', 'Porque desaparecen los choques contra las paredes.', 'Porque la temperatura Kelvin se vuelve negativa.'], correcta: 'A', explicacion: 'El modelo de gas ideal asume partículas puntuales sin atracciones; a alta P y baja T ambos supuestos dejan de cumplirse.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 10, { fase1, fase2, fase3, fase4 });
    }
})();

