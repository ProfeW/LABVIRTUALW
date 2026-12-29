/* ==========================================================================
   BIOLOGÍA 11° — PERIODO 1: Biología Celular, Metabolismo y Fisiología
   Subtemas 1.1 a 1.6 + 30 Preguntas Tipo ICFES (Mini-Tests + Macro-Test 25)
   ========================================================================== */

(function () {
    const ORGANELOS_INFO = {
        nucleo: 'Núcleo: contiene el ADN (material genético) y dirige toda la actividad celular y la síntesis de ARN.',
        mitocondria: 'Mitocondria: realiza la respiración celular aerobia para producir energía química en forma de ATP.',
        cloroplasto: 'Cloroplasto (solo vegetal): contiene clorofila y realiza la fotosíntesis transformando luz, CO₂ y H₂O en glucosa y O₂.',
        ribosoma: 'Ribosoma: ensambla aminoácidos para sintetizar todas las proteínas celulares (presente en procariotas y eucariotas).',
        rer: 'Retículo Endoplasmático Rugoso (RER): tapizado de ribosomas; sintetiza y modifica proteínas destinadas a exportación.',
        golgi: 'Aparato de Golgi: empaqueta, clasifica y envía proteínas y lípidos en vesículas hacia su destino final.',
        lisosoma: 'Lisosoma (principalmente animal): contiene enzimas digestivas que degradan desechos y organelos viejos.',
        vacuola: 'Gran Vacuola Central (vegetal): almacena agua, sales y mantiene la presión de turgencia que da firmeza a la planta.',
        pared: 'Pared Celular de celulosa (vegetal): capa rígida externa que da forma, soporte y evita que la célula estalle por ósmosis.',
        membrana: 'Membrana Plasmática: bicapa fosfolipídica con permeabilidad selectiva que regula el intercambio de sustancias.'
    };

    const subtemas = [
        // ---------------------------------------------------------------------
        // 1.1 TEORÍA CELULAR Y ORGANELOS
        // ---------------------------------------------------------------------
        {
            id: 'p1_s1', codigo: '1.1', titulo: 'Teoría celular y organelos',
            resumen: 'Postulados de la teoría celular, diferencias entre procariotas y eucariotas, célula animal vs. vegetal y función exacta de cada organelo.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Animal_cell_structure_en.svg?width=960',
                    titulo: 'Célula Eucariota Animal (Esquema Científico)',
                    pie: 'Observa el núcleo, mitocondrias, aparato de Golgi, retículo rugoso, ribosomas y lisosomas. Sin pared celular ni cloroplastos.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Plant_cell_structure-en.svg?width=960',
                    titulo: 'Célula Eucariota Vegetal (Esquema Científico)',
                    pie: 'Destacan la pared celular rígida de celulosa, la gran vacuola central y los cloroplastos verdes.',
                    fondoClaro: true
                },
                {
                    src: 'img_bio11_celula_vegetal.jpg',
                    titulo: 'Modelo 3D Fotorrealista de Célula Vegetal',
                    pie: 'Corte tridimensional mostrando la disposición espacial real de cloroplastos, gran vacuola, núcleo y pared celular.',
                    fondoClaro: false, cover: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-cubes"></i> Los 3 Postulados de la Teoría Celular</h4>
                        <ul>
                            <li><strong>Unidad estructural:</strong> todos los seres vivos están formados por una o más células.</li>
                            <li><strong>Unidad funcional:</strong> todas las funciones vitales (metabolismo, respiración, respuesta) ocurren dentro de la célula.</li>
                            <li><strong>Unidad de origen:</strong> toda célula proviene de otra célula preexistente (<em>Omnis cellula e cellula</em>).</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-bacteria"></i> Procariota vs. Eucariota</h4>
                        <ul>
                            <li><strong>Procariota (Bacterias y Arqueas):</strong> sin núcleo definido (ADN circular libre en el nucleoide), sin organelos membranosos, tamaño pequeño (1–10 µm), sí tienen ribosomas y membrana.</li>
                            <li><strong>Eucariota (Animales, Plantas, Hongos, Protistas):</strong> núcleo rodeado por membrana nuclear, ADN lineal en cromosomas y organelos membranosos especializados.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-seedling"></i> Célula Animal vs. Vegetal</h4>
                        <ul>
                            <li><strong>Exclusivas de la vegetal:</strong> pared celular de celulosa, cloroplastos (fotosíntesis) y gran vacuola central.</li>
                            <li><strong>Típicas de la animal:</strong> centríolos y abundantes lisosomas; carecen de pared celular rígida.</li>
                        </ul>
                    </div>
                </div>
                <div class="bio-table-wrap">
                    <table class="bio-table">
                        <thead><tr><th>Organelo</th><th>Presencia</th><th>Función Exacta</th></tr></thead>
                        <tbody>
                            <tr><td><strong>Núcleo</strong></td><td>Eucariotas</td><td>Almacena el ADN y controla la expresión génica y reproducción celular.</td></tr>
                            <tr><td><strong>Mitocondria</strong></td><td>Eucariotas</td><td>Respiración celular aerobia: produce ATP a partir de glucosa y O₂.</td></tr>
                            <tr><td><strong>Cloroplasto</strong></td><td>Vegetales / Algas</td><td>Fotosíntesis: convierte energía lumínica, CO₂ y H₂O en glucosa y O₂.</td></tr>
                            <tr><td><strong>Ribosoma</strong></td><td>Todas las células</td><td>Síntesis de proteínas leyendo el ARN mensajero (ARNm).</td></tr>
                            <tr><td><strong>Retículo Rugoso / Liso</strong></td><td>Eucariotas</td><td>RER: síntesis de proteínas secretoras. REL: síntesis de lípidos y detoxificación.</td></tr>
                            <tr><td><strong>Aparato de Golgi</strong></td><td>Eucariotas</td><td>Modifica, clasifica y empaqueta proteínas en vesículas para secreción.</td></tr>
                            <tr><td><strong>Lisosoma</strong></td><td>Animales</td><td>Digestión celular mediante enzimas hidrolíticas.</td></tr>
                            <tr><td><strong>Vacuola Central</strong></td><td>Vegetales</td><td>Almacena agua y mantiene la turgencia celular.</td></tr>
                        </tbody>
                    </table>
                </div>
            `,
            graficoHtml: `
                <p style="color:#cbd5e1; margin-bottom:12px;">Alterna entre la imagen real de la <strong>Célula Animal</strong> y la <strong>Célula Vegetal</strong> y haz clic en cualquier organelo para ver su función exacta:</p>
                <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
                    <button class="bio-org-btn active" id="btn-ref-animal" style="width:auto;"><i class="fa-solid fa-paw" style="color:#38bdf8;"></i> Ver Célula Animal</button>
                    <button class="bio-org-btn" id="btn-ref-vegetal" style="width:auto;"><i class="fa-solid fa-leaf" style="color:#2ecc71;"></i> Ver Célula Vegetal (3D)</button>
                </div>
                <div class="bio-org-explorer">
                    <div style="background:#f8fafc; border-radius:14px; padding:12px; border:2px solid rgba(46,204,113,0.4); text-align:center;" id="bio-cell-ref-box">
                        <img id="bio-cell-ref-img" src="https://commons.wikimedia.org/wiki/Special:FilePath/Animal_cell_structure_en.svg?width=960" alt="Célula de referencia" style="width:100%; max-height:330px; object-fit:contain; border-radius:10px;">
                    </div>
                    <div style="display:flex; flex-direction:column; gap:12px;">
                        <div id="bio-org-tooltip" class="bio-tooltip-bar" style="margin:0;"><i class="fa-solid fa-hand-pointer" style="color:#2ecc71;"></i> <strong>${ORGANELOS_INFO.nucleo}</strong></div>
                        <div class="bio-org-btn-grid">
                            <button class="bio-org-btn active" data-org="nucleo">🧬 Núcleo</button>
                            <button class="bio-org-btn" data-org="mitocondria">⚡ Mitocondria</button>
                            <button class="bio-org-btn" data-org="cloroplasto">🌿 Cloroplasto</button>
                            <button class="bio-org-btn" data-org="ribosoma">🔵 Ribosoma</button>
                            <button class="bio-org-btn" data-org="rer">📦 Retículo Rugoso</button>
                            <button class="bio-org-btn" data-org="golgi">🚚 Aparato de Golgi</button>
                            <button class="bio-org-btn" data-org="lisosoma">🧹 Lisosoma</button>
                            <button class="bio-org-btn" data-org="vacuola">💧 Gran Vacuola</button>
                            <button class="bio-org-btn" data-org="pared">🧱 Pared Celular</button>
                            <button class="bio-org-btn" data-org="membrana">🛡️ Membrana</button>
                        </div>
                    </div>
                </div>
            `,
            onRender: function (root) {
                const tip = root.querySelector('#bio-org-tooltip');
                const img = root.querySelector('#bio-cell-ref-img');
                const box = root.querySelector('#bio-cell-ref-box');
                const btnA = root.querySelector('#btn-ref-animal');
                const btnV = root.querySelector('#btn-ref-vegetal');
                if (btnA && btnV && img) {
                    btnA.onclick = () => {
                        btnA.classList.add('active'); btnV.classList.remove('active');
                        img.src = 'https://commons.wikimedia.org/wiki/Special:FilePath/Animal_cell_structure_en.svg?width=960';
                        box.style.background = '#f8fafc';
                    };
                    btnV.onclick = () => {
                        btnV.classList.add('active'); btnA.classList.remove('active');
                        img.src = 'img_bio11_celula_vegetal.jpg';
                        box.style.background = '#07110b';
                    };
                }
                const orgBtns = root.querySelectorAll('.bio-org-btn[data-org]');
                orgBtns.forEach(btn => {
                    btn.onclick = () => {
                        orgBtns.forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        const k = btn.getAttribute('data-org');
                        if (tip && ORGANELOS_INFO[k]) tip.innerHTML = `<i class="fa-solid fa-circle-info" style="color:#2ecc71;"></i> <strong>${ORGANELOS_INFO[k]}</strong>`;
                    };
                });
            },
            ejemplos: [
                { titulo: 'Célula muscular vs. célula pancreática', html: '<p>Una <strong>célula muscular cardíaca</strong> contrae miles de veces al día, por lo que posee miles de <strong>mitocondrias</strong> para generar ATP constante. En cambio, una <strong>célula beta del páncreas</strong> fabrica y exporta la proteína insulina hacia la sangre, por lo que destaca por tener un <strong>Retículo Endoplasmático Rugoso y un Aparato de Golgi</strong> muy desarrollados.</p>' },
                { titulo: 'Clasificación microscópica de una muestra desconocida', html: '<p>Si observamos al microscopio un organismo unicelular con <strong>pared celular, cloroplastos y núcleo definido</strong>, concluimos que es una <strong>eucariota autótrofa</strong> (como una microalga). Si no tiene núcleo ni organelos membranosos, pero sí ADN circular y ribosomas, es una <strong>procariota</strong> (bacteria).</p>' }
            ],
            videos: [
                { titulo: 'Organelos celulares y sus funciones [Fácil y Rápido]', canal: 'A Cierta Ciencia', embedId: 'Oo57tMOx0pk' },
                { titulo: 'Células Procariotas y Eucariotas (Animal y Vegetal)', canal: 'A Cierta Ciencia', embedId: 'zWb9uStf6tI' }
            ],
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Un estudiante analiza dos células al microscopio electrónico y registra los siguientes resultados:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Estructura</th><th>Célula X</th><th>Célula Y</th></tr></thead><tbody><tr><td>Núcleo definido</td><td>Ausente</td><td>Presente</td></tr><tr><td>Ribosomas</td><td>Presente</td><td>Presente</td></tr><tr><td>Mitocondrias</td><td>Ausente</td><td>Presente</td></tr><tr><td>Pared celular</td><td>Presente</td><td>Presente</td></tr></tbody></table>`,
                    enunciado: 'Con base en la tabla, ¿cómo se clasifican correctamente las células X y Y?',
                    opciones: ['X es una célula procariota (bacteria) y Y es una célula eucariota vegetal/fúngica.', 'X es una célula animal y Y es una bacteria.', 'Ambas son células eucariotas porque tienen ribosomas.', 'X es un virus y Y es una célula procariota.'],
                    correcta: 'A', explicacion: 'La ausencia de núcleo y mitocondrias identifica a X como procariota; Y tiene núcleo, mitocondrias y pared celular (eucariota).',
                    distractores: { B: 'Las animales no carecen de núcleo.', C: 'Los ribosomas existen tanto en procariotas como en eucariotas.', D: 'Los virus no tienen ribosomas ni pared celular.' }
                },
                {
                    nivel: 2, competencia: 'explicacion',
                    contexto: 'Una toxina experimental bloquea específicamente el funcionamiento del Aparato de Golgi en células secretoras de enzimas digestivas.',
                    enunciado: '¿Qué consecuencia inmediata sufrirá la célula afectada?',
                    opciones: ['Las proteínas sintetizadas no podrán ser modificadas, empaquetadas ni secretadas adecuadamente al exterior.', 'Se detendrá de inmediato la replicación del ADN en el núcleo.', 'La célula comenzará a realizar fotosíntesis.', 'Los ribosomas desaparecerán por completo.'],
                    correcta: 'A', explicacion: 'El Aparato de Golgi procesa, clasifica y empaqueta proteínas en vesículas de secreción.',
                    distractores: { B: 'La replicación ocurre en el núcleo.', C: 'La fotosíntesis depende de cloroplastos.', D: 'Los ribosomas son independientes del Golgi.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'Un investigador mide la proporción de volumen celular ocupado por distintos organelos en dos tejidos humanos:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Tejido</th><th>% Mitocondrias</th><th>% Retículo Rugoso</th><th>% Lisosomas</th></tr></thead><tbody><tr><td>Tejido 1</td><td>35 %</td><td>4 %</td><td>2 %</td></tr><tr><td>Tejido 2</td><td>8 %</td><td>42 %</td><td>3 %</td></tr></tbody></table>`,
                    enunciado: '¿Qué hipótesis explica mejor la especialización de los tejidos 1 y 2?',
                    opciones: ['El tejido 1 tiene altísima demanda energética (ej. músculo) y el tejido 2 secreta grandes cantidades de proteínas (ej. glándula).', 'El tejido 1 realiza fotosíntesis y el tejido 2 almacena agua.', 'El tejido 2 no consume energía porque tiene menos mitocondrias.', 'Ambos tejidos corresponden a células procariotas.'],
                    correcta: 'A', explicacion: 'Más mitocondrias = mayor demanda de ATP; más RER = alta síntesis proteica para exportación.',
                    distractores: { B: 'Los tejidos humanos no fotosintetizan.', C: 'Toda célula viva consume ATP.', D: 'Las procariotas carecen de estos organelos.' }
                },
                {
                    nivel: 4, competencia: 'explicacion',
                    contexto: 'En una enfermedad genética lisosomal, las enzimas de los lisosomas pierden su actividad catalítica.',
                    enunciado: '¿Por qué las células afectadas se deterioran progresivamente?',
                    opciones: ['Porque se acumulan desechos celulares y macromoléculas sin degradar en el citoplasma.', 'Porque la célula deja de producir glucosa.', 'Porque el ADN sale del núcleo hacia la membrana.', 'Porque se rompe la pared celular de celulosa.'],
                    correcta: 'A', explicacion: 'Los lisosomas son el sistema de reciclaje y digestión intracelular; sin ellos, los residuos se acumulan toxicamente.',
                    distractores: { B: 'Las células animales no fabrican glucosa por fotosíntesis.', C: 'Los lisosomas no forman la membrana nuclear.', D: 'Las células animales no tienen pared de celulosa.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'Para comprobar el tercer postulado de la teoría celular, un grupo coloca caldo nutritivo estéril en dos matraces sellados: al matraz A se le añade una gota con levaduras vivas y al B no se le añade nada.',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Matraz</th><th>Tratamiento inicial</th><th>Células a las 48 h</th></tr></thead><tbody><tr><td>A</td><td>Caldo estéril + levaduras</td><td>Millones de levaduras</td></tr><tr><td>B</td><td>Solo caldo estéril sellado</td><td>0 células</td></tr></tbody></table>`,
                    enunciado: '¿Qué conclusión respaldan directamente estos resultados?',
                    opciones: ['Las nuevas células solo se originan a partir de células preexistentes y no espontáneamente del caldo.', 'Las levaduras destruyen los nutrientes del matraz B.', 'El caldo estéril impide la división de cualquier célula.', 'Todas las células necesitan luz solar para reproducirse.'],
                    correcta: 'A', explicacion: 'El control B demuestra que sin células iniciales no aparecen células nuevas, confirmando el origen celular.',
                    distractores: { B: 'En B no se agregaron levaduras.', C: 'En A sí se dividieron en el mismo caldo.', D: 'Las levaduras son heterótrofas y no requieren luz.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 1.2 TRANSPORTE CELULAR
        // ---------------------------------------------------------------------
        {
            id: 'p1_s2', codigo: '1.2', titulo: 'Transporte celular',
            resumen: 'Membrana plasmática (mosaico fluido), transporte pasivo, ósmosis, medios hipotónico/isotónico/hipertónico, transporte activo y en masa.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cell_membrane_detailed_diagram_3_es.svg?width=960',
                    titulo: 'Estructura de la Membrana Plasmática (en español)',
                    pie: 'Modelo de mosaico fluido: bicapa fosfolipídica con proteínas de canal, colesterol y glucoproteínas.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Osmotic_pressure_on_blood_cells_diagram.svg?width=900',
                    titulo: 'Ósmosis en Glóbulos Rojos',
                    pie: 'Comparación real del volumen celular en soluciones hipertónica (crenación), isotónica (normal) e hipotónica (lisis).',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-layer-group"></i> Membrana Plasmática</h4>
                        <p>Formada por una <strong>bicapa de fosfolípidos</strong> con proteínas incrustadas (<em>modelo de mosaico fluido</em>). Es <strong>semipermeable</strong>: deja pasar fácilmente gases (O₂, CO₂) y agua, pero regula estrictamente iones y moléculas grandes.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-arrow-down-short-wide"></i> Transporte Pasivo (SIN gasto de ATP)</h4>
                        <ul>
                            <li>Ocurre <strong>a favor del gradiente</strong> (de mayor a menor concentración).</li>
                            <li><strong>Difusión simple:</strong> moléculas pequeñas/apolares cruzan directo la bicapa (O₂, CO₂).</li>
                            <li><strong>Difusión facilitada:</strong> requiere proteínas canal o transportadoras (glucosa, iones).</li>
                            <li><strong>Ósmosis:</strong> difusión de <strong>agua</strong> desde donde hay menos soluto (más agua libre) hacia donde hay más soluto.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-bolt"></i> Transporte Activo y en Masa (CON ATP)</h4>
                        <ul>
                            <li><strong>Transporte activo:</strong> mueve solutos <strong>en contra del gradiente</strong> (de menor a mayor concentración) gastando ATP. Ej: <em>Bomba Na⁺/K⁺</em>.</li>
                            <li><strong>Endocitosis / Exocitosis:</strong> ingreso o salida de partículas grandes mediante vesículas de membrana.</li>
                        </ul>
                    </div>
                </div>
                <div class="bio-table-wrap">
                    <table class="bio-table">
                        <thead><tr><th>Tipo de Medio Externo</th><th>Movimiento Neto de Agua</th><th>Efecto en Glóbulo Rojo (Animal)</th><th>Efecto en Célula Vegetal</th></tr></thead>
                        <tbody>
                            <tr><td><strong>Hipotónico</strong> (menos soluto afuera)</td><td>Entra agua a la célula</td><td>Se hincha y puede estallar (<strong>Lisis</strong>)</td><td>Se pone firme (<strong>Turgencia</strong>; la pared evita lisis)</td></tr>
                            <tr><td><strong>Isotónico</strong> (igual concentración)</td><td>Equilibrio dinámico</td><td>Forma normal estable</td><td>Flácida / equilibrio</td></tr>
                            <tr><td><strong>Hipertónico</strong> (más soluto afuera)</td><td>Sale agua de la célula</td><td>Se arruga y encoge (<strong>Crenación</strong>)</td><td>La membrana se despega de la pared (<strong>Plasmólisis</strong>)</td></tr>
                        </tbody>
                    </table>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(56,189,248,0.28);">
                    <svg viewBox="0 0 760 230" style="width:100%; max-width:760px; display:block; margin:auto;">
                        <text x="130" y="24" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">MEDIO HIPOTÓNICO</text>
                        <rect x="40" y="38" width="180" height="150" rx="14" fill="rgba(56,189,248,0.1)" stroke="#38bdf8"/>
                        <circle cx="130" cy="112" r="46" fill="#991b1b" stroke="#f87171" stroke-width="3"/>
                        <text x="130" y="108" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">H₂O entra →</text>
                        <text x="130" y="124" text-anchor="middle" fill="#fde68a" font-size="10.5" font-weight="700">Lisis / Turgencia</text>

                        <text x="380" y="24" text-anchor="middle" fill="#2ecc71" font-size="14" font-weight="800">MEDIO ISOTÓNICO</text>
                        <rect x="290" y="38" width="180" height="150" rx="14" fill="rgba(46,204,113,0.1)" stroke="#2ecc71"/>
                        <circle cx="380" cy="112" r="34" fill="#b91c1c" stroke="#f87171" stroke-width="3"/>
                        <text x="380" y="116" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Equilibrio</text>

                        <text x="630" y="24" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="800">MEDIO HIPERTÓNICO</text>
                        <rect x="540" y="38" width="180" height="150" rx="14" fill="rgba(245,158,11,0.1)" stroke="#f59e0b"/>
                        <path d="M610,92 Q630,104 650,92 Q642,112 652,130 Q630,120 608,132 Q618,112 610,92 Z" fill="#7f1d1d" stroke="#f87171" stroke-width="2.5"/>
                        <text x="630" y="158" text-anchor="middle" fill="#fde68a" font-size="10.5" font-weight="700">H₂O sale → Crenación / Plasmólisis</text>

                        <text x="380" y="214" text-anchor="middle" fill="#94a3b8" font-size="12">Regla de oro de la ósmosis: el agua siempre se mueve hacia donde hay MAYOR concentración de soluto.</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: '¿Por qué se marchita una ensalada de lechuga al echarle sal?', html: '<p>Al agregar sal (NaCl) sobre las hojas, el líquido exterior se vuelve <strong>hipertónico</strong> respecto al interior de las células vegetales. Por <strong>ósmosis</strong>, el agua sale de las vacuolas hacia el exterior, las células pierden turgencia (<strong>plasmólisis</strong>) y la hoja se vuelve blanda y marchita.</p>' },
                { titulo: '¿Por qué un pez de agua dulce muere si se coloca en el mar?', html: '<p>El agua de mar es fuertemente <strong>hipertónica</strong> frente a los fluidos internos de un pez de río. El pez pierde agua rápidamente por ósmosis a través de sus branquias, sufriendo deshidratación celular severa.</p>' }
            ],
            video: { titulo: '¿Qué es la ósmosis y el transporte celular?', canal: 'Biología desde cero', embedId: 'tLjcKe04RX0', busqueda: 'Biologia desde cero osmosis transporte celular' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Una célula absorbe iones potasio (K⁺) desde el exterior (baja concentración) hacia el interior (alta concentración).',
                    enunciado: '¿Qué tipo de transporte está utilizando y qué requiere para hacerlo?',
                    opciones: ['Transporte activo, porque va en contra del gradiente y consume energía (ATP).', 'Difusión simple, sin gasto de energía.', 'Ósmosis, porque solo mueve agua.', 'Difusión facilitada pasiva, a favor del gradiente.'],
                    correcta: 'A', explicacion: 'Mover solutos de menor a mayor concentración exige gasto de ATP (transporte activo).',
                    distractores: { B: 'La difusión simple va de mayor a menor concentración.', C: 'La ósmosis es exclusiva del agua.', D: 'La difusión facilitada no gasta ATP y va a favor del gradiente.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Se sumergen tres tiras de papa de 10,0 g durante 40 minutos en diferentes soluciones salinas:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Vaso</th><th>Solución</th><th>Masa inicial (g)</th><th>Masa final (g)</th></tr></thead><tbody><tr><td>1</td><td>Agua destilada (0 % sal)</td><td>10,0</td><td>11,8</td></tr><tr><td>2</td><td>Sal 0,9 %</td><td>10,0</td><td>10,0</td></tr><tr><td>3</td><td>Sal 10 %</td><td>10,0</td><td>8,1</td></tr></tbody></table>`,
                    enunciado: '¿Qué solución resultó hipertónica respecto a las células de la papa?',
                    opciones: ['La solución del Vaso 3 (10 % sal), porque las células perdieron agua y disminuyó la masa.', 'La solución del Vaso 1, porque ganó masa.', 'La solución del Vaso 2, porque no cambió.', 'Ninguna, porque el agua no atraviesa las membranas.'],
                    correcta: 'A', explicacion: 'En medio hipertónico sale agua por ósmosis y la masa de la tira de papa disminuye.',
                    distractores: { B: 'El vaso 1 fue hipotónico (entró agua).', C: 'El vaso 2 fue isotónico.', D: 'El agua cruza libremente por ósmosis.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'En un hospital, nunca se inyecta agua destilada pura directamente en la vena de un paciente; se utiliza suero fisiológico (NaCl al 0,9 %).',
                    enunciado: '¿Cuál es la razón biológica de esta práctica?',
                    opciones: ['El agua destilada es hipotónica y provocaría la entrada masiva de agua y estallido (lisis) de los glóbulos rojos.', 'El agua destilada es hipertónica y deshidrata los glóbulos rojos.', 'La sal del suero bloquea el paso de oxígeno.', 'El suero fisiológico detiene la división celular.'],
                    correcta: 'A', explicacion: 'El suero al 0,9 % es isotónico con la sangre; el agua pura causaría hemólisis osmótica.',
                    distractores: { B: 'El agua pura tiene 0 solutos, es hipotónica.', C: 'No bloquea el oxígeno.', D: 'Los glóbulos rojos maduros no se dividen.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Un biólogo compara dos células (una animal y una vegetal) colocadas ambas en agua destilada durante 15 minutos:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Célula</th><th>Observación a los 15 min</th></tr></thead><tbody><tr><td>Glóbulo rojo (animal)</td><td>Aumenta de tamaño y estalla</td></tr><tr><td>Hoja de Elodea (vegetal)</td><td>Aumenta su presión interna pero NO estalla</td></tr></tbody></table>`,
                    enunciado: '¿Qué estructura explica la diferencia observada entre ambas células?',
                    opciones: ['La pared celular rígida de celulosa presente en la célula vegetal resiste la presión osmótica.', 'Los cloroplastos absorben toda el agua.', 'La célula animal no tiene membrana plasmática.', 'La célula vegetal carece de ósmosis.'],
                    correcta: 'A', explicacion: 'La pared celular soporta la presión de turgencia e impide la lisis.',
                    distractores: { B: 'Es la vacuola la que almacena agua y la pared la que resiste.', C: 'Ambas tienen membrana plasmática.', D: 'Ambas realizan ósmosis.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'Un medicamento inhibe la síntesis de ATP en una célula intestinal. Al medir dos procesos de absorción se observa que el Proceso 1 continúa igual, mientras el Proceso 2 se detiene por completo.',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Proceso</th><th>Con ATP normal</th><th>Sin ATP (Inhibidor)</th></tr></thead><tbody><tr><td>Proceso 1</td><td>Activo (100 %)</td><td>Activo (100 %)</td></tr><tr><td>Proceso 2</td><td>Activo (100 %)</td><td>Detenido (0 %)</td></tr></tbody></table>`,
                    enunciado: '¿Qué mecanismos corresponden a los Procesos 1 y 2?',
                    opciones: ['Proceso 1: transporte pasivo (difusión/ósmosis); Proceso 2: transporte activo.', 'Proceso 1: transporte activo; Proceso 2: ósmosis.', 'Ambos son endocitosis.', 'Proceso 1: bomba Na⁺/K⁺; Proceso 2: difusión simple.'],
                    correcta: 'A', explicacion: 'El transporte pasivo no depende de ATP; el transporte activo se detiene al faltar ATP.',
                    distractores: { B: 'Es exactamente al contrario.', C: 'La endocitosis requiere ATP.', D: 'La bomba Na⁺/K⁺ consume ATP.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 1.3 FOTOSÍNTESIS Y RESPIRACIÓN CELULAR
        // ---------------------------------------------------------------------
        {
            id: 'p1_s3', codigo: '1.3', titulo: 'Fotosíntesis y respiración celular',
            resumen: 'Fase lumínica y Ciclo de Calvin en cloroplastos, respiración aerobia vs. anaerobia (fermentación) y factores limitantes.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Simple_photosynthesis_overview-es.svg?width=900',
                    titulo: 'Proceso Global de la Fotosíntesis',
                    pie: 'Entrada de energía solar, agua (H₂O) y dióxido de carbono (CO₂) para sintetizar carbohidratos y liberar oxígeno (O₂).',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-sun"></i> Fotosíntesis (Cloroplasto)</h4>
                        <p><strong>Ecuación:</strong> 6 CO<sub>2</sub> + 6 H<sub>2</sub>O + Luz → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></p>
                        <ul>
                            <li><strong>Fase Lumínica (tilacoides):</strong> captura luz, rompe moléculas de H<sub>2</sub>O (fotólisis), libera <strong>O<sub>2</sub></strong> y produce ATP y NADPH.</li>
                            <li><strong>Fase Oscura / Ciclo de Calvin (estroma):</strong> usa ATP y NADPH para fijar el <strong>CO<sub>2</sub></strong> y sintetizar glucosa.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-fire-flame-curved"></i> Respiración Celular (Citoplasma y Mitocondria)</h4>
                        <p><strong>Ecuación aerobia:</strong> C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O + <strong>~36–38 ATP</strong></p>
                        <ul>
                            <li><strong>Aerobia (con O<sub>2</sub>):</strong> altísimo rendimiento energético (36–38 ATP por glucosa).</li>
                            <li><strong>Anaerobia / Fermentación (sin O<sub>2</sub>):</strong> ocurre solo en el citoplasma y produce apenas <strong>2 ATP</strong>. Tipos: <em>láctica</em> (músculos, yogur) y <em>alcohólica</em> (levaduras: pan, vino).</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
                    <div style="background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.25);">
                        <div style="font-size:0.9rem; color:#2ecc71; font-weight:700; margin-bottom:8px;">Ciclo Acoplado Cloroplasto ⇄ Mitocondria</div>
                        <svg viewBox="0 0 360 200" style="width:100%;">
                            <rect x="20" y="60" width="120" height="75" rx="14" fill="#14532d" stroke="#2ecc71" stroke-width="2.5"/>
                            <text x="80" y="92" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">Cloroplasto</text>
                            <text x="80" y="112" text-anchor="middle" fill="#86efac" font-size="10.5">Fotosíntesis (+ Luz)</text>
                            <rect x="220" y="60" width="120" height="75" rx="14" fill="#7c2d12" stroke="#fb923c" stroke-width="2.5"/>
                            <text x="280" y="92" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">Mitocondria</text>
                            <text x="280" y="112" text-anchor="middle" fill="#fed7aa" font-size="10.5">Respiración (→ ATP)</text>
                            <path d="M140,78 Q180,35 220,78" fill="none" stroke="#38bdf8" stroke-width="3" marker-end="url(#arrBio)"/>
                            <text x="180" y="42" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Glucosa + O₂</text>
                            <path d="M220,122 Q180,165 140,122" fill="none" stroke="#facc15" stroke-width="3"/>
                            <text x="180" y="172" text-anchor="middle" fill="#facc15" font-size="11" font-weight="700">CO₂ + H₂O</text>
                        </svg>
                    </div>
                    <div style="background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.25);">
                        <div style="font-size:0.9rem; color:#38bdf8; font-weight:700; margin-bottom:8px;">Tasa Fotosintética vs. Temperatura (Desnaturalización)</div>
                        <canvas id="bio-chart-foto" height="175"></canvas>
                    </div>
                </div>
            `,
            onRender: function (root, charts) {
                const ctx = root.querySelector('#bio-chart-foto');
                if (!ctx || typeof Chart === 'undefined') return;
                charts.push(new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['5°C', '10°C', '15°C', '20°C', '25°C', '30°C', '35°C', '40°C', '45°C'],
                        datasets: [{
                            label: 'Tasa fotosintética (burbujas O₂/min)',
                            data: [4, 10, 18, 28, 36, 38, 26, 9, 1],
                            borderColor: '#2ecc71', backgroundColor: 'rgba(46,204,113,0.2)',
                            fill: true, tension: 0.35, pointRadius: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        plugins: { legend: { labels: { color: '#e2e8f0' } } },
                        scales: {
                            x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } },
                            y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        }
                    }
                }));
            },
            ejemplos: [
                { titulo: 'Calambres y ácido láctico en ejercicio intenso', html: '<p>Al correr a máxima velocidad, el oxígeno que llega al músculo no basta para cubrir la demanda por respiración aerobia. Las células musculares activan la <strong>fermentación láctica</strong> (2 ATP rápidos) y acumulan <strong>ácido láctico</strong>, produciendo fatiga y ardor muscular.</p>' },
                { titulo: 'Fermentación del pan y del café', html: '<p>En panadería, las levaduras (<em>Saccharomyces cerevisiae</em>) fermentan azúcares sin oxígeno produciendo <strong>CO<sub>2</sub></strong> (que hace crecer la masa) y etanol (que se evapora al hornear). En el beneficio del café, la fermentación degrada el mucílago desarrollando aromas.</p>' }
            ],
            videos: [
                { titulo: 'Fotosíntesis — Fase Luminosa y Proceso Celular', canal: 'La Profe Joha', embedId: '1SPoX9bpGiY' },
                { titulo: 'Respiración Celular: Organismos Aerobios y Anaerobios', canal: 'A Cierta Ciencia', embedId: 'vhBYwrFb4IY' }
            ],
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Durante la fase lumínica de la fotosíntesis en los tilacoides, la planta utiliza energía solar para romper moléculas de agua.',
                    enunciado: '¿Qué gas se libera a la atmósfera directamente como producto de este proceso?',
                    opciones: ['Oxígeno (O₂).', 'Dióxido de carbono (CO₂).', 'Nitrógeno (N₂).', 'Metano (CH₄).'],
                    correcta: 'A', explicacion: 'La fotólisis del agua en la fase lumínica libera O₂ como subproducto.',
                    distractores: { B: 'El CO₂ es un reactivo que se fija en el Ciclo de Calvin.', C: 'No interviene directamente en la fotosíntesis.', D: 'No es producto fotosintético.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'En el laboratorio se coloca una rama de la planta acuática <em>Elodea</em> en agua con bicarbonato y se varía la distancia de una lámpara:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Distancia lámpara (cm)</th><th>Burbujas de O₂ por minuto</th></tr></thead><tbody><tr><td>10 cm</td><td>42</td></tr><tr><td>25 cm</td><td>24</td></tr><tr><td>50 cm</td><td>9</td></tr><tr><td>Oscuridad total</td><td>0</td></tr></tbody></table>`,
                    enunciado: '¿Qué relación demuestran los datos experimentales?',
                    opciones: ['A mayor intensidad lumínica (menor distancia), mayor es la tasa de fotosíntesis medida por producción de O₂.', 'La fotosíntesis aumenta en la oscuridad.', 'Las burbujas corresponden a glucosa gaseosa.', 'La distancia de la lámpara no afecta el proceso.'],
                    correcta: 'A', explicacion: 'Al acercar la lámpara aumenta la intensidad de luz y crece el número de burbujas de O₂ liberadas.',
                    distractores: { B: 'En oscuridad es 0.', C: 'La glucosa es un sólido disuelto, no un gas.', D: 'Hay una clara disminución de 42 a 9.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'Un atleta realiza un sprint de 400 metros. Al finalizar, sus músculos presentan fatiga y niveles elevados de ácido láctico.',
                    enunciado: '¿Por qué las células musculares cambiaron temporalmente a fermentación láctica?',
                    opciones: ['Porque la demanda energética superó el suministro de O₂, y la fermentación permite producir 2 ATP rápidamente sin oxígeno.', 'Porque las mitocondrias producen ácido láctico cuando hay exceso de oxígeno.', 'Porque los músculos carecen de glucosa.', 'Porque la fermentación produce 38 ATP por molécula de glucosa.'],
                    correcta: 'A', explicacion: 'En déficit de O₂, la fermentación láctica regenera NAD⁺ y obtiene 2 ATP rápidos.',
                    distractores: { B: 'Ocurre en el citoplasma por falta de O₂.', C: 'Usa glucosa como sustrato.', D: '38 ATP es de respiración aerobia, no fermentación.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Al calentar una planta acuática de 25 °C a 45 °C con luz constante, la producción de burbujas de O₂ cae bruscamente de 36 a 1 burbuja/min.',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Temperatura (°C)</th><th>15 °C</th><th>25 °C</th><th>30 °C</th><th>45 °C</th></tr></thead><tbody><tr><td>Burbujas O₂/min</td><td>18</td><td>36</td><td>38</td><td>1</td></tr></tbody></table>`,
                    enunciado: '¿Cuál es la explicación biológica más precisa para la caída a 45 °C?',
                    opciones: ['Las enzimas que catalizan la fotosíntesis se desnaturalizan por el exceso de calor y pierden su función.', 'A 45 °C desaparece la luz solar.', 'La planta transforma todo el oxígeno en nitrógeno.', 'El agua deja de existir a 45 °C.'],
                    correcta: 'A', explicacion: 'Las enzimas son proteínas sensibles a la temperatura; por encima de su óptimo se desnaturalizan.',
                    distractores: { B: 'La luz era constante.', C: 'Biológicamente imposible.', D: 'El agua hierve a 100 °C.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'Una creencia común es que "las plantas solo hacen fotosíntesis y no respiran".',
                    enunciado: '¿Por qué esa afirmación es científicamente FALSA?',
                    opciones: ['Porque las plantas tienen mitocondrias y realizan respiración celular las 24 horas para obtener ATP, aunque de día producen más O₂ del que consumen.', 'Porque las plantas respiran solo de día y fotosintetizan de noche.', 'Porque las plantas no necesitan ATP.', 'Porque los cloroplastos destruyen a las mitocondrias.'],
                    correcta: 'A', explicacion: 'Las células vegetales respiran continuamente (día y noche) en sus mitocondrias para mantenerse vivas.',
                    distractores: { B: 'La fase lumínica requiere luz de día.', C: 'Todo ser vivo requiere ATP.', D: 'Ambos organelos coexisten y se complementan.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 1.4 MITOSIS Y MEIOSIS
        // ---------------------------------------------------------------------
        {
            id: 'p1_s4', codigo: '1.4', titulo: 'Mitosis y meiosis',
            resumen: 'Ciclo celular (G1, S, G2), división mitótica (2n → 2n) vs. meiótica (2n → n), entrecruzamiento, cáncer y no disyunción.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mitosis-fluorescent.jpg?width=900',
                    titulo: 'Microfotografía Real de Mitosis (Fluorescencia)',
                    pie: 'Cromosomas azules separándose a lo largo del huso mitótico verde en una célula viva real.',
                    fondoClaro: false, cover: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Meiosis_Overview_es.svg?width=960',
                    titulo: 'Esquema Completo de la Meiosis (en español)',
                    pie: 'Meiosis I y Meiosis II: reducción cromosómica de 2n a 4 células hijas haploides (n) genéticamente distintas.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-rotate"></i> Ciclo Celular e Interfase</h4>
                        <p>Antes de dividirse, la célula pasa por la <strong>Interfase</strong>: <strong>G1</strong> (crecimiento), <strong>S</strong> (duplicación exacta del ADN) y <strong>G2</strong> (preparación final). Si los puntos de control fallan y la célula se divide sin freno, se origina el <strong>cáncer</strong>.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-clone"></i> Mitosis (Células Somáticas)</h4>
                        <ul>
                            <li><strong>1 división</strong> nuclear → produce <strong>2 células hijas idénticas diploides (2n)</strong>.</li>
                            <li><strong>Función:</strong> crecimiento, desarrollo embrionario y reparación de tejidos (piel, huesos).</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#c084fc;">
                        <h4><i class="fa-solid fa-venus-mars"></i> Meiosis (Formación de Gametos)</h4>
                        <ul>
                            <li><strong>2 divisiones sucesivas</strong> → produce <strong>4 células hijas diferentes haploides (n)</strong> (óvulos/espermatozoides).</li>
                            <li>El <strong>entrecruzamiento (crossing-over)</strong> en Profase I genera variabilidad genética.</li>
                            <li>Un error de separación (<strong>no disyunción</strong>) origina trisomías como el síndrome de Down (trisomía 21).</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(192,132,252,0.3);">
                    <svg viewBox="0 0 760 220" style="width:100%; max-width:760px; display:block; margin:auto;">
                        <!-- MITOSIS -->
                        <text x="180" y="24" text-anchor="middle" fill="#2ecc71" font-size="15" font-weight="800">MITOSIS (2n → 2 células 2n)</text>
                        <circle cx="80" cy="115" r="34" fill="#14532d" stroke="#2ecc71" stroke-width="3"/>
                        <text x="80" y="112" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">Madre</text>
                        <text x="80" y="128" text-anchor="middle" fill="#86efac" font-size="11">2n = 46</text>
                        <line x1="116" y1="100" x2="215" y2="75" stroke="#2ecc71" stroke-width="2.5"/>
                        <line x1="116" y1="130" x2="215" y2="155" stroke="#2ecc71" stroke-width="2.5"/>
                        <circle cx="255" cy="70" r="28" fill="#14532d" stroke="#2ecc71" stroke-width="2.5"/>
                        <text x="255" y="74" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">2n = 46</text>
                        <circle cx="255" cy="160" r="28" fill="#14532d" stroke="#2ecc71" stroke-width="2.5"/>
                        <text x="255" y="164" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">2n = 46</text>
                        <text x="180" y="206" text-anchor="middle" fill="#94a3b8" font-size="11">Idénticas • Crecimiento y cicatrización</text>

                        <!-- MEIOSIS -->
                        <text x="560" y="24" text-anchor="middle" fill="#c084fc" font-size="15" font-weight="800">MEIOSIS (2n → 4 gametos n)</text>
                        <circle cx="420" cy="115" r="32" fill="#3b235c" stroke="#c084fc" stroke-width="3"/>
                        <text x="420" y="119" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">2n = 46</text>
                        <line x1="452" y1="100" x2="520" y2="78" stroke="#c084fc" stroke-width="2"/>
                        <line x1="452" y1="130" x2="520" y2="152" stroke="#c084fc" stroke-width="2"/>
                        <circle cx="545" cy="75" r="22" fill="#3b235c" stroke="#c084fc" stroke-width="2"/>
                        <text x="545" y="79" text-anchor="middle" fill="#e9d5ff" font-size="10">M-I (n)</text>
                        <circle cx="545" cy="155" r="22" fill="#3b235c" stroke="#c084fc" stroke-width="2"/>
                        <text x="545" y="159" text-anchor="middle" fill="#e9d5ff" font-size="10">M-I (n)</text>
                        <line x1="567" y1="68" x2="640" y2="52" stroke="#c084fc" stroke-width="2"/>
                        <line x1="567" y1="82" x2="640" y2="95" stroke="#c084fc" stroke-width="2"/>
                        <line x1="567" y1="148" x2="640" y2="138" stroke="#c084fc" stroke-width="2"/>
                        <line x1="567" y1="162" x2="640" y2="180" stroke="#c084fc" stroke-width="2"/>
                        <circle cx="668" cy="50" r="19" fill="#581c87" stroke="#f0abfc" stroke-width="2"/><text x="668" y="54" text-anchor="middle" fill="#fff" font-size="10">n=23</text>
                        <circle cx="668" cy="95" r="19" fill="#581c87" stroke="#f0abfc" stroke-width="2"/><text x="668" y="99" text-anchor="middle" fill="#fff" font-size="10">n=23</text>
                        <circle cx="668" cy="138" r="19" fill="#581c87" stroke="#f0abfc" stroke-width="2"/><text x="668" y="142" text-anchor="middle" fill="#fff" font-size="10">n=23</text>
                        <circle cx="668" cy="182" r="19" fill="#581c87" stroke="#f0abfc" stroke-width="2"/><text x="668" y="186" text-anchor="middle" fill="#fff" font-size="10">n=23</text>
                        <text x="560" y="206" text-anchor="middle" fill="#94a3b8" font-size="11">Genéticamente distintas • Crossing-over</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Regeneración de la piel tras una raspadura (Mitosis)', html: '<p>Las células epiteliales vecinas a la herida duplican su ADN en la fase S y entran en <strong>mitosis</strong> para producir copias exactas (2n = 46) que cierran el tejido sin alterar la información genética.</p>' },
                { titulo: 'Por qué los gametos deben ser haploides (Meiosis)', html: '<p>Si los óvulos y espermatozoides fueran diploides (46 cromosomas), al fecundarse el cigoto tendría 92 cromosomas y se duplicaría en cada generación. La <strong>meiosis</strong> reduce a la mitad (n = 23) para que al unirse se restablezca 2n = 46.</p>' }
            ],
            videos: [
                { titulo: 'División celular: MITOSIS y sus Fases', canal: 'A Cierta Ciencia', embedId: 'nmB7db5gPW8' },
                { titulo: 'División celular: MEIOSIS y sus Fases', canal: 'A Cierta Ciencia', embedId: 'eOxrPr7XH9k' }
            ],
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Las células de la piel de un caballo doméstico tienen un número diploide de 2n = 64 cromosomas.',
                    enunciado: '¿Cuántos cromosomas tendrá un espermatozoide (gameto) y una célula hepática recién dividida por mitosis de este caballo?',
                    opciones: ['Espermatozoide: 32 cromosomas; célula hepática: 64 cromosomas.', 'Espermatozoide: 64; célula hepática: 32.', 'Ambos tendrán 32 cromosomas.', 'Espermatozoide: 128; célula hepática: 64.'],
                    correcta: 'A', explicacion: 'Los gametos son haploides (n = 32) por meiosis; las somáticas mantienen 2n = 64 por mitosis.',
                    distractores: { B: 'Invierte ambos conceptos.', C: 'La mitosis no reduce el número cromosómico.', D: 'La meiosis reduce, no duplica.' }
                },
                {
                    nivel: 2, competencia: 'explicacion',
                    contexto: 'Dos hermanos hijos de los mismos padres (no gemelos idénticos) presentan diferencias notables en estatura, forma facial y rasgos genéticos.',
                    enunciado: '¿Qué evento de la meiosis explica principalmente esta variabilidad genética?',
                    opciones: ['El entrecruzamiento (crossing-over) entre cromosomas homólogos y la distribución independiente.', 'La mitosis de las células de la piel.', 'La replicación exacta sin errores en la fase G1.', 'La división binaria bacteriana.'],
                    correcta: 'A', explicacion: 'El crossing-over intercambia segmentos de ADN entre cromosomas homólogos creando combinaciones nuevas.',
                    distractores: { B: 'La mitosis produce clones.', C: 'En G1 no hay replicación.', D: 'Es propia de procariotas.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'Un laboratorio mide la cantidad relativa de ADN (en unidades arbitrarias C) de una célula que atraviesa un ciclo completo:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Etapa</th><th>Inicio (G1)</th><th>Final de S</th><th>Final División 1</th><th>Final División 2</th></tr></thead><tbody><tr><td>Cantidad de ADN</td><td>2C</td><td>4C</td><td>2C</td><td>1C</td></tr></tbody></table>`,
                    enunciado: 'De acuerdo con los datos de la tabla, ¿qué tipo de división realizó la célula?',
                    opciones: ['Meiosis, porque tras duplicar el ADN (4C) realiza dos divisiones sucesivas reduciendo el ADN a la mitad (1C).', 'Mitosis, porque termina en 1C.', 'Fisión binaria.', 'Solo interfase sin división.'],
                    correcta: 'A', explicacion: 'La reducción de 2C → 4C → 2C → 1C es la firma característica de la meiosis.',
                    distractores: { B: 'La mitosis termina en 2C.', C: 'La fisión binaria no tiene meiosis.', D: 'Hubo dos divisiones.' }
                },
                {
                    nivel: 4, competencia: 'explicacion',
                    contexto: 'Un fármaco experimental contra el cáncer bloquea la formación del huso mitótico que separa las cromátidas hermanas.',
                    enunciado: '¿Por qué este fármaco puede frenar el crecimiento de un tumor?',
                    opciones: ['Porque impide que las células tumorales completen la mitosis y continúen multiplicándose descontroladamente.', 'Porque transforma células cancerosas en gametos.', 'Porque aumenta la velocidad de la fase S.', 'Porque elimina las mitocondrias de los huesos.'],
                    correcta: 'A', explicacion: 'Sin huso mitótico no pueden separarse los cromosomas y la proliferación tumoral se detiene.',
                    distractores: { B: 'No induce meiosis.', C: 'No acelera la replicación.', D: 'No actúa sobre mitocondrias.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'En un cariotipo fetal se detectan 47 cromosomas en total (tres copias del cromosoma 21).',
                    enunciado: '¿Qué falla durante la formación de los gametos explica este hallazgo?',
                    opciones: ['Una no disyunción cromosómica durante la meiosis, que dejó un gameto con 24 cromosomas en lugar de 23.', 'Un exceso de mitocondrias en el óvulo.', 'Una división mitótica normal del embrión.', 'La ausencia de fase S antes de la fecundación.'],
                    correcta: 'A', explicacion: 'Si un par homólogo no se separa en meiosis (no disyunción), el gameto lleva n+1 = 24 y al fecundar forma 47 cromosomas.',
                    distractores: { B: 'Las mitocondrias no alteran el número cromosómico nuclear.', C: 'La mitosis normal conserva 46.', D: 'Sin fase S habría menos ADN, no más.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 1.5 HOMEOSTASIS Y SISTEMAS DEL CUERPO HUMANO
        // ---------------------------------------------------------------------
        {
            id: 'p1_s5', codigo: '1.5', titulo: 'Homeostasis y sistemas del cuerpo humano',
            resumen: 'Equilibrio interno dinámico e integración funcional de los sistemas digestivo, respiratorio, circulatorio y excretor.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Digestive_system_diagram_es.svg?width=900',
                    titulo: 'Sistema Digestivo (en español)',
                    pie: 'Degrada alimentos en glucosa, aminoácidos y ácidos grasos que pasan a la sangre en el intestino delgado.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Respiratory_system_complete_es.svg?width=900',
                    titulo: 'Sistema Respiratorio (en español)',
                    pie: 'Conduce el aire hasta los alvéolos pulmonares para captar O₂ y eliminar el CO₂ celular.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Circulatory_System_es.svg?width=900',
                    titulo: 'Sistema Circulatorio (en español)',
                    pie: 'El corazón impulsa la sangre por arterias y venas conectando todos los órganos y células.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sistemaurinario.png?width=900',
                    titulo: 'Sistema Excretor / Urinario (en español)',
                    pie: 'Los riñones filtran la sangre, eliminan desechos nitrogenados (urea) y regulan el equilibrio hídrico.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-scale-balanced"></i> ¿Qué es la Homeostasis?</h4>
                        <p>Es la capacidad del organismo para mantener estables sus condiciones internas (temperatura ~37 °C, pH sanguíneo ~7,4, hidratación, glucosa) a pesar de los cambios del ambiente externo.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-lungs"></i> Integración de los 4 Sistemas</h4>
                        <ul>
                            <li><strong>Digestivo:</strong> degrada alimentos en moléculas pequeñas (glucosa, aminoácidos) que pasan a la sangre en el intestino delgado.</li>
                            <li><strong>Respiratorio:</strong> realiza intercambio gaseoso en los alvéolos pulmonares (entra O<sub>2</sub>, sale CO<sub>2</sub>).</li>
                            <li><strong>Circulatorio:</strong> red de transporte (corazón, sangre, vasos) que lleva O<sub>2</sub> y nutrientes a cada célula y recoge desechos.</li>
                            <li><strong>Excretor / Renal:</strong> filtra la sangre en las <strong>nefronas</strong>, elimina urea y regula el equilibrio de agua y sales (<em>osmorregulación</em>).</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.28);">
                    <svg viewBox="0 0 760 230" style="width:100%; max-width:760px; display:block; margin:auto;">
                        <rect x="40" y="25" width="165" height="68" rx="12" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2.5"/>
                        <text x="122" y="54" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">RESPIRATORIO</text>
                        <text x="122" y="74" text-anchor="middle" fill="#bae6fd" font-size="10.5">+O₂ entra / −CO₂ sale</text>

                        <rect x="40" y="135" width="165" height="68" rx="12" fill="#3f2b1d" stroke="#f59e0b" stroke-width="2.5"/>
                        <text x="122" y="164" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">DIGESTIVO</text>
                        <text x="122" y="184" text-anchor="middle" fill="#fde68a" font-size="10.5">+Glucosa y nutrientes</text>

                        <circle cx="380" cy="115" r="56" fill="#7f1d1d" stroke="#f87171" stroke-width="3"/>
                        <text x="380" y="109" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">CIRCULATORIO</text>
                        <text x="380" y="128" text-anchor="middle" fill="#fecaca" font-size="10.5">Sangre y Corazón</text>

                        <rect x="555" y="25" width="165" height="68" rx="12" fill="#14532d" stroke="#2ecc71" stroke-width="2.5"/>
                        <text x="637" y="54" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">CÉLULAS / TEJIDOS</text>
                        <text x="637" y="74" text-anchor="middle" fill="#bbf7d0" font-size="10.5">Respiración → ATP</text>

                        <rect x="555" y="135" width="165" height="68" rx="12" fill="#3b235c" stroke="#c084fc" stroke-width="2.5"/>
                        <text x="637" y="164" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">EXCRETOR (RENAL)</text>
                        <text x="637" y="184" text-anchor="middle" fill="#e9d5ff" font-size="10.5">Filtra urea y regula H₂O</text>

                        <line x1="205" y1="62" x2="326" y2="95" stroke="#38bdf8" stroke-width="3"/>
                        <line x1="205" y1="168" x2="326" y2="135" stroke="#f59e0b" stroke-width="3"/>
                        <line x1="436" y1="95" x2="555" y2="62" stroke="#2ecc71" stroke-width="3"/>
                        <line x1="436" y1="135" x2="555" y2="168" stroke="#c084fc" stroke-width="3"/>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Respuesta integrada al correr una maratón', html: '<p>Los músculos demandan más ATP → aumenta la frecuencia respiratoria (ingresa más O<sub>2</sub> y elimina CO<sub>2</sub>), el corazón late más rápido (circulatorio entrega O<sub>2</sub> y glucosa) y los riñones reabsorben más agua (orina concentrada) para compensar el sudor que enfría el cuerpo.</p>' },
                { titulo: 'Aclimatación a grandes altitudes (ej. Bogotá o Nevado del Huila)', html: '<p>A mayor altitud disminuye la presión parcial de O<sub>2</sub>. Como respuesta homeostática, el cuerpo incrementa la ventilación pulmonar y, tras varios días, produce más <strong>glóbulos rojos</strong> (eritropoyesis) para transportar más oxígeno en sangre.</p>' }
            ],
            videos: [
                { titulo: '¿Qué es la Homeostasis? [Fácil y Rápido]', canal: 'A Cierta Ciencia', embedId: 'yKQGn1yqfr8' },
                { titulo: 'Aparatos y Sistemas del Cuerpo Humano', canal: 'A Cierta Ciencia', embedId: '6Unfqpy_oJY' }
            ],
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Tras una caminata larga bajo el sol sin beber suficiente agua, una persona produce muy poca orina y de color amarillo oscuro.',
                    enunciado: '¿Qué proceso homeostático están ejecutando los riñones?',
                    opciones: ['Aumentan la reabsorción de agua en las nefronas para evitar la deshidratación.', 'Eliminan más agua para enfriar la sangre.', 'Detienen la filtración de urea por completo.', 'Convierten el oxígeno en agua dentro de la vejiga.'],
                    correcta: 'A', explicacion: 'Ante déficit hídrico (hormona ADH), las nefronas reabsorben agua y concentran la orina.',
                    distractores: { B: 'Sería contraproducente y agravaría la deshidratación.', C: 'La urea sigue eliminándose concentrada.', D: 'No ocurre tal reacción en la vejiga.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Un estudiante mide su frecuencia cardíaca y respiratoria en reposo y tras 5 minutos de trote:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Estado</th><th>Latidos / min</th><th>Respiraciones / min</th></tr></thead><tbody><tr><td>Reposo</td><td>68</td><td>14</td></tr><tr><td>Ejercicio</td><td>142</td><td>34</td></tr></tbody></table>`,
                    enunciado: '¿Por qué ambos indicadores aumentan simultáneamente durante el ejercicio?',
                    opciones: ['Para acelerar el suministro de O₂ hacia las mitocondrias musculares y evacuar el exceso de CO₂ producido.', 'Para disminuir la producción de ATP en los músculos.', 'Porque el sistema digestivo detiene el corazón.', 'Para reducir la circulación hacia las piernas.'],
                    correcta: 'A', explicacion: 'Más respiración celular exige mayor captación de O₂ (pulmones) y transporte rápido (corazón).',
                    distractores: { B: 'El objetivo es aumentar el ATP.', C: 'No tiene relación.', D: 'El flujo hacia los músculos activos aumenta.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'El intercambio gaseoso entre el aire y la sangre ocurre en millones de sacos microscópicos llamados alvéolos pulmonares, cuyas paredes tienen el grosor de una sola célula.',
                    enunciado: '¿Por qué es esencial que la pared alveolar sea tan delgada y esté rodeada de capilares?',
                    opciones: ['Porque facilita la difusión pasiva rápida de O₂ hacia la sangre y de CO₂ hacia el aire exhalado.', 'Porque permite que los glóbulos rojos salgan al aire.', 'Porque así el pulmón digiere proteínas.', 'Porque impide el paso de gases por difusión.'],
                    correcta: 'A', explicacion: 'Una membrana muy delgada y extensa maximiza la velocidad de difusión gaseosa.',
                    distractores: { B: 'La sangre permanece dentro de los capilares.', C: 'La digestión es del sistema digestivo.', D: 'Al contrario, facilita la difusión.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Un deportista que vive al nivel del mar viaja a entrenar durante 3 semanas a 2.800 m de altitud. Al regresar, sus análisis muestran:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Indicador sanguíneo</th><th>Antes del viaje</th><th>Después de 3 semanas</th></tr></thead><tbody><tr><td>Glóbulos rojos (millones/µL)</td><td>4,8</td><td>5,7</td></tr><tr><td>Hemoglobina (g/dL)</td><td>14,2</td><td>16,8</td></tr></tbody></table>`,
                    enunciado: '¿Qué ventaja adaptativa explica este cambio fisiológico?',
                    opciones: ['Compensar la menor disponibilidad de oxígeno en la altura aumentando la capacidad de transporte de O₂ en sangre.', 'Aumentar la digestión de grasas en el estómago.', 'Disminuir la temperatura corporal por debajo de 35 °C.', 'Reducir la filtración en los riñones.'],
                    correcta: 'A', explicacion: 'Más hemoglobina y eritrocitos permiten capturar más O₂ en ambientes hipóxicos.',
                    distractores: { B: 'No se relaciona con grasas.', C: 'La temperatura sigue regulada en ~37 °C.', D: 'No busca frenar los riñones.' }
                },
                {
                    nivel: 5, competencia: 'uso',
                    contexto: 'Si una enfermedad daña gravemente la función de filtrado de las nefronas renales (insuficiencia renal), el paciente requiere hemodiálisis.',
                    enunciado: '¿Qué riesgo vital evita la hemodiálisis?',
                    opciones: ['La acumulación tóxica de desechos nitrogenados (urea) y el desequilibrio de agua y sales en la sangre.', 'La falta de oxígeno en los alvéolos.', 'La parálisis de los ribosomas del páncreas.', 'La ausencia de enzimas digestivas en la saliva.'],
                    correcta: 'A', explicacion: 'La diálisis sustituye la función excretora y osmorreguladora del riñón filtrando toxinas de la sangre.',
                    distractores: { B: 'Es función pulmonar.', C: 'No es función renal.', D: 'Es función de glándulas salivales.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 1.6 SISTEMAS NERVIOSO, ENDOCRINO E INMUNE
        // ---------------------------------------------------------------------
        {
            id: 'p1_s6', codigo: '1.6', titulo: 'Sistemas nervioso, endocrino e inmune',
            resumen: 'Sinapsis y arco reflejo, hormonas y retroalimentación negativa (insulina/glucagón), inmunidad innata vs. adaptativa y vacunas.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nervous_system_diagram.png?width=900',
                    titulo: 'Sistema Nervioso (Central y Periférico)',
                    pie: 'Cerebro, médula espinal y red de nervios encargados de respuestas rápidas y arcos reflejos.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Illu_endocrine_system.png?width=900',
                    titulo: 'Sistema Endocrino (Glándulas y Hormonas)',
                    pie: 'Hipófisis, tiroides, páncreas (insulina/glucagón), suprarrenales y gónadas reguladas por retroalimentación negativa.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Blausen_0623_LymphaticSystem_Female.png?width=900',
                    titulo: 'Sistema Inmune y Linfático',
                    pie: 'Ganglios linfáticos, timo, bazo y médula ósea donde maduran y actúan los linfocitos B y T.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-brain"></i> Sistema Nervioso (Rápido y Breve)</h4>
                        <p>Las <strong>neuronas</strong> transmiten impulsos eléctricos y se comunican mediante <strong>sinapsis</strong> químicas (neurotransmisores). El <strong>arco reflejo</strong> (estímulo → receptor → médula → efector) protege al cuerpo en milisegundos.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-droplet"></i> Sistema Endocrino (Lento y Duradero)</h4>
                        <p>Glándulas liberan <strong>hormonas</strong> al torrente sanguíneo reguladas por <strong>retroalimentación negativa</strong>. Ejemplo clave: tras comer, el páncreas secreta <strong>insulina</strong> (baja la glucosa); en ayuno secreta <strong>glucagón</strong> (sube la glucosa).</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-shield-virus"></i> Sistema Inmune y Vacunas</h4>
                        <ul>
                            <li><strong>Barreras primarias:</strong> piel, mucosas, lágrimas y ácido gástrico.</li>
                            <li><strong>Inmunidad innata:</strong> respuesta rápida e inespecífica (fagocitos, inflamación).</li>
                            <li><strong>Inmunidad adaptativa:</strong> linfocitos B (anticuerpos) y T; genera <strong>memoria inmunológica</strong>. Las <strong>vacunas</strong> entrenan esta memoria sin causar la enfermedad grave.</li>
                            <li><strong>¡Ojo ICFES!:</strong> Los <strong>antibióticos</strong> solo matan <em>bacterias</em>, NO sirven contra <em>virus</em> (como la gripa o el dengue).</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:16px;">
                    <div style="background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(245,158,11,0.3);">
                        <div style="font-size:0.9rem; color:#f59e0b; font-weight:700; margin-bottom:8px;">Glucosa en Sangre tras Comer (Normal vs. Diabetes)</div>
                        <canvas id="bio-chart-glucosa" height="175"></canvas>
                    </div>
                    <div style="background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.3);">
                        <div style="font-size:0.9rem; color:#2ecc71; font-weight:700; margin-bottom:8px;">Anticuerpos: Respuesta Primaria vs. Secundaria (Vacuna)</div>
                        <canvas id="bio-chart-inmune" height="175"></canvas>
                    </div>
                </div>
            `,
            onRender: function (root, charts) {
                if (typeof Chart === 'undefined') return;
                const c1 = root.querySelector('#bio-chart-glucosa');
                if (c1) {
                    charts.push(new Chart(c1, {
                        type: 'line',
                        data: {
                            labels: ['0 h', '0.5 h', '1 h', '2 h', '3 h', '4 h'],
                            datasets: [
                                { label: 'Persona sana (mg/dL)', data: [85, 130, 140, 105, 90, 86], borderColor: '#2ecc71', tension: 0.35 },
                                { label: 'Diabetes sin control (mg/dL)', data: [145, 220, 285, 270, 245, 220], borderColor: '#ef4444', tension: 0.35 }
                            ]
                        },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' } } } }
                    }));
                }
                const c2 = root.querySelector('#bio-chart-inmune');
                if (c2) {
                    charts.push(new Chart(c2, {
                        type: 'line',
                        data: {
                            labels: ['Día 0', 'Día 7', 'Día 14', 'Día 28', '2ª Exp.', 'Día 32', 'Día 38'],
                            datasets: [{
                                label: 'Nivel de anticuerpos',
                                data: [0, 8, 22, 10, 10, 88, 72],
                                borderColor: '#38bdf8', backgroundColor: 'rgba(56,189,248,0.2)', fill: true, tension: 0.3
                            }]
                        },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' } } } }
                    }));
                }
            },
            ejemplos: [
                { titulo: 'Retirar la mano de una olla caliente vs. regular el azúcar tras almorzar', html: '<p>El contacto con el calor activa un <strong>arco reflejo nervioso</strong> (respuesta en milisegundos vía médula espinal). En cambio, al almorzar, la regulación de la glucosa mediante <strong>insulina</strong> es endocrina (viaja por sangre y actúa durante horas).</p>' },
                { titulo: '¿Por qué un antibiótico NO cura una gripa común?', html: '<p>La gripa es causada por un <strong>virus</strong>, que carece de pared celular y ribosomas propios. Los antibióticos atacan estructuras bacterianas; tomarlos sin receta para virus no cura la gripa y selecciona <strong>bacterias resistentes</strong>.</p>' }
            ],
            videos: [
                { titulo: 'Sistema Nervioso [Fácil y Rápido]', canal: 'A Cierta Ciencia', embedId: 'FFqLD8S5wtw' },
                { titulo: 'Sistema Endocrino: Glándulas y Hormonas', canal: 'A Cierta Ciencia', embedId: '81f3xFT0ca8' },
                { titulo: 'Cómo funciona DE VERDAD el Sistema Inmunitario', canal: 'En Pocas Palabras – Kurzgesagt', embedId: '8t84ETH_tk8' }
            ],
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Un estudiante con resfriado viral decide tomar amoxicilina (antibiótico) por su cuenta.',
                    enunciado: '¿Por qué esta decisión es incorrecta desde el punto de vista biológico?',
                    opciones: ['Porque los antibióticos actúan sobre bacterias y no tienen efecto sobre los virus.', 'Porque los antibióticos destruyen los anticuerpos humanos.', 'Porque los virus se alimentan de antibióticos.', 'Porque el resfriado es causado por hongos.'],
                    correcta: 'A', explicacion: 'Los antibióticos atacan procesos bacterianos (como síntesis de pared celular) inexistentes en virus.',
                    distractores: { B: 'No destruyen anticuerpos.', C: 'Los virus no se alimentan.', D: 'El resfriado es viral.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'En una prueba de tolerancia a la glucosa, se mide la glicemia de dos pacientes tras ingerir 75 g de glucosa:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Tiempo</th><th>Paciente 1 (mg/dL)</th><th>Paciente 2 (mg/dL)</th></tr></thead><tbody><tr><td>0 h (ayuno)</td><td>85</td><td>148</td></tr><tr><td>1 h</td><td>138</td><td>280</td></tr><tr><td>2 h</td><td>98</td><td>265</td></tr></tbody></table>`,
                    enunciado: '¿Qué falla hormonal explica el comportamiento del Paciente 2?',
                    opciones: ['Déficit en la producción o acción de la insulina, lo que impide que la glucosa ingrese normalmente a las células.', 'Exceso de insulina que baja demasiado la glucosa.', 'Falla de los alvéolos pulmonares.', 'Exceso de anticuerpos contra el oxígeno.'],
                    correcta: 'A', explicacion: 'Sin insulina funcional, la glucosa permanece elevada en sangre (hiperglucemia persistente).',
                    distractores: { B: 'El exceso de insulina causaría hipoglucemia.', C: 'No es un proceso pulmonar.', D: 'No existe relación.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'Al pisar accidentalmente una espina, una persona levanta el pie antes incluso de ser plenamente consciente del dolor.',
                    enunciado: '¿Por qué la respuesta ocurre tan rápido?',
                    opciones: ['Porque el arco reflejo se integra directamente en la médula espinal sin esperar procesamiento consciente del cerebro.', 'Porque las hormonas viajan más rápido que los impulsos nerviosos.', 'Porque los músculos actúan sin neuronas.', 'Porque el sistema inmune mueve el pie.'],
                    correcta: 'A', explicacion: 'El arco reflejo medular acorta la ruta neuronal para proteger el tejido en milisegundos.',
                    distractores: { B: 'Los impulsos nerviosos son mucho más rápidos que las hormonas.', C: 'Requieren neuronas motoras.', D: 'El sistema inmune no controla músculos.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Un estudio mide la concentración de anticuerpos tras aplicar una vacuna (Día 0) y tras una exposición real al patógeno (Día 30):',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Evento</th><th>Tiempo en responder</th><th>Pico de anticuerpos</th></tr></thead><tbody><tr><td>Vacuna (1.ª exposición)</td><td>10 días</td><td>22 unidades</td></tr><tr><td>Patógeno real (2.ª exposición)</td><td>2 días</td><td>88 unidades</td></tr></tbody></table>`,
                    enunciado: '¿Por qué la segunda respuesta es mucho más rápida e intensa?',
                    opciones: ['Porque la vacuna generó linfocitos de memoria que reconocen de inmediato al antígeno.', 'Porque el patógeno real era inofensivo.', 'Porque los antibióticos de la vacuna seguían en sangre.', 'Porque la piel se volvió más gruesa.'],
                    correcta: 'A', explicacion: 'La memoria inmunológica (linfocitos B y T de memoria) dispara una respuesta secundaria masiva y veloz.',
                    distractores: { B: 'El patógeno real sí es virulento.', C: 'Las vacunas no son antibióticos.', D: 'Es inmunidad adaptativa, no barrera física.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'Cuando disminuye la glucosa sanguínea tras varias horas de ayuno, el páncreas libera glucagón, que estimula al hígado a liberar glucosa hacia la sangre.',
                    enunciado: '¿Qué principio de control biológico ilustra este mecanismo?',
                    opciones: ['Retroalimentación negativa, porque la respuesta corrige la desviación y devuelve la glucosa a su rango normal.', 'Retroalimentación positiva, porque sube la glucosa infinitamente.', 'Selección natural.', 'Transporte pasivo sin receptores.'],
                    correcta: 'A', explicacion: 'La retroalimentación negativa contrarresta el cambio inicial para restaurar la homeostasis.',
                    distractores: { B: 'Al normalizarse la glucosa, se frena la secreción de glucagón.', C: 'Es un proceso evolutivo.', D: 'Las hormonas actúan mediante receptores específicos.' }
                }
            ]
        }
    ];

    Bio11Engine.registrarPeriodo(1, {
        numero: 1,
        titulo: 'Biología Celular, Metabolismo y Fisiología',
        descripcion: 'Teoría celular, transporte de membrana, bioenergética, división celular, homeostasis y sistemas de regulación.',
        subtemas
    });
})();

