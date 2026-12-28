/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 06:
   CONCENTRACIÓN DE SOLUCIONES Y DILUCIONES
   - Simulador Cyber-Lab: "MolarMix: Dosificador Químico" (Beer-Lambert + Chart.js + Reto)
   - Banco Anti-Copia: 20 Práctica + 20 Evaluación Formal (Niveles 1-10)
   ========================================================================== */

(function () {
    const SVG_DILUCION = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(168,85,247,0.28); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#c084fc; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-vials"></i> PRINCIPIO DE DILUCIÓN (C₁ · V₁ = C₂ · V₂): LOS MOLES DE SOLUTO NO CAMBIAN
        </div>
        <svg viewBox="0 0 820 185" width="100%" style="max-height:185px; display:block;">
            <!-- Solución concentrada -->
            <rect x="45" y="45" width="150" height="105" rx="10" fill="rgba(168,85,247,0.55)" stroke="#c084fc" stroke-width="2"/>
            <g fill="#f0abfc"><circle cx="80" cy="80" r="6"/><circle cx="115" cy="75" r="6"/><circle cx="155" cy="82" r="6"/><circle cx="95" cy="115" r="6"/><circle cx="135" cy="118" r="6"/><circle cx="165" cy="122" r="6"/></g>
            <text x="120" y="32" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="800">Concentrada (C₁ = 2,0 M)</text>
            <text x="120" y="170" text-anchor="middle" fill="#cbd5e1" font-size="11">V₁ = 0,25 L (0,5 mol soluto)</text>

            <!-- Flecha + agua -->
            <text x="315" y="88" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">+ 0,75 L H₂O →</text>
            <text x="315" y="108" text-anchor="middle" fill="#94a3b8" font-size="11">Moles constantes (n₁ = n₂)</text>

            <!-- Solución diluida -->
            <rect x="430" y="25" width="330" height="125" rx="10" fill="rgba(168,85,247,0.18)" stroke="#a855f7" stroke-width="2"/>
            <g fill="#f0abfc"><circle cx="480" cy="65" r="6"/><circle cx="560" cy="95" r="6"/><circle cx="645" cy="58" r="6"/><circle cx="515" cy="120" r="6"/><circle cx="690" cy="112" r="6"/><circle cx="725" cy="70" r="6"/></g>
            <text x="595" y="17" text-anchor="middle" fill="#00f2fe" font-size="13" font-weight="800">Diluida (C₂ = 0,5 M • Color más claro)</text>
            <text x="595" y="170" text-anchor="middle" fill="#cbd5e1" font-size="11">V₂ = 1,00 L (mismos 0,5 mol repartidos en 4× volumen)</text>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: ['%m/m, %v/v y %m/v', 'Molaridad (M = mol / L)', 'Diluciones (C₁V₁ = C₂V₂)', 'Evaporación de Solvente', 'Ley de Beer-Lambert Visual'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-percent"></i> 1. Unidades Físicas y Químicas de Concentración</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-scale-unbalanced" style="color:#38bdf8;"></i> Unidades Porcentuales</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>%m/m</strong> = (g soluto / g solución) × 100</li>
                        <li><strong>%v/v</strong> = (mL soluto / mL solución) × 100</li>
                        <li><strong>%m/v</strong> = (g soluto / mL solución) × 100</li>
                        <li><em>Recuerda:</em> g solución = g soluto + g solvente.</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-atom" style="color:#a855f7;"></i> Molaridad (M)</h4>
                    <div style="background:rgba(168,85,247,0.14); border:1px solid rgba(168,85,247,0.4); border-radius:8px; padding:8px; text-align:center; font-family:'Fira Code',monospace; color:#e9d5ff; font-weight:700; margin-bottom:8px;">
                        M = n (moles soluto) / V (Litros solución)
                    </div>
                    <p>Donde <strong>n = masa (g) / Masa Molar (g/mol)</strong> y 1 L = 1.000 mL.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-arrows-spin" style="color:#2ecc71;"></i> Dilución vs. Evaporación</h4>
                    <p>Al <strong>diluir</strong> (agregar agua), el volumen sube y la concentración baja inversamente (si duplicas V, la concentración cae a la mitad). Al <strong>evaporar</strong> solvente, el volumen baja y la concentración aumenta. En ambos casos se cumple <strong>C₁ · V₁ = C₂ · V₂</strong>.</p>
                </div>
            </div>
            ${SVG_DILUCION}
            <figure class="ps-img-figure">
                <img src="img_ps11_m06_dilucion.jpg" alt="Serie de diluciones en matraces aforados con gradiente de color morado a rosado claro">
                <figcaption><strong>Figura 1. Serie de diluciones (Ley de Beer-Lambert):</strong> Al diluir una solución coloreada de permanganato de potasio (KMnO₄), la intensidad de color (absorbancia) disminuye proporcionalmente a la concentración molar.</figcaption>
            </figure>
        `,
        ejemplos: [
            {
                titulo: 'Calcular la Molaridad (M) de una solución de NaOH',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Se disuelven 20 g de NaOH (Masa molar = 40 g/mol) en agua hasta completar 500 mL de solución.</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — Moles de soluto:</strong> n = 20 g / 40 g/mol = <strong>0,5 mol</strong>.</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Volumen en Litros:</strong> V = 500 mL / 1000 = <strong>0,5 L</strong>.</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — Molaridad:</strong> M = 0,5 mol / 0,5 L = <strong>1,0 M</strong>.</p>
                `
            },
            {
                titulo: 'Preparar una dilución a partir de solución madre (C₁V₁ = C₂V₂)',
                contenidoHtml: `
                    <p><strong>Situación:</strong> ¿Qué volumen de HCl 2,0 M se requiere para preparar 400 mL de HCl 0,5 M?</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — Despejar V₁:</strong> V₁ = (C₂ · V₂) / C₁ = (0,5 M × 400 mL) / 2,0 M = <strong>100 mL</strong>.</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Agua a agregar:</strong> 400 mL − 100 mL = <strong>300 mL de agua destilada</strong>.</p>
                `
            },
            {
                titulo: 'Interpretar una etiqueta comercial (%v/v)',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Una botella de alcohol antiséptico indica <strong>70% v/v</strong> y contiene 500 mL totales.</p>
                    <p style="margin-top:6px;"><strong>Cálculo:</strong> mL etanol puro = (70 / 100) × 500 mL = <strong>350 mL de etanol</strong> y 150 mL de agua.</p>
                `
            }
        ],
        preguntasModelo: [
            {
                nivel: 3, competencia: 'uso',
                contexto: 'Un suero fisiológico comercial tiene una concentración de 0,9% m/v de NaCl.',
                enunciado: '¿Cuántos gramos de NaCl hay disueltos en una bolsa de 500 mL de suero fisiológico?',
                opciones: ['4,5 g de NaCl.', '0,9 g de NaCl.', '9,0 g de NaCl.', '45 g de NaCl.'],
                correcta: 'A', explicacion: '0,9 g en 100 mL → en 500 mL (5 veces más) hay 0,9 × 5 = 4,5 g.',
                distractores: { B: 'Corresponde solo a 100 mL.', C: 'Corresponde a 1.000 mL.', D: 'Error de un factor de 10.' }
            },
            {
                nivel: 5, competencia: 'explicacion',
                contexto: 'Un estudiante tiene 200 mL de solución 1,0 M de CuSO₄ (azul intenso) y agrega 200 mL de agua destilada.',
                enunciado: '¿Qué ocurre con el número de moles de CuSO₄ y con la molaridad de la solución?',
                opciones: ['Los moles de CuSO₄ permanecen iguales (0,2 mol), mientras la molaridad se reduce a la mitad (0,5 M).', 'Tanto los moles como la molaridad se reducen a la mitad.', 'La molaridad se duplica a 2,0 M.', 'Los moles se duplican a 0,4 mol y la molaridad no cambia.'],
                correcta: 'A', explicacion: 'Agregar agua solo aumenta el volumen (de 0,2 L a 0,4 L); los moles de soluto no cambian, por lo que M cae a la mitad.',
                distractores: { B: 'No se pierde soluto al agregar agua.', C: 'Confunde dilución con evaporación.', D: 'El agua no aporta moles de CuSO₄.' }
            },
            {
                nivel: 7, competencia: 'indagacion',
                contexto: 'Se midió la absorbancia (intensidad de color) en un espectrofotómetro de 4 soluciones patrón de KMnO₄:',
                visualHtml: `<table><thead><tr><th>Muestra</th><th>Concentración (M)</th><th>Absorbancia</th></tr></thead><tbody><tr><td>1</td><td>0,10</td><td>0,20</td></tr><tr><td>2</td><td>0,20</td><td>0,40</td></tr><tr><td>3</td><td>0,40</td><td>0,80</td></tr><tr><td>Desconocida X</td><td>?</td><td>0,60</td></tr></tbody></table>`,
                enunciado: 'Con base en la proporcionalidad directa de la tabla (Ley de Beer-Lambert), ¿cuál es la concentración de la Muestra X?',
                opciones: ['0,30 M', '0,25 M', '0,50 M', '1,20 M'],
                correcta: 'A', explicacion: 'Absorbancia = 2 × Concentración → para Abs = 0,60, M = 0,60 / 2 = 0,30 M.',
                distractores: { B: 'Daría absorbancia 0,50.', C: 'Daría absorbancia 1,00.', D: 'Multiplica en vez de dividir por 2.' }
            }
        ]
    };

    const fase2 = {
        titulo: 'MolarMix: Dosificador Químico y Espectrofotómetro',
        descripcion: 'Agrega agua, evapora solvente o dosifica moles de KMnO₄ (MM = 158 g/mol). Observa el color según Beer-Lambert y la gráfica C vs. V en vivo.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 310px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <div id="mm-reto-box" style="display:none; background:rgba(245,158,11,0.12); border:1px solid #f59e0b; border-radius:10px; padding:12px;">
                            <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:#f59e0b; font-weight:800; margin-bottom:6px;">
                                <span><i class="fa-solid fa-trophy"></i> RETO MOLARMIX</span>
                                <span id="mm-streak">Racha: 0</span>
                            </div>
                            <p id="mm-mision" style="font-size:0.84rem; color:#fff; line-height:1.45; margin-bottom:8px;"></p>
                            <div style="display:flex; gap:8px;">
                                <button id="mm-check" class="ps-btn-primary" style="flex:1; padding:8px; font-size:0.82rem; justify-content:center;">Comprobar</button>
                                <button id="mm-next" style="padding:8px 12px; border-radius:8px; background:rgba(0,242,254,0.15); color:#00f2fe; border:1px solid #00f2fe; cursor:pointer; font-weight:700; font-size:0.8rem;">Nuevo</button>
                            </div>
                            <div id="mm-fb" class="ps-feedback-box" style="margin-top:8px; padding:10px; font-size:0.8rem;"></div>
                        </div>

                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Moles de Soluto (n)</span><strong id="mm-n-val" style="color:#c084fc;">0.50 mol</strong></div>
                            <input type="range" id="mm-n" min="0.1" max="2.0" step="0.05" value="0.50" style="width:100%; accent-color:#a855f7;">
                        </div>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Volumen Solución (V)</span><strong id="mm-v-val" style="color:#38bdf8;">0.50 L (500 mL)</strong></div>
                            <input type="range" id="mm-v" min="0.1" max="1.0" step="0.05" value="0.50" style="width:100%; accent-color:#38bdf8;">
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button id="mm-add-w" class="ps-btn-print" style="flex:1; justify-content:center; font-size:0.78rem;"><i class="fa-solid fa-droplet" style="color:#38bdf8;"></i> +100 mL Agua</button>
                            <button id="mm-evap" class="ps-btn-print" style="flex:1; justify-content:center; font-size:0.78rem;"><i class="fa-solid fa-fire" style="color:#ff3b6b;"></i> −100 mL Evap.</button>
                        </div>

                        <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(168,85,247,0.3); border-radius:10px; padding:12px; display:grid; grid-template-columns:1fr 1fr; gap:8px; text-align:center;">
                            <div><div style="font-size:0.7rem; color:#94a3b8;">MOLARIDAD</div><div id="mm-M" style="font-size:1.3rem; font-weight:800; color:#00f2fe; font-family:'Fira Code',monospace;">1.00 M</div></div>
                            <div><div style="font-size:0.7rem; color:#94a3b8;">% m/v</div><div id="mm-pmv" style="font-size:1.3rem; font-weight:800; color:#c084fc; font-family:'Fira Code',monospace;">15.8%</div></div>
                            <div style="grid-column:1/-1; border-top:1px solid rgba(255,255,255,0.08); padding-top:6px; font-size:0.8rem; color:#2ecc71;">
                                Sonda Absorbancia (Beer-Lambert): <strong id="mm-abs">0.50</strong>
                            </div>
                        </div>
                    </div>

                    <div style="display:grid; grid-template-columns: 200px 1fr; gap:14px;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(168,85,247,0.3); border-radius:14px; padding:12px; text-align:center;">
                            <div style="font-size:0.75rem; color:#c084fc; font-weight:700; margin-bottom:6px;">TANQUE KMnO₄</div>
                            <div style="position:relative; height:240px; width:140px; margin:auto; border:2px solid #cbd5e1; border-top:none; border-radius:0 0 12px 12px; background:#060a14; overflow:hidden;">
                                <div id="mm-liq" style="position:absolute; bottom:0; left:0; right:0; height:50%; background:rgba(168,85,247,0.6); transition:0.25s;"></div>
                            </div>
                        </div>
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.22); border-radius:14px; padding:12px;">
                            <div style="height:270px; position:relative;"><canvas id="mm-chart"></canvas></div>
                        </div>
                    </div>
                </div>
            `;

            const rngN = document.getElementById('mm-n');
            const rngV = document.getElementById('mm-v');
            let chart = null, reto = null, racha = 0;

            function update() {
                const n = Number(rngN.value), V = Number(rngV.value);
                const M = n / V;
                const masa = n * 158;
                const pmv = (masa / (V * 1000)) * 100;
                const abs = Math.min(2.0, M * 0.5);

                document.getElementById('mm-n-val').textContent = `${n.toFixed(2)} mol`;
                document.getElementById('mm-v-val').textContent = `${V.toFixed(2)} L (${Math.round(V * 1000)} mL)`;
                document.getElementById('mm-M').textContent = `${M.toFixed(2)} M`;
                document.getElementById('mm-pmv').textContent = `${pmv.toFixed(1)}%`;
                document.getElementById('mm-abs').textContent = abs.toFixed(2);

                const liq = document.getElementById('mm-liq');
                liq.style.height = `${Math.round(V * 100)}%`;
                const op = Math.min(0.95, 0.12 + M * 0.28);
                liq.style.background = `rgba(168, 85, 247, ${op.toFixed(2)})`;

                // Curva C vs V para moles actuales
                const pts = [];
                for (let vv = 0.1; vv <= 1.01; vv += 0.05) pts.push({ x: Number(vv.toFixed(2)), y: Number((n / vv).toFixed(2)) });

                if (chart) chart.destroy();
                chart = new Chart(document.getElementById('mm-chart').getContext('2d'), {
                    type: 'scatter',
                    data: {
                        datasets: [
                            { label: `Curva C = ${n.toFixed(2)} / V`, data: pts, showLine: true, borderColor: '#00f2fe', borderWidth: 2.5, pointRadius: 0 },
                            { label: 'Estado actual', data: [{ x: V, y: Number(M.toFixed(2)) }], backgroundColor: '#f59e0b', borderColor: '#fff', borderWidth: 2, pointRadius: 8 }
                        ]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false, animation: false,
                        scales: {
                            x: { min: 0.1, max: 1.0, title: { display: true, text: 'Volumen (L)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } },
                            y: { min: 0, max: 5, title: { display: true, text: 'Molaridad (M)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        },
                        plugins: { legend: { labels: { color: '#e2e8f0' } } }
                    }
                });
            }

            function generarReto() {
                const metas = [
                    { mTarget: 0.5, vTarget: 0.8, txt: 'Ajusta el dosificador para preparar <strong>800 mL (0,80 L)</strong> de solución exactamente <strong>0,50 M</strong>.' },
                    { mTarget: 2.0, vTarget: 0.5, txt: 'Prepara <strong>500 mL (0,50 L)</strong> de solución madre <strong>2,00 M</strong>.' },
                    { mTarget: 1.0, vTarget: 0.6, txt: 'Prepara <strong>600 mL (0,60 L)</strong> de solución <strong>1,00 M</strong>.' },
                    { mTarget: 1.5, vTarget: 0.4, txt: 'Prepara <strong>400 mL (0,40 L)</strong> de solución <strong>1,50 M</strong>.' }
                ];
                reto = metas[Math.floor(Math.random() * metas.length)];
                document.getElementById('mm-mision').innerHTML = reto.txt;
                document.getElementById('mm-fb').className = 'ps-feedback-box';
            }

            rngN.oninput = update; rngV.oninput = update;
            document.getElementById('mm-add-w').onclick = () => { rngV.value = Math.min(1.0, Number(rngV.value) + 0.1).toFixed(2); update(); };
            document.getElementById('mm-evap').onclick = () => { rngV.value = Math.max(0.1, Number(rngV.value) - 0.1).toFixed(2); update(); };
            document.getElementById('mm-check').onclick = () => {
                if (!reto) return;
                const n = Number(rngN.value), V = Number(rngV.value), M = n / V;
                const fb = document.getElementById('mm-fb');
                if (Math.abs(V - reto.vTarget) < 0.03 && Math.abs(M - reto.mTarget) < 0.08) {
                    racha++; document.getElementById('mm-streak').textContent = `Racha: ${racha}`;
                    fb.className = 'ps-feedback-box show ok';
                    fb.innerHTML = `✔ ¡Exacto! n = ${(reto.mTarget * reto.vTarget).toFixed(2)} mol en ${reto.vTarget} L → ${reto.mTarget.toFixed(2)} M.`;
                } else {
                    racha = 0; document.getElementById('mm-streak').textContent = `Racha: 0`;
                    fb.className = 'ps-feedback-box show err';
                    fb.innerHTML = `✘ Revisa: necesitas V = ${reto.vTarget} L y n = C·V = ${(reto.mTarget * reto.vTarget).toFixed(2)} mol.`;
                }
            };
            document.getElementById('mm-next').onclick = generarReto;

            update();
            return {
                setMode: (m) => {
                    document.getElementById('mm-reto-box').style.display = m === 'reto' ? 'block' : 'none';
                    if (m === 'reto' && !reto) generarReto();
                }
            };
        }
    };

    // Bancos compactos y completos 10+10 (10 Niveles 1..10 en Práctica + 10 inéditas en Formal)
    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Una solución contiene 10 g de sal disueltos en 90 g de agua.', enunciado: '¿Cuál es el porcentaje masa-masa (%m/m) de la solución?', opciones: ['10% m/m', '11,1% m/m', '90% m/m', '100% m/m'], correcta: 'A', explicacion: 'Masa solución = 10 + 90 = 100 g. %m/m = (10 / 100) × 100 = 10%.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Observa la serie de cuatro matraces aforados con diluciones sucesivas de KMnO₄:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m06_dilucion.jpg" alt="Serie de diluciones"></figure>`, enunciado: 'Al pasar del matraz más oscuro (izquierda) al más claro (derecha), ¿qué propiedad disminuyó progresivamente?', opciones: ['La concentración molar (moles de soluto por litro de solución).', 'La masa molar del KMnO₄.', 'La identidad química del soluto.', 'La temperatura de ebullición del vidrio.'], correcta: 'A', explicacion: 'Al diluir con agua disminuye la concentración y, por Beer-Lambert, se aclara el color.' },
        { nivel: 3, competencia: 'uso', contexto: 'Se disuelven 2 moles de NaCl en agua hasta completar 0,5 L de solución.', enunciado: '¿Cuál es la molaridad (M) de esta solución?', opciones: ['4,0 M', '1,0 M', '2,5 M', '0,25 M'], correcta: 'A', explicacion: 'M = n / V = 2 mol / 0,5 L = 4,0 M.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Un técnico tiene 100 mL de solución 2,0 M y desea bajar su concentración a 0,5 M agregando agua.', enunciado: '¿Cuál debe ser el volumen final total y cuánta agua debe añadir?', opciones: ['Volumen final 400 mL (añadir 300 mL de agua).', 'Volumen final 200 mL (añadir 100 mL de agua).', 'Volumen final 500 mL (añadir 400 mL de agua).', 'Volumen final 100 mL (no añadir agua).'], correcta: 'A', explicacion: 'V₂ = (2,0 × 100) / 0,5 = 400 mL; agua añadida = 400 − 100 = 300 mL.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Una olla con caldo salado hierve destapada durante 30 minutos y su volumen se reduce a la mitad.', enunciado: '¿Por qué el caldo sabe mucho más salado al final?', opciones: ['Porque el agua se evapora mientras la sal permanece en la olla, duplicando la concentración de sal.', 'Porque el calor crea moléculas nuevas de sal.', 'Porque la sal también se evaporó a la mitad.', 'Porque la concentración no depende del volumen.'], correcta: 'A', explicacion: 'Al reducirse V a la mitad con los mismos moles de sal, la concentración se duplica.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'La etiqueta de un vinagre comercial indica "5% v/v de ácido acético".', visualHtml: `<table><thead><tr><th>Botella</th><th>Volumen total</th><th>Concentración</th></tr></thead><tbody><tr><td>A</td><td>200 mL</td><td>5% v/v</td></tr><tr><td>B</td><td>1.000 mL</td><td>5% v/v</td></tr></tbody></table>`, enunciado: 'Al comparar la Botella A y la Botella B, ¿qué afirmación es correcta?', opciones: ['Tienen la misma concentración (5% v/v), pero la Botella B contiene 5 veces más mL de ácido acético puro (50 mL vs. 10 mL).', 'La Botella B es 5 veces más concentrada.', 'Ambas contienen exactamente 5 mL de ácido acético.', 'La Botella A es más ácida que la B.'], correcta: 'A', explicacion: 'La concentración es intensiva (5% en ambas), pero la cantidad absoluta de soluto es proporcional al volumen.' },
        { nivel: 7, competencia: 'uso', contexto: 'Se disuelven 117 g de NaCl (Masa molar = 58,5 g/mol) en agua hasta completar 1.000 mL de solución.', enunciado: '¿Cuál es la molaridad de la solución preparada?', opciones: ['2,0 M', '1,0 M', '0,5 M', '4,0 M'], correcta: 'A', explicacion: 'n = 117 / 58,5 = 2,0 mol; V = 1,0 L → M = 2,0 M.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Dos soluciones acuosas tienen igual molaridad (1,0 M): una es de NaCl (MM = 58,5 g/mol) y otra es de glucosa (MM = 180 g/mol).', enunciado: 'En 1 litro de cada solución, ¿qué magnitud es igual y cuál es diferente?', opciones: ['Ambas tienen el mismo número de moles de soluto (1 mol), pero la de glucosa tiene mucha mayor masa disuelta (180 g vs. 58,5 g).', 'Ambas tienen exactamente 100 g de soluto.', 'La de NaCl tiene más moles por litro.', 'Ambas tienen idéntico %m/v.'], correcta: 'A', explicacion: 'Igual M en igual V implica iguales moles, pero masas distintas según la masa molar.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se mezclan 200 mL de HCl 1,0 M con 200 mL de HCl 3,0 M.', visualHtml: `<table><thead><tr><th>Solución</th><th>Volumen (L)</th><th>Molaridad (M)</th><th>Moles HCl</th></tr></thead><tbody><tr><td>1</td><td>0,20</td><td>1,0</td><td>0,20</td></tr><tr><td>2</td><td>0,20</td><td>3,0</td><td>0,60</td></tr></tbody></table>`, enunciado: '¿Cuál es la molaridad resultante de la mezcla final (400 mL)?', opciones: ['2,0 M', '4,0 M', '1,5 M', '1,0 M'], correcta: 'A', explicacion: 'Moles totales = 0,20 + 0,60 = 0,80 mol; Volumen total = 0,40 L → M = 0,80 / 0,40 = 2,0 M.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Para preparar 250 mL de NaOH 0,4 M a partir de NaOH sólido (MM = 40 g/mol), un estudiante pesa 4,0 g de NaOH y agrega 250 mL exactos de agua, obteniendo un volumen final de 254 mL.', enunciado: '¿Cómo resulta la concentración real obtenida respecto a la meta de 0,40 M?', opciones: ['Ligeramente menor a 0,40 M, porque debió aforar (completar) hasta 250 mL totales en matraz aforado en lugar de agregar 250 mL de agua.', 'Exactamente 0,40 M.', 'Mayor a 0,40 M.', 'El doble de concentrada.'], correcta: 'A', explicacion: 'n = 4/40 = 0,10 mol; M real = 0,10 / 0,254 L = 0,394 M (< 0,40 M).' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Se disuelven 25 g de azúcar en 75 g de agua.', enunciado: '¿Cuál es el %m/m de esta solución?', opciones: ['25% m/m', '33,3% m/m', '75% m/m', '20% m/m'], correcta: 'A', explicacion: 'Masa total = 25 + 75 = 100 g → 25% m/m.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Al preparar jugo en polvo, si le agregas el doble de agua a una jarra que quedó muy dulce, el sabor se suaviza.', enunciado: '¿Qué parámetro disminuyó a la mitad?', opciones: ['La concentración de soluto por unidad de volumen.', 'La masa total de azúcar en la jarra.', 'El número de moléculas de azúcar.', 'La densidad del azúcar sólido.'], correcta: 'A', explicacion: 'Diluir al doble de volumen reduce la concentración a la mitad.' },
        { nivel: 3, competencia: 'uso', contexto: 'Se preparan 2,0 L de solución con 3,0 moles de KCl.', enunciado: '¿Cuál es la molaridad de la solución?', opciones: ['1,5 M', '6,0 M', '0,67 M', '3,0 M'], correcta: 'A', explicacion: 'M = 3,0 mol / 2,0 L = 1,5 M.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se desea preparar 500 mL de NaCl 0,2 M a partir de una solución madre 1,0 M.', enunciado: '¿Qué volumen de la solución madre 1,0 M debe tomarse?', opciones: ['100 mL', '250 mL', '50 mL', '400 mL'], correcta: 'A', explicacion: 'V₁ = (0,2 × 500) / 1,0 = 100 mL.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Observa los cuatro matraces con dilución seriada:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m06_dilucion.jpg" alt="Gradiente de color"></figure>`, enunciado: 'Si el matraz 1 tiene 0,8 M y cada matraz siguiente se prepara diluyendo a la mitad la concentración del anterior, ¿cuál es la concentración del matraz 4?', opciones: ['0,1 M', '0,2 M', '0,4 M', '0,05 M'], correcta: 'A', explicacion: '0,8 → 0,4 → 0,2 → 0,1 M.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un desinfectante indica "4% m/v de hipoclorito de sodio".', enunciado: '¿Cuántos gramos de hipoclorito hay en 250 mL de este desinfectante?', opciones: ['10 g', '4 g', '25 g', '100 g'], correcta: 'A', explicacion: '4 g / 100 mL × 250 mL = 10 g.' },
        { nivel: 7, competencia: 'uso', contexto: '¿Cuántos gramos de KOH (MM = 56 g/mol) se requieren para preparar 500 mL de solución 0,5 M?', enunciado: 'Selecciona la masa exacta:', opciones: ['14 g', '28 g', '56 g', '7 g'], correcta: 'A', explicacion: 'n = 0,5 M × 0,5 L = 0,25 mol; masa = 0,25 × 56 = 14 g.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Se tienen 300 mL de solución 0,4 M de NaCl y se evapora agua hasta que el volumen final es 100 mL.', enunciado: '¿Cuál es la nueva molaridad tras la evaporación?', opciones: ['1,2 M', '0,13 M', '0,4 M', '0,8 M'], correcta: 'A', explicacion: 'C₂ = (0,4 × 300) / 100 = 1,2 M.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se mezclan 100 mL de glucosa 2,0 M con 300 mL de glucosa 0,4 M.', visualHtml: `<table><thead><tr><th>Solución</th><th>V (mL)</th><th>M</th></tr></thead><tbody><tr><td>1</td><td>100</td><td>2,0</td></tr><tr><td>2</td><td>300</td><td>0,4</td></tr></tbody></table>`, enunciado: '¿Cuál es la molaridad final de los 400 mL resultantes?', opciones: ['0,80 M', '1,20 M', '2,40 M', '0,50 M'], correcta: 'A', explicacion: 'n = (0,1×2,0) + (0,3×0,4) = 0,20 + 0,12 = 0,32 mol; M = 0,32 / 0,40 L = 0,80 M.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un laboratorio recibe 2 frascos sin etiqueta: Frasco A (0,5 M NaCl) y Frasco B (1,0 M NaCl). Un estudiante toma 50 mL de cada uno y los evapora completamente a sequedad.', enunciado: '¿Qué resultado experimental identifica inequívocamente al Frasco B?', opciones: ['El Frasco B dejará exactamente el doble de masa de sal seca (2,93 g) que el Frasco A (1,46 g).', 'Ambos dejarán la misma masa de sal.', 'El Frasco B se evaporará en la mitad del tiempo.', 'El Frasco A dejará el doble de sal.'], correcta: 'A', explicacion: 'En igual volumen (50 mL), el doble de molaridad contiene exactamente el doble de moles y de masa de sal.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 6, { fase1, fase2, fase3, fase4 });
    }
})();

