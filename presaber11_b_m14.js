/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 14:
   ALTERACIONES AMBIENTALES, BIOTECNOLOGÍA Y CTS
   - Simulador Bio-Cyber-Lab: "EcoImpacto: Eutrofización y Control de Plagas"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Eutrofización (N, P → Algas → Caída O₂)', 'Bioacumulación y Biomagnificación', 'Cambio Climático vs. Capa de Ozono', 'Control Químico vs. Biológico de Plagas', 'Biotecnología (Transgénicos y Debate CTS)'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-earth-americas"></i> 1. Problemáticas Ambientales y Biotecnología (CTS)</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-water" style="color:#2ecc71;"></i> Eutrofización y Biomagnificación</h4>
                    <p><strong>Eutrofización:</strong> exceso de N y P → boom de algas → bacterias descomponedoras agotan el <strong>O<sub>2</sub> disuelto</strong> → muerte de peces.<br><strong>Biomagnificación:</strong> mercurio/DDT se concentran al máximo en depredadores tope.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-temperature-arrow-up" style="color:#f59e0b;"></i> Clima vs. Ozono</h4>
                    <p><strong>Calentamiento global:</strong> exceso de CO<sub>2</sub> y CH<sub>4</sub> retiene calor infrarrojo.<br><strong>Capa de ozono (O<sub>3</sub>):</strong> dañada por CFCs, aumenta radiación UV (fenómeno distinto al calentamiento).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#c084fc;">
                    <h4><i class="fa-solid fa-dna" style="color:#c084fc;"></i> Control de Plagas y OGM</h4>
                    <p><strong>Control biológico:</strong> específico y sin pesticidas tóxicos (requiere estudio previo para no ser invasor). <strong>Transgénicos:</strong> ventajas médicas/agrícolas (insulina, maíz Bt) vs. riesgos (erosión de semillas criollas).</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: '¿Por qué mueren los peces cuando un lago se llena de algas verdes?', contenidoHtml: '<p>Aunque las algas hacen fotosíntesis en la superficie, bloquean la luz hacia el fondo y, al morir masivamente, las <strong>bacterias aerobias descomponedoras consumen todo el O<sub>2</sub> disuelto</strong> asfixiando a los peces.</p>' },
            { titulo: 'Control biológico vs. químico en café', contenidoHtml: '<p>El hongo <em>Beauveria bassiana</em> ataca específicamente a la broca del café sin matar abejas ni contaminar quebradas, a diferencia de insecticidas organofosforados.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'explicacion', contexto: 'Un embalse recibe aguas residuales ricas en fosfatos y nitratos; semanas después el agua está verde turbia y flotan cientos de peces muertos.', enunciado: '¿Cuál fue la causa directa de la muerte de los peces?', opciones: ['La hipoxia (caída crítica del oxígeno disuelto) por la descomposición bacteriana del exceso de algas (eutrofización).', 'El exceso de oxígeno disuelto.', 'El enfriamiento del embalse a 0 °C.', 'La falta total de nutrientes.'], correcta: 'A', explicacion: 'La eutrofización agota el O₂ disuelto asfixiando a la fauna acuática.', distractores: { B: 'Ocurre falta de O₂, no exceso.', C: 'No es térmico.', D: 'Hubo exceso de nutrientes (N, P).' } },
            { nivel: 5, competencia: 'uso', contexto: 'En un río contaminado con mercurio de minería ilegal, ¿en qué organismo se hallará la mayor concentración de mercurio por kg de tejido?', enunciado: 'Aplica el concepto de biomagnificación:', opciones: ['En los grandes peces carnívoros (bagre) y aves pescadoras (depredadores tope).', 'En el fitoplancton.', 'En el agua pura.', 'En los caracoles herbívoros únicamente.'], correcta: 'A', explicacion: 'Las toxinas liposolubles/metales pesados se magnifican al subir en la cadena trófica.', distractores: { B: 'Tiene la concentración más baja.', C: 'Suele estar en trazas muy bajas.', D: 'Es un nivel bajo.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Una comunidad cafetera debe elegir entre fumigar con insecticida químico de amplio espectro o usar avispas parasitoides específicas contra la broca.', enunciado: '¿Qué ventaja ecológica clave ofrece el control biológico?', opciones: ['Controla la plaga sin envenenar fuentes hídricas ni eliminar abejas polinizadoras, evitando además la rápida resistencia química.', 'Elimina absolutamente todos los insectos del bosque.', 'No requiere conocer el ciclo de vida de la plaga.', 'Aumenta los residuos tóxicos en el grano.'], correcta: 'A', explicacion: 'La especificidad del control biológico protege la biodiversidad benéfica.', distractores: { B: 'Es selectivo, no masivo.', C: 'Sí requiere estudio ecológico.', D: 'Evita residuos químicos.' } }
        ]
    };

    const fase2 = {
        titulo: 'EcoImpacto: Gestor de Cuenca (Eutrofización, Mercurio y Control de Plagas)',
        descripcion: 'Regula fertilizantes (N, P), vertimiento de mercurio, reforestación de rondas y tipo de control de plagas para ver en vivo el oxígeno disuelto, peces y biomagnificación (Chart.js).',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b14-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Fertilizantes (N y P)</span><strong id="b14-np-v" style="color:#f59e0b;">40%</strong></div>
                                <input type="range" id="b14-np" min="0" max="100" value="40" style="width:100%; accent-color:#f59e0b;">
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Vertimiento Mercurio</span><strong id="b14-hg-v" style="color:#ef4444;">10%</strong></div>
                                <input type="range" id="b14-hg" min="0" max="100" value="10" style="width:100%; accent-color:#ef4444;">
                            </div>
                            <label style="font-size:0.84rem; display:flex; gap:8px; align-items:center;"><input type="checkbox" id="b14-ref" checked style="accent-color:#2ecc71;"> Rondas Hídricas Reforestadas</label>
                            <select id="b14-ctrl" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="bio">Control Biológico de Plagas</option>
                                <option value="quim">Insecticida Químico Intensivo</option>
                            </select>
                            <div id="b14-info" style="font-size:0.82rem; background:rgba(0,0,0,0.45); padding:10px; border-radius:8px; color:#cbd5e1;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <div id="b14-rio" style="height:56px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; margin-bottom:12px; border:1px solid rgba(255,255,255,0.15);"></div>
                            <canvas id="b14-chart" height="145"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b14-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-earth-americas"></i> RETO CTS AMBIENTAL</strong>
                        <span id="b14-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b14-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #2ecc71; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b14-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b14-rfb" class="ps-feedback-box"></div>
                    <button id="b14-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Caso CTS</button>
                </div>
            `;

            const rNP = document.getElementById('b14-np');
            const rHg = document.getElementById('b14-hg');
            const chkRef = document.getElementById('b14-ref');
            const selC = document.getElementById('b14-ctrl');
            let chart = null;

            function renderLibre() {
                const np = Number(rNP.value), hg = Number(rHg.value), ref = chkRef.checked, quim = selC.value === 'quim';
                document.getElementById('b14-np-v').textContent = np + '%';
                document.getElementById('b14-hg-v').textContent = hg + '%';

                const npEf = ref ? np * 0.65 : np;
                const algas = Math.min(100, Math.round(12 + npEf * 0.9));
                const o2 = Math.max(1.2, Number((9.2 - npEf * 0.075).toFixed(1)));
                const peces = Math.max(5, Math.round(100 - Math.max(0, (6.5 - o2) * 18) - hg * 0.35 - (quim ? 18 : 0)));
                const polin = quim ? 28 : 94;

                const rio = document.getElementById('b14-rio');
                const eut = o2 < 4.5;
                rio.style.background = eut ? 'linear-gradient(90deg,#14532d,#365314)' : 'linear-gradient(90deg,#0c4a6e,#0369a1)';
                rio.innerHTML = eut ? `⚠ EMBALSE EUTROFIZADO (O₂ = ${o2} mg/L • Muerte de peces)` : `✔ AGUA OXIGENADA SALUDABLE (O₂ = ${o2} mg/L)`;

                document.getElementById('b14-info').innerHTML = `
                    O₂ disuelto: <strong style="color:${eut ? '#f87171' : '#38bdf8'};">${o2} mg/L</strong><br>
                    Peces vivos: <strong style="color:#2ecc71;">${peces}%</strong> | Abejas: <strong style="color:#facc15;">${polin}%</strong><br>
                    Hg en Depredador Tope: <strong style="color:#f87171;">${(hg * 0.08).toFixed(2)} ppm</strong> (biomagnificado)
                `;

                const ctx = document.getElementById('b14-chart');
                if (chart) chart.destroy();
                if (typeof Chart !== 'undefined') {
                    chart = new Chart(ctx, {
                        type: 'bar',
                        data: { labels: ['Algas (%)', 'O₂ (mg/L ×10)', 'Peces (%)', 'Polinizadores (%)', 'Hg Tope (×10)'], datasets: [{ label: 'Indicadores Ambientales', data: [algas, o2 * 10, peces, polin, Math.min(100, hg)], backgroundColor: ['#4ade80', '#38bdf8', '#2ecc71', '#facc15', '#ef4444'] }] },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 100 } } }
                    });
                }
            }

            const retos = [
                { q: 'En un embalse mueren los peces pese a que la superficie está tapizada de algas verdes. ¿Cuál es la causa y la solución sostenible?', ok: 'eut', exp: 'Eutrofización: las bacterias agotan el O₂; se mitiga reduciendo fertilizantes N/P y reforestando rondas hídricas.' },
                { q: 'Un río cercano a minería presenta peces carnívoros con 100 veces más mercurio que el agua. ¿Qué fenómeno ocurre?', ok: 'bio', exp: 'Biomagnificación trófica de metales pesados no biodegradables.' },
                { q: 'Tras 4 años de fumigar con el mismo químico, la plaga se volvió resistente y murieron las abejas. ¿Qué estrategia sostenible proponer?', ok: 'ctl', exp: 'Manejo integrado con control biológico específico y rotación de cultivos.' }
            ];
            let aciertos = 0, rAct = null;
            function nuevoReto() {
                rAct = retos[Math.floor(Math.random() * retos.length)];
                document.getElementById('b14-rq').textContent = rAct.q;
                document.getElementById('b14-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: 'eut', t: 'Eutrofización → reducir N/P y proteger rondas' },
                    { k: 'bio', t: 'Biomagnificación → controlar vertimientos de Hg' },
                    { k: 'ctl', t: 'Resistencia química → migrar a control biológico' }
                ];
                const box = document.getElementById('b14-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === rAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b14-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b14-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : '✘ Revisa el caso CTS.'}</strong> ${rAct.exp}`;
                    };
                });
            }

            [rNP, rHg, chkRef, selC].forEach(el => el.oninput = renderLibre);
            document.getElementById('b14-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b14-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b14-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Los gases principales responsables del calentamiento global antropogénico son:', enunciado: 'Selecciona la pareja correcta:', opciones: ['Dióxido de carbono (CO₂) y Metano (CH₄).', 'Oxígeno (O₂) y Argón (Ar).', 'Helio y Neón.', 'Nitrógeno puro (N₂) únicamente.'], correcta: 'A', explicacion: 'CO₂ y CH₄ absorben radiación infrarroja intensificando el efecto invernadero.' },
        { nivel: 2, competencia: 'uso', contexto: 'Un organismo al que se le ha insertado un gen de otra especie mediante ingeniería genética se denomina:', enunciado: 'Selecciona el término:', opciones: ['Organismo transgénico (OGM).', 'Especie endémica.', 'Fósil viviente.', 'Clon mitótico natural.'], correcta: 'A', explicacion: 'Los transgénicos portan genes exógenos de interés.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'El pesticida DDT dejó de usarse tras comprobarse que adelgazaba las cáscaras de los huevos de águilas pescadoras, aunque en el agua su concentración era casi indetectable.', enunciado: '¿Qué proceso explica el daño extremo en las águilas?', opciones: ['Biomagnificación: el DDT se acumuló en grasa y multiplicó su concentración en cada nivel trófico hasta alcanzar dosis tóxicas en las águilas.', 'Eutrofización.', 'Fotosíntesis.', 'Sucesión primaria.'], correcta: 'A', explicacion: 'Toxinas liposolubles persistentes se amplifican hacia los depredadores tope.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se mide el pH oceánico superficial y el crecimiento de arrecifes de coral entre 1980 y 2020:', visualHtml: `<table class="ps-table"><thead><tr><th>Año</th><th>CO₂ atm (ppm)</th><th>pH mar</th><th>Crecimiento coral</th></tr></thead><tbody><tr><td>1980</td><td>339</td><td>8,15</td><td>100%</td></tr><tr><td>2020</td><td>414</td><td>8,04</td><td>72%</td></tr></tbody></table>`, enunciado: '¿Qué relación evidencian los datos?', opciones: ['Al subir el CO₂ atmosférico se disuelve más ácido carbónico en el mar, bajando el pH (acidificación) y reduciendo la calcificación coralina.', 'A mayor CO₂ sube el pH marino.', 'Los corales crecen más en agua ácida.', 'No existe relación.'], correcta: 'A', explicacion: 'La acidificación oceánica disminuye los iones carbonato necesarios para esqueletos de coral.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'La introducción del pez león en el mar Caribe (sin depredadores nativos) ha reducido en 60% los peces arrecifales juveniles.', enunciado: '¿Por qué las especies invasoras son una de las principales causas de pérdida de biodiversidad?', opciones: ['Porque carecen de controles poblacionales naturales en el nuevo hábitat, depredando o desplazando competitivamente a las especies nativas.', 'Porque aumentan el oxígeno del mar.', 'Porque se cruzan con corales.', 'Porque son especies endémicas.'], correcta: 'A', explicacion: 'Sin enemigos coevolucionados, las invasoras desequilibran las redes nativas.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Una finca compara dos manejos de pulpa de café durante la cosecha:', visualHtml: `<table class="ps-table"><thead><tr><th>Manejo</th><th>O₂ en quebrada</th><th>Costo fertilizante</th></tr></thead><tbody><tr><td>Vertimiento directo al agua</td><td>2,4 mg/L</td><td>Alto</td></tr><tr><td>Compostaje y lombricultivo</td><td>8,1 mg/L</td><td>Bajo (abono propio)</td></tr></tbody></table>`, enunciado: '¿Por qué el compostaje representa una práctica de economía circular?', opciones: ['Convierte un residuo contaminante en abono útil, protegiendo la calidad del agua y ahorrando costos agrícolas.', 'Aumenta la contaminación orgánica.', 'Elimina la producción de café.', 'Gasta más agua potable.'], correcta: 'A', explicacion: 'Cierra el ciclo de nutrientes con triple beneficio ecológico, económico y social.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'El maíz Bt es un cultivo transgénico que produce una proteína bacteriana tóxica únicamente para ciertas orugas plaga.', enunciado: '¿Cuál es una ventaja y cuál un posible riesgo ecológico de este cultivo?', opciones: ['Ventaja: reduce el uso de insecticidas químicos; Riesgo: posible desarrollo de resistencia en plagas y pérdida de variedades de maíz criollo.', 'Ventaja: no necesita agua; Riesgo: muta el ADN humano al comerlo.', 'No tiene ninguna ventaja.', 'No tiene ningún riesgo.'], correcta: 'A', explicacion: 'El análisis CTS evalúa objetivamente beneficios y riesgos basados en evidencia.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Una ciudad instala plantas de tratamiento de aguas residuales antes de descargar al río. Dos años después, las algas superficiales bajan 80% y regresan los peces nativos.', enunciado: '¿Qué variable crítica cambió gracias a la planta de tratamiento?', opciones: ['Disminuyó drásticamente la carga orgánica y de nutrientes (N, P), permitiendo la recuperación del oxígeno disuelto.', 'Aumentó el mercurio.', 'Subió la temperatura a 60 °C.', 'Se eliminó todo el oxígeno.'], correcta: 'A', explicacion: 'Frenar el aporte de materia orgánica y nutrientes revierte la eutrofización.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Construir "pasos de fauna" (puentes verdes arborizados) sobre una autopista que atraviesa una selva es una medida de mitigación ambiental.', enunciado: '¿Qué impacto negativo de la carretera buscan contrarrestar estos puentes?', opciones: ['La fragmentación del hábitat, restableciendo corredores biológicos que permiten el flujo génico y evitan atropellamientos.', 'La lluvia ácida.', 'El agujero de ozono.', 'La eutrofización marina.'], correcta: 'A', explicacion: 'Los corredores biológicos reconectan poblaciones aisladas.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Para restaurar un páramo degradado se evalúa sembrar pinos exóticos (crecen rápido) vs. frailejones y arbustos nativos (crecen lento).', enunciado: '¿Por qué los biólogos rechazan sembrar pinos en el páramo?', opciones: ['Porque los pinos exóticos acidifican el suelo, consumen excesiva agua y desplazan la flora nativa esponjosa que regula las cuencas hídricas.', 'Porque los pinos no hacen fotosíntesis.', 'Porque los frailejones secan el agua.', 'Porque los pinos mueren en 2 días.'], correcta: 'A', explicacion: 'La restauración ecológica debe priorizar especies nativas adaptadas a la función hídrica del ecosistema.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Los gases CFCs utilizados antiguamente en refrigeradores y aerosoles dañaron principalmente:', enunciado: 'Selecciona la capa afectada:', opciones: ['La capa de ozono estratosférica (O₃).', 'El núcleo terrestre.', 'Las placas tectónicas.', 'Los océanos profundos.'], correcta: 'A', explicacion: 'El cloro de los CFCs cataliza la destrucción del ozono O₃.' },
        { nivel: 2, competencia: 'uso', contexto: 'El desarrollo sostenible busca equilibrar simultáneamente tres dimensiones:', enunciado: '¿Cuáles son?', opciones: ['Ecológica (ambiental), social y económica.', 'Solo industrial y minera.', 'Solo recreativa.', 'Exclusivamente militar.'], correcta: 'A', explicacion: 'Sin equilibrio entre los 3 pilares no hay sostenibilidad duradera.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Una fábrica quema carbón con alto contenido de azufre liberando SO₂ a la atmósfera; kilómetros lejos, los lagos bajan su pH a 4,3 y mueren los anfibios.', enunciado: '¿Qué fenómeno ambiental conectó la fábrica con los lagos lejanos?', opciones: ['Lluvia ácida (el SO₂ reacciona con agua atmosférica formando ácido sulfúrico transportado por el viento).', 'Biomagnificación.', 'Efecto invernadero natural.', 'Control biológico.'], correcta: 'A', explicacion: 'SOₓ y NOₓ originan precipitación ácida que acidifica suelos y lagos.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se analizan concentraciones de un pesticida persistente en una cadena alimentaria:', visualHtml: `<table class="ps-table"><thead><tr><th>Nivel</th><th>Agua</th><th>Algas</th><th>Peces</th><th>Garzas</th></tr></thead><tbody><tr><td>Pesticida (ppm)</td><td>0,0002</td><td>0,04</td><td>1,2</td><td>24,0</td></tr></tbody></table>`, enunciado: '¿Cuántas veces se multiplicó la concentración del pesticida desde las algas hasta las garzas?', opciones: ['600 veces (24,0 ÷ 0,04 = 600).', '2 veces.', '24 veces.', '10 veces.'], correcta: 'A', explicacion: '24,0 / 0,04 = 600× por biomagnificación.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Los microorganismos genéticamente modificados se emplean en "biorremediación" tras derrames de petróleo en el mar.', enunciado: '¿Cómo actúan estas bacterias sobre el derrame?', opciones: ['Degradan enzimáticamente los hidrocarburos del petróleo transformándolos en compuestos menos tóxicos como CO₂ y agua.', 'Congelan el petróleo.', 'Convierten el petróleo en mercurio.', 'Evaporan el mar.'], correcta: 'A', explicacion: 'La biorremediación aprovecha rutas metabólicas microbianas para descontaminar.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un municipio reemplaza bolsas plásticas desechables por bolsas de tela reutilizables y promueve separación de orgánicos para compost.', enunciado: '¿Por qué reducir y reutilizar tienen mayor impacto positivo que solo reciclar?', opciones: ['Porque evitan desde el origen la extracción de petróleo, gasto de energía y generación de microplásticos.', 'Porque reciclar no existe.', 'Porque el plástico es biodegradable en 2 días.', 'Porque la tela contamina más que mil bolsas desechables.'], correcta: 'A', explicacion: 'Prevenir el residuo ahorra toda la huella de fabricación y transporte.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'La terapia génica busca tratar enfermedades hereditarias graves (como ciertas inmunodeficiencias) introduciendo una copia funcional del gen defectuoso en las células del paciente.', enunciado: '¿Por qué la terapia génica somática NO modifica el ADN de los futuros hijos del paciente?', opciones: ['Porque corrige únicamente células de tejidos somáticos del paciente, sin alterar sus óvulos o espermatozoides (línea germinal).', 'Porque los genes no se heredan nunca.', 'Porque solo usa antibióticos.', 'Porque destruye el núcleo.'], correcta: 'A', explicacion: 'Solo cambios en células germinales pasan a la siguiente generación.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Al comparar dos ciudades: Ciudad A (transporte masivo eléctrico + ciclorrutas) vs. Ciudad B (tráfico denso de vehículos diésel antiguos).', enunciado: '¿Qué mejora en salud pública se espera en la Ciudad A?', opciones: ['Menor incidencia de asma, bronquitis y enfermedades cardiovasculares por reducción drástica de material particulado (PM2.5) y NOₓ.', 'Aumento de lluvia ácida.', 'Más enfermedades respiratorias.', 'Ningún cambio en la salud.'], correcta: 'A', explicacion: 'La contaminación del aire por PM2.5 y gases fósiles impacta directamente pulmones y corazón.' },
        { nivel: 9, competencia: 'uso', contexto: 'Los bancos de semillas nativas y los Parques Nacionales Naturales cumplen una función estratégica complementaria.', enunciado: '¿Cuál es esa función biológica?', opciones: ['Conservar la diversidad genética (ex situ e in situ) frente al cambio climático, plagas y deforestación.', 'Reemplazar todos los cultivos por cemento.', 'Promover especies invasoras.', 'Aumentar el uso de pesticidas.'], correcta: 'A', explicacion: 'Conservación in situ (parques) y ex situ (bancos de semillas) resguardan el patrimonio genético.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un informe concluye que "la ganadería extensiva en zonas deforestadas de selva húmeda acelera el cambio climático por doble vía".', enunciado: '¿Cuáles son esas dos vías científicas?', opciones: ['1) La tala elimina bosques sumideros de CO₂ y libera carbono almacenado; 2) La digestión rumiante del ganado emite grandes cantidades de metano (CH₄).', '1) Las vacas absorben oxígeno; 2) Los árboles emiten CFCs.', '1) Aumenta la capa de ozono; 2) Enfría el océano.', 'No tiene relación con el clima.'], correcta: 'A', explicacion: 'Deforestación (menos absorción + más CO₂) + fermentación entérica (CH₄).' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 14, { fase1, fase2, fase3, fase4 });
})();

