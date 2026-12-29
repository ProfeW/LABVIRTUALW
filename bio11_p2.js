/* ==========================================================================
   BIOLOGÍA 11° — PERIODO 2: Genética, Evolución y Ecología de Ecosistemas
   Subtemas 2.1 a 2.7 + 35 Preguntas Tipo ICFES (Mini-Tests + Macro-Test 25)
   ========================================================================== */

(function () {
    const subtemas = [
        // ---------------------------------------------------------------------
        // 2.1 LEYES DE MENDEL Y HERENCIA NO MENDELIANA
        // ---------------------------------------------------------------------
        {
            id: 'p2_s1', codigo: '2.1', titulo: 'Leyes de Mendel y herencia no mendeliana',
            resumen: 'Gen, alelo, genotipo vs. fenotipo, 1ª, 2ª y 3ª Ley de Mendel con cuadros de Punnett, dominancia incompleta y codominancia (grupos sanguíneos).',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mendel_seven_characters.svg?width=900',
                    titulo: 'Los 7 Caracteres Estudiados por Gregor Mendel',
                    pie: 'Rasgos dominantes y recesivos en Pisum sativum (forma y color de semilla, flor, vaina y altura del tallo).',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-dna"></i> Conceptos Clave</h4>
                        <ul>
                            <li><strong>Gen y Alelo:</strong> un gen determina un rasgo; sus variantes son los alelos (dominante <strong>A</strong>, recesivo <strong>a</strong>).</li>
                            <li><strong>Genotipo:</strong> combinación genética (<em>AA</em> homocigoto dominante, <em>Aa</em> heterocigoto, <em>aa</em> homocigoto recesivo).</li>
                            <li><strong>Fenotipo:</strong> característica observable resultante (ej. flor púrpura o blanca).</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-table-cells"></i> Las 3 Leyes de Mendel</h4>
                        <ul>
                            <li><strong>1ª Ley (Uniformidad):</strong> cruzar dos líneas puras (AA × aa) produce 100 % descendencia heterocigota (Aa) uniforme.</li>
                            <li><strong>2ª Ley (Segregación):</strong> al cruzar Aa × Aa, los alelos se separan en gametos dando proporción fenotípica <strong>3 : 1</strong> y genotípica <strong>1 : 2 : 1</strong>.</li>
                            <li><strong>3ª Ley (Distribución independiente):</strong> genes en distintos cromosomas se heredan de forma independiente (proporción dihíbrida 9:3:3:1).</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-droplet"></i> Herencia No Mendeliana</h4>
                        <ul>
                            <li><strong>Dominancia incompleta:</strong> el heterocigoto muestra un fenotipo intermedio (flor roja RR × blanca BB → 100 % rosada RB).</li>
                            <li><strong>Codominancia:</strong> ambos alelos se expresan por igual simultáneamente (ej. sangre tipo <strong>AB</strong> con alelos I<sup>A</sup> e I<sup>B</sup>).</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.28);">
                    <svg viewBox="0 0 740 215" style="width:100%; max-width:740px; display:block; margin:auto;">
                        <text x="175" y="22" text-anchor="middle" fill="#2ecc71" font-size="14" font-weight="800">PUNNETT MONOHÍBRIDO (Aa × Aa) → 3 : 1</text>
                        <rect x="105" y="40" width="70" height="34" fill="#1e293b" stroke="#475569"/><text x="140" y="62" text-anchor="middle" fill="#38bdf8" font-weight="800">A</text>
                        <rect x="175" y="40" width="70" height="34" fill="#1e293b" stroke="#475569"/><text x="210" y="62" text-anchor="middle" fill="#f59e0b" font-weight="800">a</text>
                        <rect x="55" y="74" width="50" height="55" fill="#1e293b" stroke="#475569"/><text x="80" y="106" text-anchor="middle" fill="#38bdf8" font-weight="800">A</text>
                        <rect x="55" y="129" width="50" height="55" fill="#1e293b" stroke="#475569"/><text x="80" y="161" text-anchor="middle" fill="#f59e0b" font-weight="800">a</text>
                        <rect x="105" y="74" width="70" height="55" fill="#14532d" stroke="#2ecc71"/><text x="140" y="106" text-anchor="middle" fill="#fff" font-weight="800">AA (25%)</text>
                        <rect x="175" y="74" width="70" height="55" fill="#14532d" stroke="#2ecc71"/><text x="210" y="106" text-anchor="middle" fill="#fff" font-weight="800">Aa (25%)</text>
                        <rect x="105" y="129" width="70" height="55" fill="#14532d" stroke="#2ecc71"/><text x="140" y="161" text-anchor="middle" fill="#fff" font-weight="800">Aa (25%)</text>
                        <rect x="175" y="129" width="70" height="55" fill="#7c2d12" stroke="#f59e0b"/><text x="210" y="161" text-anchor="middle" fill="#fde68a" font-weight="800">aa (25%)</text>
                        <text x="175" y="205" text-anchor="middle" fill="#cbd5e1" font-size="11.5">75 % Dominante (AA, Aa) • 25 % Recesivo (aa)</text>

                        <text x="545" y="22" text-anchor="middle" fill="#f472b6" font-size="14" font-weight="800">DOMINANCIA INCOMPLETA (RB × RB) → 1 : 2 : 1</text>
                        <rect x="475" y="40" width="70" height="34" fill="#1e293b" stroke="#475569"/><text x="510" y="62" text-anchor="middle" fill="#ef4444" font-weight="800">R</text>
                        <rect x="545" y="40" width="70" height="34" fill="#1e293b" stroke="#475569"/><text x="580" y="62" text-anchor="middle" fill="#f8fafc" font-weight="800">B</text>
                        <rect x="425" y="74" width="50" height="55" fill="#1e293b" stroke="#475569"/><text x="450" y="106" text-anchor="middle" fill="#ef4444" font-weight="800">R</text>
                        <rect x="425" y="129" width="50" height="55" fill="#1e293b" stroke="#475569"/><text x="450" y="161" text-anchor="middle" fill="#f8fafc" font-weight="800">B</text>
                        <rect x="475" y="74" width="70" height="55" fill="#991b1b" stroke="#ef4444"/><text x="510" y="106" text-anchor="middle" fill="#fff" font-weight="800">RR Roja</text>
                        <rect x="545" y="74" width="70" height="55" fill="#9d174d" stroke="#f472b6"/><text x="580" y="106" text-anchor="middle" fill="#fff" font-weight="800">RB Rosa</text>
                        <rect x="475" y="129" width="70" height="55" fill="#9d174d" stroke="#f472b6"/><text x="510" y="161" text-anchor="middle" fill="#fff" font-weight="800">RB Rosa</text>
                        <rect x="545" y="129" width="70" height="55" fill="#334155" stroke="#e2e8f0"/><text x="580" y="161" text-anchor="middle" fill="#fff" font-weight="800">BB Blanca</text>
                        <text x="545" y="205" text-anchor="middle" fill="#cbd5e1" font-size="11.5">25 % Roja • 50 % Rosada • 25 % Blanca</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Cruce de dos plantas heterocigotas (Aa × Aa)', html: '<p>Si semilla lisa (A) domina sobre rugosa (a), cruzar Aa × Aa produce 25 % AA, 50 % Aa y 25 % aa. En fenotipo: <strong>75 % semillas lisas y 25 % semillas rugosas</strong> (razón 3:1).</p>' },
                { titulo: 'Grupos sanguíneos ABO (Codominancia)', html: '<p>Si la madre es heterocigota tipo A (I<sup>A</sup>i) y el padre es heterocigoto tipo B (I<sup>B</sup>i), sus hijos tienen 25 % de probabilidad de ser <strong>AB</strong> (I<sup>A</sup>I<sup>B</sup>), 25 % <strong>A</strong> (I<sup>A</sup>i), 25 % <strong>B</strong> (I<sup>B</sup>i) y 25 % <strong>O</strong> (ii).</p>' }
            ],
            video: { titulo: 'Las Leyes de Mendel y Cuadro de Punnett paso a paso', canal: 'A Cierta Ciencia', embedId: 'LXXK2l1pdv8', busqueda: 'A Cierta Ciencia leyes de mendel cuadro de punnett' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Al cruzar dos plantas de arveja de tallo alto se obtienen 75 % plantas altas y 25 % plantas bajas.',
                    enunciado: '¿Cuál es el genotipo más probable de las dos plantas parentales?',
                    opciones: ['Ambas son heterocigotas (Aa × Aa).', 'Ambas son homocigotas dominantes (AA × AA).', 'Una es AA y la otra es aa.', 'Ambas son homocigotas recesivas (aa × aa).'],
                    correcta: 'A', explicacion: 'La proporción fenotípica 3:1 (75 % : 25 %) es característica del cruce entre dos heterocigotos (Aa × Aa).',
                    distractores: { B: 'Daría 100 % altas.', C: 'Daría 100 % altas (Aa).', D: 'Daría 100 % bajas.' }
                },
                {
                    nivel: 2, competencia: 'uso',
                    contexto: 'En la planta "dondiego de noche", cruzar flores rojas puras (RR) con blancas puras (BB) produce 100 % flores rosadas (RB).',
                    enunciado: '¿Qué tipo de herencia se manifiesta en este caso?',
                    opciones: ['Dominancia incompleta, porque el heterocigoto presenta un fenotipo intermedio.', 'Dominancia completa mendeliana.', 'Herencia ligada al cromosoma Y.', 'Mutación letal.'],
                    correcta: 'A', explicacion: 'Cuando el heterocigoto expresa un rasgo intermedio entre ambos parentales hay dominancia incompleta.',
                    distractores: { B: 'En dominancia completa serían 100 % rojas o 100 % blancas.', C: 'Las plantas no tienen cromosoma Y humano.', D: 'Las flores rosadas son viables.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'En una clínica se analizan los posibles grupos sanguíneos de un hijo cuyos padres tienen sangre tipo A (genotipo Iᴬi) y tipo B (genotipo Iᴮi):',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Gametos</th><th>Iᴮ</th><th>i</th></tr></thead><tbody><tr><td><strong>Iᴬ</strong></td><td>IᴬIᴮ (AB)</td><td>Iᴬi (A)</td></tr><tr><td><strong>i</strong></td><td>Iᴮi (B)</td><td>ii (O)</td></tr></tbody></table>`,
                    enunciado: 'Según el cuadro de Punnett, ¿qué porcentaje de probabilidad tienen de tener un hijo con sangre tipo O?',
                    opciones: ['25 %, correspondiente al genotipo homocigoto recesivo ii.', '0 %, porque ninguno de los padres es O.', '50 %, porque ambos padres portan el alelo i.', '100 %, porque el alelo i es dominante.'],
                    correcta: 'A', explicacion: 'Solo 1 de las 4 combinaciones (ii) produce fenotipo O → 25 %.',
                    distractores: { B: 'Ambos son portadores del alelo recesivo i.', C: 'La probabilidad de heredar i de ambos a la vez es 1/2 × 1/2 = 1/4 (25 %).', D: 'El alelo i es recesivo.' }
                },
                {
                    nivel: 4, competencia: 'explicacion',
                    contexto: 'Una persona con sangre tipo AB expresa simultáneamente los antígenos A y B en la membrana de sus glóbulos rojos.',
                    enunciado: '¿Por qué este rasgo es un ejemplo de codominancia y no de dominancia incompleta?',
                    opciones: ['Porque ambos alelos (Iᴬ e Iᴮ) se expresan plenamente y sin mezclarse en un rasgo intermedio.', 'Porque el alelo A oculta al alelo B.', 'Porque solo se hereda de la madre.', 'Porque ambos alelos son recesivos.'],
                    correcta: 'A', explicacion: 'En codominancia se expresan los dos fenotipos completos a la vez (antígeno A + antígeno B).',
                    distractores: { B: 'Ninguno oculta al otro.', C: 'Se hereda un alelo de cada progenitor.', D: 'Ambos son codominantes sobre i.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'Un agricultor cruza una planta de semilla amarilla lisa (AaBb) con una verde rugosa (aabb) y obtiene 25 % amarilla lisa, 25 % amarilla rugosa, 25 % verde lisa y 25 % verde rugosa.',
                    enunciado: '¿Qué ley de Mendel confirman exactamente estas proporciones 1:1:1:1?',
                    opciones: ['La 3ª Ley (distribución independiente), pues el color y la textura se heredan de forma independiente.', 'La 1ª Ley únicamente.', 'La herencia ligada al sexo.', 'Que ambos genes están fusionados sin recombinación.'],
                    correcta: 'A', explicacion: 'Un cruce prueba AaBb × aabb produce 1:1:1:1 solo cuando ambos pares de genes segregan independientemente.',
                    distractores: { B: 'La 1ª ley trata cruces de líneas puras.', C: 'Son caracteres autosómicos en plantas.', D: 'Si estuvieran ligados sin recombinación, las proporciones no serían 1:1:1:1.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 2.2 GENÉTICA HUMANA
        // ---------------------------------------------------------------------
        {
            id: 'p2_s2', codigo: '2.2', titulo: 'Genética humana y árboles genealógicos',
            resumen: 'Cromosomas autosómicos y sexuales (XX/XY), herencia ligada al cromosoma X (daltonismo, hemofilia) y lectura de pedigríes.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/NHGRI_human_male_karyotype.png?width=900',
                    titulo: 'Cariotipo Humano Normal (22 pares autosómicos + XY)',
                    pie: 'Microfotografía real (NIH/NHGRI) de los 46 cromosomas humanos ordenados por tamaño y par sexual.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-venus-mars"></i> Cromosomas Humanos</h4>
                        <p>El ser humano posee <strong>46 cromosomas</strong>: 22 pares autosómicos + 1 par sexual (<strong>XX</strong> mujer, <strong>XY</strong> hombre). El espermatozoide del padre (X o Y) determina el sexo biológico del embrión.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#c084fc;">
                        <h4><i class="fa-solid fa-eye"></i> Herencia Ligada al Cromosoma X</h4>
                        <ul>
                            <li>Rasgos recesivos como el <strong>daltonismo</strong> o la <strong>hemofilia</strong> están en el cromosoma X.</li>
                            <li>Los <strong>hombres (X<sup>d</sup>Y)</strong> expresan la condición con un solo alelo recesivo (no tienen otro X que lo compense).</li>
                            <li>Las <strong>mujeres (X<sup>D</sup>X<sup>d</sup>)</strong> son <strong>portadoras sanas</strong> y pueden transmitir el alelo a sus hijos varones (50 %).</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-sitemap"></i> Lectura de Pedigríes</h4>
                        <p><strong>Cuadrado = hombre</strong>, <strong>Círculo = mujer</strong>, <strong>Sombreado = afectado</strong>. Si padres sanos tienen un hijo afectado, el rasgo es <strong>recesivo</strong>.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(192,132,252,0.28);">
                    <svg viewBox="0 0 700 210" style="width:100%; max-width:700px; display:block; margin:auto;">
                        <text x="350" y="20" text-anchor="middle" fill="#c084fc" font-size="14" font-weight="800">PEDIGRÍ: HERENCIA RECESIVA LIGADA AL X (DALTONISMO)</text>
                        <!-- Gen I -->
                        <rect x="230" y="40" width="32" height="32" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
                        <text x="246" y="88" text-anchor="middle" fill="#94a3b8" font-size="10">XᴰY (Sano)</text>
                        <line x1="262" y1="56" x2="360" y2="56" stroke="#94a3b8" stroke-width="2"/>
                        <circle cx="378" cy="56" r="17" fill="#0f172a" stroke="#f59e0b" stroke-width="2.5"/>
                        <circle cx="378" cy="56" r="6" fill="#f59e0b"/>
                        <text x="378" y="88" text-anchor="middle" fill="#fde68a" font-size="10">XᴰXᵈ (Portadora)</text>
                        <!-- Descendencia Gen II -->
                        <line x1="311" y1="56" x2="311" y2="115" stroke="#94a3b8" stroke-width="2"/>
                        <line x1="150" y1="115" x2="510" y2="115" stroke="#94a3b8" stroke-width="2"/>
                        <line x1="150" y1="115" x2="150" y2="140" stroke="#94a3b8" stroke-width="2"/>
                        <line x1="270" y1="115" x2="270" y2="140" stroke="#94a3b8" stroke-width="2"/>
                        <line x1="390" y1="115" x2="390" y2="140" stroke="#94a3b8" stroke-width="2"/>
                        <line x1="510" y1="115" x2="510" y2="140" stroke="#94a3b8" stroke-width="2"/>
                        <rect x="134" y="140" width="32" height="32" fill="#ef4444" stroke="#fca5a5" stroke-width="2.5"/>
                        <text x="150" y="190" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="700">XᵈY (Afectado)</text>
                        <rect x="254" y="140" width="32" height="32" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
                        <text x="270" y="190" text-anchor="middle" fill="#94a3b8" font-size="10.5">XᴰY (Sano)</text>
                        <circle cx="390" cy="156" r="17" fill="#0f172a" stroke="#f59e0b" stroke-width="2.5"/><circle cx="390" cy="156" r="6" fill="#f59e0b"/>
                        <text x="390" y="190" text-anchor="middle" fill="#fde68a" font-size="10.5">XᴰXᵈ (Portadora)</text>
                        <circle cx="510" cy="156" r="17" fill="#0f172a" stroke="#2ecc71" stroke-width="2.5"/>
                        <text x="510" y="190" text-anchor="middle" fill="#86efac" font-size="10.5">XᴰXᴰ (Sana)</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: '¿Por qué un padre daltónico NO transmite el daltonismo a su hijo varón?', html: '<p>Un padre (X<sup>d</sup>Y) siempre entrega su cromosoma <strong>Y</strong> a los hijos varones y su cromosoma <strong>X<sup>d</sup></strong> exclusivamente a sus hijas mujeres. Por eso el daltonismo nunca pasa de padre a hijo varón, sino de madre portadora a hijo varón.</p>' },
                { titulo: 'Identificar un rasgo recesivo en un pedigrí', html: '<p>Si una pareja de padres <strong>no sombreados (sanos)</strong> tiene un hijo <strong>sombreado (afectado)</strong>, el rasgo es necesariamente <strong>recesivo</strong>: ambos padres (o la madre en ligado al X) ocultaban el alelo recesivo.</p>' }
            ],
            video: { titulo: 'Herencia ligada al sexo: Daltonismo y Hemofilia', canal: 'La Profe Joha', embedId: 'BDdc2j2h7jY', busqueda: 'herencia ligada al sexo daltonismo hemofilia' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'La hemofilia es una condición recesiva ligada al cromosoma X.',
                    enunciado: '¿Por qué afecta con mucha mayor frecuencia a los hombres que a las mujeres?',
                    opciones: ['Porque los hombres solo tienen un cromosoma X (XY); basta heredar un alelo recesivo para expresarla.', 'Porque los hombres tienen dos cromosomas X.', 'Porque el gen de la hemofilia está en el cromosoma Y.', 'Porque las mujeres nunca pueden heredar el cromosoma X de su padre.'],
                    correcta: 'A', explicacion: 'Al ser hemicigotos (XY), los hombres no tienen un segundo cromosoma X sano que enmascare el alelo recesivo.',
                    distractores: { B: 'Las mujeres son XX.', C: 'Está en el cromosoma X.', D: 'Toda mujer recibe un X de su padre.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Una mujer portadora de daltonismo (XᴰXᵈ) tiene hijos con un hombre de visión normal (XᴰY).',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Gametos</th><th>Xᴰ (padre)</th><th>Y (padre)</th></tr></thead><tbody><tr><td><strong>Xᴰ (madre)</strong></td><td>XᴰXᴰ (Hija sana)</td><td>XᴰY (Hijo sano)</td></tr><tr><td><strong>Xᵈ (madre)</strong></td><td>XᴰXᵈ (Hija portadora)</td><td>XᵈY (Hijo daltónico)</td></tr></tbody></table>`,
                    enunciado: 'Si la pareja espera un hijo varón, ¿cuál es la probabilidad de que sea daltónico?',
                    opciones: ['50 %, porque puede heredar Xᴰ o Xᵈ de su madre con igual probabilidad.', '0 %, porque el padre tiene visión normal.', '100 %, porque la madre es portadora.', '25 % entre los varones.'],
                    correcta: 'A', explicacion: 'Entre los hijos varones (XᴰY y XᵈY), exactamente 1 de 2 (50 %) resulta daltónico.',
                    distractores: { B: 'El varón hereda su único X de la madre.', C: 'La madre también puede pasar Xᴰ.', D: '25 % es sobre el total de hijos (niños + niñas); sabiendo que es varón es 50 %.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'En un árbol genealógico, un padre afectado por daltonismo (XᵈY) y una madre homocigota sana (XᴰXᴰ) tienen dos hijas y dos hijos.',
                    enunciado: '¿Qué se espera en todos los hijos de esta pareja?',
                    opciones: ['Ningún hijo ni hija será daltónico, pero el 100 % de las hijas serán portadoras (XᴰXᵈ).', 'Todos los varones serán daltónicos.', 'Todas las hijas serán daltónicas.', 'Ninguna hija será portadora.'],
                    correcta: 'A', explicacion: 'El padre pasa Xᵈ a todas sus hijas (que reciben Xᴰ de la madre → portadoras) y pasa Y a todos sus varones (sanos).',
                    distractores: { B: 'Los varones reciben Xᴰ de la madre y Y del padre.', C: 'El alelo Xᴰ materno domina.', D: 'Todas las hijas reciben el Xᵈ paterno.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Un genetista observa un pedigrí donde dos padres completamente sanos (sin síntomas) tienen una hija mujer afectada por fibrosis quística.',
                    enunciado: '¿Qué patrón de herencia permite deducir este dato?',
                    opciones: ['Autosómico recesivo, porque una mujer afectada requiere dos alelos recesivos y su padre sano no puede darle un X afectado.', 'Autosómico dominante.', 'Ligado al cromosoma Y.', 'Dominante ligado al X.'],
                    correcta: 'A', explicacion: 'Si fuera ligado al X recesivo, el padre tendría que estar afectado para heredarle un X recesivo a su hija; al ser sano, el gen es autosómico recesivo (ambos padres Aa).',
                    distractores: { B: 'En dominante, al menos un padre tendría el rasgo.', C: 'Las mujeres no tienen cromosoma Y.', D: 'Un padre sano no tiene alelo dominante en X.' }
                },
                {
                    nivel: 5, competencia: 'uso',
                    contexto: 'Durante la fecundación humana, los óvulos siempre portan un cromosoma sexual X, mientras los espermatozoides portan X o Y en igual proporción.',
                    enunciado: 'Si una pareja ya ha tenido 3 niñas seguidas, ¿cuál es la probabilidad de que su cuarto bebé sea niño?',
                    opciones: ['50 %, porque cada fecundación es un evento probabilístico independiente.', 'Mayor al 90 % para compensar.', '0 %, porque solo producen niñas.', '25 %.'],
                    correcta: 'A', explicacion: 'Cada fecundación es independiente y tiene 50 % probabilidad de espermatozoide X y 50 % de Y.',
                    distractores: { B: 'La genética no tiene "memoria" de embarazos previos.', C: 'El padre produce espermatozoides X y Y.', D: 'La proporción de gametos X:Y es 1:1 (50 %).' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 2.3 ÁCIDOS NUCLEICOS, SÍNTESIS DE PROTEÍNAS Y CÓDIGO GENÉTICO
        // ---------------------------------------------------------------------
        {
            id: 'p2_s3', codigo: '2.3', titulo: 'Ácidos nucleicos, síntesis de proteínas y código genético',
            resumen: 'ADN vs. ARN, dogma central (replicación, transcripción, traducción) y lectura de la tabla de codones.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/DNA_chemical_structure_es.svg?width=900',
                    titulo: 'Estructura Química del ADN (A–T y C–G)',
                    pie: 'Emparejamiento complementario de bases nitrogenadas mediante puentes de hidrógeno y esqueleto azúcar-fosfato.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/DNA_transcription.svg?width=900',
                    titulo: 'Transcripción: ADN → ARN Mensajero',
                    pie: 'La ARN polimerasa lee la hebra molde de ADN en el núcleo para sintetizar el ARNm complementario.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-dna"></i> ADN vs. ARN</h4>
                        <ul>
                            <li><strong>ADN:</strong> doble hélice, azúcar <em>desoxirribosa</em>, bases <strong>A–T</strong> y <strong>C–G</strong>. Permanece en el núcleo.</li>
                            <li><strong>ARN:</strong> cadena sencilla, azúcar <em>ribosa</em>, bases <strong>A–U</strong> (Uracilo reemplaza a Timina) y <strong>C–G</strong>.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-arrow-right-arrow-left"></i> Dogma Central</h4>
                        <p><strong>Replicación</strong> (ADN → ADN) • <strong>Transcripción</strong> (ADN → ARNm en el núcleo) • <strong>Traducción</strong> (ARNm → Proteína en el ribosoma con ayuda del ARNt).</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-table-list"></i> Código Genético</h4>
                        <p>Se lee en tripletes llamados <strong>codones</strong> (3 bases del ARNm = 1 aminoácido). <strong>AUG</strong> es el codón de inicio (Metionina) y <strong>UAA, UAG, UGA</strong> son codones de parada (STOP).</p>
                    </div>
                </div>
                <div class="bio-table-wrap">
                    <table class="bio-table">
                        <thead><tr><th>Codón ARNm</th><th>Aminoácido</th><th>Codón ARNm</th><th>Aminoácido</th><th>Codón ARNm</th><th>Aminoácido</th></tr></thead>
                        <tbody>
                            <tr><td><strong>AUG</strong></td><td>Met (Inicio)</td><td><strong>CCU / CCC</strong></td><td>Pro (Prolina)</td><td><strong>GGA / GGC</strong></td><td>Gly (Glicina)</td></tr>
                            <tr><td><strong>UUU / UUC</strong></td><td>Phe (Fenilalanina)</td><td><strong>GAA / GAG</strong></td><td>Glu (Glutámico)</td><td><strong>GUA / GUG</strong></td><td>Val (Valina)</td></tr>
                            <tr><td><strong>UAA / UAG / UGA</strong></td><td>STOP (Parada)</td><td><strong>CAU / CAC</strong></td><td>His (Histidina)</td><td><strong>GCU / GCC</strong></td><td>Ala (Alanina)</td></tr>
                        </tbody>
                    </table>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(56,189,248,0.3);">
                    <svg viewBox="0 0 760 175" style="width:100%; max-width:760px; display:block; margin:auto;">
                        <rect x="20" y="35" width="185" height="95" rx="14" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2.5"/>
                        <text x="112" y="65" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">1. ADN (Molde 3'→5')</text>
                        <text x="112" y="95" text-anchor="middle" fill="#fff" font-family="monospace" font-size="13" font-weight="700">TAC - CCT - GGA - ATT</text>
                        <text x="112" y="116" text-anchor="middle" fill="#94a3b8" font-size="10">En el Núcleo</text>

                        <line x1="205" y1="82" x2="275" y2="82" stroke="#2ecc71" stroke-width="3"/>
                        <text x="240" y="70" text-anchor="middle" fill="#2ecc71" font-size="10.5" font-weight="700">Transcripción</text>

                        <rect x="278" y="35" width="195" height="95" rx="14" fill="#14532d" stroke="#2ecc71" stroke-width="2.5"/>
                        <text x="375" y="65" text-anchor="middle" fill="#2ecc71" font-size="13" font-weight="800">2. ARNm (5'→3')</text>
                        <text x="375" y="95" text-anchor="middle" fill="#fff" font-family="monospace" font-size="13" font-weight="700">AUG - GGA - CCU - UAA</text>
                        <text x="375" y="116" text-anchor="middle" fill="#bbf7d0" font-size="10">A→U, T→A, C→G, G→C</text>

                        <line x1="473" y1="82" x2="543" y2="82" stroke="#f59e0b" stroke-width="3"/>
                        <text x="508" y="70" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Traducción</text>

                        <rect x="546" y="35" width="194" height="95" rx="14" fill="#7c2d12" stroke="#f59e0b" stroke-width="2.5"/>
                        <text x="643" y="65" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">3. PROTEÍNA</text>
                        <text x="643" y="95" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Met − Gly − Pro − STOP</text>
                        <text x="643" y="116" text-anchor="middle" fill="#fde68a" font-size="10">En el Ribosoma</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Transcribir y traducir 3\'-TAC GGA CCT ATT-5\' paso a paso', html: '<p><strong>Paso 1 (Transcripción):</strong> emparejamos cada base del ADN con su complemento en ARN (A→U, T→A, C→G, G→C) → <code>5\'-AUG CCU GGA UAA-3\'</code>.<br><strong>Paso 2 (Traducción):</strong> buscamos cada codón en la tabla → <strong>Met − Pro − Gly − STOP</strong>.</p>' },
                { titulo: '¿Por qué un gen determina un rasgo físico?', html: '<p>Un gen no "es" el color de ojos directamente; el gen contiene las instrucciones para fabricar una <strong>proteína (enzima)</strong> que produce el pigmento melanina en el iris.</p>' }
            ],
            video: { titulo: 'Diferencias entre ADN y ARN [Fácil y Rápido]', canal: 'A Cierta Ciencia', embedId: 'ATuW5UGR2Dc', busqueda: 'A Cierta Ciencia diferencias entre ADN y ARN' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Un fragmento de ADN molde presenta la secuencia: 3\'-TAC-GCT-ATT-5\'.',
                    enunciado: '¿Cuál es la secuencia correcta de ARNm transcrita a partir de este molde?',
                    opciones: ['5\'-AUG-CGA-UAA-3\'', '5\'-ATG-CGA-TAA-3\'', '5\'-UAC-GCU-AUU-3\'', '5\'-AUG-CGT-UAA-3\''],
                    correcta: 'A', explicacion: 'En la transcripción T→A, A→U, C→G, G→C: TAC→AUG, GCT→CGA, ATT→UAA.',
                    distractores: { B: 'El ARN no contiene Timina (T).', C: 'Solo cambió T por U sin hallar la complementaria.', D: 'Contiene una T inválida.' }
                },
                {
                    nivel: 2, competencia: 'uso',
                    contexto: 'Usando la tabla de codones (AUG=Met, CCU=Pro, GGA=Gly, UAA=STOP), un ribosoma lee el ARNm: 5\'-AUG-CCU-GGA-UAA-3\'.',
                    enunciado: '¿Cuál es la cadena de aminoácidos sintetizada?',
                    opciones: ['Met − Pro − Gly (y se detiene en UAA).', 'Pro − Met − Gly − STOP.', 'Met − Gly − Pro − Ala.', 'No se sintetiza nada porque falta Timina.'],
                    correcta: 'A', explicacion: 'Cada triplete se traduce en orden 5\'→3\' y UAA indica fin de la cadena.',
                    distractores: { B: 'El orden de codones está invertido.', C: 'Invierte CCU y GGA.', D: 'El ARNm siempre usa Uracilo.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'Un antibiótico inhibe específicamente la unión del ARNm a los ribosomas bacterianos.',
                    enunciado: '¿Qué etapa del dogma central queda bloqueada directamente?',
                    opciones: ['La traducción (síntesis de proteínas).', 'La replicación del ADN.', 'La fotosíntesis.', 'La ósmosis celular.'],
                    correcta: 'A', explicacion: 'Los ribosomas son la maquinaria molecular que ejecuta la traducción de ARNm a proteínas.',
                    distractores: { B: 'La replicación la hace la ADN polimerasa.', C: 'No interviene el ribosoma.', D: 'Es transporte pasivo.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Un científico analiza la composición porcentual de bases nitrogenadas de un ácido nucleico viral desconocido:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Base</th><th>Adenina (A)</th><th>Uracilo (U)</th><th>Citosina (C)</th><th>Guanina (G)</th></tr></thead><tbody><tr><td>Porcentaje</td><td>30 %</td><td>22 %</td><td>28 %</td><td>20 %</td></tr></tbody></table>`,
                    enunciado: 'Con base en los datos, ¿qué tipo de ácido nucleico posee este virus?',
                    opciones: ['ARN de cadena sencilla, porque contiene Uracilo y A ≠ U, C ≠ G.', 'ADN de doble hélice.', 'ARN de doble cadena.', 'Una proteína pura.'],
                    correcta: 'A', explicacion: 'La presencia de Uracilo confirma ARN; y como A≠U y C≠G, no forma doble cadena complementaria.',
                    distractores: { B: 'El ADN tiene Timina y A=T, C=G.', C: 'En doble cadena A sería igual a U y C igual a G.', D: 'Las proteínas se forman de aminoácidos.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'Tanto el codón CCU como CCC codifican para el mismo aminoácido (Prolina).',
                    enunciado: '¿Qué propiedad del código genético representa esto y qué ventaja ofrece?',
                    opciones: ['Es redundante/degenerado, lo cual amortigua el efecto de ciertas mutaciones puntuales (mutaciones silenciosas).', 'Es ambiguo, porque un codón produce muchos aminoácidos.', 'Significa que el ADN no se replica.', 'Impide la síntesis de proteínas.'],
                    correcta: 'A', explicacion: 'Varios codones para un mismo aminoácido protegen frente a sustituciones en la tercera base.',
                    distractores: { B: 'No es ambiguo: cada codón codifica un solo aminoácido.', C: 'No impide replicación.', D: 'No impide la síntesis.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 2.4 MUTACIONES
        // ---------------------------------------------------------------------
        {
            id: 'p2_s4', codigo: '2.4', titulo: 'Mutaciones genéticas',
            resumen: 'Agentes mutagénicos, mutaciones puntuales (silenciosa, sentido erróneo, sin sentido, corrimiento de marco) y mutaciones somáticas vs. germinales.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sickle_Cell_Anemia.svg?width=900',
                    titulo: 'Efecto de una Mutación Puntual: Anemia Falciforme',
                    pie: 'El cambio de un solo nucleótido en el gen de la hemoglobina deforma los glóbulos rojos en forma de hoz.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#ef4444;">
                        <h4><i class="fa-solid fa-radiation"></i> ¿Qué es una Mutación?</h4>
                        <p>Es un cambio permanente en la secuencia de nucleótidos del ADN. Puede ocurrir al azar durante la replicación o por <strong>agentes mutagénicos</strong> (radiación UV, rayos X, tabaco, químicos).</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-code-compare"></i> Tipos de Mutaciones Puntuales</h4>
                        <ul>
                            <li><strong>Silenciosa:</strong> cambia una base pero produce el <em>mismo aminoácido</em> (sin efecto en la proteína).</li>
                            <li><strong>Sentido erróneo (missense):</strong> cambia un aminoácido por otro (ej. anemia falciforme: Glu → Val).</li>
                            <li><strong>Sin sentido (nonsense):</strong> crea un <em>codón STOP prematuro</em>, cortando la proteína.</li>
                            <li><strong>Corrimiento de marco (frameshift):</strong> inserción o deleción de 1–2 bases; altera todos los aminoácidos siguientes.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-seedling"></i> Somáticas vs. Germinales</h4>
                        <p>Las <strong>somáticas</strong> ocurren en tejidos del cuerpo (no se heredan, pueden causar cáncer). Las <strong>germinales</strong> ocurren en gametos: <strong>sí se heredan</strong> y son la fuente primaria de variabilidad evolutiva.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(245,158,11,0.3);">
                    <table class="bio-table">
                        <thead><tr><th>Tipo</th><th>Secuencia ARNm</th><th>Proteína Resultante</th><th>Impacto</th></tr></thead>
                        <tbody>
                            <tr><td><strong>Original</strong></td><td><code>AUG - GAA - CCU - GGC</code></td><td>Met − Glu − Pro − Gly</td><td>Normal</td></tr>
                            <tr><td><strong>Silenciosa</strong></td><td><code>AUG - GA<span style="color:#2ecc71;">G</span> - CCU - GGC</code></td><td>Met − <strong>Glu</strong> − Pro − Gly</td><td>Ninguno (mismo AA)</td></tr>
                            <tr><td><strong>Sentido erróneo</strong></td><td><code>AUG - G<span style="color:#f59e0b;">U</span>A - CCU - GGC</code></td><td>Met − <strong style="color:#f59e0b;">Val</strong> − Pro − Gly</td><td>Cambia 1 aminoácido</td></tr>
                            <tr><td><strong>Sin sentido</strong></td><td><code>AUG - <span style="color:#ef4444;">U</span>AA - CCU - GGC</code></td><td>Met − <strong style="color:#ef4444;">STOP</strong></td><td>Proteína truncada</td></tr>
                            <tr><td><strong>Corrimiento marco</strong></td><td><code>AUG - <span style="color:#c084fc;">C</span>GA - ACC - UGG</code></td><td>Met − Arg − Thr − Trp...</td><td>Altera toda la lectura</td></tr>
                        </tbody>
                    </table>
                </div>
            `,
            ejemplos: [
                { titulo: 'Anemia falciforme (1 sola base cambiada)', html: '<p>Un cambio de <strong>GAA → GUA</strong> en el gen de la hemoglobina sustituye Ácido Glutámico por Valina (mutación de sentido erróneo). Esto deforma los glóbulos rojos en forma de hoz.</p>' },
                { titulo: 'Mutaciones beneficiosas en bacterias', html: '<p>Una mutación aleatoria en una bacteria puede modificar la proteína diana de un antibiótico, permitiéndole sobrevivir y reproducirse cuando se aplica el medicamento.</p>' }
            ],
            video: { titulo: '¿Qué es la Genética y cómo cambian los genes?', canal: 'A Cierta Ciencia', embedId: 'PTVak_wKNkQ', busqueda: 'A Cierta Ciencia genetica mutaciones' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Un codón de ARNm cambia de CCU a CCC debido a una mutación puntual. Ambos codifican para Prolina.',
                    enunciado: '¿Cómo se clasifica esta mutación?',
                    opciones: ['Mutación silenciosa, porque no altera el aminoácido ni la estructura de la proteína.', 'Mutación sin sentido.', 'Corrimiento del marco de lectura.', 'Mutación cromosómica letal.'],
                    correcta: 'A', explicacion: 'Al mantenerse el mismo aminoácido (Prolina), la proteína no cambia → silenciosa.',
                    distractores: { B: 'Sin sentido genera codón STOP.', C: 'No hubo inserción ni deleción.', D: 'No afecta el número de cromosomas.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Observa las siguientes alteraciones sobre el ARNm normal <code>AUG-GAA-CCU-GGC</code> (Met-Glu-Pro-Gly):',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Mutante</th><th>ARNm</th><th>Traducción</th></tr></thead><tbody><tr><td>1</td><td>AUG-GAG-CCU-GGC</td><td>Met-Glu-Pro-Gly</td></tr><tr><td>2</td><td>AUG-UAA-CCU-GGC</td><td>Met-STOP</td></tr></tbody></table>`,
                    enunciado: '¿Cuál mutante producirá un efecto más severo sobre la función de la proteína y por qué?',
                    opciones: ['El Mutante 2, porque introduce un codón de parada prematuro (mutación sin sentido) que trunca casi toda la proteína.', 'El Mutante 1, porque cambia la Prolina.', 'Ambos tienen el mismo efecto.', 'Ninguno afecta la proteína.'],
                    correcta: 'A', explicacion: 'UAA detiene la traducción en el segundo codón, dejando una proteína incompleta no funcional.',
                    distractores: { B: 'El Mutante 1 es silencioso.', C: 'El 1 es inocuo y el 2 trunca la proteína.', D: 'El 2 destruye la proteína.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'Una persona desarrolla un lunar canceroso en el brazo tras años de exposición excesiva a radiación UV solar sin protector.',
                    enunciado: '¿Sus futuros hijos heredarán automáticamente esta mutación de la piel?',
                    opciones: ['No, porque ocurrió en células somáticas de la piel y no en las células germinales (gametos).', 'Sí, porque toda mutación en el cuerpo pasa al ADN de los espermatozoides u óvulos.', 'Sí, pero solo si el sol afecta el núcleo.', 'No, porque la radiación UV nunca muta el ADN.'],
                    correcta: 'A', explicacion: 'Solo las mutaciones en la línea germinal (óvulos/espermatozoides) se transmiten a la descendencia.',
                    distractores: { B: 'Las mutaciones somáticas no se heredan.', C: 'La piel no genera gametos.', D: 'La radiación UV es un mutágeno comprobado.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'La inserción de UN solo nucleótido al inicio de un gen altera todos los tripletes posteriores.',
                    enunciado: '¿Por qué insertar 1 nucleótido suele ser mucho más dañino que insertar 3 nucleótidos juntos?',
                    opciones: ['Porque 1 nucleótido corre el marco de lectura de todos los codones siguientes, mientras 3 nucleótidos solo añaden 1 aminoácido sin desfasar el resto.', 'Porque 3 nucleótidos destruyen el ribosoma.', 'Porque 1 nucleótido siempre es silencioso.', 'Porque el código genético se lee de 1 en 1.'],
                    correcta: 'A', explicacion: 'Como los codones se leen en grupos de 3, insertar 1 base desfasa toda la secuencia (frameshift).',
                    distractores: { B: 'No destruye el ribosoma.', C: 'Al contrario, es muy drástico.', D: 'Se lee en tripletes.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'A menudo se piensa que todas las mutaciones son perjudiciales para los seres vivos.',
                    enunciado: '¿Por qué esta idea es incompleta desde la biología evolutiva?',
                    opciones: ['Porque muchas mutaciones son neutras y algunas resultan ventajosas en ciertos ambientes, aportando la variabilidad sobre la que actúa la selección natural.', 'Porque las mutaciones siempre mejoran al organismo según sus necesidades.', 'Porque las mutaciones solo ocurren en animales extintos.', 'Porque sin mutaciones no existe la mitosis.'],
                    correcta: 'A', explicacion: 'Las mutaciones germinales al azar son la materia prima de la evolución; su valor depende del ambiente.',
                    distractores: { B: 'Las mutaciones son aleatorias, no dirigidas por necesidad (eso sería lamarckismo).', C: 'Ocurren en todos los seres vivos actuales.', D: 'La mitosis ocurre normalmente sin mutar.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 2.5 TEORÍAS EVOLUTIVAS, ESPECIACIÓN Y SISTEMÁTICA
        // ---------------------------------------------------------------------
        {
            id: 'p2_s5', codigo: '2.5', titulo: 'Teorías evolutivas, especiación y sistemática',
            resumen: 'Lamarck vs. Darwin-Wallace (selección natural), especiación alopátrica, evidencias evolutivas y lectura de cladogramas.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Es-Darwin%27s_finches.jpeg?width=900',
                    titulo: 'Radiación Adaptativa: Los Pinzones de Darwin',
                    pie: 'Diversificación de la forma del pico a partir de un ancestro común según el alimento disponible en cada isla Galápagos.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#ef4444;">
                        <h4><i class="fa-solid fa-xmark"></i> Lamarck (Refutado) vs. <i class="fa-solid fa-check" style="color:#2ecc71;"></i> Darwin-Wallace</h4>
                        <ul>
                            <li><strong>Lamarck (erróneo):</strong> proponía que los organismos "se esfuerzan" por cambiar un órgano y heredan esos caracteres adquiridos.</li>
                            <li><strong>Darwin-Wallace (Selección Natural):</strong> en toda población existe <strong>variabilidad genética preexistente</strong>; ante una presión ambiental, los individuos con rasgos ventajosos sobreviven y se reproducen más, aumentando ese rasgo en la siguiente generación.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-code-branch"></i> Especiación y Evidencias</h4>
                        <ul>
                            <li><strong>Especiación alopátrica:</strong> una barrera geográfica (cordillera, río) separa dos poblaciones hasta que acumulan diferencias y pierden capacidad de cruzarse (aislamiento reproductivo).</li>
                            <li><strong>Órganos homólogos</strong> (mismo ancestro, distinta función: ala de murciélago y brazo humano) vs. <strong>análogos</strong> (distinto ancestro, misma función: ala de insecto y ala de ave).</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.3);">
                    <svg viewBox="0 0 740 210" style="width:100%; max-width:740px; display:block; margin:auto;">
                        <text x="370" y="20" text-anchor="middle" fill="#2ecc71" font-size="14" font-weight="800">CLADOGRAMA DE VERTEBRADOS (Cada nodo = Ancestro Común)</text>
                        <line x1="70" y1="185" x2="620" y2="55" stroke="#2ecc71" stroke-width="3.5"/>
                        <!-- Ramas -->
                        <line x1="160" y1="163" x2="160" y2="55" stroke="#38bdf8" stroke-width="2.5"/><text x="160" y="45" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Peces</text>
                        <line x1="275" y1="136" x2="275" y2="55" stroke="#38bdf8" stroke-width="2.5"/><text x="275" y="45" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Anfibios</text>
                        <line x1="390" y1="109" x2="390" y2="55" stroke="#38bdf8" stroke-width="2.5"/><text x="390" y="45" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Reptiles</text>
                        <line x1="505" y1="82" x2="505" y2="55" stroke="#38bdf8" stroke-width="2.5"/><text x="505" y="45" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Aves</text>
                        <text x="635" y="55" fill="#fff" font-size="12" font-weight="700">Mamíferos</text>
                        <!-- Rasgos derivados -->
                        <circle cx="115" cy="174" r="5" fill="#f59e0b"/><text x="115" y="198" text-anchor="middle" fill="#fde68a" font-size="10">Columna</text>
                        <circle cx="220" cy="149" r="5" fill="#f59e0b"/><text x="220" y="175" text-anchor="middle" fill="#fde68a" font-size="10">4 Patas</text>
                        <circle cx="335" cy="122" r="5" fill="#f59e0b"/><text x="335" y="148" text-anchor="middle" fill="#fde68a" font-size="10">Huevo amniota</text>
                        <circle cx="450" cy="95" r="5" fill="#f59e0b"/><text x="450" y="121" text-anchor="middle" fill="#fde68a" font-size="10">Endotermia</text>
                        <circle cx="565" cy="68" r="5" fill="#f59e0b"/><text x="565" y="96" text-anchor="middle" fill="#fde68a" font-size="10">Glándulas mamarias</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Resistencia de bacterias a los antibióticos (Explicación Darwiniana)', html: '<p><strong>Incorrecto (Lamarck):</strong> "Las bacterias se acostumbran al antibiótico y cambian para defenderse".<br><strong>Correcto (Darwin):</strong> En la población ya existían por mutación aleatoria algunas bacterias resistentes; el antibiótico mata a las sensibles y solo las resistentes sobreviven y se reproducen.</p>' },
                { titulo: 'Leer parentesco en un cladograma', html: '<p>Dos especies están más emparentadas cuanto más reciente (más arriba/derecha) sea el <strong>nodo (ancestro común)</strong> que comparten, no por cuán parecidas se vean por fuera.</p>' }
            ],
            video: { titulo: 'La teoría evolutiva de Darwin: Selección Natural', canal: 'Bioniverse', embedId: 'VvWn0CBIv9Y', busqueda: 'teoria evolutiva Darwin seleccion natural' },
            miniTest: [
                {
                    nivel: 1, competencia: 'explicacion',
                    contexto: 'Tras varios años de fumigar un cultivo de papa con el mismo insecticida, la plaga de escarabajos deja de morir con el veneno.',
                    enunciado: '¿Cuál es la explicación evolutiva correcta según la selección natural?',
                    opciones: ['Algunos escarabajos ya tenían variaciones genéticas de resistencia; al sobrevivir a la fumigación se reprodujeron y heredaron la resistencia.', 'Los escarabajos aprendieron a no comer veneno y heredaron ese hábito.', 'El insecticida fabricó genes de resistencia a propósito.', 'Los escarabajos decidieron mutar para sobrevivir.'],
                    correcta: 'A', explicacion: 'La selección natural actúa sobre la variabilidad genética preexistente, favoreciendo la reproducción de los resistentes.',
                    distractores: { B: 'Explicación lamarckista (los hábitos aprendidos no alteran el ADN).', C: 'Los químicos no diseñan genes adaptativos.', D: 'Las mutaciones son aleatorias, no voluntarias.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Observa el cladograma de vertebrados presentado en la teoría (Peces → Anfibios → Reptiles → Aves / Mamíferos).',
                    enunciado: '¿Qué característica comparten Reptiles, Aves y Mamíferos que está AUSENTE en Peces y Anfibios?',
                    opciones: ['El huevo amniota.', 'La columna vertebral.', 'Las glándulas mamarias.', 'La ausencia de patas.'],
                    correcta: 'A', explicacion: 'La marca de "huevo amniota" aparece después de los anfibios, abarcando a reptiles, aves y mamíferos.',
                    distractores: { B: 'La columna está en todos los grupos desde los peces.', C: 'Solo está en mamíferos.', D: 'Los tetrápodos tienen 4 extremidades.' }
                },
                {
                    nivel: 3, competencia: 'uso',
                    contexto: 'El brazo humano, la aleta de una ballena y el ala de un murciélago tienen el mismo patrón óseo interno (húmero, radio, cúbito), aunque cumplen funciones distintas.',
                    enunciado: '¿Qué tipo de evidencia evolutiva representan estas estructuras?',
                    opciones: ['Órganos homólogos, que demuestran ascendencia común a partir de un mamífero ancestral.', 'Órganos análogos sin parentesco.', 'Estructuras adquiridas por uso según Lamarck.', 'Mutaciones silenciosas.'],
                    correcta: 'A', explicacion: 'Mismo origen embrionario y estructura ósea con distinta función = órganos homólogos.',
                    distractores: { B: 'Los análogos tienen distinta estructura interna y misma función (ej. ala de mosca y ave).', C: 'Es evidencia darwiniana de ancestro común.', D: 'Son estructuras anatómicas.' }
                },
                {
                    nivel: 4, competencia: 'explicacion',
                    contexto: 'El levantamiento de la Cordillera de los Andes dividió en dos a una población ancestral de aves de bosque húmedo. Millones de años después, al reunirse de nuevo, ya no pueden cruzarse entre sí.',
                    enunciado: '¿Qué proceso evolutivo ocurrió?',
                    opciones: ['Especiación alopátrica por aislamiento geográfico seguido de aislamiento reproductivo.', 'Extinción masiva instantánea.', 'Herencia mendeliana simple.', 'Clonación natural.'],
                    correcta: 'A', explicacion: 'La barrera geográfica (Andes) interrumpió el flujo génico dando origen a dos especies distintas.',
                    distractores: { B: 'Las poblaciones no se extinguieron, divergieron.', C: 'No es un simple cruce mendeliano.', D: 'Son especies sexuales.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'Se compara el porcentaje de similitud en la secuencia de ADN de un gen conservado entre 4 primates:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Pareja de especies</th><th>% Similitud ADN</th></tr></thead><tbody><tr><td>Humano — Chimpancé</td><td>98,8 %</td></tr><tr><td>Humano — Gorila</td><td>98,4 %</td></tr><tr><td>Humano — Orangután</td><td>96,9 %</td></tr></tbody></table>`,
                    enunciado: '¿Qué relación evolutiva respaldan estos datos moleculares?',
                    opciones: ['Humano y Chimpancé comparten un ancestro común más reciente entre sí que con el Gorila o el Orangután.', 'El Humano desciende directamente del Orangután actual.', 'El Gorila no tiene ningún parentesco con los primates.', 'El ADN no sirve para inferir parentesco evolutivo.'],
                    correcta: 'A', explicacion: 'Mayor similitud de ADN indica menor tiempo de divergencia desde el último ancestro común.',
                    distractores: { B: 'Las especies actuales comparten ancestros, no descienden unas de otras.', C: '98,4 % es altísimo parentesco.', D: 'Es la evidencia más robusta de la sistemática moderna.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 2.6 FLUJO DE ENERGÍA, CICLOS BIOGEOQUÍMICOS Y SUCESIÓN ECOLÓGICA
        // ---------------------------------------------------------------------
        {
            id: 'p2_s6', codigo: '2.6', titulo: 'Flujo de energía, ciclos biogeoquímicos y sucesión ecológica',
            resumen: 'Redes tróficas, regla del 10 %, ciclos del carbono y nitrógeno, y sucesión ecológica primaria vs. secundaria.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Carbon_cycle.jpg?width=900',
                    titulo: 'Ciclo Biogeoquímico del Carbono',
                    pie: 'Intercambio de CO₂ entre atmósfera, fotosíntesis vegetal, respiración, océanos y combustibles fósiles.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cicle_del_nitrogen_es.svg?width=900',
                    titulo: 'Ciclo del Nitrógeno (en español)',
                    pie: 'Papel fundamental de las bacterias fijadoras, nitrificantes y desnitrificantes en el reciclaje del nitrógeno.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-fire"></i> Flujo de Energía (Regla del 10 %)</h4>
                        <p>La energía fluye en <strong>una sola dirección</strong> (Sol → Productores → Herbívoros → Carnívoros). Solo cerca del <strong>10 %</strong> pasa al siguiente nivel trófico; el 90 % se pierde como calor metabólico.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-arrows-spin"></i> Ciclos Biogeoquímicos (La materia se recicla)</h4>
                        <ul>
                            <li><strong>Carbono:</strong> la fotosíntesis fija CO<sub>2</sub>; la respiración, descomposición y quema de fósiles lo devuelven a la atmósfera.</li>
                            <li><strong>Nitrógeno:</strong> las plantas no usan N<sub>2</sub> del aire directamente; dependen de <strong>bacterias fijadoras</strong> en el suelo y raíces que lo convierten en amonio y nitratos.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-tree"></i> Sucesión Ecológica</h4>
                        <ul>
                            <li><strong>Primaria:</strong> comienza en roca desnuda sin suelo (volcán, glaciar); pioneros = líquenes y musgos.</li>
                            <li><strong>Secundaria:</strong> ocurre tras incendio o tala donde <strong>ya existe suelo y semillas</strong>; es mucho más rápida hasta llegar a la comunidad clímax.</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(245,158,11,0.3);">
                    <svg viewBox="0 0 700 205" style="width:100%; max-width:700px; display:block; margin:auto;">
                        <text x="350" y="20" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="800">PIRÁMIDE ENERGÉTICA — REGLA DEL 10 % (kcal/m²·año)</text>
                        <polygon points="350,35 280,75 420,75" fill="#991b1b" stroke="#f87171" stroke-width="2"/>
                        <text x="350" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">Depredador tope: 10 kcal</text>
                        <polygon points="280,75 215,115 485,115 420,75" fill="#9a3412" stroke="#fb923c" stroke-width="2"/>
                        <text x="350" y="100" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Consumidores secundarios: 100 kcal</text>
                        <polygon points="215,115 150,155 550,155 485,115" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
                        <text x="350" y="140" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Consumidores primarios (Herbívoros): 1.000 kcal</text>
                        <polygon points="150,155 85,195 615,195 550,155" fill="#14532d" stroke="#2ecc71" stroke-width="2"/>
                        <text x="350" y="180" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">Productores (Plantas / Algas): 10.000 kcal</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Efecto cascada al extinguir un depredador tope', html: '<p>Si desaparecen los jaguares en un bosque, aumenta la población de venados (herbívoros), lo que sobrepastorea las plántulas y reduce la regeneración del bosque.</p>' },
                { titulo: 'Recuperación de un bosque tras un incendio forestal', html: '<p>Como el suelo y el banco de semillas permanecen, primero brotan pastos y arbustos pioneros y décadas después árboles grandes: es una <strong>sucesión ecológica secundaria</strong>.</p>' }
            ],
            video: { titulo: 'Ciclo del Nitrógeno y Ciclos Biogeoquímicos', canal: 'La Profe Joha', embedId: 'EZkrnwMeNwk', busqueda: 'ciclos biogeoquimicos ciclo del nitrogeno carbono' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'En una pradera, los pastos (productores) fijan 50.000 kcal de energía al año.',
                    enunciado: 'Según la regla del 10 %, ¿cuánta energía aproximada queda disponible para los consumidores secundarios (carnívoros que comen herbívoros)?',
                    opciones: ['500 kcal (50.000 → 5.000 en herbívoros → 500 en secundarios).', '5.000 kcal.', '50.000 kcal.', '45.000 kcal.'],
                    correcta: 'A', explicacion: 'Cada nivel trófico recibe aproximadamente el 10 % del anterior: 50.000 × 0,1 × 0,1 = 500 kcal.',
                    distractores: { B: '5.000 kcal es para los consumidores primarios.', C: 'Gran parte se disipa como calor.', D: 'El 90 % se pierde, no se transfiere.' }
                },
                {
                    nivel: 2, competencia: 'explicacion',
                    contexto: 'Un suelo agrícola es esterilizado con un bactericida fuerte que elimina por completo las bacterias del género <em>Rhizobium</em> y nitrificantes.',
                    enunciado: '¿Por qué los cultivos de fríjol y maíz crecen deficientes aunque el aire tenga 78 % de nitrógeno (N₂)?',
                    opciones: ['Porque las plantas no pueden absorber N₂ gaseoso directamente y necesitan bacterias fijadoras que lo transformen en nitratos y amonio.', 'Porque las bacterias producen la luz solar.', 'Porque sin bacterias desaparece el oxígeno del aire.', 'Porque las plantas usan nitrógeno solo para fotosíntesis lumínica.'],
                    correcta: 'A', explicacion: 'Las bacterias fijadoras son el puente indispensable entre el N₂ atmosférico y el nitrógeno asimilable por plantas.',
                    distractores: { B: 'La luz viene del Sol.', C: 'El O₂ proviene de productores.', D: 'El N se usa para aminoácidos y ácidos nucleicos.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'Tras una erupción volcánica, la lava enfriada forma una isla de roca volcánica completamente estéril. Los ecologistas registran el orden de llegada de especies:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Año</th><th>0</th><th>5</th><th>20</th><th>80</th></tr></thead><tbody><tr><td>Organismos</td><td>Roca desnuda</td><td>Líquenes y musgos</td><td>Pastos y helechos</td><td>Arbustos y árboles</td></tr></tbody></table>`,
                    enunciado: '¿Qué proceso ecológico describe la tabla?',
                    opciones: ['Sucesión ecológica primaria, iniciada sobre sustrato sin suelo previo gracias a especies pioneras como líquenes.', 'Sucesión secundaria tras tala.', 'Eutrofización.', 'Extinción en cascada.'],
                    correcta: 'A', explicacion: 'Al partir de roca desnuda sin suelo, los líquenes meteorizan la roca formando suelo (sucesión primaria).',
                    distractores: { B: 'La secundaria parte de suelo ya formado.', C: 'Eutrofización es en cuerpos de agua.', D: 'Aquí hay colonización, no extinción.' }
                },
                {
                    nivel: 4, competencia: 'explicacion',
                    contexto: 'En los ecosistemas rara vez existen cadenas alimenticias de más de 4 o 5 niveles tróficos.',
                    enunciado: '¿Cuál es la causa termodinámica de este límite?',
                    opciones: ['La pérdida de ~90 % de energía en forma de calor en cada nivel deja energía insuficiente para sostener niveles superiores.', 'Los descomponedores impiden que existan más de 4 especies.', 'Los animales carnívoros no respiran.', 'La materia desaparece del planeta en cada nivel.'],
                    correcta: 'A', explicacion: 'La energía se disipa como calor (2ª ley de la termodinámica), limitando la longitud de las cadenas.',
                    distractores: { B: 'Los descomponedores reciclan materia.', C: 'Todos los animales respiran.', D: 'La materia se recicla; lo que se pierde es energía útil.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'En una red trófica de un humedal: Algas → Peces pequeños → Garzas. Si una enfermedad reduce en 80 % a las garzas, ¿qué cambio inicial es más probable observar?',
                    enunciado: 'Selecciona la predicción ecológica más coherente:',
                    opciones: ['Aumentan temporalmente los peces pequeños y, en consecuencia, disminuye la biomasa de algas por mayor consumo.', 'Se extinguen de inmediato los peces pequeños.', 'Las algas se convierten en carnívoras.', 'Aumentan las garzas sin alimento.'],
                    correcta: 'A', explicacion: 'Al disminuir el depredador (garza), crecen sus presas (peces) y aumenta la presión de pastoreo sobre las algas.',
                    distractores: { B: 'Al tener menos depredadores, los peces aumentan inicialmente.', C: 'Las algas son autótrofas.', D: 'Contradice el enunciado.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 2.7 DINÁMICA DE POBLACIONES
        // ---------------------------------------------------------------------
        {
            id: 'p2_s7', codigo: '2.7', titulo: 'Dinámica de poblaciones',
            resumen: 'Natalidad/mortalidad/migración, crecimiento exponencial (curva J) vs. logístico (curva S y capacidad de carga K), y relaciones ecológicas.',
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-chart-line"></i> Crecimiento Poblacional (J vs. S)</h4>
                        <ul>
                            <li><strong>Curva en J (Exponencial):</strong> ocurre cuando hay recursos ilimitados y sin depredadores (ej. especie invasora recién llegada).</li>
                            <li><strong>Curva en S (Logística):</strong> el crecimiento se frena y estabiliza al alcanzar la <strong>capacidad de carga (K)</strong> — máximo número de individuos que el ambiente puede sostener.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-handshake"></i> Relaciones Ecológicas</h4>
                        <ul>
                            <li><strong>Mutualismo (+/+):</strong> ambos se benefician (abeja y flor).</li>
                            <li><strong>Comensalismo (+/0):</strong> uno se beneficia sin afectar al otro (orquídea epífita sobre árbol).</li>
                            <li><strong>Parasitismo (+/−):</strong> parásito se beneficia y perjudica al hospedador sin matarlo de inmediato.</li>
                            <li><strong>Depredación (+/−) y Competencia (−/−):</strong> regulan las poblaciones de forma natural.</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
                    <div style="background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(56,189,248,0.28);">
                        <div style="font-size:0.9rem; color:#38bdf8; font-weight:700; margin-bottom:8px;">Curva en J (Exponencial) vs. Curva en S (Capacidad de Carga K)</div>
                        <canvas id="bio-chart-js" height="175"></canvas>
                    </div>
                    <div style="background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(245,158,11,0.28);">
                        <div style="font-size:0.9rem; color:#f59e0b; font-weight:700; margin-bottom:8px;">Ciclo Depredador-Presa (Liebre y Lince)</div>
                        <canvas id="bio-chart-dp" height="175"></canvas>
                    </div>
                </div>
            `,
            onRender: function (root, charts) {
                if (typeof Chart === 'undefined') return;
                const c1 = root.querySelector('#bio-chart-js');
                if (c1) {
                    charts.push(new Chart(c1, {
                        type: 'line',
                        data: {
                            labels: ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'],
                            datasets: [
                                { label: 'Exponencial (J)', data: [10, 20, 42, 85, 175, 340, 620, 950], borderColor: '#f59e0b', tension: 0.35 },
                                { label: 'Logístico (S, K=500)', data: [10, 28, 75, 190, 360, 465, 495, 500], borderColor: '#2ecc71', tension: 0.35 }
                            ]
                        },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' } } } }
                    }));
                }
                const c2 = root.querySelector('#bio-chart-dp');
                if (c2) {
                    charts.push(new Chart(c2, {
                        type: 'line',
                        data: {
                            labels: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'],
                            datasets: [
                                { label: 'Presas (Liebres)', data: [80, 140, 90, 40, 75, 145, 95, 45], borderColor: '#38bdf8', tension: 0.4 },
                                { label: 'Depredadores (Linces)', data: [30, 55, 85, 45, 28, 52, 88, 50], borderColor: '#ef4444', tension: 0.4 }
                            ]
                        },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' } } } }
                    }));
                }
            },
            ejemplos: [
                { titulo: 'Especie introducida sin depredadores vs. estabilización en K', html: '<p>Cuando se introdujeron conejos en Australia sin depredadores naturales, crecieron en <strong>curva J</strong> devastando pastizales; luego, al agotarse el alimento y entrar patógenos, la población se ajustó a la <strong>capacidad de carga (K)</strong>.</p>' },
                { titulo: 'Desfase en el ciclo depredador-presa', html: '<p>En las gráficas liebre-lince, el pico de depredadores siempre ocurre <strong>ligeramente después</strong> del pico de presas, porque los depredadores necesitan primero abundancia de alimento para reproducirse.</p>' }
            ],
            video: { titulo: 'Dinámica de poblaciones y crecimiento ecológico', canal: 'Raúl Alva, Profesor de Ciencias', embedId: 'GzA6F2zxsV4', busqueda: 'dinamica de poblaciones curvas J y S capacidad de carga' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Una población de bacterias en un frasco cerrado crece rápido al principio, pero luego se estabiliza en 500 millones de individuos.',
                    enunciado: '¿Qué representa el valor de 500 millones en ecología poblacional?',
                    opciones: ['La capacidad de carga (K) del medio según los nutrientes y espacio disponibles.', 'La tasa de inmigración infinita.', 'Un crecimiento exponencial perpetuo.', 'La extinción total de la colonia.'],
                    correcta: 'A', explicacion: 'La capacidad de carga K es el tamaño poblacional máximo sostenible por el ambiente.',
                    distractores: { B: 'Es un frasco cerrado sin inmigración.', C: 'Ya se estabilizó en curva S.', D: 'La población se mantiene en 500 millones.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'En una reserva natural se registran durante un año: 120 nacimientos, 80 muertes, 15 inmigrantes y 25 emigrantes.',
                    enunciado: '¿Cuál fue el cambio neto en el tamaño de la población ese año?',
                    opciones: ['Aumentó en 30 individuos [(120 + 15) − (80 + 25) = +30].', 'Disminuyó en 30 individuos.', 'Aumentó en 240 individuos.', 'Permaneció exactamente igual (0).'],
                    correcta: 'A', explicacion: 'ΔN = (Natalidad + Inmigración) − (Mortalidad + Emigración) = 135 − 105 = +30.',
                    distractores: { B: 'El signo es positivo.', C: 'Sumó todos los números sin restar salidas.', D: 'Las entradas superan a las salidas.' }
                },
                {
                    nivel: 3, competencia: 'uso',
                    contexto: 'Las orquídeas crecen sobre las ramas altas de los árboles del bosque húmedo para alcanzar luz solar, sin extraer savia ni dañar al árbol.',
                    enunciado: '¿Qué relación ecológica existe entre la orquídea y el árbol?',
                    opciones: ['Comensalismo (+/0).', 'Parasitismo (+/−).', 'Competencia (−/−).', 'Depredación (+/−).'],
                    correcta: 'A', explicacion: 'La orquídea obtiene soporte y luz (+) y el árbol no resulta perjudicado ni beneficiado (0).',
                    distractores: { B: 'No le roba savia ni lo daña.', C: 'No compiten por el mismo recurso.', D: 'Ninguno devora al otro.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'En una gráfica depredador-presa, cada vez que las presas alcanzan un pico máximo, los depredadores alcanzan su máximo 1 año después y luego las presas caen bruscamente.',
                    enunciado: '¿Qué explica la caída de las presas justo después del pico de depredadores?',
                    opciones: ['El aumento en el número de depredadores incrementa la tasa de mortalidad de las presas.', 'Las presas se transforman en depredadores.', 'Los depredadores ayudan a reproducir a las presas.', 'Desaparece el agua del ecosistema cada año.'],
                    correcta: 'A', explicacion: 'Mayor densidad de depredadores eleva el consumo de presas, haciendo caer su población.',
                    distractores: { B: 'Biológicamente imposible.', C: 'Los depredadores consumen presas.', D: 'Es un ciclo biótico depredador-presa.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'Dos especies de aves con dietas idénticas de semillas compiten en la misma isla pequeña. Con el tiempo, una especie se especializa en semillas grandes y la otra en semillas pequeñas.',
                    enunciado: '¿Qué fenómeno ecológico redujo la competencia directa entre ambas especies?',
                    opciones: ['La diferenciación de nichos ecológicos, que permite su coexistencia sin exclusión competitiva.', 'El parasitismo mutuo.', 'La sucesión primaria.', 'La biomagnificación.'],
                    correcta: 'A', explicacion: 'Dividir el uso de recursos (partición de nicho) reduce la competencia interespecífica.',
                    distractores: { B: 'No son parásitos.', C: 'No es colonización de roca.', D: 'No involucra toxinas.' }
                }
            ]
        }
    ];

    Bio11Engine.registrarPeriodo(2, {
        numero: 2,
        titulo: 'Genética, Evolución y Ecología de Ecosistemas',
        descripcion: 'Herencia mendeliana y no mendeliana, pedigríes, dogma central, mutaciones, evolución, ciclos biogeoquímicos y dinámica poblacional.',
        subtemas
    });
})();

