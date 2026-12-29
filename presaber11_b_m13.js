/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 13:
   DINÁMICA DE POBLACIONES, RELACIONES ECOLÓGICAS Y SUCESIÓN
   - Simulador Bio-Cyber-Lab: "PoblaGraph: Curvas J, S y Depredador-Presa"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Natalidad, Mortalidad y Migraciones', 'Curva en J (Exponencial) vs. Curva en S (Capacidad de Carga K)', 'Ciclos Depredador-Presa', 'Relaciones Interespecíficas (+/+, +/0, +/−, −/−)', 'Sucesión Primaria vs. Secundaria'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-chart-line"></i> 1. Dinámica Poblacional y Sucesión</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-arrow-trend-up" style="color:#38bdf8;"></i> Curva J vs. Curva S</h4>
                    <p><strong>Curva J:</strong> crecimiento exponencial sin límites.<br><strong>Curva S (logística):</strong> se estabiliza al alcanzar la <strong>capacidad de carga (K)</strong> por escasez de alimento, espacio o depredación.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-handshake" style="color:#2ecc71;"></i> Relaciones Ecológicas</h4>
                    <p><strong>Mutualismo (+/+):</strong> abeja-flor. <strong>Comensalismo (+/0):</strong> orquídea-árbol. <strong>Parasitismo (+/−):</strong> garrapata-perro. <strong>Competencia (−/−):</strong> disputan el mismo recurso.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-tree" style="color:#f59e0b;"></i> Sucesión Ecológica</h4>
                    <p><strong>Primaria:</strong> roca desnuda sin suelo (líquenes pioneros, muy lenta).<br><strong>Secundaria:</strong> tras incendio o tala donde <strong>ya existe suelo</strong> (mucho más rápida).</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: '¿Qué baja o sube la capacidad de carga K?', contenidoHtml: '<p>Una sequía prolongada reduce agua/alimento → <strong>baja K</strong>. Restaurar un humedal amplía alimento y refugio → <strong>sube K</strong>.</p>' },
            { titulo: 'Desfase depredador-presa', contenidoHtml: '<p>Primero suben las liebres (presas) → luego suben los linces (depredadores) → los linces reducen las liebres → bajan los linces por falta de alimento y el ciclo se repite.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'Una población de bacterias en un tubo con nutrientes limitados crece rápido al principio y luego se mantiene fija en 800 millones.', enunciado: '¿Qué representa el valor 800 millones?', opciones: ['La capacidad de carga (K) del medio.', 'Crecimiento exponencial infinito.', 'Sucesión primaria.', 'Mutualismo.'], correcta: 'A', explicacion: 'K es el límite sostenible según los recursos disponibles.', distractores: { B: 'Ya se detuvo el crecimiento.', C: 'No es sucesión.', D: 'No hay dos especies.' } },
            { nivel: 5, competencia: 'explicacion', contexto: 'Un bosque es destruido por un incendio forestal, pero el suelo y las semillas enterradas permanecen. En 15 años ya hay arbustos y árboles jóvenes.', enunciado: '¿Por qué esta recuperación es una sucesión secundaria y no primaria?', opciones: ['Porque parte de un suelo previamente formado con materia orgánica y semillas, lo que acelera enormemente la colonización.', 'Porque ocurrió en roca volcánica nueva.', 'Porque no intervienen plantas.', 'Porque nunca volverá a haber árboles.'], correcta: 'A', explicacion: 'La presencia previa de suelo define la sucesión secundaria.', distractores: { B: 'Roca nueva sería primaria.', C: 'Las plantas pioneras lideran la recuperación.', D: 'Sí puede recuperar cobertura arbórea.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Dos especies de paramecios crecen bien por separado en tubos de ensayo, pero al ponerlas juntas en el mismo tubo con el mismo alimento, la Especie 1 sobrevive y la Especie 2 se extingue.', enunciado: '¿Qué principio ecológico demuestra este experimento clásico de Gause?', opciones: ['Exclusión competitiva: dos especies que ocupan exactamente el mismo nicho ecológico no pueden coexistir indefinidamente con recursos limitados.', 'Mutualismo obligado.', 'Comensalismo.', 'Sucesión primaria.'], correcta: 'A', explicacion: 'La competencia intensa desplaza a la especie menos eficiente en ese nicho.', distractores: { B: 'Ambas se perjudican en competencia.', C: 'La 2 se extinguió.', D: 'Es un experimento de competencia.' } }
        ]
    };

    const fase2 = {
        titulo: 'PoblaGraph: Simulador de Curva Logística (K) y Ciclos Depredador-Presa',
        descripcion: 'Ajusta la tasa de crecimiento (r) y la capacidad de carga (K), o activa el modelo oscilatorio Depredador-Presa (Lotka-Volterra) en vivo con Chart.js.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b13-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(56,189,248,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <select id="b13-mod" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="log">Crecimiento Logístico (S) vs. Exponencial (J)</option>
                                <option value="dp">Ciclo Depredador-Presa (Liebre y Zorro)</option>
                            </select>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Capacidad de Carga (K)</span><strong id="b13-k-v" style="color:#2ecc71;">500</strong></div>
                                <input type="range" id="b13-k" min="150" max="1000" step="50" value="500" style="width:100%; accent-color:#2ecc71;">
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Tasa Natalidad (r)</span><strong id="b13-r-v" style="color:#38bdf8;">0.55</strong></div>
                                <input type="range" id="b13-r" min="0.2" max="1.0" step="0.05" value="0.55" style="width:100%; accent-color:#38bdf8;">
                            </div>
                            <button id="b13-fire" class="ps-btn-print" style="justify-content:center; border-color:#ef4444; color:#fca5a5;"><i class="fa-solid fa-fire"></i> Simular Incendio (Sucesión Secundaria)</button>
                            <div id="b13-info" style="font-size:0.82rem; background:rgba(0,0,0,0.45); padding:10px; border-radius:8px; color:#cbd5e1;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <canvas id="b13-chart" height="170"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b13-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO DE POBLACIONES E INTERACCIONES</strong>
                        <span id="b13-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b13-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #38bdf8; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b13-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b13-rfb" class="ps-feedback-box"></div>
                    <button id="b13-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Caso</button>
                </div>
            `;

            const selM = document.getElementById('b13-mod');
            const rngK = document.getElementById('b13-k');
            const rngR = document.getElementById('b13-r');
            let incendio = false, chart = null;

            function renderLibre() {
                const mod = selM.value, K = Number(rngK.value), r = Number(rngR.value);
                document.getElementById('b13-k-v').textContent = K;
                document.getElementById('b13-r-v').textContent = r.toFixed(2);
                const ctx = document.getElementById('b13-chart');
                if (chart) chart.destroy();

                if (mod === 'log') {
                    let nLog = 25, nExp = 25;
                    const sLog = [], sExp = [], sK = [];
                    for (let t = 0; t <= 14; t++) {
                        if (incendio && t === 7) nLog = Math.round(nLog * 0.2);
                        sLog.push(Math.round(nLog));
                        sExp.push(Math.min(K * 1.6, Math.round(nExp)));
                        sK.push(K);
                        nLog = nLog + r * nLog * (1 - nLog / K);
                        nExp = nExp * (1 + r * 0.55);
                    }
                    document.getElementById('b13-info').innerHTML = incendio
                        ? '🔥 Incendio en T7 redujo la población 80%; al existir suelo, ocurre <strong>sucesión secundaria</strong> recuperando K.'
                        : `La curva logística (S) se estabiliza en <strong>K = ${K}</strong> individuos cuando los recursos limitan el crecimiento.`;
                    chart = new Chart(ctx, {
                        type: 'line',
                        data: {
                            labels: Array.from({ length: 15 }, (_, i) => `T${i}`),
                            datasets: [
                                { label: 'Logística (Curva S)', data: sLog, borderColor: '#2ecc71', backgroundColor: 'rgba(46,204,113,0.14)', fill: true, tension: 0.3 },
                                { label: 'Exponencial (Curva J)', data: sExp, borderColor: '#f59e0b', borderDash: [5, 4], tension: 0.3 },
                                { label: `Capacidad de carga K=${K}`, data: sK, borderColor: '#38bdf8', borderDash: [3, 3], pointRadius: 0 }
                            ]
                        },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' } } } }
                    });
                } else {
                    const labels = Array.from({ length: 16 }, (_, i) => `Año ${i + 1}`);
                    const presas = labels.map((_, i) => Math.round(K * 0.5 + K * 0.32 * Math.sin(i * 0.85)));
                    const deps = labels.map((_, i) => Math.round(K * 0.25 + K * 0.16 * Math.sin(i * 0.85 - 1.1)));
                    document.getElementById('b13-info').innerHTML = 'Observa el <strong>desfase</strong>: cada pico de depredadores ocurre ligeramente después del pico de presas.';
                    chart = new Chart(ctx, {
                        type: 'line',
                        data: {
                            labels,
                            datasets: [
                                { label: 'Presas (Liebres)', data: presas, borderColor: '#38bdf8', tension: 0.4 },
                                { label: 'Depredadores (Zorros)', data: deps, borderColor: '#ef4444', tension: 0.4 }
                            ]
                        },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' } } } }
                    });
                }
            }

            const retos = [
                { q: 'Las abejas obtienen néctar de las flores y al mismo tiempo polinizan a la planta. ¿Qué interacción es?', ok: 'mut', exp: 'Ambos organismos se benefician (+/+) → mutualismo.' },
                { q: 'Una garrapata succiona sangre de un perro debilitándolo sin matarlo de inmediato. ¿Qué interacción es?', ok: 'par', exp: 'Uno se beneficia a costa de perjudicar al hospedador (+/−) → parasitismo.' },
                { q: 'Un pez rémora viaja pegado a un tiburón comiendo sobras sin perjudicar ni beneficiar al tiburón. ¿Qué interacción es?', ok: 'com', exp: 'Uno se beneficia y el otro permanece neutro (+/0) → comensalismo.' },
                { q: 'Tras el retiro de un glaciar queda roca pelada donde primero llegan líquenes y musgos. ¿Qué sucesión es?', ok: 'pri', exp: 'Sin suelo previo = sucesión ecológica primaria.' }
            ];
            let aciertos = 0, rAct = null;
            function nuevoReto() {
                rAct = retos[Math.floor(Math.random() * retos.length)];
                document.getElementById('b13-rq').textContent = rAct.q;
                document.getElementById('b13-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: 'mut', t: 'Mutualismo (+/+)' },
                    { k: 'com', t: 'Comensalismo (+/0)' },
                    { k: 'par', t: 'Parasitismo (+/−)' },
                    { k: 'pri', t: 'Sucesión Primaria' }
                ];
                const box = document.getElementById('b13-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === rAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b13-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b13-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : '✘ Incorrecto.'}</strong> ${rAct.exp}`;
                    };
                });
            }

            [selM, rngK, rngR].forEach(el => el.oninput = renderLibre);
            document.getElementById('b13-fire').onclick = () => { incendio = !incendio; selM.value = 'log'; renderLibre(); };
            document.getElementById('b13-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b13-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b13-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Cuando una especie llega a un hábitat nuevo con recursos abundantes y sin depredadores, su crecimiento inicial forma una curva:', enunciado: 'Selecciona el modelo correcto:', opciones: ['Exponencial (curva en J).', 'Lineal descendente.', 'Constante en cero.', 'Logarítmica inversa.'], correcta: 'A', explicacion: 'Sin resistencia ambiental, el crecimiento es exponencial en forma de J.' },
        { nivel: 2, competencia: 'uso', contexto: 'Los líquenes (simbiosis de hongo y alga) crecen sobre roca volcánica desnuda y ayudan a formar el primer suelo.', enunciado: '¿Qué etapa de la sucesión ecológica representan los líquenes?', opciones: ['Especies pioneras de una sucesión primaria.', 'Comunidad clímax.', 'Sucesión secundaria.', 'Especies invasoras marinas.'], correcta: 'A', explicacion: 'Los líquenes inician la meteorización biológica en sucesión primaria.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'En una población de aves se registran en 1 año: Natalidad = 60, Inmigración = 10, Mortalidad = 85, Emigración = 15.', enunciado: '¿Qué tendencia presenta esta población?', opciones: ['Disminuye en 30 individuos [(60+10) − (85+15) = −30].', 'Aumenta en 30 individuos.', 'Se mantiene constante.', 'Aumenta en 170 individuos.'], correcta: 'A', explicacion: 'Las salidas (100) superan a las entradas (70) → −30.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'Una sequía severa seca el 60% de los pastizales de una reserva de venados.', enunciado: '¿Cómo cambia la capacidad de carga (K) para los venados?', opciones: ['Disminuye K porque se redujo drásticamente el alimento y agua disponibles.', 'Aumenta K al doble.', 'K nunca puede cambiar.', 'Los venados pasan a crecimiento en J.'], correcta: 'A', explicacion: 'K es dinámica y depende directamente de los recursos del ambiente.' },
        { nivel: 5, competencia: 'uso', contexto: 'Las bacterias intestinales humanas producen vitamina K para nosotros mientras reciben abrigo y nutrientes del intestino.', enunciado: '¿Qué relación ecológica es esta?', opciones: ['Mutualismo (+/+).', 'Parasitismo (+/−).', 'Competencia (−/−).', 'Depredación.'], correcta: 'A', explicacion: 'Beneficio mutuo para ambas especies.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Una tabla compara la densidad poblacional y la mortalidad por enfermedad viral en ciervos:', visualHtml: `<table class="ps-table"><thead><tr><th>Densidad (ciervos/km²)</th><th>5</th><th>20</th><th>60</th><th>120</th></tr></thead><tbody><tr><td>% Mortalidad viral</td><td>2%</td><td>6%</td><td>22%</td><td>58%</td></tr></tbody></table>`, enunciado: '¿Qué tipo de factor limitante es esta epidemia viral?', opciones: ['Factor densodependiente, porque su impacto mortal aumenta conforme crece el hacinamiento de la población.', 'Factor independiente de la densidad.', 'Factor abiótico volcánico.', 'Factor que no limita la población.'], correcta: 'A', explicacion: 'Las epidemias se propagan mucho más rápido a alta densidad poblacional.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'Un huracán categoría 5 destruye por igual el 70% de los insectos de una isla, sin importar si había 100 o 100.000 insectos.', enunciado: '¿Cómo se clasifica este factor limitante?', opciones: ['Factor densoindependiente (abiótico climático).', 'Factor densodependiente.', 'Mutualismo.', 'Competencia intraespecífica.'], correcta: 'A', explicacion: 'Desastres climáticos afectan porcentajes similares independientemente de la densidad.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'En una pirámide de edades humana con base muy ancha (muchos niños/jóvenes) y cúspide muy estrecha:', enunciado: '¿Qué proyección demográfica indica esta forma triangular?', opciones: ['Crecimiento poblacional rápido por alta tasa de natalidad.', 'Decrecimiento poblacional acelerado.', 'Población envejecida en declive.', 'Cero nacimientos.'], correcta: 'A', explicacion: 'Base ancha indica alta natalidad y futura cohorte reproductiva numerosa.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Dos especies de aves insectívoras viven en el mismo árbol de pino: una caza exclusivamente en la copa alta y la otra en las ramas bajas del tronco.', enunciado: '¿Qué estrategia ecológica permite que ambas especies coexistan sin extinguirse?', opciones: ['Partición de nicho (especialización espacial) que reduce la competencia interespecífica.', 'Parasitismo mutuo.', 'Exclusión competitiva total.', 'Sucesión primaria.'], correcta: 'A', explicacion: 'Dividir el microhábitat minimiza el solapamiento de nicho.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un potrero ganadero abandonado vuelve a cubrirse de pastos altos al año 1, arbustos al año 5 y bosque secundario al año 30.', enunciado: '¿Por qué aumentó la biodiversidad de aves e insectos del año 1 al año 30?', opciones: ['Porque la sucesión secundaria incrementa la complejidad estructural del hábitat (estratos verticales), creando muchos más nichos ecológicos.', 'Porque el suelo desapareció.', 'Porque disminuyó la fotosíntesis.', 'Porque todas las especies compitieron hasta extinguirse.'], correcta: 'A', explicacion: 'Mayor heterogeneidad estructural del bosque alberga mayor riqueza de especies.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El crecimiento poblacional real que se desacelera y estabiliza al llegar a la capacidad de carga K se representa como:', enunciado: 'Selecciona la curva correcta:', opciones: ['Curva logística (en forma de S).', 'Curva exponencial (en forma de J).', 'Línea recta vertical.', 'Círculo cerrado.'], correcta: 'A', explicacion: 'El modelo logístico produce una curva sigmoidea (S).' },
        { nivel: 2, competencia: 'uso', contexto: 'Una bromelia crece sobre la rama de un roble para captar luz y lluvia, sin perforar su corteza ni perjudicar al árbol.', enunciado: '¿Qué interacción ecológica es?', opciones: ['Comensalismo (+/0).', 'Parasitismo (+/−).', 'Depredación (+/−).', 'Competencia (−/−).'], correcta: 'A', explicacion: 'La bromelia epífita se beneficia sin afectar al árbol.' },
        { nivel: 3, competencia: 'explicacion', contexto: '¿Por qué un parásito exitoso (como la tenia intestinal) suele evitar matar rápidamente a su hospedador?', opciones: ['Porque depende de que el hospedador permanezca vivo para obtener alimento y tiempo suficiente para reproducirse y transmitir sus huevos.', 'Porque los parásitos son mutualistas.', 'Porque no consumen nutrientes.', 'Porque son fotosintéticos.'], correcta: 'A', explicacion: 'Matar rápido al hospedador corta el ciclo de transmisión del parásito.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se registra el tamaño de una población de ciervos introducida en una isla sin lobos:', visualHtml: `<table class="ps-table"><thead><tr><th>Año</th><th>1</th><th>5</th><th>10</th><th>15</th></tr></thead><tbody><tr><td>Ciervos</td><td>20</td><td>140</td><td>620</td><td>95</td></tr></tbody></table>`, enunciado: '¿Qué explica el colapso brusco de 620 a 95 ciervos entre el año 10 y el 15?', opciones: ['Superaron ampliamente la capacidad de carga (K), agotaron el alimento vegetal y sufrieron hambruna masiva.', 'Fueron cazados por lobos inexistentes.', 'Migraron nadando 1.000 km.', 'Alcanzaron crecimiento infinito.'], correcta: 'A', explicacion: 'Sobrepasar K sin depredadores agota los recursos y provoca desplome poblacional.' },
        { nivel: 5, competencia: 'uso', contexto: 'La etapa final relativamente estable y biodiversa alcanzada tras décadas de sucesión ecológica se denomina:', enunciado: 'Selecciona el término ecológico:', opciones: ['Comunidad clímax.', 'Especie pionera.', 'Cuello de botella.', 'Eutrofización.'], correcta: 'A', explicacion: 'La comunidad clímax mantiene equilibrio dinámico mientras no haya perturbaciones mayores.' },
        { nivel: 6, competencia: 'explicacion', contexto: 'Las especies de estrategia "r" (ej. mosquitos, ratones) tienen muchas crías pequeñas y poco cuidado parental, mientras las de estrategia "K" (ej. elefantes, cóndores) tienen pocas crías con largo cuidado parental.', enunciado: '¿Por qué el cóndor andino tarda mucho más en recuperarse de la caza furtiva que una población de ratones?', opciones: ['Porque su estrategia K implica madurez sexual tardía y muy baja tasa de natalidad (1 huevo cada 2 años).', 'Porque los cóndores no tienen depredadores.', 'Porque los ratones viven 80 años.', 'Porque los cóndores son estrategia r.'], correcta: 'A', explicacion: 'Baja fecundidad y maduración lenta hacen muy vulnerables a las especies K.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'En una sabana africana, leones y hienas se disputan activamente las mismas presas (ñus y cebras).', enunciado: '¿Qué tipo de interacción existe entre leones y hienas?', opciones: ['Competencia interespecífica (−/−).', 'Mutualismo (+/+).', 'Comensalismo (+/0).', 'Parasitismo.'], correcta: 'A', explicacion: 'Ambas especies se perjudican mutuamente al competir por el mismo recurso limitado.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Tras un deslizamiento de tierra que arrasa el suelo hasta dejar roca pura, la recuperación del bosque tarda siglos; en cambio, tras la tala de un cultivo abandonado tarda pocas décadas.', enunciado: '¿A qué se debe esta gran diferencia de velocidad?', opciones: ['El deslizamiento sobre roca inicia sucesión primaria (requiere crear suelo desde cero), mientras el cultivo abandonado inicia sucesión secundaria sobre suelo fértil.', 'En los cultivos no llueve.', 'La roca crece más rápido que las plantas.', 'No hay diferencia real.'], correcta: 'A', explicacion: 'Formar suelo fértil a partir de roca madre es el paso más lento de la sucesión primaria.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Dos especies de hormigas protegen a los árboles de acacia de herbívoros a cambio de néctar y espinas huecas donde vivir. Al retirar las hormigas, el árbol es devorado y muere.', enunciado: '¿Qué demuestra experimentalmente el retiro de las hormigas?', opciones: ['Que existe un mutualismo obligado en el que la supervivencia de la acacia depende de la defensa de las hormigas.', 'Que las hormigas eran parásitas.', 'Que era comensalismo.', 'Que la acacia no necesita defensa.'], correcta: 'A', explicacion: 'La muerte de la acacia al quitar las hormigas prueba dependencia mutua (+/+).' },
        { nivel: 10, competencia: 'uso', contexto: 'La "huella ecológica" de una población humana mide:', enunciado: 'Selecciona la definición precisa:', opciones: ['El área biológicamente productiva de tierra y agua necesaria para generar los recursos que consume y absorber sus residuos (incluido CO₂).', 'Solo el número de pasos que camina una persona.', 'El peso total de los edificios.', 'La cantidad de especies en un zoológico.'], correcta: 'A', explicacion: 'Compara la demanda humana frente a la biocapacidad regenerativa del planeta.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 13, { fase1, fase2, fase3, fase4 });
})();

