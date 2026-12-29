/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 02:
   MEMBRANA PLASMÁTICA Y TRANSPORTE CELULAR
   - Simulador Bio-Cyber-Lab: "OsmoLab: Dinámica de Membrana"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Bicapa Fosfolipídica (Mosaico Fluido)', 'Transporte Pasivo (Difusión y Ósmosis)', 'Medios Hipotónico, Isotónico e Hipertónico', 'Transporte Activo (Bomba Na⁺/K⁺ con ATP)', 'Endocitosis y Exocitosis'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-layer-group"></i> 1. Permeabilidad Selectiva y Transporte</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-water" style="color:#38bdf8;"></i> Transporte Pasivo (0 ATP)</h4>
                    <p>A favor del gradiente (mayor → menor concentración): <strong>difusión simple</strong> (O<sub>2</sub>, CO<sub>2</sub>), <strong>difusión facilitada</strong> (proteínas canal) y <strong>ósmosis</strong> (agua hacia donde hay más soluto).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-droplet" style="color:#2ecc71;"></i> Tonicidad Celular</h4>
                    <p><strong>Hipotónico:</strong> entra agua → lisis (animal) / turgencia (vegetal).<br><strong>Isotónico:</strong> equilibrio.<br><strong>Hipertónico:</strong> sale agua → crenación (animal) / plasmólisis (vegetal).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-bolt" style="color:#f59e0b;"></i> Transporte Activo (Con ATP)</h4>
                    <p>En contra del gradiente (menor → mayor concentración) gastando <strong>ATP</strong> (ej. Bomba Na<sup>+</sup>/K<sup>+</sup>). Endocitosis y exocitosis mueven partículas grandes en vesículas.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Tiras de papa en agua destilada vs. salmuera', contenidoHtml: '<p>En agua destilada (0% sal, hipotónica) entra agua por ósmosis y la papa gana masa y firmeza. En sal al 10% (hipertónica) sale agua y la papa pierde masa y se ablanda.</p>' },
            { titulo: '¿Qué ocurre si se bloquea el ATP en una célula?', contenidoHtml: '<p>La difusión y la ósmosis siguen funcionando normalmente (pasivos), pero la bomba Na<sup>+</sup>/K<sup>+</sup> y el transporte activo se detienen de inmediato.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'Un glóbulo rojo (0,9% NaCl interno) se coloca en una solución salina al 5% NaCl.', enunciado: '¿Qué le sucederá a la célula?', opciones: ['Perderá agua por ósmosis y se encogerá (crenación).', 'Se hinchará hasta estallar (lisis).', 'No cambiará de volumen.', 'Absorberá sal por ósmosis.'], correcta: 'A', explicacion: '5% > 0,9% → medio hipertónico → sale agua hacia afuera.', distractores: { B: 'Ocurriría en medio hipotónico.', C: 'Solo en 0,9% isotónico.', D: 'La ósmosis mueve agua, no sal.' } },
            { nivel: 5, competencia: 'explicacion', contexto: 'Al agregar agua destilada a una célula vegetal, esta se hincha pero NO estalla.', enunciado: '¿Por qué no ocurre lisis en la célula vegetal?', opciones: ['Porque la pared celular rígida de celulosa soporta la presión de turgencia.', 'Porque la célula vegetal no hace ósmosis.', 'Porque no tiene membrana plasmática.', 'Porque el agua no entra a las plantas.'], correcta: 'A', explicacion: 'La pared celular ejerce resistencia mecánica frente al ingreso osmótico de agua.', distractores: { B: 'Sí hace ósmosis.', C: 'Sí tiene membrana.', D: 'El agua entra libremente.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Al aplicar cianuro (bloquea la producción de ATP), el ingreso de O₂ a la célula no cambia, pero el bombeo de iones Ca²⁺ hacia afuera cae a 0.', enunciado: '¿Qué concluye el experimento?', opciones: ['El O₂ entra por transporte pasivo y el Ca²⁺ sale por transporte activo dependiente de ATP.', 'Ambos son transporte activo.', 'El O₂ requiere ATP.', 'El Ca²⁺ sale por ósmosis.'], correcta: 'A', explicacion: 'Solo el transporte activo depende de ATP.', distractores: { B: 'El O₂ no se afectó.', C: 'Siguió igual sin ATP.', D: 'Ósmosis es solo agua.' } }
        ]
    };

    const fase2 = {
        titulo: 'OsmoLab: Dinámica de Membrana & Tonicidad',
        descripcion: 'Controla la concentración externa de sal (% NaCl), alterna entre Glóbulo Rojo y Célula Vegetal, y observa en tiempo real la ósmosis y la curva de volumen celular (Chart.js).',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b2-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(56,189,248,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:14px;">
                            <div>
                                <label style="font-size:0.78rem; color:#38bdf8; font-weight:800;">TIPO DE CÉLULA (0.9% NaCl interno)</label>
                                <select id="b2-cel" style="width:100%; margin-top:6px; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                    <option value="animal">Glóbulo Rojo (Sin pared celular)</option>
                                    <option value="vegetal">Célula Vegetal (Con pared de celulosa)</option>
                                </select>
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.84rem;">
                                    <span>Sal Externa (% NaCl)</span><strong id="b2-sal-v" style="color:#00f2fe;">0.9%</strong>
                                </div>
                                <input type="range" id="b2-sal" min="0" max="5" step="0.1" value="0.9" style="width:100%; accent-color:#00f2fe;">
                            </div>
                            <div id="b2-estado" style="padding:12px; border-radius:10px; background:rgba(46,204,113,0.14); border:1px solid #2ecc71; font-size:0.84rem;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <div id="b2-svg" style="background:#060c14; border-radius:12px; padding:10px; margin-bottom:12px;"></div>
                            <canvas id="b2-chart" height="130"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b2-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO INFINITO DE ÓSMOSIS</strong>
                        <span id="b2-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b2-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #38bdf8; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b2-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b2-rfb" class="ps-feedback-box"></div>
                    <button id="b2-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Experimento</button>
                </div>
            `;

            const rngSal = document.getElementById('b2-sal');
            const selCel = document.getElementById('b2-cel');
            let chart = null;

            function calcVol(sal, cel) {
                if (sal < 0.9) return cel === 'animal' ? Math.round(100 + (0.9 - sal) * 58) : Math.round(100 + (0.9 - sal) * 20);
                return Math.max(52, Math.round(100 - (sal - 0.9) * 12));
            }

            function renderLibre() {
                const sal = Number(rngSal.value);
                const cel = selCel.value;
                document.getElementById('b2-sal-v').textContent = `${sal.toFixed(1)}%`;
                const vol = calcVol(sal, cel);
                let medio = 'ISOTÓNICO', fenomeno = 'Equilibrio dinámico', color = '#2ecc71';
                if (sal < 0.7) {
                    medio = 'HIPOTÓNICO';
                    fenomeno = cel === 'animal' ? (sal <= 0.2 ? 'LISIS (Estallido celular)' : 'Hinchamiento celular') : 'TURGENCIA (Firme; pared resiste)';
                    color = cel === 'animal' && sal <= 0.2 ? '#ef4444' : '#38bdf8';
                } else if (sal > 1.1) {
                    medio = 'HIPERTÓNICO';
                    fenomeno = cel === 'animal' ? 'CRENACIÓN (Arrugamiento)' : 'PLASMÓLISIS (Membrana se despega)';
                    color = '#f59e0b';
                }
                const est = document.getElementById('b2-estado');
                est.style.borderColor = color;
                est.innerHTML = `<strong style="color:${color};">Medio ${medio}</strong><br>Flujo neto H₂O: <strong>${sal < 0.8 ? 'Entra a la célula' : (sal > 1.0 ? 'Sale de la célula' : 'Equilibrio')}</strong><br>Efecto: ${fenomeno}<br>Volumen relativo: <strong>${vol}%</strong>`;

                const r = Math.min(68, Math.max(26, Math.round(vol * 0.44)));
                document.getElementById('b2-svg').innerHTML = `
                    <svg viewBox="0 0 540 165" style="width:100%; max-height:170px; display:block; margin:auto;">
                        <rect x="20" y="12" width="500" height="140" rx="14" fill="rgba(56,189,248,0.08)" stroke="${color}" stroke-width="2"/>
                        ${cel === 'vegetal'
                            ? `<rect x="190" y="26" width="160" height="112" rx="16" fill="none" stroke="#2ecc71" stroke-width="6"/>
                               <rect x="${270 - r}" y="${82 - r * 0.65}" width="${r * 2}" height="${r * 1.3}" rx="12" fill="rgba(46,204,113,0.35)" stroke="#86efac" stroke-width="2.5"/>`
                            : `<circle cx="270" cy="82" r="${r}" fill="${sal <= 0.2 ? 'rgba(239,68,68,0.3)' : '#991b1b'}" stroke="${color}" stroke-width="3" ${sal <= 0.2 ? 'stroke-dasharray="6 4"' : ''}/>`}
                        <text x="270" y="86" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">${fenomeno}</text>
                    </svg>
                `;

                const xs = [0, 0.5, 0.9, 1.5, 2.5, 3.5, 5.0];
                const ys = xs.map(x => calcVol(x, cel));
                const ctx = document.getElementById('b2-chart');
                if (chart) chart.destroy();
                if (typeof Chart !== 'undefined') {
                    chart = new Chart(ctx, {
                        type: 'line',
                        data: { labels: xs.map(x => x + '%'), datasets: [{ label: `Volumen celular (%) — ${cel === 'animal' ? 'Glóbulo Rojo' : 'Célula Vegetal'}`, data: ys, borderColor: color, backgroundColor: 'rgba(56,189,248,0.12)', fill: true, tension: 0.3 }] },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 40, max: 160 } } }
                    });
                }
            }

            let aciertos = 0, reto = null;
            function nuevoReto() {
                const salExt = Number((Math.random() * 4.5).toFixed(1));
                const esVeg = Math.random() < 0.5;
                const tipoM = salExt < 0.7 ? 'hipo' : (salExt > 1.1 ? 'hiper' : 'iso');
                reto = { salExt, esVeg, tipoM };
                document.getElementById('b2-rq').innerHTML = `Se coloca una <strong>${esVeg ? 'tira de papa (célula vegetal, 0.9% solutos)' : 'muestra de glóbulos rojos (0.9% NaCl)'}</strong> en una solución de <strong>${salExt}% NaCl</strong>. ¿Qué ocurre con el agua y el volumen celular?`;
                document.getElementById('b2-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: 'hipo', t: esVeg ? 'Entra agua → Turgencia (gana masa)' : 'Entra agua → Se hincha / Lisis' },
                    { k: 'iso', t: 'Equilibrio isotónico → Masa constante' },
                    { k: 'hiper', t: esVeg ? 'Sale agua → Plasmólisis (pierde masa)' : 'Sale agua → Crenación (se arruga)' }
                ];
                const box = document.getElementById('b2-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === reto.tipoM;
                        if (ok) aciertos++;
                        document.getElementById('b2-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b2-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = ok ? '<strong>✔ ¡Correcto!</strong> El agua siempre se desplaza por ósmosis hacia donde hay mayor concentración de soluto.' : `<strong>✘ Revisa la tonicidad:</strong> ${salExt}% comparado con 0.9% interno es un medio ${tipoM === 'hipo' ? 'hipotónico (entra agua)' : (tipoM === 'hiper' ? 'hipertónico (sale agua)' : 'isotónico')}.`;
                    };
                });
            }

            rngSal.oninput = renderLibre;
            selCel.onchange = renderLibre;
            document.getElementById('b2-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b2-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b2-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'La membrana plasmática deja pasar libremente gases pequeños como O₂ y CO₂, pero restringe el paso de moléculas grandes cargadas.', enunciado: '¿Cómo se denomina esta propiedad de la membrana?', opciones: ['Permeabilidad selectiva.', 'Impermeabilidad total.', 'Rigidez celulósica.', 'Fotosíntesis.'], correcta: 'A', explicacion: 'La bicapa regula selectivamente qué sustancias cruzan y cómo lo hacen.' },
        { nivel: 2, competencia: 'uso', contexto: 'El oxígeno pasa desde los alvéolos pulmonares (alta concentración) hacia la sangre (baja concentración) sin gastar ATP.', enunciado: '¿Qué mecanismo de transporte ocurre?', opciones: ['Difusión simple (transporte pasivo).', 'Transporte activo.', 'Endocitosis.', 'Plasmólisis.'], correcta: 'A', explicacion: 'A favor del gradiente y sin gasto energético para gases pequeños = difusión simple.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'Tres cubos de zanahoria de 20 g se sumergen 1 hora en tres vasos:', visualHtml: `<table class="ps-table"><thead><tr><th>Vaso</th><th>Masa inicial</th><th>Masa final</th></tr></thead><tbody><tr><td>1</td><td>20,0 g</td><td>23,4 g</td></tr><tr><td>2</td><td>20,0 g</td><td>20,0 g</td></tr><tr><td>3</td><td>20,0 g</td><td>16,2 g</td></tr></tbody></table>`, enunciado: '¿Qué vaso contenía agua destilada (medio hipotónico)?', opciones: ['El Vaso 1, porque las células ganaron agua aumentando su masa.', 'El Vaso 2.', 'El Vaso 3.', 'Ninguno.'], correcta: 'A', explicacion: 'El aumento de masa (+3,4 g) indica ingreso neto de agua por ósmosis.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'Para conservar carne o pescado sin refrigerador, tradicionalmente se cubre con abundante sal gruesa.', enunciado: '¿Por qué la sal impide que las bacterias descompongan el alimento?', opciones: ['Crea un medio fuertemente hipertónico que deshidrata a las bacterias por ósmosis.', 'Congela el alimento a 0 °C.', 'Elimina el oxígeno del aire.', 'Aumenta el ATP bacteriano.'], correcta: 'A', explicacion: 'La plasmólisis osmótica inactiva o mata a los microorganismos descomponedores.' },
        { nivel: 5, competencia: 'uso', contexto: 'La bomba sodio-potasio expulsa 3 Na⁺ e ingresa 2 K⁺ en contra de sus respectivos gradientes de concentración.', enunciado: '¿Qué requiere obligatoriamente esta proteína para operar?', opciones: ['Hidrólisis de ATP (energía celular).', 'Luz solar directa.', 'Ausencia de membrana.', 'Clorofila.'], correcta: 'A', explicacion: 'Todo transporte en contra del gradiente consume ATP.' },
        { nivel: 6, competencia: 'explicacion', contexto: 'Un paramecio de agua dulce vive en un medio permanentemente hipotónico respecto a su citoplasma.', enunciado: '¿Qué pasaría si falla su vacuola contráctil encargada de bombear agua hacia afuera?', opciones: ['Entraría agua continuamente por ósmosis hasta provocar su lisis (estallido).', 'Se deshidrataría por crenación.', 'Se volvería autótrofo.', 'No sufriría ningún cambio.'], correcta: 'A', explicacion: 'La vacuola contráctil expulsa el exceso de agua que entra sin cesar en medios hipotónicos.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Se mide la velocidad de ingreso de glucosa vs. concentración externa con una proteína transportadora:', visualHtml: `<table class="ps-table"><thead><tr><th>Glucosa externa (mM)</th><th>1</th><th>5</th><th>10</th><th>20</th><th>40</th></tr></thead><tbody><tr><td>Tasa ingreso</td><td>12</td><td>48</td><td>78</td><td>80</td><td>80</td></tr></tbody></table>`, enunciado: '¿Por qué la velocidad se estabiliza en 80 a partir de 20 mM?', opciones: ['Porque todas las proteínas transportadoras (difusión facilitada) alcanzan su punto de saturación.', 'Porque la membrana se cierra.', 'Porque la glucosa se evapora.', 'Porque se acabó el agua.'], correcta: 'A', explicacion: 'La saturación es la firma característica del transporte mediado por proteínas.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Un glóbulo blanco engloba una bacteria completa rodeándola con prolongaciones de su membrana plasmática.', enunciado: '¿Cómo se denomina este tipo de transporte en masa?', opciones: ['Endocitosis (específicamente fagocitosis).', 'Exocitosis.', 'Difusión simple.', 'Ósmosis inversa.'], correcta: 'A', explicacion: 'Incorporar partículas grandes formando una vesícula interna es endocitosis/fagocitosis.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Si se riega una planta doméstica con agua de mar (3,5% sal), sus hojas se marchitan en pocas horas.', enunciado: '¿Cuál explicación osmótica es correcta?', opciones: ['El agua salada del suelo es hipertónica y extrae agua desde las raíces hacia el suelo.', 'Las raíces absorben exceso de agua y estallan.', 'La sal realiza fotosíntesis en las raíces.', 'El suelo se vuelve hipotónico.'], correcta: 'A', explicacion: 'El agua sale de las células radicales hacia el suelo más salino (plasmólisis).' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Al bajar la temperatura de un cultivo de 37 °C a 4 °C, el transporte del ion X cae 95%, mientras el paso de CO₂ solo baja 15%.', enunciado: '¿Qué hipótesis respaldan estos datos?', opciones: ['El ion X usa transporte activo enzimático (sensible a ATP/temperatura), mientras el CO₂ cruza por difusión simple.', 'Ambos son ósmosis.', 'El CO₂ consume más ATP que X.', 'A 4 °C desaparecen las membranas.'], correcta: 'A', explicacion: 'El metabolismo generador de ATP cae drásticamente en frío, frenando el transporte activo.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'La bicapa de la membrana plasmática está compuesta principalmente por moléculas con cabeza polar hidrofílica y colas hidrofóbicas.', enunciado: '¿Qué biomoléculas forman esta bicapa?', opciones: ['Fosfolípidos.', 'Ácidos nucleicos.', 'Almidón.', 'Celulosa.'], correcta: 'A', explicacion: 'Los fosfolípidos anfipáticos forman espontáneamente la bicapa.' },
        { nivel: 2, competencia: 'uso', contexto: 'Un paciente deshidratado recibe suero fisiológico al 0,9% NaCl por vía intravenosa.', enunciado: '¿Cómo es esta solución respecto al plasma sanguíneo?', opciones: ['Isotónica (mantiene el volumen normal de los glóbulos rojos).', 'Fuertemente hipertónica.', 'Fuertemente hipotónica.', 'Tóxica por ósmosis.'], correcta: 'A', explicacion: '0,9% NaCl iguala la osmolaridad fisiológica de la sangre.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'Se colocan células de cebolla en una gota de agua con azúcar al 15% y se observan al microscopio:', visualHtml: `<table class="ps-table"><thead><tr><th>Tiempo (min)</th><th>0</th><th>5</th><th>10</th></tr></thead><tbody><tr><td>Volumen citoplasma (%)</td><td>100%</td><td>74%</td><td>62%</td></tr></tbody></table>`, enunciado: '¿Qué fenómeno se observa al minuto 10?', opciones: ['Plasmólisis: la membrana se retrae despegándose de la pared celular por salida de agua.', 'Lisis celular.', 'Turgencia máxima.', 'Mitosis acelerada.'], correcta: 'A', explicacion: 'En medio hipertónico la célula vegetal pierde agua y sufre plasmólisis.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'Las neuronas secretan neurotransmisores al espacio sináptico fusionando vesículas internas con la membrana plasmática.', enunciado: '¿Qué mecanismo de transporte permite esta liberación masiva?', opciones: ['Exocitosis.', 'Difusión simple.', 'Ósmosis.', 'Fagocitosis.'], correcta: 'A', explicacion: 'La fusión de vesículas con la membrana para expulsar contenido es exocitosis.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'El agua pura entra rápidamente a los riñones a través de proteínas canal especializadas llamadas acuaporinas.', enunciado: '¿Por qué este paso a través de acuaporinas sigue siendo transporte pasivo?', opciones: ['Porque el agua se mueve a favor de su gradiente osmótico sin gastar ATP.', 'Porque gasta 36 ATP por molécula.', 'Porque va en contra del gradiente.', 'Porque usa vesículas.'], correcta: 'A', explicacion: 'La difusión facilitada por canales no consume ATP.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'En una célula marina, la concentración interna de yodo es 1.000 veces mayor que en el agua de mar, y aun así la célula sigue absorbiendo yodo del mar.', enunciado: '¿Qué mecanismo utiliza obligatoriamente?', opciones: ['Transporte activo con gasto de ATP.', 'Difusión simple.', 'Ósmosis.', 'Difusión facilitada pasiva.'], correcta: 'A', explicacion: 'Absorber desde menor concentración externa hacia mayor interna exige transporte activo.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Un experimento compara dos bolsas de membrana semipermeable llenas de sacarosa al 10% sumergidas en dos vasos:', visualHtml: `<table class="ps-table"><thead><tr><th>Vaso</th><th>Solución externa</th><th>Cambio de volumen de la bolsa</th></tr></thead><tbody><tr><td>A</td><td>Sacarosa 2%</td><td>Aumenta notablemente</td></tr><tr><td>B</td><td>Sacarosa 25%</td><td>Disminuye notablemente</td></tr></tbody></table>`, enunciado: 'Si la membrana NO deja pasar sacarosa, ¿qué explica el cambio en el Vaso B?', opciones: ['El agua salió de la bolsa (10%) hacia el vaso más concentrado (25%) por ósmosis.', 'La sacarosa salió de la bolsa.', 'Entró agua al interior de la bolsa.', 'La membrana se disolvió.'], correcta: 'A', explicacion: 'El agua migra hacia la región con mayor concentración de soluto (25%).' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Un pez marino (salmón) migra del mar al río dulce para reproducirse y debe ajustar su osmorregulación.', enunciado: 'Al pasar del agua salada al agua dulce, ¿qué ajuste renal necesita hacer?', opciones: ['Producir gran cantidad de orina muy diluida para expulsar el exceso de agua que ahora entra por ósmosis.', 'Dejar de orinar para retener agua.', 'Beber grandes cantidades de sal.', 'Detener la circulación sanguínea.'], correcta: 'A', explicacion: 'En agua dulce (hipotónica) el agua entra constantemente y el riñón debe evacuarla.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Una toxina bloquea los canales de potasio (difusión facilitada) sin afectar la producción de ATP.', enunciado: '¿Qué proceso se verá directamente interrumpido?', opciones: ['El paso pasivo de iones K⁺ a favor de su gradiente a través de dichos canales.', 'La difusión simple de O₂.', 'La fotosíntesis.', 'La síntesis de celulosa.'], correcta: 'A', explicacion: 'Los iones polares no cruzan libremente la bicapa lipídica sin su canal específico.' },
        { nivel: 10, competencia: 'uso', contexto: 'El modelo de mosaico fluido describe la membrana plasmática como una estructura dinámica.', enunciado: '¿Qué papel cumple el colesterol incrustado entre los fosfolípidos en células animales?', opciones: ['Regular la fluidez y estabilidad mecánica de la membrana ante cambios de temperatura.', 'Almacenar información genética.', 'Realizar respiración celular.', 'Transportar oxígeno como la hemoglobina.'], correcta: 'A', explicacion: 'El colesterol amortigua la fluidez evitando que la membrana sea demasiado rígida en frío o demasiado fluida en calor.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 2, { fase1, fase2, fase3, fase4 });
})();

