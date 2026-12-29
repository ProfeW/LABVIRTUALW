/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 06:
   SISTEMAS NERVIOSO, ENDOCRINO E INMUNOLÓGICO
   - Simulador Bio-Cyber-Lab: "NeuroEndo-Inmune: Control y Defensa"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Sinapsis y Arco Reflejo', 'Retroalimentación Negativa (Insulina/Glucagón)', 'Inmunidad Innata vs. Adaptativa', 'Memoria Inmunológica y Vacunas', 'Antibióticos (Bacterias) vs. Virus'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-shield-virus"></i> 1. Regulación Neuroendocrina y Defensa Inmune</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-brain" style="color:#38bdf8;"></i> Sistema Nervioso</h4>
                    <p>Respuesta <strong>rápida y breve</strong> mediante impulsos eléctricos y neurotransmisores en la <strong>sinapsis</strong>. El <strong>arco reflejo</strong> (estímulo → receptor → médula → efector) protege en milisegundos.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-droplet" style="color:#f59e0b;"></i> Sistema Endocrino</h4>
                    <p>Respuesta <strong>lenta y sostenida</strong> por hormonas en sangre con <strong>retroalimentación negativa</strong>: <strong>insulina</strong> baja la glucosa tras comer; <strong>glucagón</strong> la sube en ayuno.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-syringe" style="color:#2ecc71;"></i> Inmunidad y Vacunas</h4>
                    <p><strong>Vacunas:</strong> entrenan linfocitos B y T de <strong>memoria</strong> para responder veloz e intensamente ante un patógeno real. <strong>Antibióticos:</strong> solo matan bacterias, NUNCA virus.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Diabetes Tipo 1 vs. Diabetes Tipo 2', contenidoHtml: '<p>Tipo 1: destrucción autoinmune de células beta del páncreas (no produce insulina). Tipo 2: las células pierden sensibilidad a la insulina (resistencia a la insulina).</p>' },
            { titulo: 'Respuesta primaria vs. secundaria tras vacunación', contenidoHtml: '<p>Primera dosis (vacuna): pico lento y moderado de anticuerpos que deja células de memoria. Exposición real posterior: pico 5× mayor en solo 2–3 días.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'Un paciente con infección viral de influenza solicita antibióticos en la farmacia.', enunciado: '¿Por qué los antibióticos NO curan la influenza?', opciones: ['Porque los antibióticos atacan estructuras bacterianas inexistentes en los virus.', 'Porque los virus destruyen los antibióticos en el estómago.', 'Porque los antibióticos solo actúan contra hongos.', 'Porque la influenza es una enfermedad genética.'], correcta: 'A', explicacion: 'Los virus carecen de pared bacteriana y ribosomas propios.', distractores: { B: 'No los destruyen.', C: 'Contra hongos se usan antifúngicos.', D: 'Es viral.' } },
            { nivel: 5, competencia: 'indagacion', contexto: 'Tras almorzar, la glucosa sanguínea de una persona sana sube a 140 mg/dL y a las 2 horas regresa a 90 mg/dL.', enunciado: '¿Qué hormona pancreática promovió el ingreso de glucosa a las células?', opciones: ['Insulina.', 'Glucagón.', 'Adrenalina.', 'Testosterona.'], correcta: 'A', explicacion: 'La insulina reduce la glicemia facilitando la captación celular de glucosa.', distractores: { B: 'El glucagón eleva la glucosa.', C: 'Sube la glucosa en estrés.', D: 'Hormona sexual.' } },
            { nivel: 8, competencia: 'explicacion', contexto: 'Una persona vacunada contra el sarampión nunca desarrolla la enfermedad grave al entrar en contacto con el virus años después.', enunciado: '¿Qué mecanismo inmunológico explica esta protección duradera?', opciones: ['Los linfocitos B y T de memoria generados por la vacuna producen anticuerpos específicos rápidamente antes de que el virus prolifere.', 'La vacuna permanece intacta en la sangre toda la vida.', 'La vacuna elimina el sistema nervioso del virus.', 'La vacuna cambia el ADN de la piel.'], correcta: 'A', explicacion: 'La memoria inmunológica dispara una respuesta secundaria inmediata y masiva.', distractores: { B: 'El antígeno de la vacuna se degrada en días; lo que queda son células de memoria.', C: 'Los virus no tienen sistema nervioso.', D: 'No modifica el ADN cutáneo.' } }
        ]
    };

    const fase2 = {
        titulo: 'NeuroEndo-Inmune: Regulador Glucémico & Laboratorio Inmune',
        descripcion: 'Alterna entre el simulador de glucosa/insulina (sano vs. diabetes) y el laboratorio de vacunas/antibióticos con gráficas en vivo (Chart.js).',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b6-libre">
                    <div style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
                        <button id="b6-tab-glu" class="ps-mode-pill active"><i class="fa-solid fa-droplet"></i> A) Regulador Glucémico</button>
                        <button id="b6-tab-inm" class="ps-mode-pill"><i class="fa-solid fa-shield-virus"></i> B) Laboratorio Inmune</button>
                    </div>
                    <div id="b6-panel-glu" style="display:grid; grid-template-columns:280px 1fr; gap:16px;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(245,158,11,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:10px;">
                            <select id="b6-cond" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="sano">Paciente Sano (Homeostasis)</option>
                                <option value="dm1">Diabetes Tipo 1 (Sin insulina)</option>
                                <option value="dm2">Diabetes Tipo 2 (Resistencia)</option>
                            </select>
                            <button id="b6-eat" class="ps-btn-primary" style="justify-content:center;"><i class="fa-solid fa-utensils"></i> Ingerir Comida (+Glucosa)</button>
                            <button id="b6-ins" class="ps-btn-print" style="justify-content:center;"><i class="fa-solid fa-syringe"></i> Aplicar Insulina</button>
                            <button id="b6-run" class="ps-btn-print" style="justify-content:center;"><i class="fa-solid fa-person-running"></i> Hacer Ejercicio</button>
                            <div id="b6-ginfo" style="font-size:0.83rem; color:#cbd5e1; background:rgba(0,0,0,0.45); padding:10px; border-radius:8px;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <canvas id="b6-chart-g" height="165"></canvas>
                        </div>
                    </div>
                    <div id="b6-panel-inm" style="display:none; grid-template-columns:280px 1fr; gap:16px;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:10px;">
                            <select id="b6-pat" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="virus">Patógeno: Virus (ej. Influenza)</option>
                                <option value="bacteria">Patógeno: Bacteria (ej. Estreptococo)</option>
                            </select>
                            <label style="font-size:0.84rem; display:flex; gap:8px; align-items:center;"><input type="checkbox" id="b6-vac" checked style="accent-color:#2ecc71;"> Paciente Vacunado previamente</label>
                            <label style="font-size:0.84rem; display:flex; gap:8px; align-items:center;"><input type="checkbox" id="b6-ab" style="accent-color:#38bdf8;"> Administrar Antibiótico</label>
                            <div id="b6-iinfo" style="font-size:0.83rem; color:#cbd5e1; background:rgba(0,0,0,0.45); padding:10px; border-radius:8px;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(46,204,113,0.25); border-radius:14px; padding:16px;">
                            <canvas id="b6-chart-i" height="165"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b6-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-user-doctor"></i> RETO CLÍNICO INFINITO</strong>
                        <span id="b6-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b6-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #38bdf8; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b6-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b6-rfb" class="ps-feedback-box"></div>
                    <button id="b6-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Siguiente Caso</button>
                </div>
            `;

            let gSeries = [90, 92, 90, 88, 90];
            let chartG = null, chartI = null;
            const selCond = document.getElementById('b6-cond');

            function renderGlu() {
                const cond = selCond.value;
                const ult = gSeries[gSeries.length - 1];
                document.getElementById('b6-ginfo').innerHTML = `Glucosa actual: <strong style="color:${ult > 180 ? '#ef4444' : (ult < 70 ? '#f59e0b' : '#2ecc71')};">${ult} mg/dL</strong><br>Estado: <strong>${ult > 180 ? 'Hiperglucemia' : (ult < 70 ? 'Hipoglucemia (actúa glucagón)' : 'Rango normal')}</strong>`;
                const ctx = document.getElementById('b6-chart-g');
                if (chartG) chartG.destroy();
                if (typeof Chart !== 'undefined') {
                    chartG = new Chart(ctx, {
                        type: 'line',
                        data: { labels: gSeries.map((_, i) => `T${i}`), datasets: [{ label: `Glucosa en sangre (mg/dL) — ${cond.toUpperCase()}`, data: gSeries, borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.15)', fill: true, tension: 0.35 }] },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 40, max: 320 } } }
                    });
                }
            }

            document.getElementById('b6-eat').onclick = () => {
                const c = selCond.value, cur = gSeries[gSeries.length - 1];
                if (c === 'sano') gSeries.push(Math.min(155, cur + 55), 115, 92);
                else if (c === 'dm1') gSeries.push(Math.min(300, cur + 115), Math.min(300, cur + 105), Math.min(295, cur + 95));
                else gSeries.push(Math.min(270, cur + 90), Math.min(250, cur + 75), Math.min(230, cur + 60));
                if (gSeries.length > 10) gSeries = gSeries.slice(-10);
                renderGlu();
            };
            document.getElementById('b6-ins').onclick = () => {
                const cur = gSeries[gSeries.length - 1];
                gSeries.push(Math.max(75, cur - 85));
                if (gSeries.length > 10) gSeries = gSeries.slice(-10);
                renderGlu();
            };
            document.getElementById('b6-run').onclick = () => {
                const cur = gSeries[gSeries.length - 1];
                gSeries.push(Math.max(72, cur - 35));
                if (gSeries.length > 10) gSeries = gSeries.slice(-10);
                renderGlu();
            };
            selCond.onchange = () => { gSeries = selCond.value === 'sano' ? [88, 90, 89] : [155, 160, 158]; renderGlu(); };

            function renderInm() {
                const pat = document.getElementById('b6-pat').value;
                const vac = document.getElementById('b6-vac').checked;
                const ab = document.getElementById('b6-ab').checked;
                const abEficaz = pat === 'bacteria' && ab;
                const anticuerpos = vac ? [12, 48, 95, 88, 70, 55] : [0, 4, 15, 32, 26, 18];
                const carga = vac ? [40, 18, 4, 0, 0, 0] : (abEficaz ? [40, 22, 8, 2, 0, 0] : [40, 75, 92, 65, 30, 10]);

                let msg = vac ? '✔ Memoria inmunológica activa: neutralización veloz.' : '⚠ Sin vacuna: respuesta primaria lenta.';
                if (ab && pat === 'virus') msg += '<br><span style="color:#f87171;">✘ El antibiótico NO tiene efecto sobre virus.</span>';
                if (abEficaz) msg += '<br><span style="color:#38bdf8;">✔ El antibiótico frena la proliferación bacteriana.</span>';
                document.getElementById('b6-iinfo').innerHTML = msg;

                const ctx = document.getElementById('b6-chart-i');
                if (chartI) chartI.destroy();
                if (typeof Chart !== 'undefined') {
                    chartI = new Chart(ctx, {
                        type: 'line',
                        data: {
                            labels: ['Día 0', 'Día 2', 'Día 5', 'Día 10', 'Día 15', 'Día 20'],
                            datasets: [
                                { label: 'Anticuerpos', data: anticuerpos, borderColor: '#2ecc71', tension: 0.35 },
                                { label: `Carga de ${pat}`, data: carga, borderColor: '#ef4444', tension: 0.35 }
                            ]
                        },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 100 } } }
                    });
                }
            }

            document.getElementById('b6-tab-glu').onclick = (e) => {
                e.target.classList.add('active'); document.getElementById('b6-tab-inm').classList.remove('active');
                document.getElementById('b6-panel-glu').style.display = 'grid'; document.getElementById('b6-panel-inm').style.display = 'none';
                renderGlu();
            };
            document.getElementById('b6-tab-inm').onclick = (e) => {
                e.target.classList.add('active'); document.getElementById('b6-tab-glu').classList.remove('active');
                document.getElementById('b6-panel-glu').style.display = 'none'; document.getElementById('b6-panel-inm').style.display = 'grid';
                renderInm();
            };
            ['b6-pat', 'b6-vac', 'b6-ab'].forEach(id => document.getElementById(id).onchange = renderInm);

            const casos = [
                { q: 'Un paciente tiene glucosa en 285 mg/dL 3 horas después de comer y casi nula producción de insulina pancreática. ¿Qué tratamiento requiere?', ok: 'ins', exp: 'Diabetes tipo 1: requiere administración de insulina para permitir el ingreso de glucosa a las células.' },
                { q: 'Un joven presenta fiebre por virus del dengue. Su vecino le sugiere tomar penicilina. ¿Qué decisión es científicamente correcta?', ok: 'nov', exp: 'No tomar antibióticos: la penicilina solo actúa sobre bacterias, nunca sobre virus.' },
                { q: 'Tras 14 horas de ayuno, la glucosa sanguínea baja a 68 mg/dL y el hígado libera glucosa almacenada a la sangre. ¿Qué hormona activó esto?', ok: 'gluc', exp: 'El glucagón pancreático estimula la degradación de glucógeno hepático.' }
            ];
            let aciertos = 0, cAct = null;
            function nuevoReto() {
                cAct = casos[Math.floor(Math.random() * casos.length)];
                document.getElementById('b6-rq').textContent = cAct.q;
                document.getElementById('b6-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: 'ins', t: 'Insulina (Diabetes Tipo 1)' },
                    { k: 'gluc', t: 'Glucagón (sube glucosa en ayuno)' },
                    { k: 'nov', t: 'Rechazar antibiótico (es viral)' }
                ];
                const box = document.getElementById('b6-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === cAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b6-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b6-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : '✘ Incorrecto.'}</strong> ${cAct.exp}`;
                    };
                });
            }
            document.getElementById('b6-rnext').onclick = nuevoReto;
            renderGlu();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b6-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b6-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Las neuronas se comunican entre sí liberando mensajeros químicos a través de un pequeño espacio.', enunciado: '¿Cómo se llaman estos mensajeros y el espacio de comunicación?', opciones: ['Neurotransmisores en la sinapsis.', 'Anticuerpos en el glomérulo.', 'Hormonas en la pared celular.', 'Ribosomas en el núcleo.'], correcta: 'A', explicacion: 'En la sinapsis química se liberan neurotransmisores hacia receptores postsinápticos.' },
        { nivel: 2, competencia: 'uso', contexto: 'La piel intacta, el ácido clorhídrico del estómago y las lágrimas impiden la entrada de muchos microbios.', enunciado: '¿A qué línea de defensa pertenecen estas estructuras?', opciones: ['Barreras primarias (inmunidad innata física y química).', 'Inmunidad adaptativa por linfocitos B.', 'Antibióticos endógenos.', 'Sistema endocrino.'], correcta: 'A', explicacion: 'Son las primeras barreras inespecíficas del organismo.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'El sistema nervioso responde en milisegundos (ej. retirar la mano del fuego), mientras el sistema endocrino tarda minutos u horas.', enunciado: '¿Por qué la respuesta endocrina es más lenta pero más duradera?', opciones: ['Porque las hormonas viajan por el torrente sanguíneo hasta órganos diana distantes y permanecen activas más tiempo.', 'Porque las hormonas viajan por los huesos.', 'Porque el sistema endocrino no usa sangre.', 'Porque las neuronas son más lentas que la sangre.'], correcta: 'A', explicacion: 'El transporte sanguíneo es más lento que el potencial de acción nervioso, pero sostiene efectos prolongados.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se mide la concentración de anticuerpos en dos grupos expuestos a un virus (Grupo A vacunado hace 6 meses; Grupo B sin vacunar):', visualHtml: `<table class="ps-table"><thead><tr><th>Grupo</th><th>Día 2</th><th>Día 6</th><th>Síntomas graves</th></tr></thead><tbody><tr><td>A (Vacunado)</td><td>45 U</td><td>96 U</td><td>0%</td></tr><tr><td>B (No vacunado)</td><td>0 U</td><td>14 U</td><td>68%</td></tr></tbody></table>`, enunciado: '¿Qué explica la enorme diferencia en el Día 2?', opciones: ['El Grupo A ya poseía células B de memoria capaces de secretar anticuerpos casi de inmediato.', 'El Grupo B no tiene sistema inmune.', 'El virus no entró al Grupo A.', 'La vacuna contenía antibióticos.'], correcta: 'A', explicacion: 'La memoria inmune elimina el retraso de la respuesta primaria.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'En una reacción alérgica al polen, el sistema inmune produce inflamación exagerada frente a una sustancia inofensiva.', enunciado: '¿Qué está ocurriendo en el sistema inmunitario?', opciones: ['Una respuesta de hipersensibilidad donde reconoce por error un antígeno inocuo (alérgeno) como amenaza.', 'Ausencia total de glóbulos blancos.', 'Una infección bacteriana grave.', 'Falta de insulina.'], correcta: 'A', explicacion: 'La alergia es una sobrerreacción inmunitaria (IgE / histamina) ante sustancias inofensivas.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'En una prueba clínica, un paciente con diabetes tipo 1 inyecta por error una dosis excesiva de insulina sin haber comido.', enunciado: '¿Qué emergencia fisiológica puede sufrir?', opciones: ['Hipoglucemia severa (caída peligrosa de glucosa en sangre), privando al cerebro de su combustible principal.', 'Hiperglucemia extrema.', 'Aumento de glóbulos rojos.', 'Fiebre viral.'], correcta: 'A', explicacion: 'Exceso de insulina mete demasiada glucosa a tejidos, bajando drásticamente la glicemia cerebral.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'El virus del VIH ataca y destruye específicamente a los linfocitos T cooperadores (CD4+).', enunciado: '¿Por qué un paciente con SIDA no tratado muere frecuentemente por infecciones leves ("oportunistas")?', opciones: ['Porque sin linfocitos T cooperadores no se coordina adecuadamente la inmunidad adaptativa (ni anticuerpos ni linfocitos citotóxicos).', 'Porque el VIH destruye directamente los huesos.', 'Porque el VIH aumenta los anticuerpos.', 'Porque los antibióticos causan el VIH.'], correcta: 'A', explicacion: 'Los linfocitos T CD4+ son los directores de orquesta de la defensa adaptativa.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Se aplica un veneno (curare) que bloquea los receptores de acetilcolina en la unión entre neurona motora y músculo.', enunciado: '¿Qué síntoma inmediato produce este bloqueo sináptico?', opciones: ['Parálisis muscular flácida, porque el impulso nervioso no logra activar la contracción del músculo.', 'Contracción infinita sin parar.', 'Aumento de la memoria.', 'Producción excesiva de insulina.'], correcta: 'A', explicacion: 'Sin unión neurotransmisor-receptor, la señal motora no cruza la sinapsis neuromuscular.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'La tiroides produce tiroxina (regula el metabolismo) bajo estímulo de la hormona TSH de la hipófisis. Cuando la tiroxina sube demasiado, frena la TSH.', enunciado: '¿Qué mecanismo de regulación ilustra este eje hipófisis-tiroides?', opciones: ['Retroalimentación negativa hormonal.', 'Arco reflejo medular.', 'Inmunidad pasiva.', 'Retroalimentación positiva descontrolada.'], correcta: 'A', explicacion: 'El producto final (tiroxina) inhibe su propia señal estimulante (TSH) manteniendo estabilidad.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un ensayo clínico evalúa una nueva vacuna en 10.000 personas: 5.000 reciben la vacuna y 5.000 reciben un placebo (solución salina).', visualHtml: `<table class="ps-table"><thead><tr><th>Grupo</th><th>Infectados en 6 meses</th><th>Hospitalizados</th></tr></thead><tbody><tr><td>Vacuna (n=5.000)</td><td>20</td><td>1</td></tr><tr><td>Placebo (n=5.000)</td><td>200</td><td>45</td></tr></tbody></table>`, enunciado: '¿Qué eficacia aproximada mostró la vacuna en prevenir la infección y por qué se usó placebo?', opciones: ['90% de reducción de casos (de 200 a 20); el placebo sirve de grupo control para comparar contra la incidencia natural.', '10% de eficacia.', 'El placebo cura la enfermedad.', 'No se puede concluir nada.'], correcta: 'A', explicacion: '(200−20)/200 = 90% eficacia; el grupo placebo controla factores externos.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Los linfocitos B del sistema inmunológico adaptativo se diferencian en células plasmáticas.', enunciado: '¿Qué proteínas específicas fabrican para neutralizar antígenos?', opciones: ['Anticuerpos (inmunoglobulinas).', 'Insulina.', 'Hemoglobina.', 'Celulosa.'], correcta: 'A', explicacion: 'Los anticuerpos se unen específicamente a los antígenos marcándolos para destrucción.' },
        { nivel: 2, competencia: 'uso', contexto: 'Al tocar accidentalmente una plancha caliente, la mano se retira antes de pensar en ello.', enunciado: '¿Qué centro nervioso integra este arco reflejo?', opciones: ['La médula espinal.', 'El páncreas.', 'El hígado.', 'El cerebelo únicamente.'], correcta: 'A', explicacion: 'Los reflejos medulares acortan el tiempo de respuesta protegiendo los tejidos.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Durante una situación de peligro repentino (susto), las glándulas suprarrenales liberan adrenalina.', enunciado: '¿Qué cambios fisiológicos inmediatos prepara la adrenalina ("lucha o huida")?', opciones: ['Acelera el corazón, dilata bronquios y eleva la glucosa sanguínea para aportar energía rápida a los músculos.', 'Induce sueño profundo.', 'Disminuye la frecuencia cardíaca.', 'Acelera la digestión pesada.'], correcta: 'A', explicacion: 'La adrenalina moviliza oxígeno y glucosa hacia los músculos esqueléticos.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Una persona bebe suero antiofídico (anticuerpos ya fabricados) tras una mordedura de serpiente, mientras otra recibe la vacuna contra el tétanos.', enunciado: '¿Cuál es la diferencia entre ambos tipos de inmunidad?', opciones: ['El suero brinda inmunidad pasiva inmediata pero temporal (sin memoria); la vacuna induce inmunidad activa duradera con memoria.', 'Ambos generan memoria de por vida.', 'El suero es una bacteria viva.', 'La vacuna actúa en 5 segundos.'], correcta: 'A', explicacion: 'Anticuerpos externos = pasiva (rápida, corta); antígeno vacunal = activa (genera memoria).' },
        { nivel: 5, competencia: 'explicacion', contexto: 'En la esclerosis múltiple se daña la vaina de mielina que recubre los axones neuronales.', enunciado: '¿Cómo afecta esto la transmisión del impulso nervioso?', opciones: ['Disminuye drásticamente la velocidad de conducción del impulso nervioso, causando debilidad y fallas motoras.', 'Acelera el impulso al doble.', 'Transforma las neuronas en glóbulos rojos.', 'No tiene efecto alguno.'], correcta: 'A', explicacion: 'La mielina permite conducción saltatoria ultrarrápida.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se mide la glicemia en ayunas de 3 pacientes:', visualHtml: `<table class="ps-table"><thead><tr><th>Paciente</th><th>Glucosa ayunas</th><th>Insulina en sangre</th></tr></thead><tbody><tr><td>1</td><td>88 mg/dL</td><td>Normal</td></tr><tr><td>2</td><td>240 mg/dL</td><td>Casi cero</td></tr><tr><td>3</td><td>210 mg/dL</td><td>Muy alta</td></tr></tbody></table>`, enunciado: '¿Qué diagnóstico corresponde al Paciente 3?', opciones: ['Diabetes Tipo 2: el páncreas produce insulina, pero las células presentan resistencia y no responden adecuadamente.', 'Persona completamente sana.', 'Diabetes Tipo 1 sin páncreas.', 'Hipoglucemia severa.'], correcta: 'A', explicacion: 'Glucosa alta + insulina alta es la firma clásica de resistencia a la insulina (Tipo 2).' },
        { nivel: 7, competencia: 'explicacion', contexto: 'Las bacterias pueden adquirir resistencia a un antibiótico cuando los pacientes abandonan el tratamiento a la mitad.', enunciado: '¿Por qué interrumpir el tratamiento favorece la resistencia?', opciones: ['Porque sobreviven las bacterias parcialmente resistentes, que luego se reproducen y dominan la infección.', 'Porque el antibiótico se convierte en virus.', 'Porque las bacterias olvidan morir.', 'Porque el sistema inmune desaparece.'], correcta: 'A', explicacion: 'Dosis incompletas seleccionan variantes resistentes.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'En el ciclo menstrual femenino, si se bloquea con un fármaco el pico de hormona LH en el día 14:', enunciado: '¿Qué proceso reproductivo se impide directamente?', opciones: ['La ovulación (liberación del óvulo maduro desde el ovario).', 'La respiración celular.', 'La secreción de insulina.', 'La formación de glóbulos blancos.'], correcta: 'A', explicacion: 'El pico de LH dispara la ruptura folicular y la ovulación.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Cuando un microorganismo entra por una cortada en la piel, la zona se enrojece, se calienta y se hincha (inflamación).', enunciado: '¿Cuál es la función defensiva de esta respuesta inflamatoria innata?', opciones: ['Aumentar el flujo sanguíneo y la permeabilidad capilar para atraer fagocitos que eliminen los microbios e inicien la reparación.', 'Destruir toda la extremidad.', 'Impedir la llegada de glóbulos blancos.', 'Disminuir el oxígeno local.'], correcta: 'A', explicacion: 'La inflamación recluta neutrófilos y macrófagos al foco de infección.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Al estudiar el efecto de una nueva hormona sintética X en ratones, los investigadores notan que solo las células del hígado responden, mientras las del corazón y piel no cambian.', enunciado: '¿Por qué solo el hígado responde si la hormona viaja por toda la sangre?', opciones: ['Porque únicamente las células hepáticas expresan los receptores específicos que encajan con la hormona X.', 'Porque la sangre no llega al corazón.', 'Porque la piel bloquea la sangre.', 'Porque las hormonas solo viajan por nervios.'], correcta: 'A', explicacion: 'La especificidad hormonal depende de receptores complementarios en las células diana.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 6, { fase1, fase2, fase3, fase4 });
})();

