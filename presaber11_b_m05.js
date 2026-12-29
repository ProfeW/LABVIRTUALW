/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 05:
   FISIOLOGÍA INTEGRADA Y HOMEOSTASIS
   - Simulador Bio-Cyber-Lab: "HomeoSim: Fisiología en Esfuerzo"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Homeostasis y Equilibrio Interno', 'Integración Digestivo-Respiratorio-Circulatorio-Excretor', 'Intercambio Gaseoso Alveolar', 'Osmorregulación y Nefrona (ADH)', 'Aclimatación a Hipoxia y Ejercicio'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-heart-pulse"></i> 1. Integración Sistémica y Homeostasis</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-scale-balanced" style="color:#2ecc71;"></i> Homeostasis</h4>
                    <p>Mantenimiento dinámico de temperatura (~37 °C), pH sanguíneo (~7,4), hidratación y gases. Ningún sistema trabaja aislado: todos sirven a la célula.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-lungs" style="color:#38bdf8;"></i> Intercambio y Transporte</h4>
                    <p>El <strong>respiratorio</strong> capta O<sub>2</sub> y evacua CO<sub>2</sub> en alvéolos; el <strong>digestivo</strong> aporta glucosa/aminoácidos; el <strong>circulatorio</strong> los transporta hasta cada mitocondria.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#c084fc;">
                    <h4><i class="fa-solid fa-filter" style="color:#c084fc;"></i> Excretor y Osmorregulación</h4>
                    <p>La <strong>nefrona</strong> filtra urea y regula el volumen de agua: en deshidratación (hormona <strong>ADH</strong>) reabsorbe más agua produciendo orina escasa y concentrada.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Fisiología durante una carrera intensa', contenidoHtml: '<p>Aumenta respiración celular → sube CO<sub>2</sub> en sangre → el bulbo raquídeo eleva frecuencia respiratoria y cardíaca → sudoración para disipar calor → riñones conservan agua.</p>' },
            { titulo: 'Ascenso a alta montaña (hipoxia)', contenidoHtml: '<p>Menor presión de O<sub>2</sub> → hiperventilación inmediata y, a los días, mayor secreción de eritropoyetina (EPO) que aumenta los glóbulos rojos.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'Tras 2 horas de fútbol sin beber agua, la orina del jugador es muy escasa y de color amarillo oscuro.', enunciado: '¿Qué ajuste ejecutaron sus nefronas?', opciones: ['Aumentaron la reabsorción de agua hacia la sangre por acción de la hormona ADH.', 'Eliminaron más agua para refrescar la vejiga.', 'Detuvieron la filtración de urea.', 'Aumentaron la filtración de glucosa.'], correcta: 'A', explicacion: 'En deshidratación la ADH abre acuaporinas renales para conservar agua.', distractores: { B: 'Agravaría la deshidratación.', C: 'La urea sigue eliminándose concentrada.', D: 'La glucosa se reabsorbe normalmente.' } },
            { nivel: 5, competencia: 'explicacion', contexto: 'Al iniciar un trote rápido, tanto la frecuencia respiratoria como la frecuencia cardíaca aumentan simultáneamente.', enunciado: '¿Qué señal química dispara principalmente el aumento de la ventilación?', opciones: ['El aumento de CO₂ disuelto en sangre (que baja levemente el pH sanguíneo) detectado por el centro respiratorio.', 'La disminución de glucosa en el estómago.', 'El enfriamiento de los pulmones.', 'La caída de la urea en la piel.'], correcta: 'A', explicacion: 'El CO₂ + H₂O forma H₂CO₃ acidificando ligeramente la sangre, principal estímulo respiratorio.', distractores: { B: 'No es estímulo ventilatorio.', C: 'Los pulmones no se enfrían.', D: 'No regula la ventilación.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Un habitante de Cartagena (0 m) sube a Pasto (2.500 m) y tras 3 semanas su hematocrito sube de 42% a 49%.', enunciado: '¿Qué ventaja funcional aporta este aumento de glóbulos rojos?', opciones: ['Incrementa la cantidad total de hemoglobina disponible para captar y transportar O₂ en un aire con menor presión parcial de oxígeno.', 'Reduce la viscosidad de la sangre.', 'Disminuye la frecuencia cardíaca a cero.', 'Reemplaza la función de los riñones.'], correcta: 'A', explicacion: 'Más eritrocitos compensan la hipoxia de altura.', distractores: { B: 'Más glóbulos rojos aumenta levemente la viscosidad.', C: 'Imposible.', D: 'No reemplaza riñones.' } }
        ]
    };

    const fase2 = {
        titulo: 'HomeoSim: Monitor Multiparámetro de Fisiología en Esfuerzo',
        descripcion: 'Simula reposo, carrera intensa, alta montaña (hipoxia) y deshidratación; observa en tiempo real las gráficas de latidos, respiración, saturación de O₂ y concentración de orina.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b5-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <label style="font-size:0.78rem; color:#2ecc71; font-weight:800;">ESCENARIO FISIOLÓGICO</label>
                            <select id="b5-esc" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="reposo">Reposo (Nivel del mar)</option>
                                <option value="carrera">Carrera Intensa (Ejercicio)</option>
                                <option value="montana">Alta Montaña (3.800 m — Hipoxia)</option>
                                <option value="deshid">Deshidratación Severa (Calor)</option>
                            </select>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Intensidad Ejercicio</span><strong id="b5-ej-v" style="color:#f59e0b;">10%</strong></div>
                                <input type="range" id="b5-ej" min="0" max="100" value="10" style="width:100%; accent-color:#f59e0b;">
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Hidratación (%)</span><strong id="b5-hid-v" style="color:#38bdf8;">90%</strong></div>
                                <input type="range" id="b5-hid" min="20" max="100" value="90" style="width:100%; accent-color:#38bdf8;">
                            </div>
                            <div id="b5-alerta" style="background:rgba(0,0,0,0.45); border:1px solid rgba(56,189,248,0.3); border-radius:10px; padding:12px; font-size:0.82rem;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <div id="b5-kpis" style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:14px;"></div>
                            <canvas id="b5-chart" height="145"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b5-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-heart-pulse"></i> RETO INFINITO DE HOMEOSTASIS</strong>
                        <span id="b5-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b5-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #2ecc71; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b5-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b5-rfb" class="ps-feedback-box"></div>
                    <button id="b5-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Reporte Clínico</button>
                </div>
            `;

            const selE = document.getElementById('b5-esc');
            const rEj = document.getElementById('b5-ej');
            const rHid = document.getElementById('b5-hid');
            let chart = null;

            selE.onchange = () => {
                if (selE.value === 'reposo') { rEj.value = 10; rHid.value = 90; }
                else if (selE.value === 'carrera') { rEj.value = 90; rHid.value = 70; }
                else if (selE.value === 'montana') { rEj.value = 35; rHid.value = 80; }
                else { rEj.value = 40; rHid.value = 25; }
                renderLibre();
            };

            function renderLibre() {
                const esc = selE.value, ej = Number(rEj.value), hid = Number(rHid.value);
                document.getElementById('b5-ej-v').textContent = `${ej}%`;
                document.getElementById('b5-hid-v').textContent = `${hid}%`;

                const hipoxia = esc === 'montana';
                const fc = Math.round(64 + ej * 0.95 + (hipoxia ? 22 : 0) + (100 - hid) * 0.35);
                const fr = Math.round(13 + ej * 0.24 + (hipoxia ? 9 : 0));
                const spo2 = Math.max(82, Math.min(99, Math.round(99 - (hipoxia ? 11 : 0) - ej * 0.03)));
                const adh = Math.min(100, Math.round(15 + (100 - hid) * 1.1 + ej * 0.15));

                const card = (lbl, val, col) => `<div style="background:rgba(255,255,255,0.04); border:1px solid ${col}; border-radius:10px; padding:10px; text-align:center;"><div style="font-size:1.2rem; font-weight:800; color:${col};">${val}</div><div style="font-size:0.72rem; color:#94a3b8;">${lbl}</div></div>`;
                document.getElementById('b5-kpis').innerHTML =
                    card('Latidos/min', fc, '#ef4444') +
                    card('Resp./min', fr, '#38bdf8') +
                    card('Sat. O₂', spo2 + '%', spo2 < 92 ? '#f59e0b' : '#2ecc71') +
                    card('ADH / Orina', adh + '% conc.', '#c084fc');

                document.getElementById('b5-alerta').innerHTML = `<strong>Compensación Homeostática:</strong><br>${hipoxia ? 'Hipoxia ambiental → hiperventilación + aumento cardíaco + estímulo de EPO renal.' : (hid < 45 ? 'Déficit hídrico → alta secreción de ADH → nefronas reabsorben agua (orina concentrada).' : (ej > 65 ? 'Esfuerzo muscular → mayor CO₂ sanguíneo → aceleración cardiorrespiratoria y sudoración.' : 'Parámetros en equilibrio basal normal.'))}`;

                const ctx = document.getElementById('b5-chart');
                if (chart) chart.destroy();
                if (typeof Chart !== 'undefined') {
                    chart = new Chart(ctx, {
                        type: 'bar',
                        data: { labels: ['Frec. Cardíaca (lpm)', 'Ventilación (rpm×3)', 'Saturación O₂ (%)', 'Retención H₂O ADH (%)'], datasets: [{ label: 'Monitor Multiparámetro', data: [fc, fr * 3, spo2, adh], backgroundColor: ['#ef4444', '#38bdf8', '#2ecc71', '#c084fc'] }] },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 190 } } }
                    });
                }
            }

            const casos = [
                { q: 'Monitor: Sat. O₂ = 86%, Resp = 28 rpm, Latidos = 105 lpm en un montañista en reposo a 4.000 m. ¿Cuál es la causa y respuesta compensatoria?', ok: 'hip', exp: 'Hipoxia por baja presión de O₂; el cuerpo compensa hiperventilando y luego fabricando más glóbulos rojos.' },
                { q: 'Monitor: Volumen urinario muy bajo, orina oscura (ADH 92%) y sed intensa tras caminar 3 h en el desierto. ¿Qué sistema compensa la pérdida de agua?', ok: 'ren', exp: 'El sistema excretor/renal (nefronas) aumenta la reabsorción de agua gracias a la ADH.' },
                { q: 'Monitor: Latidos = 158 lpm, Resp = 36 rpm, Sat. O₂ = 97% durante un sprint. ¿Por qué suben corazón y pulmones?', ok: 'eje', exp: 'Para suministrar O₂ y evacuar el exceso de CO₂ producido por la alta respiración muscular.' }
            ];
            let aciertos = 0, cAct = null;
            function nuevoReto() {
                cAct = casos[Math.floor(Math.random() * casos.length)];
                document.getElementById('b5-rq').textContent = cAct.q;
                document.getElementById('b5-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: 'hip', t: 'Hipoxia de altura → hiperventilación y más eritrocitos' },
                    { k: 'ren', t: 'Deshidratación → ADH activa reabsorción renal de agua' },
                    { k: 'eje', t: 'Esfuerzo muscular → aumento cardiorrespiratorio por CO₂' }
                ];
                const box = document.getElementById('b5-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === cAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b5-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b5-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : '✘ Revisa el monitor.'}</strong> ${cAct.exp}`;
                    };
                });
            }

            [rEj, rHid].forEach(el => el.oninput = renderLibre);
            document.getElementById('b5-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b5-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b5-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'El sistema digestivo transforma almidones y proteínas en glucosa y aminoácidos.', enunciado: '¿En qué órgano pasan principalmente estos nutrientes hacia la sangre?', opciones: ['En las vellosidades del intestino delgado.', 'En los alvéolos pulmonares.', 'En la vejiga urinaria.', 'En el esófago.'], correcta: 'A', explicacion: 'Las microvellosidades intestinales maximizan el área de absorción.' },
        { nivel: 2, competencia: 'uso', contexto: 'El intercambio de O₂ y CO₂ ocurre por difusión simple en los pulmones.', enunciado: '¿Cómo se llaman los sacos microscópicos donde ocurre este intercambio?', opciones: ['Alvéolos pulmonares.', 'Nefronas.', 'Neuronas.', 'Glomérulos.'], correcta: 'A', explicacion: 'Los alvéolos rodeados de capilares realizan la hematosis.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Al sudar en un día muy caluroso, la temperatura corporal se mantiene cerca de 37 °C.', enunciado: '¿Qué principio físico-biológico enfría el cuerpo mediante el sudor?', opciones: ['Al evaporarse el agua del sudor en la piel, absorbe calor corporal disipando energía térmica.', 'El sudor congela la sangre.', 'La sal del sudor absorbe luz solar.', 'El sudor detiene la circulación.'], correcta: 'A', explicacion: 'El alto calor latente de vaporización del agua enfría la superficie cutánea.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se mide el volumen y concentración de orina de un voluntario tras beber 1 litro de agua pura:', visualHtml: `<table class="ps-table"><thead><tr><th>Tiempo (min)</th><th>0</th><th>30</th><th>60</th><th>120</th></tr></thead><tbody><tr><td>Flujo orina (mL/min)</td><td>1,0</td><td>4,5</td><td>9,2</td><td>2,1</td></tr></tbody></table>`, enunciado: '¿Qué ocurrió con la hormona antidiurética (ADH) a los 60 minutos?', opciones: ['Disminuyó su secreción para que el riñón excretara el exceso de agua y mantuviera la osmolaridad sanguínea.', 'Aumentó al máximo.', 'Se transformó en insulina.', 'Detuvo los riñones.'], correcta: 'A', explicacion: 'Al haber exceso de agua baja la ADH → menos reabsorción → orina abundante y diluida.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Una persona con enfisema pulmonar pierde gran parte de la superficie de sus alvéolos.', enunciado: '¿Por qué siente fatiga extrema al subir unas pocas escaleras?', opciones: ['Porque disminuye el área de difusión de O₂ hacia la sangre, limitando la producción aerobia de ATP muscular.', 'Porque su estómago no digiere agua.', 'Porque sus riñones producen exceso de O₂.', 'Porque aumenta su hemoglobina al triple.'], correcta: 'A', explicacion: 'Menor superficie alveolar reduce la oxigenación arterial.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se analiza la composición de la sangre arterial (llega a los tejidos) vs. sangre venosa (sale de los tejidos):', visualHtml: `<table class="ps-table"><thead><tr><th>Gas</th><th>Arterial (entrada)</th><th>Venosa (salida)</th></tr></thead><tbody><tr><td>O₂ (mmHg)</td><td>100</td><td>40</td></tr><tr><td>CO₂ (mmHg)</td><td>40</td><td>46</td></tr></tbody></table>`, enunciado: '¿Qué proceso celular explica la caída de O₂ y el aumento de CO₂?', opciones: ['La respiración celular aerobia en las mitocondrias de los tejidos.', 'La fotosíntesis muscular.', 'La filtración glomerular.', 'La digestión en el estómago.'], correcta: 'A', explicacion: 'Los tejidos consumen O₂ y liberan CO₂ hacia los capilares venosos.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'Los mamíferos del desierto (como la rata canguro) tienen nefronas con asas de Henle extremadamente largas.', enunciado: '¿Qué ventaja adaptativa les brinda esta estructura?', opciones: ['Reabsorber casi toda el agua filtrada, produciendo una orina sumamente concentrada para sobrevivir sin beber agua líquida.', 'Eliminar grandes volúmenes de orina diluida.', 'Respirar bajo el agua.', 'Aumentar la pérdida de calor por sudor.'], correcta: 'A', explicacion: 'Asas de Henle largas maximizan el gradiente osmótico y la conservación de agua.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Al ingerir alcohol, la persona orina con mucha mayor frecuencia y puede deshidratarse.', enunciado: '¿Qué efecto hormonal del alcohol explica este fenómeno?', opciones: ['Inhibe la secreción de ADH, reduciendo la reabsorción de agua en los túbulos renales.', 'Estimula en exceso la ADH.', 'Aumenta la producción de agua en la vejiga.', 'Bloquea los pulmones.'], correcta: 'A', explicacion: 'El etanol suprime la ADH en la hipófisis → diuresis aumentada.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Los peces óseos de agua dulce casi no beben agua y producen mucha orina diluida, mientras los peces marinos beben agua de mar y excretan sales por las branquias.', enunciado: '¿Por qué tienen estrategias osmorreguladoras opuestas?', opciones: ['Porque el pez dulceacuícola gana agua por ósmosis (medio hipotónico) y el marino la pierde constantemente (medio hipertónico).', 'Porque los peces marinos no tienen riñones.', 'Porque el agua dulce tiene más sal.', 'Porque los peces no tienen membranas.'], correcta: 'A', explicacion: 'Cada ambiente impone un gradiente osmótico contrario.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En un paciente con fiebre de 39 °C, la frecuencia cardíaca y el consumo basal de oxígeno suben aunque esté acostado.', enunciado: '¿Cómo se relacionan temperatura y tasa metabólica en este caso?', opciones: ['El aumento de temperatura acelera las reacciones metabólicas celulares, elevando la demanda de O₂ y el gasto cardíaco.', 'La fiebre detiene la respiración celular.', 'A 39 °C la hemoglobina desaparece.', 'El corazón late más lento con fiebre.'], correcta: 'A', explicacion: 'Mayor temperatura corporal incrementa la demanda metabólica y cardiovascular.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'La unidad funcional microscópica del riñón encargada de filtrar la sangre y formar la orina es:', enunciado: 'Selecciona la estructura correcta:', opciones: ['La nefrona.', 'El alvéolo.', 'La neurona.', 'La vellosidad.'], correcta: 'A', explicacion: 'Cada riñón contiene alrededor de un millón de nefronas.' },
        { nivel: 2, competencia: 'uso', contexto: 'En una persona sana, la glucosa filtrada en el glomérulo renal es reabsorbida al 100% en los túbulos y NO aparece en la orina.', enunciado: '¿Qué indica la presencia abundante de glucosa en la orina (glucosuria)?', opciones: ['Que la concentración de glucosa en sangre superó la capacidad máxima de reabsorción renal (típico de diabetes descompensada).', 'Que el paciente bebió mucha agua.', 'Que los pulmones están fallando.', 'Que la orina es completamente normal.'], correcta: 'A', explicacion: 'Cuando la glicemia supera el umbral renal (~180 mg/dL), se saturan los transportadores y pasa glucosa a la orina.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'En el frío intenso, el cuerpo humano tirita (temblor muscular involuntario) y los vasos sanguíneos de la piel se contraen (vasoconstricción).', enunciado: '¿Cuál es el propósito homeostático de ambas respuestas?', opciones: ['Generar calor metabólico por contracción muscular y reducir la pérdida de calor hacia el ambiente desde la piel.', 'Enfriar los órganos internos.', 'Disminuir la presión arterial a cero.', 'Aumentar la sudoración.'], correcta: 'A', explicacion: 'Son mecanismos termorreguladores para defender los 37 °C.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se miden las pulsaciones por minuto de un atleta entrenado y una persona sedentaria en reposo y tras igual esfuerzo:', visualHtml: `<table class="ps-table"><thead><tr><th>Persona</th><th>Reposo</th><th>Tras 5 min trote</th><th>Recuperación (2 min)</th></tr></thead><tbody><tr><td>Atleta</td><td>54 lpm</td><td>128 lpm</td><td>62 lpm</td></tr><tr><td>Sedentaria</td><td>78 lpm</td><td>168 lpm</td><td>124 lpm</td></tr></tbody></table>`, enunciado: '¿Por qué el corazón del atleta bombea suficiente sangre con menos latidos por minuto?', opciones: ['Porque su miocardio es más fuerte y expulsa mayor volumen de sangre en cada latido (mayor volumen sistólico).', 'Porque sus músculos no usan oxígeno.', 'Porque tiene menos glóbulos rojos.', 'Porque sus pulmones están inactivos.'], correcta: 'A', explicacion: 'El entrenamiento aeróbico aumenta la eficiencia del bombeo cardíaco.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'La digestión química de los alimentos rompe polímeros (almidón, proteínas) en monómeros (glucosa, aminoácidos).', enunciado: '¿Por qué es indispensable esta fragmentación antes de la absorción?', opciones: ['Porque las moléculas grandes no pueden atravesar las membranas de las células intestinales hacia la sangre.', 'Porque el almidón es tóxico en la boca.', 'Porque la sangre solo transporta gases.', 'Porque el corazón digiere proteínas.'], correcta: 'A', explicacion: 'Solo moléculas pequeñas cruzan el epitelio intestinal por transporte membranoso.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Si un paciente sufre hemorragia severa y baja su presión arterial, el sistema circulatorio responde acelerando el corazón y contrayendo vasos periféricos.', enunciado: '¿Qué órgano prioriza proteger el organismo con esta redistribución sanguínea?', opciones: ['El cerebro y el corazón, evitando hipoxia en órganos vitales.', 'Únicamente las uñas y el cabello.', 'La piel de las extremidades.', 'El apéndice.'], correcta: 'A', explicacion: 'La vasoconstricción periférica mantiene la perfusión cerebral y coronaria.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'Las aves y mamíferos son endotermos (mantienen temperatura interna constante), mientras los reptiles son ectotermos (dependen del calor ambiental).', enunciado: '¿Por qué un mamífero necesita ingerir mucha más comida al día que un reptil de igual masa?', opciones: ['Porque el mamífero gasta gran parte de su energía metabólica produciendo calor interno para mantener su temperatura constante.', 'Porque los reptiles no respiran.', 'Porque los mamíferos no tienen sistema digestivo.', 'Porque los reptiles hacen fotosíntesis.'], correcta: 'A', explicacion: 'La endotermia conlleva un alto costo calórico basal.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Una persona hiperventila voluntariamente (respira muy rápido y profundo) estando sentada en reposo y comienza a sentir mareo.', enunciado: '¿Qué desequilibrio químico sanguíneo provoca la hiperventilación en reposo?', opciones: ['Elimina demasiado CO₂ de la sangre, elevando el pH sanguíneo (alcalosis respiratoria) y reduciendo el flujo cerebral.', 'Aumenta el CO₂ al triple.', 'Elimina todo el agua del cuerpo.', 'Detiene los riñones.'], correcta: 'A', explicacion: 'El exceso de expulsión de CO₂ desplaza el equilibrio tampón hacia alcalosis.' },
        { nivel: 9, competencia: 'uso', contexto: 'La circulación humana es doble y completa (la sangre oxigenada no se mezcla con la desoxigenada).', enunciado: '¿Qué ventaja metabólica ofrece esta separación total en el corazón de 4 cavidades?', opciones: ['Garantiza que los tejidos reciban sangre con máxima saturación de O₂ a alta presión, sosteniendo un metabolismo elevado.', 'Permite vivir sin pulmones.', 'Reduce el transporte de glucosa.', 'Elimina la necesidad de hemoglobina.'], correcta: 'A', explicacion: 'Evitar la mezcla maximiza la eficiencia de entrega de oxígeno.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un experimento mide la excreción de urea en dos grupos de ratones con igual agua pero distinta dieta:', visualHtml: `<table class="ps-table"><thead><tr><th>Grupo</th><th>Dieta</th><th>Urea en orina (mg/día)</th></tr></thead><tbody><tr><td>A</td><td>Alta en carbohidratos</td><td>180</td></tr><tr><td>B</td><td>Alta en proteínas</td><td>620</td></tr></tbody></table>`, enunciado: '¿Por qué el Grupo B excreta más del triple de urea?', opciones: ['Porque el metabolismo de aminoácidos (proteínas) libera grupos amino nitrogenados que el hígado convierte en urea para excretar por el riñón.', 'Porque los carbohidratos tienen exceso de nitrógeno.', 'Porque las proteínas destruyen la vejiga.', 'Porque el Grupo A no tiene riñones.'], correcta: 'A', explicacion: 'La urea es el producto de desecho del catabolismo proteico (nitrógeno).' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 5, { fase1, fase2, fase3, fase4 });
})();

