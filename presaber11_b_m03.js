/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 03:
   METABOLISMO ENERGÉTICO: FOTOSÍNTESIS Y RESPIRACIÓN CELULAR
   - Simulador Bio-Cyber-Lab: "BioEnergía: Cloroplasto vs. Mitocondria"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Fase Lumínica y Ciclo de Calvin', 'Factores Limitantes (Luz, CO₂, Temperatura)', 'Respiración Aerobia (36-38 ATP)', 'Fermentación Láctica y Alcohólica (2 ATP)', 'Acoplamiento Cloroplasto-Mitocondria'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-sun"></i> 1. Bioenergética Celular</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-leaf" style="color:#2ecc71;"></i> Fotosíntesis (Cloroplasto)</h4>
                    <p><strong>6 CO<sub>2</sub> + 6 H<sub>2</sub>O + Luz → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></strong><br><strong>Fase lumínica (tilacoides):</strong> rompe agua y libera O<sub>2</sub>. <strong>Ciclo de Calvin (estroma):</strong> fija CO<sub>2</sub> en glucosa.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-fire" style="color:#f59e0b;"></i> Respiración Aerobia vs. Anaerobia</h4>
                    <p><strong>Aerobia (mitocondria, con O<sub>2</sub>):</strong> ~36–38 ATP por glucosa.<br><strong>Fermentación (citoplasma, sin O<sub>2</sub>):</strong> solo <strong>2 ATP</strong> (láctica en músculos; alcohólica en levaduras).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-chart-line" style="color:#38bdf8;"></i> Factores Limitantes</h4>
                    <p>La fotosíntesis sube con la luz hasta alcanzar <strong>saturación</strong>. Por encima de ~35–40 °C cae bruscamente por <strong>desnaturalización enzimática</strong>.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Experimento con Elodea y distancia de lámpara', contenidoHtml: '<p>Acercar la lámpara aumenta la intensidad lumínica y el conteo de burbujas de O<sub>2</sub>/min hasta que la tasa se aplana (punto de saturación por límite de CO<sub>2</sub> o enzimas).</p>' },
            { titulo: 'Levaduras con y sin oxígeno', contenidoHtml: '<p>Con O<sub>2</sub> las levaduras respiran aeróbicamente (36 ATP, crecen rápido, sin alcohol). Sin O<sub>2</sub> fermentan (2 ATP, liberan CO<sub>2</sub> y etanol).</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'En los tilacoides del cloroplasto la luz solar impulsa la fotólisis del agua.', enunciado: '¿Qué gas se libera como resultado directo de la fase lumínica?', opciones: ['Oxígeno (O₂).', 'Dióxido de carbono (CO₂).', 'Metano (CH₄).', 'Amoníaco (NH₃).'], correcta: 'A', explicacion: 'El O₂ proviene de la ruptura de moléculas de H₂O.', distractores: { B: 'El CO₂ entra en el Ciclo de Calvin.', C: 'No participa.', D: 'No participa.' } },
            { nivel: 5, competencia: 'explicacion', contexto: 'Al subir la temperatura de 28 °C a 48 °C, la tasa fotosintética de una planta cae a casi cero.', enunciado: '¿Por qué ocurre esta caída?', opciones: ['El exceso de calor desnaturaliza las enzimas fotosintéticas.', 'Desaparece la luz.', 'A 48 °C el CO₂ se congela.', 'Se multiplican los cloroplastos.'], correcta: 'A', explicacion: 'Las enzimas pierden su estructura tridimensional por calor excesivo.', distractores: { B: 'La luz no desaparece.', C: 'El CO₂ es gas.', D: 'No ocurre.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Un cultivo de levaduras en frasco sellado sin O₂ produce burbujas de CO₂, etanol y apenas 2 ATP por glucosa.', enunciado: '¿Qué ruta metabólica están ejecutando?', opciones: ['Fermentación alcohólica (respiración anaerobia).', 'Respiración aerobia mitocondrial.', 'Fotosíntesis.', 'Ciclo de Calvin.'], correcta: 'A', explicacion: 'Sin O₂, las levaduras producen etanol + CO₂ + 2 ATP.', distractores: { B: 'Requiere O₂ y genera ~36 ATP.', C: 'Las levaduras son hongos heterótrofos.', D: 'Es de plantas.' } }
        ]
    };

    const fase2 = {
        titulo: 'BioEnergía: Cloroplasto (Elodea) vs. Mitocondria (Levaduras)',
        descripcion: 'Controla luz, CO₂, temperatura y oxígeno en vivo para medir burbujas de O₂, producción de ATP y detectar puntos de saturación o desnaturalización.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b3-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <select id="b3-org" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="elodea">Planta Acuática Elodea (Fotosíntesis)</option>
                                <option value="levadura">Cultivo de Levaduras (Respiración / Fermentación)</option>
                            </select>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Intensidad de Luz (%)</span><strong id="b3-luz-v" style="color:#facc15;">70%</strong></div>
                                <input type="range" id="b3-luz" min="0" max="100" value="70" style="width:100%; accent-color:#facc15;">
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Temperatura (°C)</span><strong id="b3-t-v" style="color:#fb923c;">26 °C</strong></div>
                                <input type="range" id="b3-t" min="5" max="50" value="26" style="width:100%; accent-color:#fb923c;">
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Disponibilidad de O₂ (%)</span><strong id="b3-o2-v" style="color:#38bdf8;">80%</strong></div>
                                <input type="range" id="b3-o2" min="0" max="100" value="80" style="width:100%; accent-color:#38bdf8;">
                            </div>
                            <div id="b3-kpi" style="background:rgba(0,0,0,0.45); border:1px solid rgba(46,204,113,0.3); border-radius:10px; padding:12px; font-size:0.84rem;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <canvas id="b3-chart" height="175"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b3-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO INFINITO BIOENERGÉTICO</strong>
                        <span id="b3-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b3-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #2ecc71; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b3-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b3-rfb" class="ps-feedback-box"></div>
                    <button id="b3-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Caso</button>
                </div>
            `;

            const selOrg = document.getElementById('b3-org');
            const rLuz = document.getElementById('b3-luz');
            const rT = document.getElementById('b3-t');
            const rO2 = document.getElementById('b3-o2');
            let chart = null;

            function tasaFoto(luz, t) {
                const fLuz = Math.min(1, luz / 70);
                const fT = t > 42 ? Math.max(0.02, 1 - (t - 32) / 14) : Math.exp(-Math.pow((t - 28) / 13, 2));
                return Math.round(45 * fLuz * fT);
            }

            function renderLibre() {
                const org = selOrg.value, luz = Number(rLuz.value), t = Number(rT.value), o2 = Number(rO2.value);
                document.getElementById('b3-luz-v').textContent = `${luz}%`;
                document.getElementById('b3-t-v').textContent = `${t} °C`;
                document.getElementById('b3-o2-v').textContent = `${o2}%`;

                const ctx = document.getElementById('b3-chart');
                if (chart) chart.destroy();

                if (org === 'elodea') {
                    const burb = tasaFoto(luz, t);
                    const alerta = t >= 42 ? '<div style="color:#f87171; margin-top:4px;">⚠ Desnaturalización enzimática por calor extremo</div>' : (luz >= 75 ? '<div style="color:#facc15; margin-top:4px;">ℹ Zona de saturación lumínica</div>' : '');
                    document.getElementById('b3-kpi').innerHTML = `Burbujas de O₂/min: <strong style="color:#2ecc71; font-size:1.1rem;">${burb}</strong><br>Estado: <strong>${burb === 0 ? 'Sin fotosíntesis' : 'Cloroplasto activo'}</strong>${alerta}`;
                    const ts = [5, 10, 15, 20, 25, 28, 32, 38, 44, 50];
                    chart = new Chart(ctx, {
                        type: 'line',
                        data: { labels: ts.map(x => x + '°C'), datasets: [{ label: `Burbujas O₂/min (Luz ${luz}%)`, data: ts.map(x => tasaFoto(luz, x)), borderColor: '#2ecc71', backgroundColor: 'rgba(46,204,113,0.18)', fill: true, tension: 0.35 }] },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 50 } } }
                    });
                } else {
                    const aerobia = o2 >= 20;
                    const fT = t > 44 ? 0.1 : Math.exp(-Math.pow((t - 30) / 14, 2));
                    const atp = Math.round((aerobia ? 36 : 2) * fT);
                    document.getElementById('b3-kpi').innerHTML = `Ruta: <strong style="color:${aerobia ? '#38bdf8' : '#f59e0b'};">${aerobia ? 'Respiración Aerobia' : 'Fermentación Alcohólica'}</strong><br>ATP / glucosa: <strong style="color:#2ecc71; font-size:1.1rem;">${atp} ATP</strong><br>Subproducto: <strong>${aerobia ? 'CO₂ + H₂O' : 'CO₂ + Etanol'}</strong>`;
                    chart = new Chart(ctx, {
                        type: 'bar',
                        data: { labels: ['ATP producido', 'Consumo O₂', 'Producción Etanol'], datasets: [{ label: 'Rendimiento metabólico', data: [atp, aerobia ? Math.round(o2 * 0.4) : 0, aerobia ? 0 : Math.round(25 * fT)], backgroundColor: ['#2ecc71', '#38bdf8', '#f59e0b'] }] },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 45 } } }
                    });
                }
            }

            const casos = [
                { q: 'Un cultivo de levaduras sin O₂ produce etanol, burbujas de CO₂ y solo 2 ATP por glucosa. ¿Qué proceso ocurre?', ok: 'ferm', exp: 'Sin oxígeno, las levaduras realizan fermentación alcohólica (2 ATP).' },
                { q: 'Una planta Elodea a 28 °C recibe luz creciente: al pasar de 75% a 100% de luz, las burbujas de O₂ se quedan fijas en 42/min. ¿Qué fenómeno se observa?', ok: 'sat', exp: 'Se alcanzó el punto de saturación lumínica (otro factor como CO₂ o enzimas limita la tasa).' },
                { q: 'Al calentar la cámara de fotosíntesis a 48 °C, la liberación de O₂ cae bruscamente de 40 a 1 burbuja/min. ¿Cuál es la causa?', ok: 'desn', exp: 'Las enzimas del cloroplasto se desnaturalizan por alta temperatura.' },
                { q: 'Una célula muscular con abundante O₂ degrada glucosa en la mitocondria produciendo 36 ATP, CO₂ y agua. ¿Qué proceso es?', ok: 'aero', exp: 'Respiración celular aerobia de alto rendimiento energético.' }
            ];
            let aciertos = 0, cAct = null;
            function nuevoReto() {
                cAct = casos[Math.floor(Math.random() * casos.length)];
                document.getElementById('b3-rq').textContent = cAct.q;
                document.getElementById('b3-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: 'aero', t: 'Respiración Aerobia (~36 ATP)' },
                    { k: 'ferm', t: 'Fermentación Anaerobia (2 ATP)' },
                    { k: 'sat', t: 'Saturación Lumínica' },
                    { k: 'desn', t: 'Desnaturalización Enzimática' }
                ];
                const box = document.getElementById('b3-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === cAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b3-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b3-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : '✘ Incorrecto.'}</strong> ${cAct.exp}`;
                    };
                });
            }

            [selOrg, rLuz, rT, rO2].forEach(el => el.oninput = renderLibre);
            document.getElementById('b3-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b3-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b3-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Durante la fotosíntesis las plantas transforman energía lumínica en energía química almacenada en glucosa.', enunciado: '¿Qué reactivos inorgánicos requieren las plantas para este proceso?', opciones: ['CO₂ y H₂O.', 'O₂ y glucosa.', 'N₂ y sal.', 'Etanol y ácido láctico.'], correcta: 'A', explicacion: '6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂.' },
        { nivel: 2, competencia: 'uso', contexto: 'La respiración celular aerobia produce ~36–38 ATP por glucosa, mientras la fermentación produce 2 ATP.', enunciado: '¿En qué organelo ocurre la fase de mayor producción de ATP aerobio?', opciones: ['En la mitocondria.', 'En el cloroplasto.', 'En la pared celular.', 'En el ribosoma.'], correcta: 'A', explicacion: 'El ciclo de Krebs y la cadena respiratoria ocurren en la mitocondria.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'Se mide la producción de O₂ de una planta Elodea a distintas intensidades de luz:', visualHtml: `<table class="ps-table"><thead><tr><th>Luz (lux)</th><th>0</th><th>500</th><th>1500</th><th>3000</th><th>5000</th></tr></thead><tbody><tr><td>Burbujas O₂/min</td><td>0</td><td>14</td><td>34</td><td>40</td><td>40</td></tr></tbody></table>`, enunciado: '¿Qué ocurre entre 3.000 y 5.000 lux?', opciones: ['La fotosíntesis alcanzó su punto de saturación lumínica y otro factor limita la velocidad.', 'La planta murió.', 'La luz destruyó el agua.', 'Se detuvo el Ciclo de Calvin.'], correcta: 'A', explicacion: 'A partir de 3.000 lux la tasa se mantiene constante en 40 burbujas/min.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'Al hacer pan, la masa con levadura duplica su volumen antes de entrar al horno.', enunciado: '¿Qué gas liberado por las levaduras infla la masa?', opciones: ['Dióxido de carbono (CO₂) producto de la fermentación alcohólica.', 'Oxígeno (O₂) por fotosíntesis.', 'Nitrógeno gaseoso.', 'Hidrógeno puro.'], correcta: 'A', explicacion: 'Las levaduras fermentan azúcares liberando CO₂ que queda atrapado en el gluten.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'En una carrera de velocidad máxima, los músculos del atleta acumulan ácido láctico.', enunciado: '¿Por qué ocurre este cambio metabólico?', opciones: ['El aporte de O₂ es insuficiente para la demanda instantánea y la célula activa fermentación láctica para obtener ATP rápido.', 'Porque el músculo tiene exceso de oxígeno.', 'Porque las mitocondrias se transforman en cloroplastos.', 'Porque falta glucosa en sangre.'], correcta: 'A', explicacion: 'La fermentación láctica suple ATP rápido en condiciones de hipoxia muscular temporal.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se colocan dos plantas idénticas en campanas herméticas: la A a la luz y la B en oscuridad total durante 12 horas.', visualHtml: `<table class="ps-table"><thead><tr><th>Campana</th><th>Condición</th><th>CO₂ final</th><th>O₂ final</th></tr></thead><tbody><tr><td>A</td><td>Luz solar</td><td>Disminuyó</td><td>Aumentó</td></tr><tr><td>B</td><td>Oscuridad</td><td>Aumentó</td><td>Disminuyó</td></tr></tbody></table>`, enunciado: '¿Por qué aumentó el CO₂ y bajó el O₂ en la Campana B?', opciones: ['Porque en oscuridad se detiene la fotosíntesis, pero la planta continúa haciendo respiración celular.', 'Porque las plantas no respiran en la luz.', 'Porque en oscuridad la fotosíntesis produce CO₂.', 'Porque el vidrio absorbió el O₂.'], correcta: 'A', explicacion: 'Las plantas respiran 24/7; sin luz, solo queda activa la respiración (consume O₂, libera CO₂).' },
        { nivel: 7, competencia: 'uso', contexto: 'El Ciclo de Calvin (fase oscura) ocurre en el estroma del cloroplasto.', enunciado: '¿Por qué el Ciclo de Calvin se detiene si la planta pasa muchos días en oscuridad?', opciones: ['Porque depende del ATP y NADPH generados previamente en la fase lumínica.', 'Porque el CO₂ desaparece de noche.', 'Porque las hojas pierden sus mitocondrias.', 'Porque el agua se congela de noche.'], correcta: 'A', explicacion: 'Ambas fases están químicamente acopladas por ATP y NADPH.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Un investigador mide la tasa fotosintética bajo 4 colores de luz de igual intensidad:', visualHtml: `<table class="ps-table"><thead><tr><th>Color de luz</th><th>Azul</th><th>Verde</th><th>Roja</th></tr></thead><tbody><tr><td>Tasa fotosintética</td><td>Alta (92%)</td><td>Muy baja (12%)</td><td>Alta (88%)</td></tr></tbody></table>`, enunciado: '¿Por qué la luz verde produce la menor tasa fotosintética?', opciones: ['Porque la clorofila refleja la mayor parte de la luz verde (por eso vemos las hojas verdes) y absorbe principalmente azul y roja.', 'Porque la luz verde es tóxica.', 'Porque la luz verde no tiene energía.', 'Porque las plantas solo crecen con luz infrarroja.'], correcta: 'A', explicacion: 'La absorción de clorofila a y b es máxima en azul y rojo y mínima en verde.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Un veneno inhibe la cadena transportadora de electrones en la mitocondria.', enunciado: '¿Qué consecuencia bioenergética sufre de inmediato la célula animal?', opciones: ['Cae drásticamente la síntesis de ATP aerobia, quedando dependiente solo de los 2 ATP de la glucólisis.', 'Aumenta la producción de oxígeno.', 'Se acelera el Ciclo de Calvin.', 'Se duplica la producción de ATP.'], correcta: 'A', explicacion: 'La cadena respiratoria mitocondrial genera ~32–34 de los 36–38 ATP totales.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En un ecosistema cerrado de vidrio con una planta acuática y un caracol iluminados 12 h al día, ambos sobreviven meses sin abrir el frasco.', enunciado: '¿Qué acoplamiento metabólico sostiene este sistema cerrado?', opciones: ['El O₂ y materia orgánica producidos por la fotosíntesis de la planta sostienen la respiración del caracol, cuyo CO₂ y desechos alimentan a la planta.', 'El caracol hace fotosíntesis.', 'Ninguno consume oxígeno.', 'El frasco crea energía de la nada.'], correcta: 'A', explicacion: 'La luz solar impulsa el reciclaje acoplado de O₂/CO₂ entre cloroplastos y mitocondrias.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Las bacterias lácticas transforman la lactosa de la leche en ácido láctico sin usar oxígeno para producir yogur.', enunciado: '¿Qué proceso metabólico realizan?', opciones: ['Fermentación láctica.', 'Fotosíntesis.', 'Respiración aerobia.', 'Transpiración.'], correcta: 'A', explicacion: 'Degradación anaerobia de azúcares hacia ácido láctico = fermentación láctica.' },
        { nivel: 2, competencia: 'uso', contexto: 'La ecuación C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energía resume una ruta vital.', enunciado: '¿A qué proceso corresponde?', opciones: ['Respiración celular aerobia.', 'Fotosíntesis.', 'Fermentación alcohólica.', 'Ósmosis.'], correcta: 'A', explicacion: 'Oxida completamente la glucosa con O₂ liberando CO₂, agua y ATP.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Una planta mantenida en una habitación con luz pero sin nada de CO₂ en el aire deja de producir almidón.', enunciado: '¿Por qué es indispensable el CO₂?', opciones: ['Porque aporta los átomos de carbono fijados en el Ciclo de Calvin para construir moléculas de glucosa.', 'Porque el CO₂ rompe la clorofila.', 'Porque el CO₂ es la fuente del O₂ liberado.', 'Porque el CO₂ reemplaza la luz solar.'], correcta: 'A', explicacion: 'Sin CO₂ no hay carbono para sintetizar carbohidratos.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se mide el crecimiento de levaduras en dos matraces con igual glucosa:', visualHtml: `<table class="ps-table"><thead><tr><th>Matraz</th><th>Oxígeno</th><th>Biomasa final (g)</th><th>Etanol (%)</th></tr></thead><tbody><tr><td>1</td><td>Con aireación (O₂)</td><td>14,2 g</td><td>0%</td></tr><tr><td>2</td><td>Sellado (sin O₂)</td><td>1,8 g</td><td>8,5%</td></tr></tbody></table>`, enunciado: '¿Por qué el Matraz 1 produjo casi 8 veces más biomasa de levaduras?', opciones: ['Porque la respiración aerobia rinde ~18 veces más ATP por glucosa que la fermentación, impulsando mayor reproducción celular.', 'Porque el etanol mata instantáneamente toda la glucosa.', 'Porque sin O₂ las levaduras hacen fotosíntesis.', 'Porque en el Matraz 2 no había glucosa.'], correcta: 'A', explicacion: 'Mayor eficiencia energética (36 vs. 2 ATP) permite mucha mayor proliferación.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'En invernaderos comerciales se suele inyectar CO₂ adicional durante las horas soleadas.', enunciado: '¿Qué busca esta práctica agrícola?', opciones: ['Evitar que el CO₂ sea factor limitante y maximizar la tasa de fotosíntesis y producción de frutos.', 'Detener la respiración de la planta.', 'Enfriar el invernadero a 0 °C.', 'Eliminar el oxígeno del suelo.'], correcta: 'A', explicacion: 'Con luz abundante, aumentar CO₂ eleva la fijación de carbono en el Ciclo de Calvin.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un estudiante afirma que "las plantas no tienen mitocondrias porque obtienen energía del Sol".', enunciado: '¿Cuál evidencia refuta esta afirmación?', opciones: ['Las plantas consumen O₂ y liberan CO₂ en la oscuridad, y sus raíces sin luz necesitan ATP mitocondrial para vivir.', 'Las plantas nunca consumen O₂.', 'Los cloroplastos funcionan de noche sin luz.', 'Las raíces tienen clorofila.'], correcta: 'A', explicacion: 'El consumo de O₂ en oscuridad y en tejidos no verdes demuestra respiración mitocondrial.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Se registra la actividad fotosintética de dos plantas (una de desierto y una de páramo) a distintas temperaturas:', visualHtml: `<table class="ps-table"><thead><tr><th>Temperatura</th><th>10 °C</th><th>25 °C</th><th>40 °C</th></tr></thead><tbody><tr><td>Planta Páramo</td><td>85%</td><td>60%</td><td>5%</td></tr><tr><td>Planta Desierto</td><td>15%</td><td>80%</td><td>92%</td></tr></tbody></table>`, enunciado: '¿Qué adaptación bioquímica explica la diferencia a 40 °C?', opciones: ['Las enzimas fotosintéticas de la planta de desierto son termoestables y tienen su temperatura óptima mucho más alta que las del páramo.', 'La planta de desierto no usa enzimas.', 'La planta de páramo no usa luz.', 'A 40 °C no existe CO₂ en el páramo.'], correcta: 'A', explicacion: 'Las enzimas evolucionan óptimos térmicos adaptados al clima de cada ecosistema.' },
        { nivel: 8, competencia: 'uso', contexto: 'El producto final de la glucólisis en el citoplasma (antes de entrar a la mitocondria) es el piruvato.', enunciado: '¿Qué decide si el piruvato entra a la mitocondria o sigue hacia fermentación?', opciones: ['La disponibilidad de oxígeno (O₂) en la célula.', 'La presencia de luz verde.', 'El tamaño de la pared celular.', 'La cantidad de clorofila.'], correcta: 'A', explicacion: 'Con O₂ sigue respiración aerobia mitocondrial; sin O₂ pasa a fermentación.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Un suelo agrícola queda completamente inundado durante 10 días y las raíces de un cultivo de maíz comienzan a morir.', enunciado: '¿Cuál es la causa fisiológica principal de la muerte radicular?', opciones: ['El agua desplaza el aire del suelo privando de O₂ a las raíces, impidiendo la respiración aerobia necesaria para producir ATP.', 'El agua disuelve la clorofila de las raíces.', 'Las raíces mueren por exceso de O₂.', 'El maíz no necesita agua.'], correcta: 'A', explicacion: 'Sin oxígeno en el suelo, las raíces no pueden sostener su demanda de ATP.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En un experimento clásico, se suministra agua con oxígeno marcado radiactivamente (H₂¹⁸O) a una planta y CO₂ normal (C¹⁶O₂).', enunciado: '¿Dónde se detectará el oxígeno marcado (¹⁸O) al finalizar la fotosíntesis?', opciones: ['En el oxígeno gaseoso (¹⁸O₂) liberado a la atmósfera, probando que el O₂ proviene del agua y no del CO₂.', 'Exclusivamente en la glucosa.', 'En el nitrógeno del aire.', 'En las raíces como sal.'], correcta: 'A', explicacion: 'El rastreo isotópico demostró que la fotólisis del agua es la fuente del O₂ liberado.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 3, { fase1, fase2, fase3, fase4 });
})();

