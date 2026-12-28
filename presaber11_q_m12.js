/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 12:
   ÁCIDOS, BASES, ESCALA DE pH Y NEUTRALIZACIÓN
   - Simulador Cyber-Lab: "pH-Master & Titulador Digital" (Bureta + Indicadores + Curva Chart.js)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const SVG_ESCALA_PH = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-vial"></i> ESCALA LOGARÍTMICA DE pH (0–14) Y RANGOS DE VIRAJE DE INDICADORES
        </div>
        <svg viewBox="0 0 840 165" width="100%" style="max-height:165px; display:block;">
            <defs>
                <linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#ef4444"/><stop offset="28%" stop-color="#f59e0b"/>
                    <stop offset="50%" stop-color="#22c55e"/><stop offset="72%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#7c3aed"/>
                </linearGradient>
            </defs>
            <rect x="30" y="28" width="780" height="32" rx="8" fill="url(#phGrad)"/>
            <text x="55" y="49" fill="#fff" font-size="12" font-weight="800">0</text>
            <text x="155" y="49" fill="#fff" font-size="12" font-weight="800">2 (Limón)</text>
            <text x="395" y="49" fill="#fff" font-size="12" font-weight="800">7 (Agua Neutra)</text>
            <text x="615" y="49" fill="#fff" font-size="12" font-weight="800">11 (Amoníaco)</text>
            <text x="775" y="49" fill="#fff" font-size="12" font-weight="800">14</text>
            <text x="180" y="20" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="800">← ÁCIDO (↑ [H⁺])</text>
            <text x="660" y="20" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="800">BÁSICO / ALCALINO (↑ [OH⁻]) →</text>
            <!-- Indicadores -->
            <text x="35" y="92" fill="#cbd5e1" font-size="11" font-weight="700">Fenolftaleína:</text>
            <rect x="165" y="80" width="445" height="16" rx="4" fill="rgba(255,255,255,0.12)" stroke="#94a3b8"/><text x="380" y="92" text-anchor="middle" fill="#cbd5e1" font-size="10">Incolora (pH &lt; 8,2)</text>
            <rect x="610" y="80" width="200" height="16" rx="4" fill="#ec4899"/><text x="710" y="92" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">Fucsia (pH &gt; 8,2)</text>

            <text x="35" y="122" fill="#cbd5e1" font-size="11" font-weight="700">Azul Bromotimol:</text>
            <rect x="165" y="110" width="260" height="16" rx="4" fill="#eab308"/><text x="295" y="122" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Amarillo (&lt; 6,0)</text>
            <rect x="425" y="110" width="85" height="16" rx="4" fill="#22c55e"/><text x="467" y="122" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">Verde</text>
            <rect x="510" y="110" width="300" height="16" rx="4" fill="#3b82f6"/><text x="660" y="122" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">Azul (&gt; 7,6)</text>

            <text x="420" y="152" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">Regla logarítmica: cada unidad de pH cambia [H⁺] por un factor de 10 (pH 2 es 100× más ácido que pH 4)</text>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: ['Teorías Ácido-Base (Arrhenius y Brønsted)', 'Escala Logarítmica pH y pOH', 'Indicadores Visuales y Viraje', 'Titulación y Punto de Equivalencia', 'Neutralización Cotidiana (Antiácidos y Suelos)'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-vial-circle-check"></i> 1. Escala de pH, Indicadores y Neutralización</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#ff3b6b;">
                    <h4><i class="fa-solid fa-fire" style="color:#ff3b6b;"></i> Ácidos vs. Bases</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Ácido (pH &lt; 7):</strong> libera/dona protones H⁺ (HCl, H₂SO₄, vinagre, limón).</li>
                        <li><strong>Neutro (pH = 7):</strong> [H⁺] = [OH⁻] = 10⁻⁷ M (agua pura).</li>
                        <li><strong>Base (pH &gt; 7):</strong> libera OH⁻ o acepta H⁺ (NaOH, jabón, bicarbonato, antiácidos).</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-calculator" style="color:#a855f7;"></i> Fórmulas Clave</h4>
                    <div style="background:rgba(168,85,247,0.14); border:1px solid rgba(168,85,247,0.4); border-radius:8px; padding:8px; text-align:center; font-family:'Fira Code',monospace; color:#e9d5ff; font-weight:700; margin-bottom:6px;">
                        pH = −log[H⁺] &nbsp;|&nbsp; pH + pOH = 14
                    </div>
                    <p>Si diluyes un ácido 10 veces con agua, su pH <strong>sube en 1 unidad</strong> (hacia 7, nunca pasa de 7).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-droplet" style="color:#2ecc71;"></i> Neutralización</h4>
                    <p><strong>Ácido + Base → Sal + Agua.</strong> En una titulación ácido fuerte + base fuerte, el punto de equivalencia ocurre en <strong>pH = 7</strong> cuando moles H⁺ = moles OH⁻ (C<sub>a</sub>V<sub>a</sub> = C<sub>b</sub>V<sub>b</sub>).</p>
                </div>
            </div>
            ${SVG_ESCALA_PH}
            <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(236,72,153,0.35); border-radius:14px; padding:16px; margin:16px 0;">
                <div style="font-size:0.84rem; color:#f472b6; font-weight:700; margin-bottom:8px;"><i class="fa-solid fa-flask"></i> MONTAJE DE TITULACIÓN ÁCIDO-BASE (BURETA + FENOLFTALEÍNA)</div>
                <svg viewBox="0 0 640 170" width="100%" style="max-height:170px; display:block; margin:auto;">
                    <rect x="135" y="10" width="16" height="82" rx="3" fill="rgba(56,189,248,0.35)" stroke="#cbd5e1" stroke-width="2"/>
                    <rect x="128" y="64" width="30" height="7" fill="#f59e0b"/>
                    <line x1="143" y1="92" x2="143" y2="114" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,3"/>
                    <polygon points="122,112 164,112 184,158 102,158" fill="rgba(236,72,153,0.45)" stroke="#f472b6" stroke-width="2"/>
                    <text x="210" y="38" fill="#38bdf8" font-size="12" font-weight="700">← Bureta con NaOH 0,1 M (Titulante)</text>
                    <text x="210" y="72" fill="#f59e0b" font-size="11.5">← Llave de paso (goteo controlado)</text>
                    <text x="210" y="140" fill="#f472b6" font-size="12" font-weight="700">← Matraz con HCl + Fenolftaleína (vira a fucsia en pH &gt; 8,2)</text>
                </svg>
            </div>
        `,
        ejemplos: [
            { titulo: 'Comparación logarítmica de acidez (pH 3 vs. pH 5)', contenidoHtml: `<p>Diferencia = 5 − 3 = 2 unidades de pH → 10² = <strong>100 veces</strong> mayor concentración de [H⁺] en la solución de pH 3.</p>` },
            { titulo: 'Identificar el rango de pH usando dos indicadores', contenidoHtml: `<p>Si una muestra vuelve <strong>azul</strong> al azul de bromotimol (pH &gt; 7,6) pero deja <strong>incolora</strong> a la fenolftaleína (pH &lt; 8,2), su pH está entre <strong>7,6 y 8,2</strong>.</p>` },
            { titulo: 'Volumen de neutralización en titulación (CaVa = CbVb)', contenidoHtml: `<p>Para neutralizar 25 mL de HCl 0,2 M con NaOH 0,1 M: V<sub>b</sub> = (0,2 × 25) / 0,1 = <strong>50 mL de NaOH</strong>.</p>` }
        ],
        preguntasModelo: [
            {
                nivel: 3, competencia: 'uso',
                contexto: 'El jugo de limón tiene pH 2 y el café negro tiene pH 5.',
                enunciado: '¿Cuántas veces mayor es la concentración de iones H⁺ en el limón respecto al café?',
                opciones: ['1.000 veces mayor (10³).', '3 veces mayor.', '100 veces mayor.', '30 veces mayor.'],
                correcta: 'A', explicacion: '5 − 2 = 3 unidades de pH → 10³ = 1.000 veces más ácido.',
                distractores: { B: 'Resta linealmente olvidando la escala logarítmica.', C: 'Correspondería a 2 unidades.', D: 'Multiplica 3 × 10 en vez de 10³.' }
            },
            {
                nivel: 5, competencia: 'explicacion',
                contexto: 'Un estudiante agrega agua destilada pura (pH 7) a 10 mL de ácido clorhídrico (pH 2) hasta completar 100 mL.',
                enunciado: '¿Cuál será el nuevo pH de la solución ácida diluida?',
                opciones: ['pH = 3 (al diluir 10 veces, [H⁺] baja 10 veces y el pH sube 1 unidad hacia 7).', 'pH = 1.', 'pH = 7 inmediatamente.', 'pH = 9 (se vuelve básico).'],
                correcta: 'A', explicacion: 'Diluir 10 veces un ácido fuerte reduce [H⁺] de 10⁻² a 10⁻³ M → pH = 3.',
                distractores: { B: 'pH 1 sería más concentrado.', C: 'Diluir no neutraliza el ácido a 7.', D: 'Diluir un ácido jamás lo vuelve básico.' }
            },
            {
                nivel: 7, competencia: 'indagacion',
                contexto: 'Se prueba un líquido desconocido con tres indicadores:',
                visualHtml: `<table><thead><tr><th>Indicador</th><th>Color en ácido</th><th>Color en base</th><th>Resultado muestra</th></tr></thead><tbody><tr><td>Azul bromotimol (viraje 6,0–7,6)</td><td>Amarillo</td><td>Azul</td><td>Azul</td></tr><tr><td>Fenolftaleína (viraje 8,2–10)</td><td>Incoloro</td><td>Fucsia</td><td>Fucsia</td></tr></tbody></table>`,
                enunciado: '¿Qué valor de pH es compatible con los resultados de la tabla?',
                opciones: ['pH = 11,0 (básico fuerte).', 'pH = 4,0.', 'pH = 7,0.', 'pH = 7,8.'],
                correcta: 'A', explicacion: 'Para que la fenolftaleína vire a fucsia, el pH debe ser superior a 8,2–10.',
                distractores: { B: 'Daría amarillo e incoloro.', C: 'Daría verde e incoloro.', D: 'Dejaría incolora la fenolftaleína.' }
            }
        ]
    };

    const fase2 = {
        titulo: 'pH-Master & Titulador Digital',
        descripcion: 'Abre la llave de la bureta para agregar NaOH 0,1 M sobre 25 mL de HCl 0,1 M. Cambia el indicador visual y traza la curva de titulación en vivo.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 300px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <div>
                            <label style="font-size:0.8rem; color:#94a3b8;">Indicador en el matraz:</label>
                            <select id="ph-ind" style="width:100%; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(0,242,254,0.35); margin-top:4px;">
                                <option value="feno">Fenolftaleína (viraje 8,2)</option>
                                <option value="bromo">Azul de Bromotimol (viraje 6,0–7,6)</option>
                                <option value="repollo">Repollo Morado (multicolor)</option>
                            </select>
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button id="ph-drop1" class="ps-btn-primary" style="flex:1; justify-content:center; padding:9px; font-size:0.82rem;">+1 mL NaOH</button>
                            <button id="ph-drop5" class="ps-btn-print" style="flex:1; justify-content:center; font-size:0.82rem;">+5 mL NaOH</button>
                        </div>
                        <button id="ph-reset" class="ps-btn-print" style="justify-content:center;"><i class="fa-solid fa-rotate-left"></i> Reiniciar Titulación</button>

                        <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:14px; text-align:center;">
                            <div style="font-size:0.74rem; color:#94a3b8;">pH-METRO DIGITAL (Analito: 25 mL HCl 0,1 M)</div>
                            <div id="ph-val" style="font-size:2.2rem; font-weight:800; color:#ff3b6b; font-family:'Fira Code',monospace;">1.00</div>
                            <div style="font-size:0.82rem; color:#cbd5e1;">NaOH agregado: <strong id="ph-ml" style="color:#00f2fe;">0 mL</strong></div>
                            <div id="ph-flask-color" style="margin:10px auto 0; width:90px; height:52px; border-radius:8px 8px 26px 26px; border:2px solid #cbd5e1; background:rgba(255,255,255,0.12); transition:0.3s;"></div>
                        </div>
                    </div>
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(168,85,247,0.28); border-radius:14px; padding:14px;">
                        <div style="height:290px; position:relative;"><canvas id="ph-chart"></canvas></div>
                    </div>
                </div>
            `;

            const selInd = document.getElementById('ph-ind');
            let volB = 0, pts = [{ x: 0, y: 1.0 }], chart = null;

            function calcPH(v) {
                const nA = 0.025 * 0.1, nB = (v / 1000) * 0.1, vTot = (25 + v) / 1000;
                if (Math.abs(nA - nB) < 1e-6) return 7.0;
                if (nA > nB) return Math.max(0.5, -Math.log10((nA - nB) / vTot));
                return Math.min(13.5, 14 + Math.log10((nB - nA) / vTot));
            }

            function colorIndicador(ind, ph) {
                if (ind === 'feno') return ph >= 8.2 ? '#ec4899' : 'rgba(226,232,240,0.18)';
                if (ind === 'bromo') return ph < 6.0 ? '#eab308' : (ph <= 7.6 ? '#22c55e' : '#3b82f6');
                return ph < 4 ? '#ef4444' : (ph < 6.5 ? '#a855f7' : (ph <= 8 ? '#3b82f6' : (ph < 11 ? '#10b981' : '#eab308')));
            }

            function render() {
                const ph = calcPH(volB);
                const valEl = document.getElementById('ph-val');
                valEl.textContent = ph.toFixed(2);
                valEl.style.color = ph < 6.5 ? '#ff3b6b' : (ph <= 7.5 ? '#2ecc71' : '#a855f7');
                document.getElementById('ph-ml').textContent = `${volB} mL`;
                document.getElementById('ph-flask-color').style.background = colorIndicador(selInd.value, ph);

                if (chart) chart.destroy();
                chart = new Chart(document.getElementById('ph-chart').getContext('2d'), {
                    type: 'scatter',
                    data: {
                        datasets: [{
                            label: 'Curva de Titulación (pH vs mL NaOH)',
                            data: pts, showLine: true, borderColor: '#00f2fe', backgroundColor: '#f59e0b', borderWidth: 3, pointRadius: 4
                        }]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false, animation: false,
                        scales: {
                            x: { min: 0, max: 50, title: { display: true, text: 'Volumen NaOH agregado (mL)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } },
                            y: { min: 0, max: 14, title: { display: true, text: 'pH', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        },
                        plugins: { legend: { labels: { color: '#e2e8f0' } } }
                    }
                });
            }

            function addVol(dv) {
                volB = Math.min(50, volB + dv);
                pts.push({ x: volB, y: Number(calcPH(volB).toFixed(2)) });
                render();
            }

            document.getElementById('ph-drop1').onclick = () => addVol(1);
            document.getElementById('ph-drop5').onclick = () => addVol(5);
            document.getElementById('ph-reset').onclick = () => { volB = 0; pts = [{ x: 0, y: 1.0 }]; render(); };
            selInd.onchange = render;
            render();
            return { setMode: () => {} };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Una solución presenta pH = 11,5.', enunciado: '¿Cómo se clasifica esta solución?', opciones: ['Básica (alcalina).', 'Ácida fuerte.', 'Neutra.', 'Gaseosa.'], correcta: 'A', explicacion: 'pH > 7 indica carácter básico.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'En una titulación de 25 mL de HCl con NaOH usando fenolftaleína, la solución del matraz permanece incolora hasta 24,9 mL y con una sola gota adicional vira bruscamente a fucsia.', enunciado: '¿Por qué el matraz vira bruscamente a color fucsia al añadir una sola gota extra en el punto final?', opciones: ['Porque al agotarse todo el ácido, el pH salta bruscamente por encima de 8,2 activando el viraje de la fenolftaleína.', 'Porque la bureta contiene pintura rosada.', 'Porque el vidrio reacciona con el ácido.', 'Porque el pH bajó a 0.'], correcta: 'A', explicacion: 'Cerca del punto de equivalencia el pH sube verticalmente varios puntos con una sola gota.' },
        { nivel: 3, competencia: 'uso', contexto: 'Una solución acuosa a 25 °C tiene pH = 4.', enunciado: '¿Cuál es su pOH?', opciones: ['10', '4', '7', '14'], correcta: 'A', explicacion: 'pH + pOH = 14 → pOH = 14 − 4 = 10.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Para neutralizar 20 mL de HCl 0,5 M se usa NaOH 0,5 M.', enunciado: '¿Qué volumen de NaOH se necesita para alcanzar pH = 7?', opciones: ['20 mL', '10 mL', '40 mL', '5 mL'], correcta: 'A', explicacion: 'CaVa = CbVb → igual concentración requiere igual volumen (20 mL).' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Una persona con reflujo ácido toma bicarbonato de sodio (NaHCO₃, base débil).', enunciado: '¿Qué ocurre con el pH estomacal?', opciones: ['Aumenta parcialmente hacia valores menos ácidos al neutralizar exceso de H⁺.', 'Disminuye a pH 0.', 'Se vuelve pH 14.', 'No cambia porque el bicarbonato es un ácido fuerte.'], correcta: 'A', explicacion: 'La base consume H⁺ elevando el pH.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'La tabla muestra el viraje del extracto de repollo morado:', visualHtml: `<table><thead><tr><th>Rango pH</th><th>1–3</th><th>4–6</th><th>7</th><th>8–10</th><th>11–14</th></tr></thead><tbody><tr><td><strong>Color</strong></td><td>Rojo</td><td>Violeta</td><td>Azul</td><td>Verde</td><td>Amarillo</td></tr></tbody></table>`, enunciado: 'Si al añadir jugo de repollo a un limpiador de hornos se torna AMARILLO, ¿qué sustancia es?', opciones: ['Una base fuerte (como NaOH, pH 11–14).', 'Un ácido fuerte (pH 1–3).', 'Agua destilada.', 'Vinagre.'], correcta: 'A', explicacion: 'Amarillo corresponde a pH 11–14 (base fuerte).' },
        { nivel: 7, competencia: 'uso', contexto: 'Si [H⁺] = 1 × 10⁻³ M en una solución de HCl:', enunciado: '¿Cuál es el valor del pH?', opciones: ['3', '11', '0,001', '7'], correcta: 'A', explicacion: 'pH = −log(10⁻³) = 3.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'El ácido clorhídrico (HCl 0,1 M) tiene pH = 1, mientras el ácido acético (CH₃COOH 0,1 M) tiene pH = 2,9.', enunciado: '¿Por qué dos ácidos de IGUAL concentración molar tienen pH diferente?', opciones: ['Porque el HCl es un ácido fuerte (se ioniza 100%), mientras el ácido acético es débil (se ioniza parcialmente liberando menos H⁺).', 'Porque el ácido acético tiene más carbonos.', 'Porque el HCl es una base.', 'Porque el agua neutralizó el ácido acético.'], correcta: 'A', explicacion: 'Los ácidos fuertes se disocian completamente; los débiles solo en una pequeña fracción.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'En una curva de titulación de 25 mL de ácido fuerte con NaOH 0,1 M, el salto vertical centrado en pH 7 ocurre exactamente en 50 mL de NaOH.', enunciado: '¿Cuál era la concentración inicial del ácido?', opciones: ['0,20 M', '0,10 M', '0,05 M', '0,50 M'], correcta: 'A', explicacion: 'Ca = (0,1 × 50) / 25 = 0,20 M.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un agricultor mide pH 4,8 en su parcela de café (óptimo: 5,5–6,5). Tiene disponible cal agrícola (CaCO₃, básica) y sulfato de amonio (acidificante).', enunciado: '¿Qué tratamiento debe aplicar y cómo verificará su eficacia?', opciones: ['Aplicar dosis controlada de cal agrícola (CaCO₃) para neutralizar acidez y volver a medir el pH del suelo hasta llegar a 5,5–6,5.', 'Aplicar sulfato de amonio para bajar más el pH.', 'Regar con vinagre.', 'No medir el pH después de aplicar cal.'], correcta: 'A', explicacion: 'CaCO₃ neutraliza H⁺ elevando el pH del suelo hacia el rango óptimo.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El jugo gástrico del estómago tiene pH ≈ 1,5.', enunciado: 'Este valor indica un medio:', opciones: ['Fuertemente ácido.', 'Fuertemente básico.', 'Neutro.', 'Alcalino débil.'], correcta: 'A', explicacion: 'pH cercano a 1 es fuertemente ácido.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'El jabón líquido para manos tiene pH ≈ 9.', enunciado: '¿Qué iones predominan en el jabón líquido respecto al agua pura?', opciones: ['Iones hidroxilo (OH⁻).', 'Iones hidrógeno (H⁺).', 'Protones libres.', 'Átomos de helio.'], correcta: 'A', explicacion: 'En pH > 7 predomina [OH⁻] > [H⁺].' },
        { nivel: 3, competencia: 'uso', contexto: 'Si una solución tiene pOH = 2:', enunciado: '¿Cuál es su pH?', opciones: ['12 (básica fuerte).', '2 (ácida fuerte).', '7 (neutra).', '10.'], correcta: 'A', explicacion: 'pH = 14 − 2 = 12.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Una lluvia contaminada pasa de pH 5,6 a pH 3,6.', enunciado: '¿Cuántas veces aumentó su concentración de iones H⁺?', opciones: ['100 veces (10²).', '2 veces.', '20 veces.', '1.000 veces.'], correcta: 'A', explicacion: 'Diferencia de 2 unidades de pH → 10² = 100 veces.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al mezclar volúmenes iguales de HCl 1 M y NaOH 1 M se obtiene una solución de pH 7 y la temperatura del vaso sube.', enunciado: '¿Qué productos se formaron en esta neutralización?', opciones: ['Cloruro de sodio (NaCl) y agua (H₂O), liberando calor.', 'Gas cloro y sodio metálico.', 'Ácido sulfúrico.', 'Solo agua sin sal.'], correcta: 'A', explicacion: 'HCl + NaOH → NaCl + H₂O (reacción exotérmica).' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se titulan 50 mL de HCl 0,1 M con NaOH 0,2 M.', enunciado: '¿Cuántos mL de NaOH 0,2 M se requieren para neutralizar todo el ácido?', opciones: ['25 mL', '50 mL', '100 mL', '10 mL'], correcta: 'A', explicacion: 'Vb = (0,1 × 50) / 0,2 = 25 mL.' },
        { nivel: 7, competencia: 'uso', contexto: 'Si una solución básica tiene [OH⁻] = 1 × 10⁻² M:', enunciado: '¿Cuál es su pH?', opciones: ['12', '2', '7', '10'], correcta: 'A', explicacion: 'pOH = 2 → pH = 14 − 2 = 12.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Según la teoría de Brønsted-Lowry, en NH₃ + H₂O ⇌ NH₄⁺ + OH⁻:', enunciado: '¿Qué papel cumple el NH₃ (amoníaco)?', opciones: ['Actúa como BASE porque acepta un protón (H⁺) del agua.', 'Actúa como ácido porque dona H⁺.', 'Es una sal neutra.', 'No participa en transferencia de protones.'], correcta: 'A', explicacion: 'Aceptador de H⁺ = base de Brønsted-Lowry.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'El indicador rojo de metilo vira de rojo (< 4,4) a amarillo (> 6,2). Una muestra de agua de río da amarillo con rojo de metilo e incoloro con fenolftaleína (< 8,2).', enunciado: '¿En qué intervalo está el pH del río?', opciones: ['Entre 6,2 y 8,2 (cercano a la neutralidad).', 'Menor a 4,4.', 'Mayor a 10.', 'Exactamente 2,0.'], correcta: 'A', explicacion: 'Interceptar > 6,2 y < 8,2 da el rango [6,2 – 8,2].' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un estudiante afirma que "si diluyo una gota de HCl en una piscina enorme de agua pura (pH 7), el pH subirá a 9 porque agregué muchísima agua".', enunciado: '¿Por qué es físicamente imposible que el pH supere 7 al diluir un ácido con agua pura?', opciones: ['Porque el agua pura aporta equilibrio en pH 7; diluir un ácido acerca el pH asintóticamente a 7 (ej. 6,99), pero jamás lo vuelve alcalino (> 7).', 'Porque el agua de piscina es ácida.', 'Porque el HCl no se disuelve en piscinas.', 'Porque el pH sí sube a 9.'], correcta: 'A', explicacion: 'Al diluir un ácido indefinidamente en agua neutra, el límite superior del pH es 7,0.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 12, { fase1, fase2, fase3, fase4 });
    }
})();
