/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 15:
   QUÍMICA, TECNOLOGÍA Y SOCIEDAD (CTS) E INDAGACIÓN INTEGRAL
   - Simulador Cyber-Lab: "EcoQuímica & Detective Científico" (Gestión Ambiental + Indagación)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Lluvia Ácida (SOₓ y NOₓ)', 'Efecto Invernadero (CO₂, CH₄)', 'Eutrofización y Tratamiento de Aguas', 'Biocombustibles y Energías Limpias', 'Metodología Científica ICFES (Variables y Validez)'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-earth-americas"></i> 1. Química Ambiental (CTS) y Rigor Experimental</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#ff3b6b;">
                    <h4><i class="fa-solid fa-cloud-rain" style="color:#ff3b6b;"></i> Lluvia Ácida vs. Efecto Invernadero</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Lluvia ácida (pH &lt; 5,6):</strong> causada por óxidos de azufre (<strong>SO₂/SO₃</strong>) y nitrógeno (<strong>NOₓ</strong>) que forman H₂SO₄ y HNO₃. Corroe monumentos (CaCO₃) y acidifica suelos/lagos.</li>
                        <li><strong>Efecto invernadero intensificado:</strong> gases como <strong>CO₂</strong> y <strong>CH₄</strong> retienen radiación infrarroja saliente, elevando la temperatura global.</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-water" style="color:#38bdf8;"></i> Eutrofización y Tratamiento de Aguas</h4>
                    <p>El exceso de <strong>nitratos y fosfatos</strong> (fertilizantes y detergentes) en ríos provoca proliferación de algas; al morir y descomponerse, las bacterias consumen el <strong>oxígeno disuelto (O₂)</strong> causando muerte de peces.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-magnifying-glass-chart" style="color:#2ecc71;"></i> Checklist de Indagación ICFES (40% del Examen)</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Variable Independiente:</strong> la ÚNICA que el investigador manipula.</li>
                        <li><strong>Variable Dependiente:</strong> el resultado que se mide.</li>
                        <li><strong>Variables de Control:</strong> las que deben permanecer <em>constantes</em>.</li>
                        <li><strong>Validez:</strong> si cambian 2 variables a la vez o falta grupo control, la conclusión NO es válida.</li>
                    </ul>
                </div>
            </div>
            <figure class="ps-img-figure">
                <img src="img_ps11_m15_lluvia_acida.jpg" alt="Contraste entre emisiones industriales contaminantes y energías limpias renovables">
                <figcaption><strong>Figura 1. Transición química y ambiental (CTS):</strong> La instalación de filtros desulfuradores, plantas de tratamiento de aguas y energías renovables reduce las emisiones de SOₓ, NOₓ y CO₂ protegiendo el pH de la lluvia y el oxígeno de los ríos.</figcaption>
            </figure>
        `,
        ejemplos: [
            { titulo: 'Explicar la corrosión de estatuas de mármol (CaCO₃) por lluvia ácida', contenidoHtml: `<p>CaCO₃(s) + H₂SO₄(ac) → CaSO₄(s) + H₂O(l) + CO₂(g). El ácido disuelve el carbonato de calcio deteriorando fachadas y esculturas históricas.</p>` },
            { titulo: 'Auditar un experimento defectuoso (Detective de Indagación)', contenidoHtml: `<p>Si un alumno prueba un filtro de carbón activado usando agua de río a 30 °C en el Ensayo 1 y agua de lluvia a 15 °C en el Ensayo 2, su comparación es <strong>inválida</strong> por cambiar dos variables (fuente de agua y temperatura).</p>` },
            { titulo: 'Evaluar si una conclusión excede la evidencia de una tabla', contenidoHtml: `<p>En el ICFES, una conclusión válida SIEMPRE se restringe estrictamente al rango de datos medidos en la tabla o gráfica, sin extrapolar afirmaciones absolutas ("siempre", "nunca", "para todas las sustancias").</p>` }
        ],
        preguntasModelo: [
            {
                nivel: 4, competencia: 'uso',
                contexto: 'Las centrales termoeléctricas de carbón con alto contenido de azufre emiten grandes cantidades de SO₂ a la atmósfera.',
                enunciado: '¿Cuál es el problema ambiental directamente asociado a la reacción del SO₂ con el oxígeno y el vapor de agua atmosférico?',
                opciones: ['Lluvia ácida (formación de H₂SO₄ que reduce el pH del agua lluvia por debajo de 5,6).', 'Destrucción directa del nitrógeno atmosférico.', 'Formación de ozono sólido en los ríos.', 'Aumento del pH de los lagos hasta 12.'],
                correcta: 'A', explicacion: 'SO₂ → SO₃ + H₂O → H₂SO₄ (lluvia ácida).',
                distractores: { B: 'El N₂ es muy inerte.', C: 'No existe ozono sólido en ríos.', D: 'La lluvia ácida baja el pH, no lo sube.' }
            },
            {
                nivel: 7, competencia: 'explicacion',
                contexto: 'Un lago cercano a cultivos intensivos donde se abusa de fertilizantes nitrogenados y fosfatados se cubre de una capa verde densa de algas y días después aparecen peces muertos.',
                enunciado: '¿Cuál es el mecanismo químico-biológico que causó la muerte de los peces?',
                opciones: ['Eutrofización: la descomposición bacteriana del exceso de algas agota el oxígeno disuelto (O₂) del agua.', 'Aumento excesivo de oxígeno disuelto.', 'Conversión del agua en ácido clorhídrico.', 'Congelamiento súbito del lago.'],
                correcta: 'A', explicacion: 'Exceso de N y P → floración de algas → descomposición aeróbica → hipoxia (↓ O₂).',
                distractores: { B: 'Al contrario, el O₂ cae drásticamente.', C: 'Los fertilizantes no forman HCl.', D: 'No guarda relación con congelamiento.' }
            },
            {
                nivel: 9, competencia: 'indagacion',
                contexto: 'Un estudiante afirma que "el biofiltro de cáscara de plátano remueve el 90% del plomo del agua", tras medir el agua tratada pero SIN medir la concentración inicial de plomo antes de filtrarla.',
                enunciado: '¿Por qué es inválida la conclusión del estudiante?',
                opciones: ['Porque sin una medición inicial de control (antes del filtro) es imposible calcular qué porcentaje de plomo fue removido realmente.', 'Porque las cáscaras de plátano no son orgánicas.', 'Porque el plomo se evapora al tocar el filtro.', 'Porque debía medir el pH en lugar del plomo.'],
                correcta: 'A', explicacion: 'Toda evaluación de remoción exige medición inicial (línea base / control) y final.' ,
                distractores: { B: 'Sí son orgánicas.', C: 'El plomo no se evapora a temperatura ambiente.', D: 'Medir plomo sí es pertinente, pero faltó la línea base.' }
            }
        ]
    };

    const fase2 = {
        titulo: 'EcoQuímica: Panel de Gestión Ambiental e Indagación',
        descripcion: 'Activa o desactiva tecnologías ambientales (filtros SOₓ, energía solar, planta de aguas, control de fertilizantes) y observa en vivo el pH de la lluvia, el O₂ del río y las emisiones de CO₂.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 310px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:11px;">
                        <div style="font-size:0.82rem; color:#2ecc71; font-weight:800;"><i class="fa-solid fa-leaf"></i> POLÍTICAS DE GESTIÓN AMBIENTAL</div>
                        <label style="display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.04); padding:10px; border-radius:8px; cursor:pointer; font-size:0.84rem;">
                            <input type="checkbox" id="ec-filtros" style="transform:scale(1.2); accent-color:#2ecc71;">
                            <span>Filtros Desulfuradores (SOₓ/NOₓ)</span>
                        </label>
                        <label style="display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.04); padding:10px; border-radius:8px; cursor:pointer; font-size:0.84rem;">
                            <input type="checkbox" id="ec-solar" style="transform:scale(1.2); accent-color:#00f2fe;">
                            <span>Transición a Energía Limpia (Solar/Eólica)</span>
                        </label>
                        <label style="display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.04); padding:10px; border-radius:8px; cursor:pointer; font-size:0.84rem;">
                            <input type="checkbox" id="ec-ptar" style="transform:scale(1.2); accent-color:#38bdf8;">
                            <span>Planta Tratamiento Aguas (PTAR)</span>
                        </label>
                        <label style="display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.04); padding:10px; border-radius:8px; cursor:pointer; font-size:0.84rem;">
                            <input type="checkbox" id="ec-fert" style="transform:scale(1.2); accent-color:#f59e0b;">
                            <span>Control de Fertilizantes (N/P)</span>
                        </label>
                        <div id="ec-diag" class="ps-feedback-box show err" style="margin:0; font-size:0.82rem;"></div>
                    </div>

                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:16px;">
                        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; text-align:center;">
                            <div style="background:rgba(255,255,255,0.04); padding:14px; border-radius:10px; border-top:3px solid #ff3b6b;">
                                <div style="font-size:0.74rem; color:#94a3b8;">pH DE LA LLUVIA</div>
                                <div id="ec-ph" style="font-size:1.7rem; font-weight:800; color:#ff3b6b;">3.9</div>
                            </div>
                            <div style="background:rgba(255,255,255,0.04); padding:14px; border-radius:10px; border-top:3px solid #38bdf8;">
                                <div style="font-size:0.74rem; color:#94a3b8;">O₂ DISUELTO RÍO</div>
                                <div id="ec-o2" style="font-size:1.7rem; font-weight:800; color:#ff3b6b;">3.2 mg/L</div>
                            </div>
                            <div style="background:rgba(255,255,255,0.04); padding:14px; border-radius:10px; border-top:3px solid #f59e0b;">
                                <div style="font-size:0.74rem; color:#94a3b8;">EMISIONES CO₂</div>
                                <div id="ec-co2" style="font-size:1.7rem; font-weight:800; color:#ff3b6b;">920 t/d</div>
                            </div>
                        </div>
                        <div style="height:210px; position:relative;"><canvas id="ec-chart"></canvas></div>
                    </div>
                </div>
            `;

            const cF = document.getElementById('ec-filtros');
            const cS = document.getElementById('ec-solar');
            const cP = document.getElementById('ec-ptar');
            const cN = document.getElementById('ec-fert');
            let chart = null;

            function update() {
                const ph = 3.9 + (cF.checked ? 1.5 : 0) + (cS.checked ? 0.5 : 0);
                const o2 = 3.2 + (cP.checked ? 3.2 : 0) + (cN.checked ? 2.4 : 0);
                const co2 = 920 - (cS.checked ? 580 : 0) - (cF.checked ? 80 : 0);
                const salud = Math.round(((ph - 3.9) / 2.0) * 33 + ((o2 - 3.2) / 5.6) * 34 + ((920 - co2) / 660) * 33);

                const elPh = document.getElementById('ec-ph');
                elPh.textContent = ph.toFixed(1);
                elPh.style.color = ph >= 5.5 ? '#2ecc71' : '#ff3b6b';

                const elO2 = document.getElementById('ec-o2');
                elO2.textContent = `${o2.toFixed(1)} mg/L`;
                elO2.style.color = o2 >= 6.5 ? '#2ecc71' : '#f59e0b';

                const elCo2 = document.getElementById('ec-co2');
                elCo2.textContent = `${co2} t/d`;
                elCo2.style.color = co2 <= 400 ? '#2ecc71' : '#ff3b6b';

                const diag = document.getElementById('ec-diag');
                if (salud >= 85) { diag.className = 'ps-feedback-box show ok'; diag.innerHTML = `<strong>✔ Ecosistema Sostenible (${salud}/100):</strong> Lluvia en pH normal, río oxigenado y bajas emisiones de carbono.`; }
                else { diag.className = 'ps-feedback-box show err'; diag.innerHTML = `<strong>⚠ Alerta Ambiental (${salud}/100):</strong> Activa las medidas químicas y energéticas para restaurar el equilibrio.`; }

                if (chart) chart.destroy();
                chart = new Chart(document.getElementById('ec-chart').getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: ['Calidad Aire (pH Lluvia)', 'Salud Río (O₂ disuelto)', 'Reducción CO₂ (%)'],
                        datasets: [{
                            data: [Math.round(((ph - 3.5) / 2.5) * 100), Math.round((o2 / 9.0) * 100), Math.round(((1000 - co2) / 800) * 100)],
                            backgroundColor: ['#a855f7', '#38bdf8', '#2ecc71'],
                            borderRadius: 6
                        }]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false, animation: false,
                        scales: {
                            x: { ticks: { color: '#cbd5e1' }, grid: { display: false } },
                            y: { min: 0, max: 100, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        },
                        plugins: { legend: { display: false } }
                    }
                });
            }

            [cF, cS, cP, cN].forEach(el => el.onchange = update);
            update();
            return { setMode: () => {} };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'El CO₂ y el CH₄ (metano) acumulados en la atmósfera retienen calor irradiado por la superficie terrestre.', enunciado: '¿Qué fenómeno global intensifican estos gases?', opciones: ['Efecto invernadero / calentamiento global.', 'Lluvia alcalina.', 'Formación de ozono líquido.', 'Fusión nuclear oceánica.'], correcta: 'A', explicacion: 'CO₂ y CH₄ son los principales gases de efecto invernadero.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Observa el contraste entre chimeneas industriales y energías renovables:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m15_lluvia_acida.jpg" alt="Transición energética y lluvia ácida"></figure>`, enunciado: '¿Por qué reemplazar carbón por energía solar o eólica reduce simultáneamente el calentamiento global y la lluvia ácida?', opciones: ['Porque elimina la combustión fósil que genera tanto CO₂ (invernadero) como SO₂/NOₓ (lluvia ácida).', 'Porque los paneles solares absorben el ácido del suelo.', 'Porque las turbinas congelan el CO₂.', 'Porque la energía eólica produce gasolina limpia.'], correcta: 'A', explicacion: 'Evitar combustión fósil corta de raíz las emisiones de CO₂, SOₓ y NOₓ.' },
        { nivel: 3, competencia: 'uso', contexto: 'En una planta potabilizadora se añade cloro (Cl₂ o NaClO) en la etapa final del tratamiento.', enunciado: '¿Cuál es el propósito químico de la cloración del agua?', opciones: ['Desinfección: eliminar bacterias y microorganismos patógenos.', 'Aumentar la turbidez del agua.', 'Disolver la arena del fondo.', 'Convertir el agua en agua salada.'], correcta: 'A', explicacion: 'El cloro actúa como agente oxidante desinfectante.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En un experimento para evaluar si la concentración de un fertilizante aumenta la altura de plantas de maíz, se usan 4 dosis (0, 5, 10, 15 g/L) en macetas con igual tierra, luz y riego.', enunciado: '¿Cuál es la variable independiente y cuál la dependiente?', opciones: ['Independiente: concentración de fertilizante; Dependiente: altura de las plantas.', 'Independiente: altura; Dependiente: luz solar.', 'Independiente: tipo de maceta; Dependiente: dosis.', 'Ambas son variables de control.'], correcta: 'A', explicacion: 'Se manipula la concentración (VI) y se mide la altura (VD).' },
        { nivel: 5, competencia: 'explicacion', contexto: 'El carbón activado se utiliza en filtros caseros de agua potable porque posee millones de microporos con enorme área superficial.', enunciado: '¿Qué proceso físico ocurre en la superficie del carbón activado para remover olores y contaminantes orgánicos?', opciones: ['Adsorción física de las moléculas contaminantes sobre la superficie porosa del carbón.', 'Destilación a 100 °C.', 'Fusión nuclear.', 'Imantación de moléculas orgánicas.'], correcta: 'A', explicacion: 'La adsorción retiene contaminantes sobre la gran superficie del carbón activado.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'La tabla muestra el pH de tres lagos monitoreados durante 10 años cerca de una zona industrial:', visualHtml: `<table><thead><tr><th>Año</th><th>2016</th><th>2020</th><th>2024</th></tr></thead><tbody><tr><td><strong>pH promedio lago</strong></td><td>6,8</td><td>5,7</td><td>4,8</td></tr></tbody></table>`, enunciado: '¿Qué medida química industrial ataca la causa raíz de esta acidificación?', opciones: ['Instalar filtros desulfuradores (lavadores de gases con CaCO₃) en las chimeneas para atrapar SO₂ antes de emitirse.', 'Aumentar la altura de las chimeneas sin filtrar.', 'Agregar ácido sulfúrico al lago.', 'Apagar los medidores de pH.'], correcta: 'A', explicacion: 'Atrapar SO₂ en la fuente evita la formación de H₂SO₄ en las nubes.' },
        { nivel: 7, competencia: 'uso', contexto: 'Al descomponer residuos orgánicos en un biodigestor anaerobio (sin oxígeno) se produce biogás rico en metano (CH₄).', enunciado: '¿Por qué aprovechar el biogás como combustible reduce el impacto ambiental de los rellenos sanitarios?', opciones: ['Porque evita que el metano (gas invernadero ~25× más potente que el CO₂) escape libremente a la atmósfera y reemplaza combustibles fósiles.', 'Porque el biodigestor destruye átomos de carbono.', 'Porque el metano es un gas noble.', 'Porque produce lluvia ácida.'], correcta: 'A', explicacion: 'Quemar CH₄ para generar energía evita su emisión directa y sustituye gas fósil.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Los océanos absorben cerca del 25% del CO₂ emitido por actividades humanas, formando ácido carbónico (H₂CO₃).', enunciado: '¿Por qué la acidificación oceánica amenaza gravemente a los arrecifes de coral y moluscos?', opciones: ['Porque el exceso de H⁺ disuelve y dificulta la formación de sus esqueletos y conchas de carbonato de calcio (CaCO₃).', 'Porque el CO₂ congela el mar tropical.', 'Porque los corales necesitan pH = 2.', 'Porque aumenta el oxígeno al 100%.'], correcta: 'A', explicacion: 'El medio más ácido reduce los iones CO₃²⁻ disponibles para construir CaCO₃.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Una empresa prueba un nuevo jabón biodegradable comparándolo con un jabón tradicional en 20 muestras de agua de río, pero olvida incluir un grupo control (agua de río sin jabón).', enunciado: '¿Por qué es indispensable el grupo control en esta investigación?', opciones: ['Para establecer la línea base natural del río (pH, O₂ y microorganismos) y comprobar si los cambios observados se deben realmente a los jabones.', 'Para gastar más reactivos.', 'Porque sin grupo control el jabón no hace espuma.', 'No es necesario un grupo control en ciencias.'], correcta: 'A', explicacion: 'El grupo control permite atribuir con validez los efectos observados al tratamiento.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un gráfico muestra que entre 1960 y 2025 la concentración atmosférica de CO₂ subió de 315 ppm a 425 ppm y la anomalía térmica global subió +1,1 °C.', enunciado: '¿Cuál afirmación refleja un análisis científico riguroso de esta evidencia?', opciones: ['Existe una fuerte correlación positiva consistente con el mecanismo físico de absorción infrarroja del CO₂, respaldando la necesidad de reducir emisiones fósiles.', 'El aumento de CO₂ demuestra que el sol se apagó.', 'Como 425 ppm es un porcentaje pequeño, es imposible que afecte el clima.', 'Los datos prueban que la temperatura bajó en 2025.'], correcta: 'A', explicacion: 'La evidencia empírica + el mecanismo físico-químico del efecto invernadero sustentan la relación causal.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El pH natural del agua de lluvia limpia es ~5,6 por el CO₂ atmosférico. Se considera lluvia ácida cuando su pH cae por debajo de 5,6.', enunciado: '¿Cuál lectura corresponde a lluvia ácida severa?', opciones: ['pH = 4,0.', 'pH = 7,0.', 'pH = 8,2.', 'pH = 6,5.'], correcta: 'A', explicacion: 'pH 4,0 es significativamente menor que 5,6.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'El reciclaje de aluminio ahorra cerca del 95% de la energía eléctrica requerida para extraerlo desde la bauxita mineral.', enunciado: '¿Por qué reciclar aluminio reduce las emisiones de CO₂?', opciones: ['Porque fundir aluminio reciclado exige mucha menos energía (y quema de combustibles) que la electrólisis industrial de la bauxita.', 'Porque el aluminio reciclado absorbe CO₂ del aire.', 'Porque la bauxita es un plástico.', 'Porque no requiere fundición.'], correcta: 'A', explicacion: 'Menor consumo energético → menores emisiones asociadas.' },
        { nivel: 3, competencia: 'uso', contexto: 'El bioetanol combustible se obtiene por fermentación alcohólica de azúcares de caña de azúcar o maíz.', enunciado: '¿Qué compuesto químico se produce en la fermentación de la glucosa (C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂)?', opciones: ['Etanol (C₂H₅OH) y dióxido de carbono.', 'Metano y cloro.', 'Ácido sulfúrico.', 'Hierro puro.'], correcta: 'A', explicacion: 'Fermentación anaerobia produce etanol y CO₂.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Un equipo estudia cómo afecta el pH del agua al crecimiento de semillas de fríjol usando soluciones a pH 4, 5, 6 y 7.', enunciado: '¿Qué variables deben permanecer CONSTANTES (variables de control)?', opciones: ['Tipo de semilla, cantidad de luz, temperatura y volumen de riego diario.', 'El pH de las soluciones.', 'La longitud final de las raíces.', 'Cambiar el tipo de planta en cada pH.'], correcta: 'A', explicacion: 'Todo excepto el pH (VI) y el crecimiento (VD) debe controlarse.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Los detergentes antiguos con alto contenido de fosfatos fueron prohibidos en muchos países para proteger lagos y embalses.', enunciado: '¿Qué problema ecológico buscaba evitar esta prohibición?', opciones: ['La eutrofización acelerada y pérdida de oxígeno disuelto en cuerpos de agua.', 'La congelación de los lagos.', 'La evaporación del océano.', 'La formación de lluvia alcalina.'], correcta: 'A', explicacion: 'Los fosfatos son nutrientes limitantes que disparan floraciones algales (eutrofización).' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un investigador mide la remoción de colorante en agua con 3 dosis de carbón activado (1 g, 2 g, 4 g) en 100 mL durante 30 min:', visualHtml: `<table><thead><tr><th>Dosis carbón (g)</th><th>Remoción colorante (%)</th></tr></thead><tbody><tr><td>1</td><td>45%</td></tr><tr><td>2</td><td>82%</td></tr><tr><td>4</td><td>96%</td></tr></tbody></table>`, enunciado: '¿Qué tendencia muestran los datos?', opciones: ['A mayor masa de carbón activado mayor remoción de colorante, tendiendo a saturarse cerca del 100%.', 'El carbón no remueve colorante.', '1 g remueve más que 4 g.', 'La remoción es inversamente proporcional a la dosis.'], correcta: 'A', explicacion: 'Mayor masa de adsorbente → más sitios activos → mayor remoción.' },
        { nivel: 7, competencia: 'uso', contexto: 'Las pilas usadas contienen metales pesados como cadmio (Cd), mercurio (Hg) y plomo (Pb).', enunciado: '¿Por qué NO deben desecharse en la basura común ni enterrarse cerca de fuentes de agua?', opciones: ['Porque los metales pesados NO se biodegradan, se lixivian hacia aguas subterráneas y se bioacumulan en la cadena alimentaria.', 'Porque explotan al contacto con tierra seca.', 'Porque se evaporan instantáneamente.', 'Porque fertilizan los ríos.'], correcta: 'A', explicacion: 'Los elementos metálicos tóxicos son persistentes y bioacumulables.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Los clorofluorocarbonos (CFC) usados antiguamente en refrigeradores destruían la capa de ozono (O₃) estratosférica.', enunciado: '¿Por qué una sola molécula de cloro liberada de un CFC podía destruir miles de moléculas de O₃?', opciones: ['Porque el radical cloro actúa como catalizador en una reacción en cadena, regenerándose tras destruir cada molécula de ozono.', 'Porque el cloro pesa mil veces más que el ozono.', 'Porque el CFC se multiplica por mitosis.', 'Porque el ozono es un sólido pesado.'], correcta: 'A', explicacion: 'Ciclo catalítico del cloro radicalario en la estratosfera.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante realiza un solo ensayo de filtración de agua turbia y concluye que su filtro es 100% confiable para cualquier río del país.', enunciado: '¿Qué principio del método científico falta para respaldar una conclusión tan general?', opciones: ['Replicación (repetir ensayos para evaluar variabilidad) y probar muestras representativas con distintos tipos de contaminantes (químicos y microbiológicos).', 'Cambiar el color del recipiente.', 'Hacer el ensayo sin medir resultados.', 'Usar menos agua.'], correcta: 'A', explicacion: 'Un solo ensayo no permite evaluar reproducibilidad ni generalizar a otros contaminantes.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Para evaluar si un catalizador metálico reduce las emisiones de NOₓ en un motor, se miden emisiones con y sin catalizador a las mismas revoluciones, combustible y temperatura ambiente.', enunciado: '¿Qué hace científicamente sólido a este protocolo experimental?', opciones: ['El control riguroso de variables (motor, combustible, RPM, temperatura) y la comparación directa contra un control sin catalizador.', 'Que no se midieron los gases.', 'Que se usaron combustibles distintos en cada prueba.', 'Que se cambió la temperatura en 40 °C.'], correcta: 'A', explicacion: 'Aislar una única variable independiente con grupo control asegura validez interna.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 15, { fase1, fase2, fase3, fase4 });
    }
})();

