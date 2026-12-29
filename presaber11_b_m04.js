/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 04:
   CICLO CELULAR, MITOSIS Y MEIOSIS
   - Simulador Bio-Cyber-Lab: "DiviCell: Cromosomas en Acción"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Interfase (G1, S, G2)', 'Mitosis (2n → 2 células 2n)', 'Meiosis (2n → 4 gametos n)', 'Entrecruzamiento (Crossing-over)', 'Cáncer y No Disyunción'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-clone"></i> 1. Reproducción Celular y Variabilidad</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-rotate" style="color:#38bdf8;"></i> Interfase y Cáncer</h4>
                    <p>En <strong>G1</strong> la célula crece; en <strong>S</strong> se duplica el ADN (2C → 4C); en <strong>G2</strong> se prepara. Si mutan los genes reguladores de los puntos de control, la división sin freno origina <strong>cáncer</strong>.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-clone" style="color:#2ecc71;"></i> Mitosis (Somáticas)</h4>
                    <p>1 división → <strong>2 células hijas idénticas diploides (2n)</strong>. Mantiene el número de cromosomas. Función: crecimiento y cicatrización.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#c084fc;">
                    <h4><i class="fa-solid fa-venus-mars" style="color:#c084fc;"></i> Meiosis (Gametos)</h4>
                    <p>2 divisiones → <strong>4 células hijas diferentes haploides (n)</strong>. El <strong>crossing-over</strong> en Profase I genera variabilidad. Un fallo al separar cromosomas (<strong>no disyunción</strong>) produce trisomías (ej. Trisomía 21).</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Lectura de gráfica Cantidad de ADN (C) vs. Tiempo', contenidoHtml: '<p>2C → sube a 4C en fase S → baja a 2C (fin Mitosis o Meiosis I) → si baja nuevamente a <strong>1C</strong>, ocurrió <strong>Meiosis II</strong>.</p>' },
            { titulo: 'Cálculo de cromosomas en especies', contenidoHtml: '<p>En un perro (2n = 78): célula de la piel tras mitosis = <strong>78</strong>; espermatozoide tras meiosis = <strong>39</strong>; cigoto tras fecundación = 39 + 39 = <strong>78</strong>.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'Una especie de planta tiene 2n = 24 cromosomas en sus hojas.', enunciado: '¿Cuántos cromosomas tendrá un grano de polen (gameto) y una célula de la raíz?', opciones: ['Polen: 12; raíz: 24.', 'Polen: 24; raíz: 12.', 'Ambos: 12.', 'Polen: 48; raíz: 24.'], correcta: 'A', explicacion: 'Gametos son n = 12 (meiosis); células somáticas son 2n = 24 (mitosis).', distractores: { B: 'Invierte ambos.', C: 'La raíz es diploide.', D: 'La meiosis reduce a la mitad.' } },
            { nivel: 5, competencia: 'explicacion', contexto: 'Al analizar 4 espermatozoides producidos por la misma célula germinal, ninguno es genéticamente idéntico al otro.', enunciado: '¿Qué evento de la meiosis explica esta diversidad?', opciones: ['El entrecruzamiento (crossing-over) entre cromosomas homólogos y su segregación independiente.', 'La mitosis normal.', 'La falta de fase S.', 'La ausencia de ADN.'], correcta: 'A', explicacion: 'El crossing-over recombina alelos maternos y paternos en Profase I.', distractores: { B: 'La mitosis produce clones.', C: 'Siempre hay fase S antes de meiosis.', D: 'Cada gameto lleva ADN haploide.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Si durante la meiosis ocurre una no disyunción de un par cromosómico en un ser humano (2n = 46), un gameto recibe 24 cromosomas y se fecunda con uno normal (23).', enunciado: '¿Cuántos cromosomas tendrá el cigoto resultante?', opciones: ['47 cromosomas (trisomía).', '46 cromosomas normales.', '23 cromosomas.', '92 cromosomas.'], correcta: 'A', explicacion: '24 + 23 = 47 cromosomas (una copia extra en un par = trisomía).', distractores: { B: 'Sería 23 + 23.', C: 'Sería un gameto sin fecundar.', D: 'Sería tetraploide.' } }
        ]
    };

    const fase2 = {
        titulo: 'DiviCell: Cromosomas en Acción (Mitosis vs. Meiosis)',
        descripcion: 'Elige Mitosis o Meiosis, configura el número diploide (2n), activa Crossing-Over o No Disyunción y visualiza la curva de cantidad de ADN (C) en vivo.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b4-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(192,132,252,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <select id="b4-proc" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="mitosis">Mitosis (2n → 2 células 2n)</option>
                                <option value="meiosis">Meiosis (2n → 4 gametos n)</option>
                            </select>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Número Diploide (2n)</span><strong id="b4-2n-v" style="color:#00f2fe;">2n = 6</strong></div>
                                <input type="range" id="b4-2n" min="4" max="12" step="2" value="6" style="width:100%; accent-color:#00f2fe;">
                            </div>
                            <label style="font-size:0.84rem; display:flex; align-items:center; gap:8px; cursor:pointer;"><input type="checkbox" id="b4-cross" checked style="accent-color:#2ecc71;"> Activar Crossing-Over (Meiosis)</label>
                            <label style="font-size:0.84rem; display:flex; align-items:center; gap:8px; cursor:pointer;"><input type="checkbox" id="b4-nodis" style="accent-color:#ef4444;"> Simular Error de No Disyunción</label>
                            <div id="b4-info" style="background:rgba(0,0,0,0.45); border:1px solid rgba(192,132,252,0.3); border-radius:10px; padding:12px; font-size:0.83rem;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <div id="b4-svg" style="background:#060c14; border-radius:12px; padding:10px; margin-bottom:12px;"></div>
                            <canvas id="b4-chart" height="130"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b4-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO INFINITO DE CICLO CELULAR</strong>
                        <span id="b4-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b4-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #c084fc; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b4-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b4-rfb" class="ps-feedback-box"></div>
                    <button id="b4-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Reto</button>
                </div>
            `;

            const selP = document.getElementById('b4-proc');
            const rngN = document.getElementById('b4-2n');
            const chkC = document.getElementById('b4-cross');
            const chkND = document.getElementById('b4-nodis');
            let chart = null;

            function renderLibre() {
                const proc = selP.value, n2 = Number(rngN.value), n = n2 / 2;
                const cross = chkC.checked, nd = chkND.checked;
                document.getElementById('b4-2n-v').textContent = `2n = ${n2}`;

                let hijas = [];
                if (proc === 'mitosis') {
                    hijas = nd ? [n2 + 1, n2 - 1] : [n2, n2];
                } else {
                    hijas = nd ? [n + 1, n + 1, n - 1, n - 1] : [n, n, n, n];
                }
                document.getElementById('b4-info').innerHTML = `
                    Proceso: <strong style="color:${proc === 'mitosis' ? '#2ecc71' : '#c084fc'};">${proc.toUpperCase()}</strong><br>
                    Células hijas: <strong>${hijas.length}</strong> (${hijas.map(x => `${x} crom.`).join(', ')})<br>
                    Variabilidad: <strong>${proc === 'meiosis' && cross ? 'Alta (recombinación genética)' : (proc === 'meiosis' ? 'Moderada' : 'Nula (clones idénticos)')}</strong>
                    ${nd ? '<div style="color:#fca5a5; margin-top:4px;">⚠ Aneuploidía detectada por no disyunción</div>' : ''}
                `;

                const cols = proc === 'mitosis' ? '#2ecc71' : '#c084fc';
                document.getElementById('b4-svg').innerHTML = `
                    <svg viewBox="0 0 560 140" style="width:100%; max-height:145px; display:block; margin:auto;">
                        <circle cx="80" cy="70" r="36" fill="#1e293b" stroke="${cols}" stroke-width="3"/>
                        <text x="80" y="68" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">Madre</text>
                        <text x="80" y="84" text-anchor="middle" fill="${cols}" font-size="11" font-weight="700">2n = ${n2}</text>
                        <line x1="120" y1="70" x2="210" y2="70" stroke="#94a3b8" stroke-width="3"/>
                        <text x="165" y="58" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">Fase S (4C)</text>
                        ${hijas.map((c, idx) => {
                            const x = proc === 'mitosis' ? (320 + idx * 140) : (265 + idx * 80);
                            const err = proc === 'mitosis' ? (c !== n2) : (c !== n);
                            return `<circle cx="${x}" cy="70" r="28" fill="${err ? '#7f1d1d' : '#0f291e'}" stroke="${err ? '#ef4444' : cols}" stroke-width="2.5"/>
                                    <text x="${x}" y="68" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">Hija ${idx + 1}</text>
                                    <text x="${x}" y="83" text-anchor="middle" fill="${err ? '#fca5a5' : '#86efac'}" font-size="10">${c} crom.</text>`;
                        }).join('')}
                    </svg>
                `;

                const labels = proc === 'mitosis' ? ['G1', 'S', 'G2', 'Profase', 'Metafase', 'Fin Mitosis'] : ['G1', 'S', 'G2', 'Meiosis I', 'Meiosis II (Gametos)'];
                const data = proc === 'mitosis' ? [2, 4, 4, 4, 4, 2] : [2, 4, 4, 2, 1];
                const ctx = document.getElementById('b4-chart');
                if (chart) chart.destroy();
                if (typeof Chart !== 'undefined') {
                    chart = new Chart(ctx, {
                        type: 'line',
                        data: { labels, datasets: [{ label: 'Cantidad relativa de ADN (C)', data, borderColor: cols, backgroundColor: 'rgba(192,132,252,0.15)', fill: true, stepped: false, tension: 0.2 }] },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 5 } } }
                    });
                }
            }

            let aciertos = 0;
            function nuevoReto() {
                const n2 = [16, 20, 38, 46, 64, 78][Math.floor(Math.random() * 6)];
                const esGameto = Math.random() < 0.5;
                const okVal = esGameto ? n2 / 2 : n2;
                document.getElementById('b4-rq').innerHTML = `Una especie mamífera tiene <strong>2n = ${n2}</strong> cromosomas. ¿Cuántos cromosomas tendrá ${esGameto ? 'un <strong>gameto (óvulo/espermatozoide)</strong> tras la meiosis' : 'una <strong>célula muscular</strong> tras la mitosis'}?`;
                document.getElementById('b4-rfb').className = 'ps-feedback-box';
                const opciones = Array.from(new Set([okVal, n2 / 2, n2, n2 * 2, n2 / 4])).filter(x => Number.isInteger(x) && x > 0).sort((a, b) => a - b);
                const box = document.getElementById('b4-ropts');
                box.innerHTML = opciones.map(v => `<button class="ps-phase-btn" data-v="${v}">${v} cromosomas</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = Number(b.dataset.v) === okVal;
                        if (ok) aciertos++;
                        document.getElementById('b4-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b4-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = ok ? `<strong>✔ ¡Exacto!</strong> ${esGameto ? 'La meiosis reduce 2n a n.' : 'La mitosis conserva 2n idéntico.'}` : `<strong>✘ Era ${okVal}.</strong> ${esGameto ? `Meiosis divide ${n2} ÷ 2 = ${n2 / 2}.` : `Mitosis conserva 2n = ${n2}.`}`;
                    };
                });
            }

            [selP, rngN, chkC, chkND].forEach(el => el.oninput = renderLibre);
            document.getElementById('b4-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b4-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b4-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Antes de iniciar mitosis o meiosis, la célula debe duplicar exactamente todo su ADN.', enunciado: '¿En qué etapa de la interfase ocurre esta replicación del ADN?', opciones: ['Fase S (Síntesis).', 'Fase G1.', 'Citocinesis.', 'Telofase.'], correcta: 'A', explicacion: 'Durante la fase S la cantidad de ADN pasa de 2C a 4C.' },
        { nivel: 2, competencia: 'uso', contexto: 'Un niño sufre una fractura en el brazo y semanas después el hueso se regenera con nuevas células óseas.', enunciado: '¿Qué tipo de división celular permitió la reparación del hueso?', opciones: ['Mitosis.', 'Meiosis.', 'Fisión nuclear.', 'Fecundación.'], correcta: 'A', explicacion: 'El crecimiento y reparación tisular ocurren exclusivamente por mitosis.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'Se mide la cantidad de ADN en una célula durante su ciclo:', visualHtml: `<table class="ps-table"><thead><tr><th>Momento</th><th>t1</th><th>t2</th><th>t3</th><th>t4</th></tr></thead><tbody><tr><td>ADN (C)</td><td>2C</td><td>4C</td><td>2C</td><td>1C</td></tr></tbody></table>`, enunciado: '¿Qué proceso representa la tabla?', opciones: ['Meiosis completa (termina en células haploides 1C).', 'Mitosis.', 'Interfase sin división.', 'Duplicación infinita.'], correcta: 'A', explicacion: 'Dos reducciones consecutivas (4C→2C→1C) identifican a la meiosis.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'El cáncer se produce cuando ciertas células acumulan mutaciones en genes reguladores del ciclo celular (como p53).', enunciado: '¿Qué comportamiento caracteriza a estas células tumorales?', opciones: ['Ignoran los puntos de control y se dividen por mitosis de forma descontrolada.', 'Hacen meiosis en la piel.', 'Dejan de consumir glucosa.', 'Pierden su membrana plasmática.'], correcta: 'A', explicacion: 'La pérdida de regulación del ciclo celular dispara proliferación mitótica sin freno.' },
        { nivel: 5, competencia: 'explicacion', contexto: '¿Por qué es evolutivamente ventajoso que los organismos de reproducción sexual formen gametos por meiosis y no por mitosis?', opciones: ['Porque reduce el número cromosómico a n (evitando duplicarlo en cada generación) y recombina alelos generando variabilidad genética.', 'Porque la meiosis es más rápida que la mitosis.', 'Porque produce clones idénticos.', 'Porque evita toda mutación.'], correcta: 'A', explicacion: 'Sin meiosis los cromosomas se duplicarían cada generación y no habría crossing-over.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un fármaco vegetal (colchicina) impide el ensamblaje de los microtúbulos del huso mitótico.', enunciado: '¿En qué fase exacta quedarán detenidas las células tratadas con colchicina?', opciones: ['En metafase, porque los cromosomas condensados no pueden ser separados hacia los polos en anafase.', 'En fase G1.', 'Después de completar la citocinesis.', 'En la replicación del ARN.'], correcta: 'A', explicacion: 'Sin huso funcional, las cromátidas no se separan y la célula se detiene en metafase.' },
        { nivel: 7, competencia: 'uso', contexto: 'Una especie de mosca tiene 2n = 8 cromosomas.', enunciado: '¿Cuántas cromátidas hermanas habrá en total justo al finalizar la fase S (en G2)?', opciones: ['16 cromátidas (8 cromosomas duplicados con 2 cromátidas cada uno).', '4 cromátidas.', '8 cromátidas.', '32 cromátidas.'], correcta: 'A', explicacion: 'Cada uno de los 8 cromosomas se duplica formando 2 cromátidas = 16.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Un análisis genético detecta que un tumor pulmonar tiene una mutación somática en el gen EGFR.', enunciado: '¿Esta mutación se transmitirá a los hijos del paciente?', opciones: ['No, porque ocurrió en células somáticas del pulmón y no en sus gametos.', 'Sí, al 100% de sus hijos.', 'Sí, al 50% de sus hijos.', 'Solo a las hijas mujeres.'], correcta: 'A', explicacion: 'Solo mutaciones en la línea germinal (gametos) son heredables.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Durante la anafase I de la meiosis se separan cromosomas homólogos, mientras en la anafase de la mitosis se separan cromátidas hermanas.', enunciado: '¿Qué consecuencia tiene esta diferencia sobre el número cromosómico?', opciones: ['La Meiosis I es reduccional (pasa de 2n a n), mientras la Mitosis es ecuacional (conserva 2n).', 'Ambas reducen a la mitad.', 'La Mitosis reduce de 2n a n.', 'No hay ninguna diferencia.'], correcta: 'A', explicacion: 'Separar pares homólogos reduce la ploidía a la mitad en Meiosis I.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En un cariotipo se observan 45 cromosomas (solo un cromosoma sexual X, síndrome de Turner: 45, X).', enunciado: '¿Qué error meiótico explica el origen de esta condición?', opciones: ['No disyunción sexual: un gameto quedó sin cromosoma sexual (22 cromosomas) y fue fecundado por un gameto normal (23, X).', 'Fecundación por dos espermatozoides.', 'Mitosis normal del embrión.', 'Exceso de ribosomas.'], correcta: 'A', explicacion: '22 + 23 = 45 cromosomas (monosomía X por no disyunción).' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Una célula madre diploide entra en mitosis normal.', enunciado: '¿Cuántas células hijas se obtienen y cómo es su información genética?', opciones: ['2 células hijas diploides (2n) genéticamente idénticas.', '4 células haploides diferentes.', '2 células haploides.', '1 célula gigante sin ADN.'], correcta: 'A', explicacion: 'La mitosis genera 2 clones diploides.' },
        { nivel: 2, competencia: 'uso', contexto: 'Los ovarios y testículos humanos producen óvulos y espermatozoides.', enunciado: '¿Qué división celular ejecutan las células germinales en estos órganos?', opciones: ['Meiosis.', 'Mitosis únicamente.', 'Fisión binaria.', 'Gemación.'], correcta: 'A', explicacion: 'La gametogénesis ocurre por meiosis.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Las neuronas maduras del cerebro humano entran en fase G0 y prácticamente no se dividen.', enunciado: '¿Qué implicación clínica tiene esta característica tras una lesión medular severa?', opciones: ['La capacidad de regeneración del tejido nervioso es muy limitada en comparación con la piel o el hígado.', 'Se regeneran en 24 horas.', 'Se dividen por meiosis.', 'No consumen glucosa.'], correcta: 'A', explicacion: 'Al estar en G0, no reemplazan fácilmente neuronas destruidas por mitosis.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se comparan dos cultivos celulares: Cultivo 1 (normal) y Cultivo 2 (células cancerosas) en cajas de Petri:', visualHtml: `<table class="ps-table"><thead><tr><th>Cultivo</th><th>Al cubrir toda la superficie</th><th>Capas celulares</th></tr></thead><tbody><tr><td>1 (Normal)</td><td>Detiene su división</td><td>1 sola capa ordenada</td></tr><tr><td>2 (Tumoral)</td><td>Sigue dividiéndose sin parar</td><td>Múltiples capas amontonadas</td></tr></tbody></table>`, enunciado: '¿Qué propiedad perdieron las células del Cultivo 2?', opciones: ['La inhibición por contacto y los puntos de control del ciclo celular.', 'La capacidad de replicar ADN.', 'La membrana plasmática.', 'La respiración celular.'], correcta: 'A', explicacion: 'Las células normales frenan al tocarse; las tumorales ignoran esa señal.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Si ocurriera una falla que impidiera el entrecruzamiento (crossing-over) en Profase I, pero el resto de la meiosis siguiera normal.', enunciado: '¿Qué cambiaría en los gametos producidos?', opciones: ['Disminuiría la variabilidad genética, aunque seguirían siendo haploides (n).', 'Todos los gametos serían diploides (2n).', 'Dejarían de tener cromosomas.', 'Se convertirían en mitosis.'], correcta: 'A', explicacion: 'Aún habría segregación independiente, pero sin recombinación intrachromosómica.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Una célula con 2n = 14 completa la fase S y entra en Mitosis. Antes de la citocinesis (en anafase tardía), ¿cuántos cromosomas individuales hay temporalmente dentro de esa única célula?', enunciado: 'Calcula el total momentáneo:', opciones: ['28 cromosomas (14 migrando hacia cada polo).', '7 cromosomas.', '14 cromosomas.', '56 cromosomas.'], correcta: 'A', explicacion: 'Al separarse las cromátidas hermanas en anafase, cada una pasa a ser un cromosoma independiente (14 + 14 = 28).' },
        { nivel: 7, competencia: 'indagacion', contexto: 'En una especie de planta, la cantidad de ADN en un grano de polen (n) es 1,5 picogramos (pg).', enunciado: '¿Cuántos picogramos de ADN tendrá una célula de la hoja en fase G2 (justo después de replicar su ADN)?', opciones: ['6,0 pg (2n en G1 = 3,0 pg; tras fase S en G2 = 6,0 pg).', '1,5 pg.', '3,0 pg.', '0,75 pg.'], correcta: 'A', explicacion: 'n = 1,5 → 2n(G1) = 3,0 → 4C(G2) = 6,0 pg.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'La quimioterapia ataca células que se dividen muy rápido (tumores), pero suele causar caída del cabello como efecto secundario.', enunciado: '¿Por qué afecta también al cabello?', opciones: ['Porque las células de los folículos pilosos también tienen una alta tasa natural de división mitótica.', 'Porque el cabello hace meiosis.', 'Porque la quimioterapia solo ataca proteínas muertas.', 'Porque el cabello no tiene ADN.'], correcta: 'A', explicacion: 'Los citostáticos afectan tejidos sanos de rápida proliferación (cabello, mucosa intestinal, médula).' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un investigador detecta que en la población de un insecto las hembras se reproducen por partenogénesis mitótica (sin machos, produciendo clones).', enunciado: '¿Qué vulnerabilidad evolutiva tendrá esta población ante un cambio ambiental brusco o un nuevo parásito?', opciones: ['Muy baja variabilidad genética: si el parásito mata a un clon, podría diezmar a casi toda la población.', 'Inmunidad garantizada.', 'Alta recombinación genética.', 'Evolución instantánea.'], correcta: 'A', explicacion: 'La reproducción asexual mitótica sacrifica variabilidad genética frente a patógenos.' },
        { nivel: 10, competencia: 'uso', contexto: 'Al comparar la citocinesis en una célula animal y una célula vegetal:', enunciado: '¿Por qué la célula vegetal forma una placa celular en el centro en lugar de estrangularse con un anillo contráctil?', opciones: ['Porque su pared celular rígida de celulosa impide el estrangulamiento externo.', 'Porque las plantas no tienen membrana.', 'Porque no tienen ADN.', 'Porque la placa celular es un cloroplasto.'], correcta: 'A', explicacion: 'Las vesículas del Golgi construyen la nueva pared desde el centro (fragmoplasto/placa celular).' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 4, { fase1, fase2, fase3, fase4 });
})();

