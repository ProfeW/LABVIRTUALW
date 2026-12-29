/* ==========================================================================
   BIOLOGÍA 11° — PERIODO 4: Salud Preventiva, Sexualidad y Conservación
   Subtemas 4.1 a 4.5 + 25 Preguntas Tipo ICFES (Mini-Tests + Macro-Test 25)
   ========================================================================== */

(function () {
    const subtemas = [
        // ---------------------------------------------------------------------
        // 4.1 NUTRICIÓN HUMANA Y BIOMOLÉCULAS
        // ---------------------------------------------------------------------
        {
            id: 'p4_s1', codigo: '4.1', titulo: 'Nutrición humana y biomoléculas',
            resumen: 'Carbohidratos, lípidos, proteínas, ácidos nucleicos, vitaminas y minerales, balance energético y lectura de etiquetas nutricionales.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Auto-and_heterotrophs-es.svg?width=900',
                    titulo: 'Flujo de Biomoléculas y Nutrición (en español)',
                    pie: 'Cómo las biomoléculas producidas por organismos autótrofos sustentan la nutrición energética y estructural humana.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-wheat-awn"></i> Carbohidratos (4 kcal/g)</h4>
                        <p>Fuente de <strong>energía inmediata</strong> (glucosa, almidón, frutas, cereales integrales). Los azúcares simples ultraprocesados generan picos bruscos de insulina.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#ef4444;">
                        <h4><i class="fa-solid fa-droplet"></i> Lípidos (9 kcal/g)</h4>
                        <p><strong>Reserva energética</strong> de largo plazo, aislante térmico, hormonas esteroideas y componente estructural de la membrana celular (fosfolípidos).</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-dumbbell"></i> Proteínas (4 kcal/g) y Micronutrientes</h4>
                        <p>Formadas por aminoácidos; cumplen funciones <strong>estructurales</strong> (músculo, colágeno), <strong>enzimáticas</strong> y de <strong>defensa</strong> (anticuerpos). Vitaminas y minerales (hierro, calcio) regulan reacciones vitales.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.3);">
                    <svg viewBox="0 0 720 190" style="width:100%; max-width:720px; display:block; margin:auto;">
                        <text x="190" y="20" text-anchor="middle" fill="#2ecc71" font-size="14" font-weight="800">PLATO SALUDABLE EQUILIBRADO</text>
                        <circle cx="190" cy="108" r="72" fill="#0f172a" stroke="#2ecc71" stroke-width="3"/>
                        <path d="M190,108 L190,36 A72,72 0 0,0 190,180 Z" fill="#14532d"/>
                        <path d="M190,108 L190,36 A72,72 0 0,1 262,108 Z" fill="#7c2d12"/>
                        <path d="M190,108 L262,108 A72,72 0 0,1 190,180 Z" fill="#1e3a5f"/>
                        <text x="150" y="108" text-anchor="middle" fill="#bbf7d0" font-size="10.5" font-weight="800">50% Verduras</text>
                        <text x="150" y="122" text-anchor="middle" fill="#bbf7d0" font-size="9.5">y Frutas</text>
                        <text x="224" y="84" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="800">25% Carbs</text>
                        <text x="224" y="142" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="800">25% Prot.</text>

                        <rect x="340" y="34" width="350" height="142" rx="12" fill="#13221a" stroke="#38bdf8" stroke-width="2"/>
                        <text x="515" y="58" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">LECTURA CLAVE DE ETIQUETA NUTRICIONAL</text>
                        <text x="360" y="84" fill="#e2e8f0" font-size="11.5">1. Revisa siempre el <strong>tamaño de la porción</strong> (ej. 1 paquete = 3 porciones).</text>
                        <text x="360" y="108" fill="#fde68a" font-size="11.5">2. Vigila <strong>azúcares añadidos</strong> y <strong>sodio</strong> (sellos de advertencia).</text>
                        <text x="360" y="132" fill="#86efac" font-size="11.5">3. Prioriza <strong>fibra dietaria</strong>, proteínas y grasas insaturadas.</text>
                        <text x="360" y="156" fill="#94a3b8" font-size="11">Calorías totales = (g Carbs × 4) + (g Prot × 4) + (g Grasa × 9)</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Alimento ultraprocesado vs. comida balanceada', html: '<p>Una bebida azucarada aporta 40 g de azúcar simple sin fibra ni proteína → pico rápido de glucosa y hambre en 1 hora. Un almuerzo con arroz integral, fríjol, huevo y ensalada libera energía gradualmente y aporta aminoácidos esenciales.</p>' },
                { titulo: 'Deficiencia de hierro (Anemia ferropénica)', html: '<p>El hierro (Fe) es parte central de la <strong>hemoglobina</strong>. Sin suficiente hierro en la dieta, los glóbulos rojos transportan menos O<sub>2</sub> y aparece fatiga y palidez.</p>' }
            ],
            video: { titulo: 'Carbohidratos y Biomoléculas: Funciones y Ejemplos', canal: 'A Cierta Ciencia', embedId: '9_p8ucAG3Iw', busqueda: 'A Cierta Ciencia carbohidratos biomoleculas' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Un deportista que entrena levantamiento de pesas busca reparar las microrroturas de sus fibras musculares después del entrenamiento.',
                    enunciado: '¿Qué biomolécula es indispensable incrementar prioritariamente en su dieta para construir tejido muscular?',
                    opciones: ['Proteínas (fuente de aminoácidos esenciales).', 'Solo azúcares refinados.', 'Ácidos nucleicos sintéticos.', 'Exclusivamente sodio.'],
                    correcta: 'A', explicacion: 'Las proteínas aportan los aminoácidos necesarios para la reparación y síntesis de fibras musculares.',
                    distractores: { B: 'Aportan energía rápida, no estructura muscular.', C: 'No son bloque estructural del músculo.', D: 'Es un electrolito mineral.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Analiza la tabla nutricional por porción (30 g) de dos cereales de desayuno:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Nutriente (por 30 g)</th><th>Cereal A</th><th>Cereal B</th></tr></thead><tbody><tr><td>Azúcares añadidos</td><td>14 g</td><td>2 g</td></tr><tr><td>Fibra dietaria</td><td>0,5 g</td><td>6,5 g</td></tr><tr><td>Proteína</td><td>1,5 g</td><td>5,0 g</td></tr></tbody></table>`,
                    enunciado: '¿Cuál cereal es más saludable para evitar picos bruscos de glucosa y mantener saciedad?',
                    opciones: ['El Cereal B, porque tiene bajo azúcar añadido y alto contenido de fibra y proteína.', 'El Cereal A, porque tiene más azúcar.', 'Ambos son nutricionalmente equivalentes.', 'Ninguno aporta carbohidratos.'],
                    correcta: 'A', explicacion: 'La fibra y proteína retardan la absorción de glucosa evitando picos de insulina.',
                    distractores: { B: '14 g de azúcar en 30 g es casi 50 % azúcar puro.', C: 'Son muy diferentes.', D: 'Ambos cereales contienen carbohidratos.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'Una paciente presenta cansancio crónico, mareo y niveles bajos de hemoglobina en su examen de sangre.',
                    enunciado: '¿La deficiencia de qué mineral está directamente asociada a esta condición (anemia)?',
                    opciones: ['Hierro (Fe), necesario para que la hemoglobina transporte oxígeno.', 'Sodio (Na).', 'Flúor (F).', 'Mercurio (Hg).'],
                    correcta: 'A', explicacion: 'El grupo hemo de la hemoglobina requiere hierro para enlazar O₂.',
                    distractores: { B: 'El sodio regula presión y potenciales nerviosos.', C: 'Protege el esmalte dental.', D: 'Es un metal pesado tóxico.' }
                },
                {
                    nivel: 4, competencia: 'uso',
                    contexto: 'Una galleta contiene 10 g de carbohidratos, 2 g de proteína y 5 g de grasa.',
                    enunciado: '¿Cuántas kilocalorías aproximadas aporta esta galleta (4 kcal/g carbs y prot; 9 kcal/g grasa)?',
                    opciones: ['93 kcal (40 + 8 + 45 = 93).', '17 kcal.', '68 kcal.', '153 kcal.'],
                    correcta: 'A', explicacion: '10×4 = 40; 2×4 = 8; 5×9 = 45 → Total = 93 kcal.',
                    distractores: { B: 'Solo sumó los gramos.', C: 'Multiplicó la grasa por 4 en vez de 9.', D: 'Multiplicó todo por 9.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'Algunas dietas extremas proponen eliminar el 100 % de los lípidos (grasas) de la alimentación.',
                    enunciado: '¿Por qué eliminar completamente las grasas saludables es perjudicial para el organismo?',
                    opciones: ['Porque los lípidos son esenciales para formar membranas celulares, sintetizar hormonas y absorber vitaminas liposolubles (A, D, E, K).', 'Porque sin grasa se detiene la fotosíntesis.', 'Porque los lípidos son la única fuente de ADN.', 'Porque las proteínas se convierten en agua sin grasa.'],
                    correcta: 'A', explicacion: 'Las grasas saludables (omega-3, aceite de oliva, aguacate) cumplen funciones estructurales y hormonales vitales.',
                    distractores: { B: 'Los humanos no fotosintetizan.', C: 'El ADN es un ácido nucleico.', D: 'Falso químicamente.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 4.2 PREVENCIÓN DE ENFERMEDADES
        // ---------------------------------------------------------------------
        {
            id: 'p4_s2', codigo: '4.2', titulo: 'Prevención de enfermedades y sustancias psicoactivas',
            resumen: 'Enfermedades infecciosas vs. crónicas no transmisibles, efecto de drogas/alcohol en la sinapsis (dopamina) y hábitos protectores.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chemical_synapse_schema_cropped_es.jpg?width=900',
                    titulo: 'Sinapsis Neuronal: Sitio de Acción de Sustancias Psicoactivas',
                    pie: 'Las drogas y el alcohol alteran la liberación y recaptación de neurotransmisores como la dopamina en este espacio sináptico.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-virus"></i> Infecciosas vs. Crónicas No Transmisibles</h4>
                        <ul>
                            <li><strong>Infecciosas:</strong> causadas por patógenos (virus, bacterias, hongos, parásitos) o vectores como el mosquito <em>Aedes aegypti</em> (dengue). Se previenen con vacunas, higiene, agua potable y control de vectores.</li>
                            <li><strong>Crónicas (no infecciosas):</strong> diabetes tipo 2, hipertensión, cardiopatías. Se previenen con dieta equilibrada, ejercicio, buen sueño y evitando tabaco/alcohol.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#ef4444;">
                        <h4><i class="fa-solid fa-brain"></i> Sustancias Psicoactivas y Sinapsis</h4>
                        <p>El alcohol, la nicotina y otras drogas alteran la comunicación sináptica modificando la liberación o recaptación de neurotransmisores como la <strong>dopamina</strong> (circuito de recompensa), generando <strong>tolerancia</strong> (necesitar más dosis) y <strong>dependencia/adicción</strong>.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(239,68,68,0.3);">
                    <svg viewBox="0 0 740 175" style="width:100%; max-width:740px; display:block; margin:auto;">
                        <text x="370" y="20" text-anchor="middle" fill="#f87171" font-size="14" font-weight="800">ALTERACIÓN DE LA SINAPSIS POR SUSTANCIAS PSICOACTIVAS</text>
                        <rect x="30" y="42" width="315" height="115" rx="12" fill="#14532d" stroke="#2ecc71" stroke-width="2"/>
                        <text x="187" y="68" text-anchor="middle" fill="#4ade80" font-size="12.5" font-weight="800">SINAPSIS NORMAL</text>
                        <text x="187" y="96" text-anchor="middle" fill="#e2e8f0" font-size="11">Liberación regulada de dopamina</text>
                        <text x="187" y="116" text-anchor="middle" fill="#cbd5e1" font-size="11">Recaptación normal → receptores sanos</text>
                        <text x="187" y="140" text-anchor="middle" fill="#86efac" font-size="10.5">Bienestar equilibrado sin dependencia</text>

                        <rect x="395" y="42" width="315" height="115" rx="12" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
                        <text x="552" y="68" text-anchor="middle" fill="#fca5a5" font-size="12.5" font-weight="800">CON SUSTANCIA PSICOACTIVA</text>
                        <text x="552" y="96" text-anchor="middle" fill="#e2e8f0" font-size="11">Sobrecarga artificial de dopamina / bloqueo</text>
                        <text x="552" y="116" text-anchor="middle" fill="#fde68a" font-size="11">El cerebro reduce receptores (tolerancia)</text>
                        <text x="552" y="140" text-anchor="middle" fill="#fca5a5" font-size="10.5">Síndrome de abstinencia y adicción</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Prevención del dengue vs. diabetes tipo 2', html: '<p>El <strong>dengue</strong> es viral transmitido por vector: se previene eliminando criaderos de agua estancada donde se reproduce <em>Aedes aegypti</em>. La <strong>diabetes tipo 2</strong> no es contagiosa: se previene con actividad física regular y dieta baja en ultraprocesados.</p>' },
                { titulo: '¿Por qué surge la tolerancia en las adicciones?', html: '<p>Al recibir picos artificiales repetidos de dopamina, las neuronas disminuyen sus receptores para protegerse; entonces la persona necesita dosis cada vez mayores solo para sentirse "normal".</p>' }
            ],
            videos: [
                { titulo: 'Sistema Nervioso: Neuronas y Sinapsis', canal: 'Arriba la Ciencia', embedId: 'vH_5u_QcslU' },
                { titulo: 'Mecanismo de la Adicción a las Drogas en el Cerebro', canal: 'Alila Medical Media en Español', embedId: 'YXzlQFMFgLw' }
            ],
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Tras fuertes lluvias en un municipio cálido aumentan los casos de dengue.',
                    enunciado: '¿Cuál medida comunitaria es la más efectiva para cortar la transmisión del dengue?',
                    opciones: ['Lavar tanques, tapar recipientes y eliminar llantas o charcos donde se crían larvas del mosquito Aedes aegypti.', 'Tomar antibióticos preventivos toda la familia.', 'Evitar hacer ejercicio físico.', 'Cerrar todas las ventanas por un año sin limpiar criaderos.'],
                    correcta: 'A', explicacion: 'Sin criaderos de agua limpia estancada se interrumpe el ciclo reproductivo del mosquito vector.',
                    distractores: { B: 'El dengue es un virus, los antibióticos no sirven.', C: 'No tiene relación.', D: 'No elimina el vector.' }
                },
                {
                    nivel: 2, competencia: 'explicacion',
                    contexto: 'Una droga estimulante bloquea las proteínas transportadoras encargadas de recaptar la dopamina en el espacio sináptico.',
                    enunciado: '¿Cuál es el efecto inmediato en la sinapsis y a largo plazo en el cerebro?',
                    opciones: ['Inicialmente se acumula exceso de dopamina generando euforia artificial, pero con el tiempo el cerebro reduce sus receptores generando tolerancia y dependencia.', 'Se destruyen todos los glóbulos rojos.', 'Se mejora permanentemente la memoria sin efectos secundarios.', 'Se detiene el latido del corazón al instante en todos los casos.'],
                    correcta: 'A', explicacion: 'El exceso repetido de dopamina provoca neuroadaptación (menos receptores), base biológica de la adicción.',
                    distractores: { B: 'Actúa en el sistema nervioso.', C: 'Al contrario, deteriora el sistema nervioso.', D: 'El mecanismo clave es la tolerancia sináptica.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'Un estudio de salud pública sigue a 2.000 adultos durante 10 años:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Grupo</th><th>Hábito</th><th>Incidencia Diabetes Tipo 2</th><th>Incidencia Hipertensión</th></tr></thead><tbody><tr><td>1</td><td>Sedentario + alto consumo de bebidas azucaradas</td><td>19 %</td><td>31 %</td></tr><tr><td>2</td><td>Ejercicio 150 min/sem + dieta balanceada</td><td>3 %</td><td>9 %</td></tr></tbody></table>`,
                    enunciado: '¿Qué conclusión respaldan los datos epidemiológicos?',
                    opciones: ['Los hábitos protectores (ejercicio y dieta balanceada) reducen drásticamente el riesgo de enfermedades crónicas no transmisibles.', 'La diabetes tipo 2 se contagia por el aire.', 'El ejercicio aumenta la hipertensión.', 'La dieta no tiene relación con la diabetes.'],
                    correcta: 'A', explicacion: 'El grupo 2 redujo a menos de un tercio la incidencia de hipertensión y más de seis veces la de diabetes tipo 2.',
                    distractores: { B: 'No es infecciosa.', C: 'La redujo de 31 % a 9 %.', D: 'Muestra fuerte asociación protectora.' }
                },
                {
                    nivel: 4, competencia: 'uso',
                    contexto: '¿Cuál de las siguientes parejas contiene UNA enfermedad infecciosa y UNA enfermedad crónica no transmisible?',
                    enunciado: 'Selecciona la opción correcta:',
                    opciones: ['Tuberculosis (bacteria) e Hipertensión arterial.', 'Dengue y Gripa.', 'Diabetes tipo 2 y Cáncer de piel.', 'Malaria y Sarampión.'],
                    correcta: 'A', explicacion: 'La tuberculosis es bacteriana infecciosa; la hipertensión es crónica no infecciosa.',
                    distractores: { B: 'Ambas son infecciosas virales.', C: 'Ambas son no transmisibles.', D: 'Ambas son infecciosas.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'El consumo de alcohol en adolescentes tiene un impacto mayor que en adultos mayores.',
                    enunciado: '¿Cuál es la razón neurobiológica principal?',
                    opciones: ['Porque la corteza prefrontal (encargada del juicio y autocontrol) continúa madurando hasta cerca de los 25 años y es altamente vulnerable a neurotoxinas.', 'Porque los adolescentes no tienen neuronas.', 'Porque el hígado adolescente no produce enzimas.', 'Porque el alcohol solo actúa en personas menores de 18 años.'],
                    correcta: 'A', explicacion: 'El cerebro adolescente está en remodelación sináptica activa, aumentando el riesgo de daño cognitivo y adicción.',
                    distractores: { B: 'Tienen miles de millones de neuronas.', C: 'Sí produce enzimas hepáticas.', D: 'Afecta a todas las edades, pero más al cerebro en desarrollo.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 4.3 REPRODUCCIÓN HUMANA, ANTICONCEPCIÓN E ITS
        // ---------------------------------------------------------------------
        {
            id: 'p4_s3', codigo: '4.3', titulo: 'Reproducción humana, anticoncepción e ITS',
            resumen: 'Ciclo menstrual (FSH, LH, estrógenos, progesterona, ovulación), métodos anticonceptivos y prevención de ITS (VIH, VPH, sífilis).',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/MenstrualCycle2_es.svg?width=900',
                    titulo: 'Ciclo Menstrual Completo (Hormonas, Ovario y Endometrio)',
                    pie: 'Sincronización entre temperatura basal, hormonas hipofisarias (FSH/LH), ovulación en el día 14 y grosor del endometrio.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#f472b6;">
                        <h4><i class="fa-solid fa-calendar-days"></i> Ciclo Menstrual (28 días promedio)</h4>
                        <ul>
                            <li><strong>Días 1–5 (Menstruación):</strong> desprendimiento del endometrio al bajar progesterona y estrógenos.</li>
                            <li><strong>Días 6–13 (Fase folicular):</strong> la <strong>FSH</strong> madura el folículo y suben los <strong>estrógenos</strong>.</li>
                            <li><strong>Día ~14 (Ovulación):</strong> un pico brusco de hormona <strong>LH</strong> libera el óvulo.</li>
                            <li><strong>Días 15–28 (Fase lútea):</strong> sube la <strong>progesterona</strong> para engrosar y mantener el endometrio por si hay fecundación.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-shield-heart"></i> Métodos Anticonceptivos e ITS</h4>
                        <ul>
                            <li><strong>De barrera (Condón masculino/femenino):</strong> <strong>ÚNICOS</strong> que previenen tanto embarazos como <strong>Infecciones de Transmisión Sexual (ITS)</strong> (VIH, VPH, sífilis, gonorrea).</li>
                            <li><strong>Hormonales (píldora, implante, inyección):</strong> inhiben la ovulación (muy eficaces contra embarazo, <strong>0 % protección contra ITS</strong>).</li>
                            <li><strong>DIU y definitivos (vasectomía/ligadura):</strong> altísima eficacia anticonceptiva, sin protección contra ITS.</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(244,114,182,0.3);">
                    <div style="font-size:0.95rem; color:#f472b6; font-weight:700; margin-bottom:8px;">Dinámica Hormonal del Ciclo Menstrual (Días 1 a 28 — Pico de LH en Día 14 = Ovulación)</div>
                    <canvas id="bio-chart-ciclo" height="145"></canvas>
                </div>
            `,
            onRender: function (root, charts) {
                const ctx = root.querySelector('#bio-chart-ciclo');
                if (!ctx || typeof Chart === 'undefined') return;
                charts.push(new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['D1', 'D4', 'D7', 'D10', 'D12', 'D14 (Ovul.)', 'D17', 'D21', 'D25', 'D28'],
                        datasets: [
                            { label: 'LH (dispara ovulación)', data: [10, 12, 14, 18, 35, 95, 16, 12, 10, 10], borderColor: '#f59e0b', tension: 0.35 },
                            { label: 'Estrógenos', data: [18, 22, 35, 60, 82, 55, 42, 52, 38, 20], borderColor: '#f472b6', tension: 0.35 },
                            { label: 'Progesterona', data: [5, 5, 6, 7, 8, 15, 55, 85, 60, 12], borderColor: '#38bdf8', tension: 0.35 }
                        ]
                    },
                    options: {
                        responsive: true,
                        plugins: { legend: { labels: { color: '#e2e8f0' } } },
                        scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' } } }
                    }
                }));
            },
            ejemplos: [
                { titulo: '¿Por qué la píldora o el implante NO previenen el VIH ni el VPH?', html: '<p>Los métodos hormonales evitan la ovulación mediante hormonas sintéticas, pero no crean ninguna barrera física frente a fluidos sexuales donde viajan virus y bacterias. La <strong>doble protección</strong> combina un método anticonceptivo eficaz + <strong>condón</strong>.</p>' },
                { titulo: 'Vacuna contra el VPH (Virus del Papiloma Humano)', html: '<p>La vacunación temprana contra el VPH entrena al sistema inmune para prevenir las cepas virales causantes de la mayoría de casos de cáncer de cuello uterino.</p>' }
            ],
            videos: [
                { titulo: 'Así Funciona tu Ciclo Menstrual: Fases y Ovulación', canal: 'Embarazo & Bebés', embedId: 'H5Jq8pzNro8' },
                { titulo: 'Métodos Anticonceptivos: Clasificación, Tipos y Eficiencia', canal: 'A Cierta Ciencia', embedId: 'SdPU4AQA4jc' }
            ],
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Una pareja joven desea evitar tanto un embarazo no planeado como el contagio de Infecciones de Transmisión Sexual (ITS).',
                    enunciado: '¿Qué método es indispensable incluir para lograr protección contra ITS?',
                    opciones: ['El condón (método de barrera).', 'Únicamente las pastillas anticonceptivas.', 'El dispositivo intrauterino (DIU) solo.', 'El método del ritmo.'],
                    correcta: 'A', explicacion: 'El condón es el único método que forma barrera física impidiendo el paso de fluidos con virus o bacterias.',
                    distractores: { B: 'Solo previene embarazo.', C: 'No protege contra ITS.', D: 'No protege contra ITS y tiene baja eficacia.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Observa la gráfica hormonal del ciclo menstrual de 28 días presentada arriba.',
                    enunciado: '¿Qué hormona alcanza un pico brusco justo antes del día 14 para desencadenar la ovulación?',
                    opciones: ['La hormona luteinizante (LH).', 'La progesterona.', 'La insulina.', 'La adrenalina.'],
                    correcta: 'A', explicacion: 'El pico agudo de LH induce la ruptura del folículo maduro y la liberación del óvulo (ovulación).',
                    distractores: { B: 'La progesterona sube después de la ovulación (fase lútea).', C: 'Regula glucosa.', D: 'Respuesta de estrés.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'El implante subdérmico libera continuamente pequeñas dosis de progestina (hormona).',
                    enunciado: '¿Cómo impide principalmente el embarazo este método?',
                    opciones: ['Inhibe el pico de LH evitando la ovulación y espesa el moco cervical dificultando el paso de espermatozoides.', 'Destruye físicamente los ovarios.', 'Crea una barrera contra el VIH.', 'Aumenta la producción de óvulos.'],
                    correcta: 'A', explicacion: 'Mantiene niveles hormonales que suprimen la ovulación y espesan el moco cervical.',
                    distractores: { B: 'Es completamente reversible.', C: 'No protege contra ITS.', D: 'Inhibe la ovulación.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Una tabla médica compara la tasa de embarazos al año por cada 100 mujeres con uso típico:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Método</th><th>Embarazos / 100 mujeres·año</th><th>Protege ITS</th></tr></thead><tbody><tr><td>Implante subdérmico</td><td>0,1</td><td>No</td></tr><tr><td>Condón masculino</td><td>13 (uso típico) / 2 (perfecto)</td><td>Sí</td></tr><tr><td>Método del ritmo</td><td>24</td><td>No</td></tr></tbody></table>`,
                    enunciado: 'Si una mujer prioriza la máxima protección simultánea contra embarazo e ITS, ¿qué estrategia recomienda la evidencia?',
                    opciones: ['Doble protección: usar implante subdérmico (o DIU) junto con condón en cada relación.', 'Usar únicamente el método del ritmo.', 'Usar solo implante sin condón con nuevas parejas.', 'No usar ningún método.'],
                    correcta: 'A', explicacion: 'Combina 99,9 % de eficacia anticonceptiva con barrera física contra ITS.',
                    distractores: { B: '24 % de fallo y sin protección ITS.', C: 'Deja expuesta a ITS.', D: 'Máximo riesgo.' }
                },
                {
                    nivel: 5, competencia: 'uso',
                    contexto: 'La sífilis y la gonorrea son causadas por bacterias, mientras que el VIH y el VPH son causados por virus.',
                    enunciado: '¿Qué diferencia práctica implica esto en su tratamiento médico?',
                    opciones: ['La sífilis y gonorrea se curan con antibióticos específicos, mientras VIH y VPH no se curan con antibióticos (requieren antivirales/vacuna preventiva).', 'Todas se curan con la misma dosis de antibiótico.', 'Ninguna requiere atención médica.', 'El VIH se cura tomando vitamina C.'],
                    correcta: 'A', explicacion: 'Los antibióticos solo eliminan bacterias; las infecciones virales requieren manejo antirretroviral o vacunación (VPH).',
                    distractores: { B: 'Los virus no responden a antibióticos.', C: 'Todas requieren diagnóstico y manejo médico.', D: 'Falso.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 4.4 GRANDES CAMBIOS E IMPACTOS AMBIENTALES
        // ---------------------------------------------------------------------
        {
            id: 'p4_s4', codigo: '4.4', titulo: 'Grandes cambios e impactos ambientales',
            resumen: 'Efecto invernadero natural vs. calentamiento global (CO₂, CH₄), adelgazamiento de la capa de ozono (CFCs), lluvia ácida y acidificación oceánica.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Greenhouse_Effect.svg?width=900',
                    titulo: 'Balance Energético y Efecto Invernadero',
                    pie: 'Cómo la radiación solar entra a la atmósfera y los gases invernadero (CO₂, CH₄, H₂O) retienen parte del calor infrarrojo.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-temperature-arrow-up"></i> Efecto Invernadero vs. Calentamiento Global</h4>
                        <p>El <strong>efecto invernadero natural</strong> mantiene la Tierra a ~15 °C (sin él estaría a −18 °C). El problema actual es su <strong>intensificación acelerada</strong> por exceso de gases antropogénicos: <strong>CO<sub>2</sub></strong> (combustibles fósiles, deforestación) y <strong>CH<sub>4</sub></strong> (ganadería extensiva, rellenos sanitarios).</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-sun"></i> Capa de Ozono (¡No confundir!)</h4>
                        <p>La <strong>capa de ozono (O<sub>3</sub>)</strong> en la estratosfera filtra la <strong>radiación UV</strong> dañina. Fue destruida por gases <strong>CFCs</strong> (refrigerantes/aerosoles antiguos). <strong>No es la causa principal del calentamiento global</strong>, y se está recuperando gracias al Protocolo de Montreal.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#ef4444;">
                        <h4><i class="fa-solid fa-cloud-rain"></i> Lluvia Ácida y Acidificación Oceánica</h4>
                        <p>Los óxidos de azufre y nitrógeno (SO<sub>x</sub>, NO<sub>x</sub>) forman lluvia ácida (pH &lt; 5,6). Además, el exceso de CO<sub>2</sub> disuelto en el mar forma ácido carbónico que reduce el pH oceánico y daña los <strong>arrecifes de coral</strong>.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(245,158,11,0.3);">
                    <div style="font-size:0.95rem; color:#f59e0b; font-weight:700; margin-bottom:8px;">Tendencia Histórica: Concentración de CO₂ Atmosférico (ppm) vs. Anomalía Térmica Global (°C)</div>
                    <canvas id="bio-chart-clima" height="145"></canvas>
                </div>
            `,
            onRender: function (root, charts) {
                const ctx = root.querySelector('#bio-chart-clima');
                if (!ctx || typeof Chart === 'undefined') return;
                charts.push(new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['1960', '1970', '1980', '1990', '2000', '2010', '2020', '2025'],
                        datasets: [
                            { label: 'CO₂ atmosférico (ppm)', data: [317, 326, 339, 354, 370, 390, 414, 424], borderColor: '#f59e0b', yAxisID: 'y', tension: 0.3 },
                            { label: 'Anomalía Temperatura (°C)', data: [0.0, 0.05, 0.25, 0.42, 0.58, 0.82, 1.15, 1.35], borderColor: '#ef4444', yAxisID: 'y1', tension: 0.3 }
                        ]
                    },
                    options: {
                        responsive: true,
                        plugins: { legend: { labels: { color: '#e2e8f0' } } },
                        scales: {
                            x: { ticks: { color: '#94a3b8' } },
                            y: { type: 'linear', position: 'left', ticks: { color: '#f59e0b' } },
                            y1: { type: 'linear', position: 'right', ticks: { color: '#ef4444' }, grid: { drawOnChartArea: false } }
                        }
                    }
                }));
            },
            ejemplos: [
                { titulo: 'Ganadería extensiva y quema de combustibles fósiles', html: '<p>La tala de bosques amazónicos para potreros tiene doble impacto climático: elimina árboles que absorbían CO<sub>2</sub> y añade ganado rumiante que emite grandes cantidades de <strong>metano (CH<sub>4</sub>)</strong>, un gas invernadero muy potente.</p>' },
                { titulo: 'Blanqueamiento y acidificación de corales', html: '<p>El calentamiento del mar expulsa las algas simbióticas de los corales (blanqueamiento) y el CO<sub>2</sub> disuelto reduce los iones carbonato necesarios para construir sus esqueletos calcáreos.</p>' }
            ],
            videos: [
                { titulo: '¿Qué es el Efecto Invernadero? Bien Explicado', canal: 'EcologíaVerde', embedId: 'yhS8uyOBBSU' },
                { titulo: 'Causas de la Destrucción de la Capa de Ozono', canal: 'EcologíaVerde', embedId: 'h-vUYlWzJK0' }
            ],
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'En una exposición escolar, un estudiante afirma que "el agujero en la capa de ozono es lo que causa el calentamiento global porque deja entrar más calor".',
                    enunciado: '¿Cuál corrección científica es la adecuada?',
                    opciones: ['Son fenómenos distintos: el adelgazamiento del ozono (por CFCs) aumenta la radiación UV, mientras el calentamiento global se debe al exceso de gases invernadero (CO₂, CH₄) que retienen calor infrarrojo.', 'Tiene razón: el ozono es el único gas de efecto invernadero.', 'El CO₂ no tiene ningún efecto sobre la temperatura.', 'La capa de ozono está hecha de metano.'],
                    correcta: 'A', explicacion: 'Es una distinción clásica del ICFES: O₃ filtra UV (CFCs lo dañan); CO₂/CH₄ retienen radiación infrarroja (calentamiento).',
                    distractores: { B: 'Falso.', C: 'El CO₂ es el principal gas invernadero antropogénico.', D: 'Es O₃ (oxígeno triatómico).' }
                },
                {
                    nivel: 2, competencia: 'explicacion',
                    contexto: 'A veces se sugiere que "hay que eliminar el 100 % del efecto invernadero de la Tierra".',
                    enunciado: '¿Por qué esa afirmación es ecológicamente errónea?',
                    opciones: ['Porque el efecto invernadero natural es indispensable para mantener una temperatura promedio (~15 °C) compatible con el agua líquida y la vida.', 'Porque sin efecto invernadero la Tierra herviría a 100 °C.', 'Porque el efecto invernadero solo existe desde el año 2000.', 'Porque los océanos desaparecerían en vapor.'],
                    correcta: 'A', explicacion: 'Sin efecto invernadero natural, la temperatura media terrestre caería a −18 °C (planeta congelado).',
                    distractores: { B: 'Se congelaría, no herviría.', C: 'Ha existido durante miles de millones de años.', D: 'Se congelarían.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'Según la gráfica histórica de CO₂ vs. temperatura global (1960–2025), el CO₂ pasó de 317 ppm a 424 ppm mientras la anomalía térmica subió +1,35 °C.',
                    enunciado: '¿Qué relación muestran estos datos?',
                    opciones: ['Una relación directa: el incremento sostenido de CO₂ atmosférico coincide con el aumento de la temperatura promedio global.', 'A mayor CO₂, menor temperatura.', 'La temperatura disminuyó desde 1990.', 'El CO₂ se mantuvo constante en 317 ppm.'],
                    correcta: 'A', explicacion: 'Ambas curvas presentan una tendencia ascendente sostenida y paralela.',
                    distractores: { B: 'Es relación directa, no inversa.', C: 'Subió de +0,42 a +1,35 °C.', D: 'Subió más de 100 ppm.' }
                },
                {
                    nivel: 4, competencia: 'explicacion',
                    contexto: 'Los océanos han absorbido cerca del 30 % del CO₂ emitido por la actividad humana desde la Revolución Industrial.',
                    enunciado: '¿Qué efecto químico-biológico produce este CO₂ disuelto en los arrecifes de coral?',
                    opciones: ['Forma ácido carbónico que reduce el pH del mar (acidificación) y dificulta que los corales y moluscos construyan sus esqueletos de carbonato de calcio.', 'Vuelve el agua marina dulce.', 'Hace crecer los corales el doble de rápido.', 'Elimina toda la sal del mar.'],
                    correcta: 'A', explicacion: 'CO₂ + H₂O ⇌ H₂CO₃ libera H⁺, bajando el pH y disolviendo estructuras de CaCO₃.',
                    distractores: { B: 'Sigue siendo salada.', C: 'Daña y debilita los corales.', D: 'No quita la sal.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'Un acuerdo internacional (Protocolo de Montreal, 1987) prohibió progresivamente los gases CFCs en refrigeradores y aerosoles, logrando que hoy la capa de ozono muestre recuperación.',
                    enunciado: '¿Qué demuestra este caso histórico sobre la relación ciencia-política ambiental?',
                    opciones: ['Que cuando la evidencia científica orienta acuerdos globales vinculantes y sustitución tecnológica, es posible revertir daños ambientales graves.', 'Que los problemas ambientales se resuelven solos sin regulación.', 'Que los CFCs eran inofensivos.', 'Que la ciencia no puede medir gases atmosféricos.'],
                    correcta: 'A', explicacion: 'El Protocolo de Montreal es el ejemplo más exitoso de acción ambiental basada en evidencia científica.',
                    distractores: { B: 'Requirió regulación global estricta.', C: 'Eran la causa directa de la destrucción del ozono.', D: 'El monitoreo satelital lo detectó y verificó.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 4.5 PROTECCIÓN DEL MEDIO NATURAL
        // ---------------------------------------------------------------------
        {
            id: 'p4_s5', codigo: '4.5', titulo: 'Protección del medio natural y desarrollo sostenible',
            resumen: 'Desarrollo sostenible, economía circular (reducir, reutilizar, reciclar), energías renovables, reforestación con nativas y gestión rural del agua.',
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-leaf"></i> Desarrollo Sostenible</h4>
                        <p>Satisface las necesidades del presente <strong>sin comprometer</strong> la capacidad de las generaciones futuras, equilibrando tres pilares: <strong>ecológico, social y económico</strong>.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-recycle"></i> Economía Circular y Energías Limpias</h4>
                        <p>Reemplaza el modelo lineal (<em>extraer → usar → botar</em>) por un ciclo donde los residuos vuelven a ser recursos: <strong>Reducir, Reutilizar, Reparar, Compostar y Reciclar</strong>, impulsado por energía solar, eólica o biomasa sostenible.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-seedling"></i> Conservación en Entornos Rurales</h4>
                        <p>Reforestación con <strong>especies nativas</strong> (no monocultivos exóticos como pino/eucalipto), protección de <strong>rondas hídricas</strong>, compostaje de pulpa de café y Áreas Protegidas (Parques Nacionales).</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.3);">
                    <svg viewBox="0 0 740 165" style="width:100%; max-width:740px; display:block; margin:auto;">
                        <text x="175" y="22" text-anchor="middle" fill="#ef4444" font-size="13.5" font-weight="800">ECONOMÍA LINEAL (Insostenible)</text>
                        <rect x="20" y="55" width="85" height="44" rx="8" fill="#7f1d1d" stroke="#ef4444"/><text x="62" y="81" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Extraer</text>
                        <rect x="128" y="55" width="85" height="44" rx="8" fill="#7f1d1d" stroke="#ef4444"/><text x="170" y="81" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Producir</text>
                        <rect x="236" y="55" width="95" height="44" rx="8" fill="#7f1d1d" stroke="#ef4444"/><text x="283" y="81" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">Desechar 🗑</text>
                        <line x1="105" y1="77" x2="128" y2="77" stroke="#ef4444" stroke-width="2.5"/>
                        <line x1="213" y1="77" x2="236" y2="77" stroke="#ef4444" stroke-width="2.5"/>

                        <text x="545" y="22" text-anchor="middle" fill="#2ecc71" font-size="13.5" font-weight="800">ECONOMÍA CIRCULAR (Sostenible)</text>
                        <ellipse cx="545" cy="94" rx="140" ry="50" fill="none" stroke="#2ecc71" stroke-width="3" stroke-dasharray="7 4"/>
                        <rect x="495" y="34" width="100" height="28" rx="8" fill="#14532d" stroke="#2ecc71"/><text x="545" y="52" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Diseñar / Reducir</text>
                        <rect x="615" y="80" width="95" height="28" rx="8" fill="#14532d" stroke="#2ecc71"/><text x="662" y="98" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Usar / Reparar</text>
                        <rect x="495" y="128" width="105" height="28" rx="8" fill="#14532d" stroke="#2ecc71"/><text x="547" y="146" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Reciclar / Compost</text>
                        <rect x="380" y="80" width="95" height="28" rx="8" fill="#14532d" stroke="#2ecc71"/><text x="427" y="98" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">Reintegrar</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Compostaje de pulpa de café en fincas rurales', html: '<p>En vez de arrojar las aguas mieles y la pulpa de café a las quebradas (contaminando el agua), los caficultores las compostan con lombrices californianas obteniendo <strong>abono orgánico rico en nutrientes</strong> (economía circular).</p>' },
                { titulo: 'Protección de rondas hídricas con especies nativas', html: '<p>Sembrar árboles nativos (guamo, nacedero, guadua) a lo largo de las orillas de quebradas estabiliza el suelo contra derrumbes, filtra sedimentos y crea corredores biológicos para aves y mamíferos.</p>' }
            ],
            video: { titulo: 'Economía circular y aprovechamiento sostenible de materiales', canal: 'Global Zero Waste', embedId: 'V1cWWunS2tU', busqueda: 'economia circular desarrollo sostenible' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Una vereda cafetera transforma los residuos orgánicos de la cosecha (pulpa de café) en abono orgánico para sus propios cultivos.',
                    enunciado: '¿Qué principio ambiental aplica esta práctica?',
                    opciones: ['Economía circular, porque aprovecha un residuo como nuevo insumo reduciendo contaminación y costos.', 'Economía lineal de un solo uso.', 'Biomagnificación tóxica.', 'Deforestación intensiva.'],
                    correcta: 'A', explicacion: 'Reintegrar residuos orgánicos como abono cierra el ciclo de nutrientes (economía circular).',
                    distractores: { B: 'La economía lineal desecha los residuos.', C: 'No involucra toxinas acumulables.', D: 'Al contrario, protege el suelo.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Una comunidad busca restaurar una quebrada degradada y compara dos propuestas de reforestación:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Propuesta</th><th>Especies</th><th>Consumo de agua</th><th>Fauna nativa atraída</th></tr></thead><tbody><tr><td>A</td><td>Monocultivo de pino exótico</td><td>Muy alto (seca suelo)</td><td>Muy baja</td></tr><tr><td>B</td><td>Árboles nativos (nacedero, guadua, guamo)</td><td>Equilibrado (retiene humedad)</td><td>Alta (aves e insectos)</td></tr></tbody></table>`,
                    enunciado: 'Con base en los datos, ¿cuál propuesta es más sostenible ecológicamente?',
                    opciones: ['La Propuesta B, porque los árboles nativos regulan la humedad de la cuenca y restauran hábitats para fauna local.', 'La Propuesta A, porque el pino seca el suelo.', 'Ambas son igualmente benéficas para la fauna.', 'Ninguna requiere agua.'],
                    correcta: 'A', explicacion: 'La restauración ecológica efectiva siempre prioriza especies nativas adaptadas a la cuenca.',
                    distractores: { B: 'Secar el suelo perjudica la quebrada.', C: 'La tabla muestra enorme diferencia en fauna.', D: 'Toda planta usa agua.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'En la jerarquía de las 3R (Reducir, Reutilizar, Reciclar), los especialistas insisten en que "Reducir" ocupa el primer lugar de importancia.',
                    enunciado: '¿Por qué reducir el consumo innecesario es incluso más efectivo que reciclar?',
                    opciones: ['Porque evita desde el origen el gasto de energía, agua y materias primas necesarios para fabricar, transportar y reprocesar el producto.', 'Porque el reciclaje no sirve para nada.', 'Porque reducir produce más basura.', 'Porque el plástico no se puede reutilizar.'],
                    correcta: 'A', explicacion: 'El mejor residuo es el que no se genera; reciclar sigue consumiendo energía y transporte.',
                    distractores: { B: 'Reciclar sí ayuda, pero es el tercer paso.', C: 'Al contrario, genera menos residuos.', D: 'Muchos envases sí se reutilizan.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Un proyecto rural propone instalar paneles solares en una escuela veredal que antes usaba una planta eléctrica de gasolina.',
                    enunciado: '¿Qué beneficios combinados aporta este cambio bajo el enfoque de desarrollo sostenible?',
                    opciones: ['Reduce emisiones de CO₂ y ruido (ecológico), ahorra costos de combustible a largo plazo (económico) y mejora la calidad educativa (social).', 'Aumenta la contaminación del aire.', 'Requiere quemar más gasolina cada mes.', 'Agota la luz del Sol.'],
                    correcta: 'A', explicacion: 'Integra los tres pilares del desarrollo sostenible: ecológico, económico y social.',
                    distractores: { B: 'Elimina gases de combustión.', C: 'Reemplaza la gasolina.', D: 'La energía solar es renovable.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'Los Parques Nacionales Naturales de Colombia prohíben la tala comercial y la minería dentro de sus límites, pero permiten investigación científica y ecoturismo regulado.',
                    enunciado: '¿Cuál es el objetivo principal de estas áreas protegidas?',
                    opciones: ['Conservar ecosistemas estratégicos, biodiversidad endémica y servicios ecosistémicos (como agua y captura de carbono) para las generaciones presentes y futuras.', 'Impedir que los científicos estudien la naturaleza.', 'Convertir bosques en zonas industriales.', 'Introducir especies invasoras.'],
                    correcta: 'A', explicacion: 'Las áreas protegidas resguardan muestras representativas de la biodiversidad y regulan el clima y el agua.',
                    distractores: { B: 'Fomentan la investigación.', C: 'Protegen frente a la industrialización.', D: 'Combaten especies invasoras.' }
                }
            ]
        }
    ];

    Bio11Engine.registrarPeriodo(4, {
        numero: 4,
        titulo: 'Salud Preventiva, Sexualidad y Conservación Ambiental',
        descripcion: 'Nutrición y biomoléculas, prevención de enfermedades y sinapsis, ciclo menstrual e ITS, impactos ambientales globales y desarrollo sostenible.',
        subtemas
    });
})();

