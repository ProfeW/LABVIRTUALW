/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 07:
   GENÉTICA MENDELIANA Y HERENCIA NO MENDELIANA
   - Simulador Bio-Cyber-Lab: "PunnettLab: Simulador de Cruces"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Genotipo vs. Fenotipo', '1ª, 2ª y 3ª Ley de Mendel', 'Cuadros de Punnett y Cruce Prueba', 'Dominancia Incompleta (1:2:1)', 'Codominancia y Grupos ABO'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-table-cells"></i> 1. Leyes de Mendel y Herencia No Mendeliana</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-dna" style="color:#2ecc71;"></i> Herencia Mendeliana</h4>
                    <p><strong>AA × aa → 100% Aa</strong> (1ª Ley).<br><strong>Aa × Aa → 1 AA : 2 Aa : 1 aa</strong> (fenotipo <strong>3 : 1</strong>, 2ª Ley).<br><strong>AaBb × AaBb → 9:3:3:1</strong> (3ª Ley).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f472b6;">
                    <h4><i class="fa-solid fa-palette" style="color:#f472b6;"></i> Dominancia Incompleta</h4>
                    <p>El heterocigoto exhibe un rasgo <strong>intermedio</strong> (ej. flor roja RR × blanca BB → 100% rosada RB; RB × RB → 1 roja : 2 rosadas : 1 blanca).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#ef4444;">
                    <h4><i class="fa-solid fa-droplet" style="color:#ef4444;"></i> Codominancia (Grupos ABO)</h4>
                    <p>I<sup>A</sup> e I<sup>B</sup> son codominantes entre sí y dominantes sobre <em>i</em>: sangre <strong>AB</strong> (I<sup>A</sup>I<sup>B</sup>) expresa ambos antígenos a la vez; sangre <strong>O</strong> es homocigota recesiva (<em>ii</em>).</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Cruce prueba (deducir un genotipo desconocido)', contenidoHtml: '<p>Si una planta dominante (A?) se cruza con una recesiva (aa) y nace al menos un hijo recesivo (aa), entonces la planta dominante era necesariamente <strong>heterocigota (Aa)</strong>.</p>' },
            { titulo: 'Compatibilidad y herencia ABO', contenidoHtml: '<p>Padres I<sup>A</sup>i × I<sup>B</sup>i pueden tener hijos de los <strong>4 grupos sanguíneos</strong> (25% AB, 25% A, 25% B, 25% O).</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'Al cruzar dos ratones negros se obtienen 9 crías negras y 3 crías blancas (proporción 3:1).', enunciado: '¿Cuál es el genotipo de los padres?', opciones: ['Ambos heterocigotos (Aa × Aa).', 'Ambos homocigotos dominantes (AA × AA).', 'AA × aa.', 'aa × aa.'], correcta: 'A', explicacion: 'Solo Aa × Aa produce proporción fenotípica 3:1.', distractores: { B: 'Daría 100% negras.', C: 'Daría 100% negras.', D: 'Daría 100% blancas.' } },
            { nivel: 5, competencia: 'indagacion', contexto: 'Un cruce de flores produce 50% flores rosadas y 50% flores blancas (dominancia incompleta: RR roja, RB rosada, BB blanca).', enunciado: '¿Cuáles eran los genotipos de las plantas parentales?', opciones: ['Rosada (RB) × Blanca (BB).', 'Roja (RR) × Blanca (BB).', 'Rosada (RB) × Rosada (RB).', 'Roja (RR) × Roja (RR).'], correcta: 'A', explicacion: 'RB × BB produce 50% RB (rosada) y 50% BB (blanca).', distractores: { B: 'Daría 100% rosadas.', C: 'Daría 25% rojas, 50% rosadas, 25% blancas.', D: 'Daría 100% rojas.' } },
            { nivel: 8, competencia: 'explicacion', contexto: 'Un padre tipo AB (IᴬIᴮ) y una madre tipo O (ii) esperan un bebé.', enunciado: '¿Qué grupos sanguíneos son biológicamente posibles para el bebé?', opciones: ['50% tipo A (Iᴬi) y 50% tipo B (Iᴮi); es imposible que sea AB u O.', '100% tipo AB.', '100% tipo O.', '25% de cada grupo.'], correcta: 'A', explicacion: 'El padre solo dona Iᴬ o Iᴮ y la madre siempre dona i → solo Iᴬi (A) o Iᴮi (B).', distractores: { B: 'No puede heredar Iᴬ e Iᴮ juntos.', C: 'No puede recibir i del padre.', D: 'Solo hay 2 resultados posibles.' } }
        ]
    };

    const fase2 = {
        titulo: 'PunnettLab: Simulador Interactivo de Cruces (Mendel, Incompleta y ABO)',
        descripcion: 'Configura los genotipos paterno y materno, visualiza el cuadro de Punnett coloreado, simula 100 descendientes con Chart.js o deduce padres incógnitos en el Reto Infinito.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b7-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <select id="b7-modo" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="mendel">Herencia Mendeliana (A / a)</option>
                                <option value="incomp">Dominancia Incompleta (R / B)</option>
                                <option value="abo">Grupos Sanguíneos ABO (Iᴬ, Iᴮ, i)</option>
                            </select>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                                <div><label style="font-size:0.75rem; color:#38bdf8;">Progenitor 1</label><select id="b7-p1" style="width:100%; padding:7px; border-radius:6px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);"></select></div>
                                <div><label style="font-size:0.75rem; color:#f472b6;">Progenitor 2</label><select id="b7-p2" style="width:100%; padding:7px; border-radius:6px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);"></select></div>
                            </div>
                            <button id="b7-sim100" class="ps-btn-primary" style="justify-content:center;"><i class="fa-solid fa-dice"></i> Simular 100 Descendientes</button>
                            <div id="b7-resumen" style="font-size:0.83rem; background:rgba(0,0,0,0.45); padding:12px; border-radius:10px; border:1px solid rgba(46,204,113,0.25);"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <div id="b7-grid" style="margin-bottom:14px;"></div>
                            <canvas id="b7-chart" height="125"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b7-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO: DEDUCE LOS GENOTIPOS PARENTALES</strong>
                        <span id="b7-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b7-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #2ecc71; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b7-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b7-rfb" class="ps-feedback-box"></div>
                    <button id="b7-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Cruce Misterioso</button>
                </div>
            `;

            const selM = document.getElementById('b7-modo');
            const sel1 = document.getElementById('b7-p1');
            const sel2 = document.getElementById('b7-p2');
            let chart = null;

            const OPTS = {
                mendel: [['A', 'A'], ['A', 'a'], ['a', 'a']],
                incomp: [['R', 'R'], ['R', 'B'], ['B', 'B']],
                abo: [['A', 'A'], ['A', 'i'], ['B', 'B'], ['B', 'i'], ['A', 'B'], ['i', 'i']]
            };

            function fenotipo(modo, g1, g2) {
                const pair = [g1, g2].sort().join('');
                if (modo === 'mendel') return pair.includes('A') ? 'Dominante (Verde)' : 'Recesivo (Amarillo)';
                if (modo === 'incomp') return pair === 'RR' ? 'Roja' : (pair === 'BB' ? 'Blanca' : 'Rosada');
                if (pair === 'AB') return 'Tipo AB';
                if (pair.includes('A')) return 'Tipo A';
                if (pair.includes('B')) return 'Tipo B';
                return 'Tipo O';
            }

            function poblar() {
                const m = selM.value;
                const html = OPTS[m].map((g, i) => `<option value="${i}">${g.join('')}</option>`).join('');
                sel1.innerHTML = html; sel2.innerHTML = html;
                sel1.value = '1'; sel2.value = '1';
                renderLibre(false);
            }

            function renderLibre(simular) {
                const m = selM.value;
                const g1 = OPTS[m][Number(sel1.value)] || OPTS[m][0];
                const g2 = OPTS[m][Number(sel2.value)] || OPTS[m][0];
                const celdas = [];
                const conteoTeo = {};
                g1.forEach(a => g2.forEach(b => {
                    const fen = fenotipo(m, a, b);
                    celdas.push({ gen: a + b, fen });
                    conteoTeo[fen] = (conteoTeo[fen] || 0) + 25;
                }));

                document.getElementById('b7-grid').innerHTML = `
                    <table class="ps-table" style="text-align:center;">
                        <thead><tr><th>Gametos</th><th>${g2[0]}</th><th>${g2[1]}</th></tr></thead>
                        <tbody>
                            <tr><td><strong>${g1[0]}</strong></td><td><strong>${celdas[0].gen}</strong><br><small style="color:#2ecc71;">${celdas[0].fen}</small></td><td><strong>${celdas[1].gen}</strong><br><small style="color:#2ecc71;">${celdas[1].fen}</small></td></tr>
                            <tr><td><strong>${g1[1]}</strong></td><td><strong>${celdas[2].gen}</strong><br><small style="color:#2ecc71;">${celdas[2].fen}</small></td><td><strong>${celdas[3].gen}</strong><br><small style="color:#2ecc71;">${celdas[3].fen}</small></td></tr>
                        </tbody>
                    </table>
                `;

                const labels = Object.keys(conteoTeo);
                const teoVals = labels.map(k => conteoTeo[k]);
                let simVals = null;
                if (simular) {
                    const s = {}; labels.forEach(k => s[k] = 0);
                    for (let i = 0; i < 100; i++) {
                        const pick = celdas[Math.floor(Math.random() * 4)].fen;
                        s[pick]++;
                    }
                    simVals = labels.map(k => s[k]);
                }

                document.getElementById('b7-resumen').innerHTML = `<strong>Proporción Teórica:</strong><br>` + labels.map((k, i) => `• ${k}: <strong>${teoVals[i]}%</strong>${simVals ? ` (Simulado: ${simVals[i]}/100)` : ''}`).join('<br>');

                const ctx = document.getElementById('b7-chart');
                if (chart) chart.destroy();
                if (typeof Chart !== 'undefined') {
                    const ds = [{ label: 'Teórico (%)', data: teoVals, backgroundColor: '#2ecc71' }];
                    if (simVals) ds.push({ label: 'Muestra 100 hijos', data: simVals, backgroundColor: '#38bdf8' });
                    chart = new Chart(ctx, {
                        type: 'bar',
                        data: { labels, datasets: ds },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 100 } } }
                    });
                }
            }

            const retos = [
                { q: 'En arvejas (A dominante, a recesivo), un cruce produce 50% dominantes y 50% recesivos. ¿Cuáles son los genotipos de los padres?', ok: 'Aa × aa', opts: ['AA × aa', 'Aa × Aa', 'Aa × aa', 'AA × Aa'], exp: 'Un cruce prueba Aa × aa da exactamente 50% Aa y 50% aa.' },
                { q: 'En dominancia incompleta (RR roja, RB rosada, BB blanca), nacen 25% rojas, 50% rosadas y 25% blancas. ¿Cuáles son los padres?', ok: 'RB × RB', opts: ['RR × BB', 'RB × RB', 'RB × BB', 'RR × RB'], exp: 'RB × RB da proporción 1:2:1 (25% RR, 50% RB, 25% BB).' },
                { q: 'Una pareja tiene hijos 50% sangre tipo A y 50% sangre tipo B (ninguno O ni AB). ¿Qué cruce parental explica esto?', ok: 'AB × OO (IᴬIᴮ × ii)', opts: ['AB × OO (IᴬIᴮ × ii)', 'AA × BB', 'OO × OO', 'AB × AB'], exp: 'IᴬIᴮ × ii solo produce Iᴬi (A) e Iᴮi (B) en proporción 50:50.' }
            ];
            let aciertos = 0, rAct = null;
            function nuevoReto() {
                rAct = retos[Math.floor(Math.random() * retos.length)];
                document.getElementById('b7-rq').textContent = rAct.q;
                document.getElementById('b7-rfb').className = 'ps-feedback-box';
                const box = document.getElementById('b7-ropts');
                box.innerHTML = rAct.opts.map(o => `<button class="ps-phase-btn" data-o="${o}">${o}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.o === rAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b7-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b7-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : `✘ Era ${rAct.ok}.`}</strong> ${rAct.exp}`;
                    };
                });
            }

            selM.onchange = poblar;
            sel1.onchange = () => renderLibre(false);
            sel2.onchange = () => renderLibre(false);
            document.getElementById('b7-sim100').onclick = () => renderLibre(true);
            document.getElementById('b7-rnext').onclick = nuevoReto;
            poblar();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b7-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b7-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'En una especie de planta, el alelo T (tallo alto) domina sobre t (tallo bajo).', enunciado: '¿Cuál es el fenotipo de una planta con genotipo Tt?', opciones: ['Tallo alto (heterocigota).', 'Tallo bajo.', 'Tallo mediano.', 'Sin tallo.'], correcta: 'A', explicacion: 'En dominancia completa, el alelo dominante T se expresa en Tt.' },
        { nivel: 2, competencia: 'uso', contexto: 'Al cruzar dos líneas puras (AA × aa) según la 1ª Ley de Mendel:', enunciado: '¿Qué porcentaje de la generación F1 será heterocigota (Aa)?', opciones: ['100%.', '50%.', '25%.', '0%.'], correcta: 'A', explicacion: 'Todos reciben A de un padre y a del otro → 100% Aa.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'En un cruce de cobayos se obtiene la siguiente tabla de crías:', visualHtml: `<table class="ps-table"><thead><tr><th>Fenotipo</th><th>Pelo negro</th><th>Pelo blanco</th></tr></thead><tbody><tr><td>Cantidad</td><td>48</td><td>52</td></tr></tbody></table>`, enunciado: '¿Qué cruce parental explica esta proporción ~1:1?', opciones: ['Heterocigoto (Nn) × Homocigoto recesivo (nn).', 'NN × NN.', 'Nn × Nn.', 'nn × nn.'], correcta: 'A', explicacion: 'Nn × nn da 50% Nn y 50% nn.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'En ganado Shorthorn, cruzar toro rojo (RR) con vaca blanca (BB) produce terneros "ruanos" (RB) con pelos rojos y blancos mezclados por separado.', enunciado: '¿Qué tipo de herencia se manifiesta?', opciones: ['Codominancia, porque ambos colores se expresan plenamente a la vez.', 'Dominancia completa.', 'Herencia recesiva simple.', 'Mutación cromosómica.'], correcta: 'A', explicacion: 'Coexistencia simultánea de ambos fenotipos = codominancia.' },
        { nivel: 5, competencia: 'uso', contexto: 'Dos padres con sangre tipo A (ambos heterocigotos Iᴬi) tienen un hijo.', enunciado: '¿Cuál es la probabilidad de que el hijo sea sangre tipo O (ii)?', opciones: ['25%.', '0%.', '50%.', '75%.'], correcta: 'A', explicacion: 'Iᴬi × Iᴬi → 25% IᴬIᴬ, 50% Iᴬi, 25% ii (tipo O).' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un agricultor tiene una planta de flor púrpura (P?) y quiere saber si es pura (PP) o heterocigota (Pp).', enunciado: '¿Con qué planta debe cruzarla (cruce de prueba) para averiguarlo?', opciones: ['Con una planta de flor blanca homocigota recesiva (pp).', 'Con otra planta PP.', 'Con cualquier planta alta.', 'No es posible averiguarlo mediante cruces.'], correcta: 'A', explicacion: 'Si al cruzar con pp aparece alguna flor blanca, era Pp; si todas son púrpuras, es PP.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'Dos hermanos con exactamente los mismos padres (Iᴬi × Iᴮi) tienen sangre tipo AB y tipo O respectivamente.', enunciado: '¿Por qué es biológicamente normal esta diferencia?', opciones: ['Por la segregación independiente de los alelos parentales al formarse los gametos (2ª Ley de Mendel).', 'Porque uno fue clonado.', 'Porque el tipo O es dominante sobre AB.', 'Porque el ADN cambia después de nacer.'], correcta: 'A', explicacion: 'Uno heredó Iᴬ + Iᴮ y el otro heredó i + i.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Se cruzan dos plantas dihíbridas AaBb × AaBb con genes independientes.', visualHtml: `<table class="ps-table"><thead><tr><th>Fenotipo</th><th>A_B_</th><th>A_bb</th><th>aaB_</th><th>aabb</th></tr></thead><tbody><tr><td>Proporción esperada</td><td>9/16</td><td>3/16</td><td>3/16</td><td>1/16</td></tr></tbody></table>`, enunciado: 'Si nacen 160 semillas, ¿cuántas se esperan con ambos rasgos recesivos (aabb)?', opciones: ['10 semillas (1/16 de 160).', '90 semillas.', '30 semillas.', '40 semillas.'], correcta: 'A', explicacion: '160 ÷ 16 = 10 semillas dobles recesivas.' },
        { nivel: 9, competencia: 'uso', contexto: 'En una familia donde el padre es sangre AB y la madre es sangre AB:', enunciado: '¿Cuál grupo sanguíneo es IMPOSIBLE que tengan sus hijos biológicos?', opciones: ['Grupo O (ii), porque ninguno de los padres porta el alelo recesivo i.', 'Grupo A.', 'Grupo B.', 'Grupo AB.'], correcta: 'A', explicacion: 'IᴬIᴮ × IᴬIᴮ solo genera IᴬIᴬ (A), IᴬIᴮ (AB) e IᴮIᴮ (B).' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Al cruzar dos plantas de flores rosadas (RB × RB) se siembran 400 semillas y nacen 98 rojas, 204 rosadas y 98 blancas.', enunciado: '¿Por qué los números no son exactamente 100, 200 y 100?', opciones: ['Porque la fecundación es un proceso probabilístico y en muestras finitas existen pequeñas fluctuaciones aleatorias alrededor de la razón teórica 1:2:1.', 'Porque las leyes de Mendel no funcionan.', 'Porque hubo contaminación genética.', 'Porque faltó agua.'], correcta: 'A', explicacion: 'La genética predice probabilidades esperadas; en muestras reales hay ligera variación estadística.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El conjunto de alelos que posee un organismo (ej. Aa) se denomina:', enunciado: 'Selecciona el término correcto:', opciones: ['Genotipo.', 'Fenotipo.', 'Cariotipo.', 'Cladograma.'], correcta: 'A', explicacion: 'Genotipo = constitución genética; fenotipo = rasgo observable.' },
        { nivel: 2, competencia: 'uso', contexto: 'Al cruzar una planta homocigota dominante (BB) con una heterocigota (Bb):', enunciado: '¿Qué porcentaje de descendencia mostrará el fenotipo recesivo (bb)?', opciones: ['0% (50% BB y 50% Bb, todos dominantes).', '25%.', '50%.', '100%.'], correcta: 'A', explicacion: 'El progenitor BB siempre aporta un alelo dominante B.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'El albinismo humano es un rasgo autosómico recesivo (aa). Dos padres con pigmentación normal tienen un hijo albino.', enunciado: '¿Cómo es posible esto?', opciones: ['Ambos padres son portadores heterocigotos (Aa) y cada uno transmitió el alelo recesivo a.', 'El albinismo es dominante.', 'Solo la madre portaba el alelo.', 'Es causado por falta de sol.'], correcta: 'A', explicacion: 'Aa × Aa tiene 25% de probabilidad de producir aa.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En una especie de gallinas andaluzas (dominancia incompleta): NN = negra, NB = azulada, BB = blanca. Se cruza una negra con una azulada.', visualHtml: `<table class="ps-table"><thead><tr><th>Gametos</th><th>N</th><th>B</th></tr></thead><tbody><tr><td><strong>N</strong></td><td>NN</td><td>NB</td></tr><tr><td><strong>N</strong></td><td>NN</td><td>NB</td></tr></tbody></table>`, enunciado: '¿Qué porcentajes fenotípicos se esperan?', opciones: ['50% negras y 50% azuladas (0% blancas).', '100% azuladas.', '25% negras, 50% azuladas, 25% blancas.', '100% blancas.'], correcta: 'A', explicacion: 'NN × NB produce únicamente NN y NB en partes iguales.' },
        { nivel: 5, competencia: 'uso', contexto: 'Una madre es sangre tipo O (ii) y su hijo es sangre tipo B.', enunciado: '¿Cuál debe ser el genotipo exacto del hijo?', opciones: ['Heterocigoto Iᴮi (recibió i de la madre e Iᴮ del padre).', 'Homocigoto IᴮIᴮ.', 'IᴬIᴮ.', 'ii.'], correcta: 'A', explicacion: 'La madre ii obligatoriamente entrega un alelo i.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Al cruzar dos plantas de semilla lisa amarilla se obtienen 300 lisas amarillas y 100 rugosas amarillas (ninguna verde).', enunciado: '¿Qué se deduce sobre el gen del color amarillo en los padres?', opciones: ['Al menos uno de los padres es homocigoto dominante para el color amarillo, mientras ambos son heterocigotos para la textura.', 'Ambos son recesivos para color.', 'Ninguno tiene alelo liso.', 'Ambos son dihíbridos AaBb.'], correcta: 'A', explicacion: 'Textura da 3:1 (Aa×Aa), color da 100% amarillo (al menos uno BB).' },
        { nivel: 7, competencia: 'explicacion', contexto: 'Los grupos sanguíneos ABO presentan tres alelos posibles en la población (Iᴬ, Iᴮ, i).', enunciado: '¿Cuántos de esos alelos puede portar como máximo un individuo diploide normal?', opciones: ['Exactamente 2 alelos (uno en cada cromosoma homólogo del par).', 'Los 3 alelos simultáneamente.', 'Solo 1 alelo.', '6 alelos.'], correcta: 'A', explicacion: 'Aunque existan alelos múltiples en la población, cada individuo diploide solo tiene 2 copias por gen.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'En un cruce AaBb × aabb, el porcentaje esperado de descendientes heterocigotos para ambos genes (AaBb) es:', enunciado: 'Calcula la probabilidad:', opciones: ['25% (1/4).', '50%.', '75%.', '6,25%.'], correcta: 'A', explicacion: 'AaBb produce 4 gametos (AB, Ab, aB, ab); solo AB con ab forma AaBb = 1/4.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Si dos genes A y B están ubicados muy cerca en el mismo cromosoma (genes ligados), al cruzar AaBb × aabb NO se obtiene 1:1:1:1 sino mayoría de combinaciones parentales.', enunciado: '¿Qué ley de Mendel tiene su excepción en los genes fuertemente ligados?', opciones: ['La 3ª Ley (distribución independiente).', 'La 1ª Ley.', 'La teoría celular.', 'La ósmosis.'], correcta: 'A', explicacion: 'La 3ª Ley aplica plenamente cuando los genes están en cromosomas diferentes o muy distantes.' },
        { nivel: 10, competencia: 'uso', contexto: 'En una familia: madre tipo A, padre tipo B, primer hijo tipo O.', enunciado: '¿Cuál es la probabilidad de que su SEGUNDO hijo sea sangre tipo AB?', opciones: ['25% (ya que el primer hijo tipo O prueba que ambos padres son heterocigotos Iᴬi × Iᴮi).', '0%.', '50%.', '100%.'], correcta: 'A', explicacion: 'Iᴬi × Iᴮi da 25% AB en cada embarazo independiente.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 7, { fase1, fase2, fase3, fase4 });
})();

