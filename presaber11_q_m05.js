/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 05:
   SOLUBILIDAD Y CURVAS DE SOLUBILIDAD
   - Simulador Cyber-Lab: "SoluGraph: Dinámica de Solubilidad" (Libre + Reto Infinito)
   - Banco Anti-Copia: 20 Práctica + 20 Evaluación Formal (Niveles 1-10)
   ========================================================================== */

(function () {
    const SALES = {
        kno3:  { nom: 'Nitrato de potasio (KNO₃)', color: '#00f2fe', pts: [[0,13],[20,32],[40,64],[60,110],[80,169],[100,246]] },
        nacl:  { nom: 'Cloruro de sodio (NaCl)',    color: '#2ecc71', pts: [[0,36],[20,36],[40,37],[60,37],[80,38],[100,39]] },
        kcl:   { nom: 'Cloruro de potasio (KCl)',   color: '#a855f7', pts: [[0,28],[20,34],[40,40],[60,46],[80,51],[100,56]] },
        cuso4: { nom: 'Sulfato de cobre (CuSO₄)',   color: '#38bdf8', pts: [[0,14],[20,21],[40,29],[60,40],[80,56],[100,75]] },
        ce2so4:{ nom: 'Sulfato de cerio (Ce₂(SO₄)₃)', color: '#ff3b6b', pts: [[0,20],[20,10],[40,6],[60,4],[80,3],[100,2]] }
    };

    function interpSol(salKey, T) {
        const pts = SALES[salKey].pts;
        if (T <= pts[0][0]) return pts[0][1];
        if (T >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
        for (let i = 0; i < pts.length - 1; i++) {
            const [t1, s1] = pts[i], [t2, s2] = pts[i + 1];
            if (T >= t1 && T <= t2) return s1 + ((T - t1) / (t2 - t1)) * (s2 - s1);
        }
        return pts[0][1];
    }

    const SVG_CURVAS_SOLUBILIDAD = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-chart-line"></i> CURVAS DE SOLUBILIDAD (g de soluto / 100 g H₂O vs. Temperatura °C)
        </div>
        <svg viewBox="0 0 820 260" width="100%" style="max-height:260px; display:block;">
            <line x1="70" y1="220" x2="770" y2="220" stroke="#64748b" stroke-width="2"/>
            <line x1="70" y1="20" x2="70" y2="220" stroke="#64748b" stroke-width="2"/>
            <!-- Grid -->
            <line x1="70" y1="170" x2="770" y2="170" stroke="rgba(255,255,255,0.06)"/><text x="60" y="174" text-anchor="end" fill="#94a3b8" font-size="11">40</text>
            <line x1="70" y1="120" x2="770" y2="120" stroke="rgba(255,255,255,0.06)"/><text x="60" y="124" text-anchor="end" fill="#94a3b8" font-size="11">80</text>
            <line x1="70" y1="70" x2="770" y2="70" stroke="rgba(255,255,255,0.06)"/><text x="60" y="74" text-anchor="end" fill="#94a3b8" font-size="11">120</text>
            <text x="60" y="224" text-anchor="end" fill="#94a3b8" font-size="11">0</text>
            <text x="70" y="238" text-anchor="middle" fill="#94a3b8" font-size="11">0 °C</text>
            <text x="245" y="238" text-anchor="middle" fill="#94a3b8" font-size="11">25 °C</text>
            <text x="420" y="238" text-anchor="middle" fill="#94a3b8" font-size="11">50 °C</text>
            <text x="595" y="238" text-anchor="middle" fill="#94a3b8" font-size="11">75 °C</text>
            <text x="770" y="238" text-anchor="middle" fill="#94a3b8" font-size="11">100 °C</text>
            <!-- KNO3 -->
            <polyline points="70,204 210,180 350,140 490,82 610,25" fill="none" stroke="#00f2fe" stroke-width="3.2"/>
            <text x="560" y="42" fill="#00f2fe" font-size="12" font-weight="800">KNO₃ (crece rápido)</text>
            <!-- KCl -->
            <polyline points="70,185 210,177 350,170 490,162 770,150" fill="none" stroke="#a855f7" stroke-width="3"/>
            <text x="690" y="142" fill="#c084fc" font-size="12" font-weight="800">KCl</text>
            <!-- NaCl -->
            <polyline points="70,175 420,174 770,171" fill="none" stroke="#2ecc71" stroke-width="3"/>
            <text x="690" y="186" fill="#2ecc71" font-size="12" font-weight="800">NaCl (casi constante)</text>
            <!-- Gas O2 / Ce2(SO4)3 -->
            <polyline points="70,192 210,206 420,213 770,217" fill="none" stroke="#ff3b6b" stroke-width="3" stroke-dasharray="6,3"/>
            <text x="495" y="206" fill="#fda4af" font-size="11.5" font-weight="800">Gases (O₂, CO₂) y Ce₂(SO₄)₃ ↓ con T</text>
            <!-- Zonas -->
            <text x="275" y="96" fill="#f59e0b" font-size="11" font-weight="700">ARRIBA de la curva = Sobresaturada / Precipitado</text>
            <text x="275" y="114" fill="#cbd5e1" font-size="11">SOBRE la curva = Saturada (máximo disuelto)</text>
            <text x="275" y="132" fill="#38bdf8" font-size="11">DEBAJO de la curva = Insaturada (admite más soluto)</text>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: ['Soluto y Solvente', 'Insaturada, Saturada y Sobresaturada', 'Lectura de Curvas de Solubilidad', 'Cálculo de Precipitado al Enfriar', 'Solubilidad de Gases y Contaminación Térmica'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-droplet"></i> 1. Concepto de Solubilidad y Tipos de Soluciones</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-flask" style="color:#38bdf8;"></i> Solubilidad (S)</h4>
                    <p>Es la <strong>cantidad máxima de soluto</strong> (en gramos) que puede disolverse en <strong>100 g de agua</strong> a una temperatura específica. Es una propiedad intensiva que depende fuertemente de la temperatura.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-layer-group" style="color:#a855f7;"></i> Insaturada, Saturada y Sobresaturada</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Insaturada (debajo de la curva):</strong> contiene menos soluto del máximo; todo se disuelve y aún admite más.</li>
                        <li><strong>Saturada (sobre la curva):</strong> contiene el máximo exacto que el solvente puede disolver a esa T.</li>
                        <li><strong>Sobresaturada / con precipitado (arriba de la curva):</strong> el exceso sobre la curva cristaliza en el fondo (<em>precipitado = masa agregada − solubilidad</em>).</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#ff3b6b;">
                    <h4><i class="fa-solid fa-fish" style="color:#ff3b6b;"></i> Sólidos vs. Gases al Subir la Temperatura</h4>
                    <p>Para la mayoría de las <strong>sales sólidas</strong>, la solubilidad <strong>aumenta</strong> con la temperatura. En cambio, para los <strong>gases (O₂, CO₂)</strong> la solubilidad <strong>DISMINUYE</strong> al calentar el agua (por eso las gaseosas tibias pierden gas y los ríos recalentados pierden oxígeno causando muerte de peces).</p>
                </div>
            </div>
            ${SVG_CURVAS_SOLUBILIDAD}
            <figure class="ps-img-figure">
                <img src="img_ps11_m05_solubilidad.jpg" alt="Solución saturada de sulfato de cobre con cristales precipitados en el fondo">
                <figcaption><strong>Figura 1. Precipitación por saturación:</strong> Cuando la cantidad de sal excede la solubilidad máxima a la temperatura actual (o al enfriar una solución caliente), el exceso de soluto cristaliza en el fondo del recipiente.</figcaption>
            </figure>
        `,
        ejemplos: [
            {
                titulo: 'Calcular gramos de precipitado al enfriar una solución de KNO₃',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Se disuelven 80 g de KNO₃ en 100 g de agua a 60 °C (S = 110 g/100 g) y luego se enfría hasta 20 °C (S = 32 g/100 g).</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — Estado inicial (60 °C):</strong> Como 80 &lt; 110, toda la sal está disuelta (solución insaturada).</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Estado final (20 °C):</strong> A 20 °C el agua solo soporta 32 g disueltos.</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — Precipitado:</strong> 80 g − 32 g = <strong>48 g de KNO₃ precipitan</strong> en el fondo.</p>
                `
            },
            {
                titulo: 'Ajustar la solubilidad cuando la masa de agua NO es 100 g',
                contenidoHtml: `
                    <p><strong>Situación:</strong> La solubilidad del KCl a 40 °C es 40 g / 100 g H₂O. ¿Cuánto KCl se disuelve como máximo en <strong>250 g de agua</strong> a 40 °C?</p>
                    <p style="margin-top:6px;"><strong>Regla de tres directa:</strong> (40 g KCl / 100 g H₂O) × 250 g H₂O = <strong>100 g de KCl</strong>.</p>
                `
            },
            {
                titulo: 'Explicar la muerte de peces por contaminación térmica industrial (Gases)',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Una termoeléctrica vierte agua limpia pero a 38 °C a un río cuya temperatura normal es 20 °C. No hay tóxicos químicos, pero los peces mueren por asfixia.</p>
                    <p style="margin-top:6px;"><strong>Explicación:</strong> Al elevar la temperatura del agua, las moléculas de O₂ disuelto ganan energía cinética y escapan a la atmósfera (↓ solubilidad de gases al ↑ T), provocando hipoxia acuática.</p>
                `
            }
        ],
        preguntasModelo: [
            {
                nivel: 3, competencia: 'uso',
                contexto: 'A 40 °C, la solubilidad del KNO₃ es 64 g/100 g H₂O. Un estudiante agrega 50 g de KNO₃ en 100 g de agua a 40 °C y agita.',
                enunciado: '¿Qué tipo de solución obtiene y cuántos gramos adicionales podría disolver aún antes de saturarla?',
                opciones: ['Solución insaturada; aún puede disolver 14 g adicionales.', 'Solución saturada con 14 g precipitados en el fondo.', 'Solución sobresaturada con 50 g sin disolver.', 'Solución saturada que no admite más sal.'],
                correcta: 'A', explicacion: '50 g < 64 g (insaturada). Le faltan 64 − 50 = 14 g para alcanzar la saturación.',
                distractores: { B: 'Solo precipita si se superan los 64 g.', C: 'Toda la sal se disuelve porque está debajo de la curva.', D: 'Aún tiene capacidad para 14 g más.' }
            },
            {
                nivel: 6, competencia: 'explicacion',
                contexto: 'Al destapar una gaseosa fría recién sacada de la nevera (4 °C) se forma poca espuma, pero al destapar una gaseosa tibia (30 °C) el gas CO₂ escapa violentamente.',
                enunciado: '¿Por qué la gaseosa tibia pierde su gas disuelto mucho más rápido que la fría?',
                opciones: ['Porque la solubilidad de los gases en líquidos disminuye al aumentar la temperatura.', 'Porque el CO₂ se convierte en sólido a 30 °C.', 'Porque la solubilidad de todos los gases aumenta con la temperatura.', 'Porque el agua tibia destruye las moléculas de CO₂.'],
                correcta: 'A', explicacion: 'Al aumentar T, las moléculas de gas disuelto tienen mayor energía cinética y escapan más fácilmente de la fase líquida.',
                distractores: { B: 'El CO₂ es gas a 30 °C.', C: 'Es exactamente lo contrario para gases.', D: 'Es un proceso físico de desgasificación, no descomposición.' }
            },
            {
                nivel: 8, competencia: 'indagacion',
                contexto: 'Se tienen 100 g de agua a 80 °C con 120 g de KNO₃ disueltos (S a 80 °C = 169 g; S a 40 °C = 64 g).',
                enunciado: 'Si la solución se enfría hasta 40 °C, ¿cuántos gramos de KNO₃ cristalizan en el fondo del vaso?',
                opciones: ['56 g de KNO₃.', '105 g de KNO₃.', '64 g de KNO₃.', '0 g, porque 120 es menor que 169.'],
                correcta: 'A', explicacion: 'A 40 °C solo permanecen disueltos 64 g; precipitan 120 − 64 = 56 g.',
                distractores: { B: 'Resta 169 − 64 asumiendo erróneamente que había 169 g inicialmente.', C: '64 g es lo que queda disuelto, no lo que precipita.', D: 'Al bajar a 40 °C el límite baja a 64 g.' }
            }
        ]
    };

    const fase2 = {
        titulo: 'SoluGraph: Dinámica de Solubilidad y Cristalización',
        descripcion: 'Controla temperatura y gramos de soluto en 5 sales distintas, observa los cristales precipitados en el vaso sincronizados con la curva en vivo.',
        render: function (stage) {
            const opts = Object.entries(SALES).map(([k, v]) => `<option value="${k}">${v.nom}</option>`).join('');
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 300px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:13px;">
                        <div id="sg-reto-box" style="display:none; background:rgba(245,158,11,0.12); border:1px solid #f59e0b; border-radius:10px; padding:12px;">
                            <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:#f59e0b; font-weight:800; margin-bottom:6px;">
                                <span><i class="fa-solid fa-trophy"></i> RETO SOLUGRAPH</span>
                                <span id="sg-streak">Racha: 0</span>
                            </div>
                            <p id="sg-mision" style="font-size:0.84rem; color:#fff; line-height:1.45; margin-bottom:8px;"></p>
                            <input type="number" id="sg-resp" placeholder="Gramos que precipitan..." style="width:100%; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); margin-bottom:8px;">
                            <div style="display:flex; gap:8px;">
                                <button id="sg-check" class="ps-btn-primary" style="flex:1; padding:8px; font-size:0.82rem; justify-content:center;">Comprobar</button>
                                <button id="sg-next" style="padding:8px 12px; border-radius:8px; background:rgba(0,242,254,0.15); color:#00f2fe; border:1px solid #00f2fe; cursor:pointer; font-weight:700; font-size:0.8rem;">Nuevo</button>
                            </div>
                            <div id="sg-fb" class="ps-feedback-box" style="margin-top:8px; padding:10px; font-size:0.8rem;"></div>
                        </div>

                        <div>
                            <label style="font-size:0.8rem; color:#94a3b8; display:block; margin-bottom:5px;">Sal (en 100 g H₂O):</label>
                            <select id="sg-sal" style="width:100%; padding:9px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(0,242,254,0.35);">${opts}</select>
                        </div>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Temperatura</span><strong id="sg-t-val" style="color:#f59e0b;">40 °C</strong></div>
                            <input type="range" id="sg-t" min="0" max="100" step="2" value="40" style="width:100%; accent-color:#f59e0b;">
                        </div>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Soluto agregado</span><strong id="sg-g-val" style="color:#00f2fe;">50 g</strong></div>
                            <input type="range" id="sg-g" min="0" max="200" step="2" value="50" style="width:100%; accent-color:#00f2fe;">
                        </div>
                        <button id="sg-cool" class="ps-btn-print" style="justify-content:center;"><i class="fa-solid fa-snowflake" style="color:#38bdf8;"></i> Enfriamiento Rápido (→ 20 °C)</button>

                        <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px; font-size:0.82rem; display:flex; flex-direction:column; gap:5px;">
                            <div>Solubilidad máx (S): <strong id="sg-max" style="color:#00f2fe;">64 g</strong></div>
                            <div>Disuelto: <strong id="sg-dis" style="color:#2ecc71;">50 g</strong></div>
                            <div>Precipitado en fondo: <strong id="sg-prec" style="color:#ff3b6b;">0 g</strong></div>
                            <div>Estado: <strong id="sg-est" style="color:#38bdf8;">INSATURADA</strong></div>
                        </div>
                    </div>

                    <div style="display:grid; grid-template-columns: 200px 1fr; gap:14px;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.22); border-radius:14px; padding:12px; text-align:center;">
                            <div style="font-size:0.75rem; color:#94a3b8; font-weight:700; margin-bottom:6px;">VASO (100 g H₂O)</div>
                            <canvas id="sg-beaker" width="170" height="260" style="width:100%; height:260px; background:#060a14; border-radius:10px;"></canvas>
                        </div>
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(168,85,247,0.25); border-radius:14px; padding:12px;">
                            <div style="height:285px; position:relative;"><canvas id="sg-chart"></canvas></div>
                        </div>
                    </div>
                </div>
            `;

            const selSal = document.getElementById('sg-sal');
            const rngT = document.getElementById('sg-t');
            const rngG = document.getElementById('sg-g');
            const bCanvas = document.getElementById('sg-beaker');
            const bCtx = bCanvas.getContext('2d');
            let chart = null, reto = null, racha = 0;

            function drawBeaker(sal, dis, prec) {
                bCtx.clearRect(0, 0, 170, 260);
                // Vaso
                bCtx.strokeStyle = '#cbd5e1'; bCtx.lineWidth = 2.5;
                bCtx.strokeRect(25, 25, 120, 210);
                // Líquido
                const alpha = Math.min(0.65, 0.14 + (dis / 160) * 0.5);
                bCtx.fillStyle = sal.color + Math.round(alpha * 255).toString(16).padStart(2, '0');
                bCtx.fillRect(27, 75, 116, 158);
                // Cristales precipitados
                if (prec > 0) {
                    const h = Math.min(85, Math.max(8, prec * 0.65));
                    bCtx.fillStyle = '#f8fafc';
                    bCtx.fillRect(28, 233 - h, 114, h);
                    bCtx.fillStyle = '#0f172a';
                    bCtx.font = 'bold 11px Poppins'; bCtx.textAlign = 'center';
                    bCtx.fillText(`${prec.toFixed(0)} g cristales`, 85, 228 - h / 2 + 4);
                }
            }

            function renderAll() {
                const k = selSal.value, sal = SALES[k];
                const T = Number(rngT.value), G = Number(rngG.value);
                const maxS = Number(interpSol(k, T).toFixed(1));
                const dis = Math.min(G, maxS);
                const prec = Math.max(0, Number((G - maxS).toFixed(1)));

                document.getElementById('sg-t-val').textContent = `${T} °C`;
                document.getElementById('sg-g-val').textContent = `${G} g`;
                document.getElementById('sg-max').textContent = `${maxS} g`;
                document.getElementById('sg-dis').textContent = `${dis.toFixed(1)} g`;
                document.getElementById('sg-prec').textContent = `${prec.toFixed(1)} g`;
                const estEl = document.getElementById('sg-est');
                if (prec > 0) { estEl.textContent = 'SATURADA + PRECIPITADO'; estEl.style.color = '#ff3b6b'; }
                else if (Math.abs(G - maxS) < 1.5) { estEl.textContent = 'SATURADA EXACTA'; estEl.style.color = '#f59e0b'; }
                else { estEl.textContent = 'INSATURADA'; estEl.style.color = '#2ecc71'; }

                drawBeaker(sal, dis, prec);

                const curveData = sal.pts.map(p => ({ x: p[0], y: p[1] }));
                if (chart) chart.destroy();
                chart = new Chart(document.getElementById('sg-chart').getContext('2d'), {
                    type: 'scatter',
                    data: {
                        datasets: [
                            { label: `Curva ${sal.nom}`, data: curveData, showLine: true, borderColor: sal.color, backgroundColor: sal.color, borderWidth: 3, pointRadius: 3 },
                            { label: 'Tu solución actual', data: [{ x: T, y: G }], backgroundColor: '#f59e0b', borderColor: '#fff', borderWidth: 2, pointRadius: 8 }
                        ]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false, animation: false,
                        scales: {
                            x: { min: 0, max: 100, title: { display: true, text: 'Temperatura (°C)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } },
                            y: { min: 0, max: 250, title: { display: true, text: 'g soluto / 100 g H₂O', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        },
                        plugins: { legend: { labels: { color: '#e2e8f0' } } }
                    }
                });
            }

            function generarReto() {
                const keys = ['kno3', 'kcl', 'cuso4'];
                const k = keys[Math.floor(Math.random() * keys.length)];
                const tIni = 60 + Math.floor(Math.random() * 2) * 20; // 60 u 80
                const tFin = 20;
                const sIni = Math.round(interpSol(k, tIni));
                const sFin = Math.round(interpSol(k, tFin));
                const gIni = Math.min(sIni, sFin + 15 + Math.floor(Math.random() * Math.max(10, sIni - sFin - 15)));
                const esperado = Math.max(0, gIni - sFin);

                reto = { k, tIni, tFin, gIni, sFin, esperado };
                selSal.value = k; rngT.value = tIni; rngG.value = gIni;
                renderAll();

                document.getElementById('sg-mision').innerHTML =
                    `Tienes <strong>${gIni} g</strong> de <strong>${SALES[k].nom}</strong> en 100 g de agua a <strong>${tIni} °C</strong> y enfrías hasta <strong>${tFin} °C</strong> (donde S = ${sFin} g). ¿Cuántos gramos precipitan?`;
                document.getElementById('sg-resp').value = '';
                document.getElementById('sg-fb').className = 'ps-feedback-box';
            }

            selSal.onchange = renderAll; rngT.oninput = renderAll; rngG.oninput = renderAll;
            document.getElementById('sg-cool').onclick = () => { rngT.value = 20; renderAll(); };
            document.getElementById('sg-check').onclick = () => {
                if (!reto) return;
                const val = Number(document.getElementById('sg-resp').value);
                const fb = document.getElementById('sg-fb');
                rngT.value = reto.tFin; renderAll();
                if (Math.abs(val - reto.esperado) <= 1) {
                    racha++; document.getElementById('sg-streak').textContent = `Racha: ${racha}`;
                    fb.className = 'ps-feedback-box show ok';
                    fb.innerHTML = `✔ ¡Correcto! ${reto.gIni} g − ${reto.sFin} g = <strong>${reto.esperado} g</strong> precipitados.`;
                } else {
                    racha = 0; document.getElementById('sg-streak').textContent = `Racha: 0`;
                    fb.className = 'ps-feedback-box show err';
                    fb.innerHTML = `✘ Precipitan <strong>${reto.esperado} g</strong> (${reto.gIni} g iniciales − ${reto.sFin} g disueltos a ${reto.tFin} °C).`;
                }
            };
            document.getElementById('sg-next').onclick = generarReto;

            renderAll();
            return {
                setMode: (m) => {
                    document.getElementById('sg-reto-box').style.display = m === 'reto' ? 'block' : 'none';
                    if (m === 'reto' && !reto) generarReto();
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'En una solución de agua con azúcar, el azúcar está en menor proporción y se disuelve completamente en el agua.', enunciado: '¿Cuál es el soluto y cuál el solvente?', opciones: ['Soluto: azúcar; Solvente: agua.', 'Soluto: agua; Solvente: azúcar.', 'Ambos son solventes.', 'Ambos son precipitados.'], correcta: 'A', explicacion: 'El soluto es la sustancia que se disuelve (menor proporción) y el solvente es el medio que disuelve (agua).' },
        { nivel: 1, competencia: 'uso', contexto: 'Observa la fotografía de una solución azul con cristales en el fondo del vaso:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m05_solubilidad.jpg" alt="Solución saturada con cristales"></figure>`, enunciado: 'La presencia de cristales sin disolver en el fondo tras agitar indica que la fase líquida superior está:', opciones: ['Saturada (alcanzó su límite máximo de solubilidad a esa temperatura).', 'Insaturada.', 'Libre de soluto.', 'En ebullición.'], correcta: 'A', explicacion: 'El líquido en equilibrio con sólido precipitado está saturado a esa temperatura.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Una persona prepara café instantáneo y nota que se disuelve mucho más rápido y en mayor cantidad en agua caliente que en agua fría.', enunciado: '¿Qué propiedad de los sólidos explica este comportamiento?', opciones: ['La solubilidad de la mayoría de los sólidos aumenta al elevar la temperatura.', 'El agua caliente tiene menos moléculas de H₂O.', 'El café es un gas disuelto.', 'El calor elimina la masa del soluto.'], correcta: 'A', explicacion: 'A mayor temperatura, mayor energía cinética y mayor solubilidad para la mayoría de sólidos.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'En un acuario tropical, si el calentador falla y sube el agua de 24 °C a 36 °C, los peces suben a la superficie boqueando por aire.', enunciado: '¿Por qué disminuye el oxígeno disponible para los peces al calentarse el agua?', opciones: ['Porque la solubilidad de los gases (como el O₂) disminuye al aumentar la temperatura del agua.', 'Porque el agua se convierte en CO₂ a 36 °C.', 'Porque el O₂ se solidifica al calentarse.', 'Porque la presión atmosférica desaparece.'], correcta: 'A', explicacion: 'A mayor temperatura, menor solubilidad de gases en agua.' },
        { nivel: 3, competencia: 'uso', contexto: 'La tabla muestra la solubilidad de la sal X en 100 g de agua:', visualHtml: `<table><thead><tr><th>T (°C)</th><th>20</th><th>40</th><th>60</th></tr></thead><tbody><tr><td><strong>S (g / 100 g H₂O)</strong></td><td>30</td><td>55</td><td>90</td></tr></tbody></table>`, enunciado: 'Si se mezclan 55 g de sal X en 100 g de agua a 40 °C, ¿qué tipo de solución se forma?', opciones: ['Saturada exactamente sin precipitado.', 'Insaturada.', 'Con 25 g precipitados.', 'Con 35 g precipitados.'], correcta: 'A', explicacion: '55 g coincide exactamente con la solubilidad máxima a 40 °C.' },
        { nivel: 3, competencia: 'uso', contexto: 'Con base en la tabla anterior (S a 60 °C = 90 g / 100 g H₂O), se colocan 70 g de sal X en 100 g de agua a 60 °C.', enunciado: '¿Cuántos gramos adicionales de sal X se requieren para saturar la solución a 60 °C?', opciones: ['20 g', '70 g', '90 g', '160 g'], correcta: 'A', explicacion: '90 g − 70 g = 20 g faltantes para llegar a la saturación.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Un estudiante agrega 45 g de NaCl (S = 36 g / 100 g H₂O a 20 °C) en 100 g de agua a 20 °C y agita bien.', enunciado: '¿Cuántos gramos quedan disueltos y cuántos precipitan en el fondo?', opciones: ['36 g disueltos y 9 g precipitados.', '45 g disueltos y 0 g precipitados.', '9 g disueltos y 36 g precipitados.', '0 g disueltos y 45 g precipitados.'], correcta: 'A', explicacion: 'Solo se disuelven 36 g; el exceso (45 − 36 = 9 g) precipita.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'La solubilidad del KCl a 60 °C es 46 g / 100 g H₂O.', enunciado: '¿Cuál es la cantidad máxima de KCl que se puede disolver en 50 g de agua a 60 °C?', opciones: ['23 g', '46 g', '92 g', '11,5 g'], correcta: 'A', explicacion: 'Con la mitad de solvente (50 g), se disuelve la mitad de soluto: 46 / 2 = 23 g.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'La solubilidad del NaCl cambia apenas de 36 g (a 20 °C) a 39 g (a 100 °C), mientras la del KNO₃ salta de 32 g a 246 g.', enunciado: 'Si se tiene una mezcla de NaCl y KNO₃ disuelta a 100 °C y se enfría bruscamente a 20 °C, ¿cuál sal cristalizará mayoritariamente primero?', opciones: ['KNO₃, porque su solubilidad cae drásticamente con el enfriamiento.', 'NaCl, porque su solubilidad casi no cambia.', 'Ambas cristalizan en igual proporción.', 'Ninguna cristaliza al enfriar.'], correcta: 'A', explicacion: 'La recristalización fraccionada aprovecha la fuerte caída de solubilidad del KNO₃ al enfriar.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Una sal inusual (Ce₂(SO₄)₃) tiene S = 20 g a 0 °C y S = 4 g a 60 °C.', enunciado: '¿Qué ocurrirá si se calienta una solución saturada de Ce₂(SO₄)₃ desde 0 °C hasta 60 °C?', opciones: ['Precipitarán 16 g de sal en el fondo al disminuir su solubilidad con la temperatura.', 'Se disolverá más sal.', 'No habrá ningún cambio.', 'Se evaporará la sal antes que el agua.'], correcta: 'A', explicacion: 'Al disminuir S de 20 g a 4 g al calentar, 20 − 4 = 16 g precipitan.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se tienen 100 g de agua con 95 g de KNO₃ a 60 °C (S = 110 g) y se enfrían hasta 20 °C (S = 32 g).', visualHtml: `<table><thead><tr><th>T (°C)</th><th>20</th><th>60</th></tr></thead><tbody><tr><td><strong>S de KNO₃ (g/100 g H₂O)</strong></td><td>32</td><td>110</td></tr></tbody></table>`, enunciado: '¿Cuántos gramos de KNO₃ precipitan al enfriar?', opciones: ['63 g', '78 g', '32 g', '15 g'], correcta: 'A', explicacion: '95 g iniciales − 32 g solubles a 20 °C = 63 g precipitados.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un estudiante agita 50 g de sal en 100 g de agua a 25 °C (S = 40 g) durante 2 minutos y luego durante 20 minutos, observando siempre 10 g en el fondo.', enunciado: '¿Qué demuestra este experimento sobre la agitación?', opciones: ['La agitación acelera la rapidez de disolución, pero NO aumenta la solubilidad máxima a temperatura constante.', 'Agitar más tiempo aumenta indefinidamente la solubilidad.', 'La sal no era soluble en agua.', 'El agua se evaporó durante la agitación.'], correcta: 'A', explicacion: 'La agitación es un factor cinético (velocidad), no termodinámico (límite de solubilidad).' },
        { nivel: 7, competencia: 'uso', contexto: 'A 80 °C, S(CuSO₄) = 56 g / 100 g H₂O y a 20 °C, S(CuSO₄) = 21 g / 100 g H₂O. Se prepara una solución saturada en 200 g de agua a 80 °C.', enunciado: 'Al enfriar esos 200 g de solución hasta 20 °C, ¿cuántos gramos de CuSO₄ precipitan?', opciones: ['70 g', '35 g', '42 g', '112 g'], correcta: 'A', explicacion: 'En 200 g de agua: inicial = 2 × 56 = 112 g; final soluble = 2 × 21 = 42 g; precipitan 112 − 42 = 70 g.' },
        { nivel: 7, competencia: 'uso', contexto: 'La ley de Henry establece que la solubilidad de un gas en un líquido es directamente proporcional a la presión del gas sobre el líquido.', enunciado: '¿Por qué las bebidas carbonatadas se embotellan a alta presión y se recomienda servirlas frías?', opciones: ['Porque alta presión y baja temperatura maximizan la cantidad de CO₂ disuelto en la bebida.', 'Porque alta presión reduce la solubilidad del CO₂.', 'Porque baja temperatura expulsa el CO₂.', 'Porque la presión solo afecta a los sólidos.'], correcta: 'A', explicacion: 'Los gases se disuelven mejor a alta presión y baja temperatura.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Al preparar almíbar saturado a 90 °C y enfriarlo lentamente sin agitar, el azúcar puede permanecer disuelto temporalmente por encima de su solubilidad normal; al dejar caer un solo cristalito, todo cristaliza de golpe.', enunciado: '¿Cómo se clasifica la solución justo antes de agregar el cristalito?', opciones: ['Solución sobresaturada (estado metaestable).', 'Solución insaturada.', 'Mezcla heterogénea.', 'Sustancia pura.'], correcta: 'A', explicacion: 'Una solución sobresaturada contiene más soluto disuelto del equilibrio teórico y cristaliza bruscamente ante una perturbación o semilla.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Un buzo que asciende demasiado rápido desde aguas profundas (alta presión) sufre la "enfermedad de descompresión" por formación de burbujas de nitrógeno (N₂) en la sangre.', enunciado: '¿Qué principio de solubilidad explica la aparición de esas burbujas?', opciones: ['Al disminuir bruscamente la presión durante el ascenso, disminuye la solubilidad del N₂ disuelto en la sangre y este escapa en forma de burbujas.', 'El nitrógeno se congela en la sangre al subir.', 'Al bajar la presión aumenta la solubilidad de gases.', 'El oxígeno se transforma en nitrógeno líquido.'], correcta: 'A', explicacion: 'Por la ley de Henry, al caer la presión disminuye la solubilidad del N₂ disuelto.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se mide el oxígeno disuelto (mg/L) en un río antes y después de la descarga de agua caliente de una fábrica:', visualHtml: `<table><thead><tr><th>Punto</th><th>T del río (°C)</th><th>O₂ disuelto (mg/L)</th></tr></thead><tbody><tr><td>Aguas arriba</td><td>18</td><td>9,5</td></tr><tr><td>Zona descarga</td><td>34</td><td>6,8</td></tr><tr><td>2 km abajo</td><td>24</td><td>8,4</td></tr></tbody></table>`, enunciado: '¿Qué relación respaldan los datos de la tabla?', opciones: ['Relación inversa entre temperatura del agua y concentración de oxígeno disuelto, recuperándose parcialmente al enfriarse río abajo.', 'Relación directa: a mayor temperatura, más oxígeno.', 'El oxígeno no cambia con la temperatura.', 'La descarga agregó oxígeno al río.'], correcta: 'A', explicacion: 'Al subir T de 18 a 34 °C, el O₂ cae de 9,5 a 6,8 mg/L; al bajar T a 24 °C, el O₂ sube a 8,4 mg/L.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante busca medir la curva de solubilidad de una sal desconocida en agua. En el ensayo 1 usa 100 g de agua a 20 °C y en el ensayo 2 usa 50 g de agua a 60 °C, reportando 30 g y 40 g disueltos respectivamente.', enunciado: 'Para graficar correctamente en unidades de g / 100 g H₂O, ¿qué valor debe reportar a 60 °C?', opciones: ['80 g / 100 g H₂O (normalizando de 50 g a 100 g de agua).', '40 g / 100 g H₂O.', '20 g / 100 g H₂O.', '70 g / 100 g H₂O.'], correcta: 'A', explicacion: '40 g en 50 g de agua equivalen a 80 g por cada 100 g de agua.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Se disuelven 100 g de sal Y en 100 g de agua a 80 °C (S = 100 g). Luego se evapora la mitad del agua (quedan 50 g H₂O) manteniendo constante la temperatura en 80 °C.', enunciado: '¿Cuántos gramos de sal Y precipitan a pesar de que la temperatura NO cambió?', opciones: ['50 g, porque 50 g de agua a 80 °C solo pueden mantener disueltos 50 g de sal.', '0 g, porque la temperatura no disminuyó.', '100 g, precipita toda la sal.', '25 g.'], correcta: 'A', explicacion: 'Al reducirse el solvente a la mitad (50 g), la capacidad máxima a 80 °C cae a 50 g; precipitan 100 − 50 = 50 g.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un técnico afirma que "si pulverizo una sal en polvo muy fino, podré disolver el doble de gramos en 100 mL de agua a 25 °C".', enunciado: '¿Cuál experimento refuta la afirmación del técnico?', opciones: ['Agregar exceso de sal en cristales gruesos y en polvo fino en sendos vasos con 100 mL de agua a 25 °C hasta equilibrio y comprobar que ambos disuelven exactamente la misma masa máxima.', 'Medir cuál se disuelve primero en los primeros 10 segundos.', 'Calentar el vaso con polvo fino a 80 °C.', 'Usar 200 mL de agua en el vaso con polvo fino.'], correcta: 'A', explicacion: 'El tamaño de partícula aumenta la velocidad de disolución, pero NO altera la solubilidad de equilibrio.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Al mezclar 10 g de sal en 100 g de agua a 20 °C (S = 36 g), toda la sal se disuelve y el agua aún puede disolver más.', enunciado: 'Esta solución se clasifica como:', opciones: ['Insaturada.', 'Saturada.', 'Sobresaturada.', 'Heterogénea.'], correcta: 'A', explicacion: '10 g < 36 g → insaturada.' },
        { nivel: 1, competencia: 'uso', contexto: 'La solubilidad de una sal se expresa usualmente en g de soluto por cada 100 g de solvente a una temperatura dada.', enunciado: '¿Qué variable física debe especificarse siempre junto a un valor de solubilidad de una sal?', opciones: ['La temperatura.', 'El color del vaso.', 'La forma del agitador.', 'La masa del vidrio.'], correcta: 'A', explicacion: 'La solubilidad cambia con la temperatura.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'En días muy calurosos, un lago poco profundo registra menor concentración de oxígeno disuelto que en días fríos.', enunciado: '¿Por qué ocurre este descenso de oxígeno disuelto?', opciones: ['Porque el aumento de temperatura reduce la solubilidad del oxígeno gaseoso en el agua.', 'Porque los peces producen menos agua.', 'Porque el calor convierte el oxígeno en nitrógeno.', 'Porque la solubilidad de los gases aumenta con el calor.'], correcta: 'A', explicacion: 'Gases en líquidos son menos solubles a mayor temperatura.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Observa la solución saturada con cristales en el fondo:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m05_solubilidad.jpg" alt="Cristales en solución"></figure>`, enunciado: 'Si calentamos suavemente este vaso de CuSO₄ (cuya solubilidad aumenta con T), ¿qué sucederá con los cristales del fondo?', opciones: ['Se disolverán progresivamente al aumentar la capacidad del agua para disolver la sal.', 'Aumentará la cantidad de cristales en el fondo.', 'Se congelará el líquido.', 'Cambiarán a oro metálico.'], correcta: 'A', explicacion: 'Al aumentar T aumenta S de CuSO₄, disolviendo el precipitado.' },
        { nivel: 3, competencia: 'uso', contexto: 'A 20 °C la solubilidad del KCl es 34 g / 100 g H₂O. Se agregan 40 g de KCl en 100 g de agua a 20 °C.', enunciado: '¿Cuántos gramos quedan sin disolver en el fondo?', opciones: ['6 g', '34 g', '40 g', '0 g'], correcta: 'A', explicacion: '40 − 34 = 6 g precipitados.' },
        { nivel: 3, competencia: 'uso', contexto: 'A 50 °C la solubilidad de una sal es 80 g / 100 g H₂O.', enunciado: '¿Cuántos gramos de esa sal se necesitan para saturar 50 g de agua a 50 °C?', opciones: ['40 g', '80 g', '160 g', '20 g'], correcta: 'A', explicacion: 'Mitad de agua → mitad de sal: 40 g.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'La tabla muestra la solubilidad de cuatro sales a 20 °C y 80 °C:', visualHtml: `<table><thead><tr><th>Sal</th><th>S a 20 °C</th><th>S a 80 °C</th></tr></thead><tbody><tr><td>A</td><td>36</td><td>38</td></tr><tr><td>B</td><td>32</td><td>169</td></tr><tr><td>C</td><td>34</td><td>51</td></tr><tr><td>D</td><td>10</td><td>3</td></tr></tbody></table>`, enunciado: '¿Qué sal muestra una solubilidad que DISMINUYE al aumentar la temperatura?', opciones: ['Sal D (baja de 10 a 3 g/100 g H₂O).', 'Sal A.', 'Sal B.', 'Sal C.'], correcta: 'A', explicacion: 'Solo D decrece al pasar de 20 °C a 80 °C.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Usando la misma tabla, ¿qué sal es la menos sensible a los cambios de temperatura?', opciones: ['Sal A (solo varía 2 g entre 20 °C y 80 °C).', 'Sal B.', 'Sal C.', 'Sal D.'], correcta: 'A', explicacion: 'Sal A (NaCl) apenas cambia de 36 a 38 g.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al preparar té helado, el azúcar se disuelve mucho mejor si se agrega cuando el té aún está caliente y luego se enfría, en vez de agregarlo directamente al té con hielo.', enunciado: '¿Cuál es la base fisicoquímica de esta práctica?', opciones: ['A mayor temperatura la solubilidad y velocidad de disolución del azúcar en agua son mucho mayores.', 'El hielo bloquea químicamente al azúcar.', 'El azúcar solo es polar en agua caliente.', 'El agua fría no es solvente.'], correcta: 'A', explicacion: 'Tanto la solubilidad como la rapidez cinética de disolución crecen con T.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Si destapas una botella de agua con gas y la dejas abierta en la mesa, al cabo de unas horas pierde todas sus burbujas.', enunciado: '¿Qué cambió al abrir la tapa que provocó la salida del CO₂?', opciones: ['La presión parcial de CO₂ sobre el líquido cayó bruscamente, disminuyendo la solubilidad del gas.', 'La botella se congeló.', 'El CO₂ reaccionó formando vidrio.', 'Aumentó la presión interna al abrirla.'], correcta: 'A', explicacion: 'Al caer la presión a la atmosférica, disminuye la solubilidad del CO₂ (ley de Henry).' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se disuelven 75 g de KNO₃ en 100 g de agua a 60 °C (S = 110 g) y luego se enfría hasta 20 °C (S = 32 g).', enunciado: '¿Cuántos gramos de KNO₃ cristalizan al llegar a 20 °C?', opciones: ['43 g', '78 g', '32 g', '35 g'], correcta: 'A', explicacion: '75 − 32 = 43 g precipitados.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un estudiante tiene 100 g de agua a 40 °C con 80 g de KNO₃ (S a 40 °C = 64 g; S a 60 °C = 110 g).', enunciado: '¿Qué debe hacer para disolver completamente los 16 g que están en el fondo sin agregar más agua?', opciones: ['Calentar la mezcla hasta al menos ~50–60 °C donde la solubilidad supere 80 g.', 'Enfriar la mezcla a 10 °C.', 'Filtrar la mezcla.', 'Tapar el vaso sin calentar.'], correcta: 'A', explicacion: 'Aumentar la temperatura eleva S por encima de 80 g y disuelve el exceso.' },
        { nivel: 7, competencia: 'uso', contexto: 'A 80 °C, S(KCl) = 51 g / 100 g H₂O y a 20 °C, S(KCl) = 34 g / 100 g H₂O. Se saturan 300 g de agua con KCl a 80 °C y se enfrían a 20 °C.', enunciado: '¿Cuántos gramos de KCl precipitan?', opciones: ['51 g', '17 g', '102 g', '153 g'], correcta: 'A', explicacion: 'Por cada 100 g precipitan 51 − 34 = 17 g; en 300 g precipitan 3 × 17 = 51 g.' },
        { nivel: 7, competencia: 'uso', contexto: 'En una solución saturada de NaCl a 20 °C (36 g de sal en 100 g de agua), ¿cuál es la masa TOTAL de la solución?', opciones: ['136 g', '100 g', '64 g', '36 g'], correcta: 'A', explicacion: 'Masa solución = masa soluto (36 g) + masa solvente (100 g) = 136 g.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Dos soluciones de la misma sal a 40 °C contienen 50 g de sal en 100 g de agua (Vaso 1) y 100 g de sal en 200 g de agua (Vaso 2). La solubilidad a 40 °C es 50 g / 100 g H₂O.', enunciado: '¿Cómo se clasifica el estado de saturación de ambos vasos?', opciones: ['Ambos vasos están exactamente saturados porque mantienen la misma proporción (50 g / 100 g H₂O).', 'El Vaso 2 está sobresaturado porque tiene el doble de sal.', 'El Vaso 1 está insaturado.', 'El Vaso 2 tiene 50 g precipitados.'], correcta: 'A', explicacion: '100 g / 200 g H₂O = 50 g / 100 g H₂O: ambos están en el punto exacto de saturación.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Una solución acuosa de una sal desconocida no presenta cristales en el fondo a 25 °C; al añadir 1 g más de la misma sal, ese gramo cae al fondo y NO se disuelve.', enunciado: '¿Cómo estaba la solución ANTES de añadir ese gramo adicional?', opciones: ['Saturada (ya estaba en su límite exacto de solubilidad).', 'Insaturada.', 'Pura (sin soluto).', 'Gaseosa.'], correcta: 'A', explicacion: 'Si no admite ni 1 g extra a esa temperatura, ya había alcanzado la saturación.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante compara la cantidad máxima de azúcar que se disuelve en 100 mL de agua a 20 °C, 40 °C y 60 °C, obteniendo 204 g, 238 g y 287 g.', visualHtml: `<table><thead><tr><th>Temperatura (°C)</th><th>20</th><th>40</th><th>60</th></tr></thead><tbody><tr><td><strong>Azúcar disuelto (g/100 mL)</strong></td><td>204</td><td>238</td><td>287</td></tr></tbody></table>`, enunciado: 'Con base en el patrón, ¿qué predicción es más razonable para 80 °C?', opciones: ['Se disolverán más de 300 g de azúcar por cada 100 mL de agua.', 'Se disolverán menos de 200 g.', 'Exactamente 287 g.', '0 g porque el azúcar se solidifica.'], correcta: 'A', explicacion: 'La tendencia es claramente creciente y acelerada (+34 g, luego +49 g), por lo que a 80 °C superará los 300 g.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se quiere evaluar el efecto de la temperatura sobre la solubilidad del KCl. ¿Qué variables deben mantenerse CONSTANTES en todos los ensayos?', opciones: ['Masa de agua (100 g), presión atmosférica y tipo de sal (KCl).', 'La temperatura y los gramos disueltos.', 'Solo el color del vaso.', 'El tipo de sal debe cambiar en cada temperatura.'], correcta: 'A', explicacion: 'La variable independiente es T, la dependiente es la masa disuelta, y el resto (agua, presión, sal) son variables de control.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Se tienen 150 g de solución saturada de KNO₃ a 40 °C (donde S = 50 g / 100 g H₂O, es decir 50 g soluto en 150 g solución). Se evaporan 50 g de agua a 40 °C constantes.', enunciado: '¿Cuántos gramos de KNO₃ precipitan?', opciones: ['25 g de KNO₃.', '50 g de KNO₃.', '0 g.', '75 g de KNO₃.'], correcta: 'A', explicacion: 'Quedan 50 g de agua, que a 40 °C solo disuelven 25 g de KNO₃; por tanto precipitan 50 − 25 = 25 g.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En una laguna eutrofizada, los peces mueren principalmente durante las madrugadas calurosas de verano. Se sabe que de noche no hay fotosíntesis y las algas solo respiran (consumen O₂).', enunciado: '¿Qué combinación de factores fisicoquímicos y biológicos explica mejor esta mortandad?', opciones: ['Alta temperatura del agua (baja solubilidad física del O₂) sumada al consumo nocturno de O₂ por respiración sin reposición fotosintética.', 'Exceso de oxígeno disuelto por el calor.', 'Congelamiento del fondo de la laguna.', 'Aumento de la solubilidad del O₂ en verano.'], correcta: 'A', explicacion: 'El calor reduce el límite físico de O₂ disuelto y la respiración nocturna agota el poco O₂ disponible.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 5, { fase1, fase2, fase3, fase4 });
    }
})();

