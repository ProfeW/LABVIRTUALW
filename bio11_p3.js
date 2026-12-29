/* ==========================================================================
   BIOLOGÍA 11° — PERIODO 3: Alteraciones Ambientales, Indagación y Biogeografía
   Subtemas 3.1 a 3.5 + 25 Preguntas Tipo ICFES (Mini-Tests + Macro-Test 25)
   ========================================================================== */

(function () {
    const subtemas = [
        // ---------------------------------------------------------------------
        // 3.1 ALTERACIONES EN LOS ECOSISTEMAS
        // ---------------------------------------------------------------------
        {
            id: 'p3_s1', codigo: '3.1', titulo: 'Alteraciones en los ecosistemas',
            resumen: 'Eutrofización, bioacumulación y biomagnificación de toxinas, fragmentación de hábitats y especies invasoras.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Potomac_green_water.JPG?width=900',
                    titulo: 'Fotografía Real de Eutrofización Acuática',
                    pie: 'Floración masiva de algas verdes provocada por descarga excesiva de nutrientes (nitrógeno y fósforo) en un río.',
                    fondoClaro: false, cover: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-water"></i> Eutrofización (4 Pasos)</h4>
                        <p>1) Exceso de fertilizantes (<strong>N y P</strong>) llega al río/lago → 2) <strong>Proliferación masiva de algas</strong> en la superficie → 3) Bloqueo de luz y muerte de plantas sumergidas; bacterias descomponedoras consumen el <strong>O<sub>2</sub> disuelto</strong> → 4) Hipoxia y muerte de peces.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#ef4444;">
                        <h4><i class="fa-solid fa-skull-crossbones"></i> Bioacumulación y Biomagnificación</h4>
                        <p>Sustancias no biodegradables (mercurio de minería, DDT) se acumulan en tejidos grasos y <strong>multiplican su concentración</strong> al subir en la cadena trófica, afectando con mayor gravedad a los <strong>depredadores tope</strong> (águilas, peces grandes, humanos).</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#f59e0b;">
                        <h4><i class="fa-solid fa-triangle-exclamation"></i> Fragmentación y Especies Invasoras</h4>
                        <p>La deforestación divide hábitats aislando poblaciones. Las <strong>especies invasoras</strong> (ej. pez león en el Caribe o retamo espinoso en páramos) carecen de depredadores locales y desplazan especies nativas.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(239,68,68,0.3);">
                    <svg viewBox="0 0 760 185" style="width:100%; max-width:760px; display:block; margin:auto;">
                        <text x="380" y="20" text-anchor="middle" fill="#f87171" font-size="14" font-weight="800">SECUENCIA DE EUTROFIZACIÓN EN UN EMBALSE</text>
                        <rect x="18" y="42" width="165" height="115" rx="12" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
                        <text x="100" y="72" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">1. Escorrentía N y P</text>
                        <text x="100" y="100" text-anchor="middle" fill="#e2e8f0" font-size="10.5">Fertilizantes y aguas</text>
                        <text x="100" y="118" text-anchor="middle" fill="#e2e8f0" font-size="10.5">residuales entran al lago</text>

                        <rect x="205" y="42" width="165" height="115" rx="12" fill="#14532d" stroke="#2ecc71" stroke-width="2"/>
                        <text x="287" y="72" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="800">2. Boom de Algas</text>
                        <text x="287" y="100" text-anchor="middle" fill="#e2e8f0" font-size="10.5">Capa verde superficial</text>
                        <text x="287" y="118" text-anchor="middle" fill="#e2e8f0" font-size="10.5">bloquea la luz solar</text>

                        <rect x="392" y="42" width="165" height="115" rx="12" fill="#7c2d12" stroke="#f59e0b" stroke-width="2"/>
                        <text x="474" y="72" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">3. Descomposición</text>
                        <text x="474" y="100" text-anchor="middle" fill="#e2e8f0" font-size="10.5">Bacterias aerobias</text>
                        <text x="474" y="118" text-anchor="middle" fill="#e2e8f0" font-size="10.5">agotan el O₂ disuelto</text>

                        <rect x="579" y="42" width="165" height="115" rx="12" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
                        <text x="661" y="72" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="800">4. Zona Muerta</text>
                        <text x="661" y="100" text-anchor="middle" fill="#e2e8f0" font-size="10.5">Hipoxia severa:</text>
                        <text x="661" y="118" text-anchor="middle" fill="#e2e8f0" font-size="10.5">muerte de peces y fauna</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Mercurio en peces de ríos con minería ilegal', html: '<p>El agua puede tener apenas 0,001 ppm de mercurio, el plancton 0,05 ppm, los peces pequeños 0,5 ppm y los grandes peces carnívoros (como el bagre) superan 5 ppm (<strong>biomagnificación</strong>), volviéndose tóxicos para las comunidades ribereñas.</p>' },
                { titulo: 'El pez león y el retamo espinoso en Colombia', html: '<p>El pez león (originario del Indo-Pacífico) depreda alevinos nativos en el Caribe colombiano sin tener depredadores locales; el retamo espinoso desplaza frailejones en los páramos andinos y propicia incendios.</p>' }
            ],
            video: { titulo: '¿Qué es la eutrofización? — Causas y Soluciones', canal: 'EcologíaVerde', embedId: 'P3IExwtmJOQ', busqueda: 'EcologiaVerde eutrofizacion causas y soluciones' },
            miniTest: [
                {
                    nivel: 1, competencia: 'indagacion',
                    contexto: 'Se mide el oxígeno disuelto (O₂) y los nitratos en tres puntos de un río que pasa junto a una zona agrícola intensiva:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Punto del río</th><th>Nitratos (mg/L)</th><th>Algas superficiales</th><th>O₂ disuelto (mg/L)</th></tr></thead><tbody><tr><td>A (Antes de fincas)</td><td>1,2</td><td>Bajas</td><td>8,4</td></tr><tr><td>B (Zona de fincas)</td><td>28,5</td><td>Muy altas</td><td>2,1</td></tr><tr><td>C (15 km río abajo)</td><td>6,0</td><td>Moderadas</td><td>6,5</td></tr></tbody></table>`,
                    enunciado: '¿Qué fenómeno explica la caída brusca del oxígeno disuelto en el Punto B?',
                    opciones: ['Eutrofización causada por exceso de fertilizantes nitrogenados que disparan las algas y la descomposición bacteriana aerobia.', 'Exceso de peces consumiendo nitratos.', 'Aumento de la fotosíntesis en el fondo del río.', 'Evaporación total del nitrógeno.'],
                    correcta: 'A', explicacion: 'El pico de nitratos y algas junto con la caída de O₂ (8,4 → 2,1 mg/L) es la firma clásica de la eutrofización.',
                    distractores: { B: 'Los peces mueren por falta de O₂.', C: 'Las algas superficiales bloquean la luz hacia el fondo.', D: 'Los nitratos están disueltos en agua.' }
                },
                {
                    nivel: 2, competencia: 'uso',
                    contexto: 'En una cadena trófica contaminada con mercurio: Fitoplancton → Zooplancton → Pez pequeño → Pez grande → Águila pescadora.',
                    enunciado: '¿Qué organismo presentará la MAYOR concentración de mercurio por kilogramo de tejido?',
                    opciones: ['El águila pescadora (depredador tope), debido a la biomagnificación.', 'El fitoplancton.', 'El zooplancton.', 'Todos tendrán exactamente la misma concentración.'],
                    correcta: 'A', explicacion: 'El mercurio no se excreta fácilmente y se concentra progresivamente al ascender de nivel trófico.',
                    distractores: { B: 'Es el primer nivel con menor concentración.', C: 'Es un nivel bajo.', D: 'La concentración aumenta en cada nivel.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'Una especie de planta foránea (retamo espinoso) es introducida en un ecosistema de alta montaña donde no tiene herbívoros ni plagas naturales.',
                    enunciado: '¿Por qué representa una amenaza grave para la biodiversidad local?',
                    opciones: ['Porque crece sin control poblacional y compite agresivamente desplazando especies nativas y endémicas.', 'Porque aumenta la diversidad de mamíferos nativos.', 'Porque impide la lluvia en la región.', 'Porque se transforma en roca.'],
                    correcta: 'A', explicacion: 'Sin enemigos naturales, las especies invasoras dominan el espacio y desplazan a la flora nativa.',
                    distractores: { B: 'Reduce la biodiversidad nativa.', C: 'No detiene la lluvia.', D: 'No tiene sentido biológico.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'La construcción de una autopista ancha divide un bosque continuo en dos parches pequeños desconectados.',
                    enunciado: '¿Qué consecuencia genética a largo plazo sufrirán las poblaciones de mamíferos aisladas en cada parche?',
                    opciones: ['Disminución del flujo génico y aumento de la endogamia, reduciendo su variabilidad genética.', 'Aumento inmediato de la diversidad genética.', 'Aparición instantánea de fotosíntesis en mamíferos.', 'Ningún efecto sobre su reproducción.'],
                    correcta: 'A', explicacion: 'La fragmentación impide el cruce entre poblaciones, reduciendo diversidad genética y elevando el riesgo de extinción local.',
                    distractores: { B: 'Al contrario, la diversidad disminuye.', C: 'Imposible.', D: 'El aislamiento afecta gravemente el flujo génico.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'Para reducir la eutrofización de un embalse, una alcaldía evalúa cuatro medidas.',
                    enunciado: '¿Cuál medida ataca directamente la CAUSA primaria del problema?',
                    opciones: ['Tratar las aguas residuales y establecer franjas de vegetación riparia que filtren los fertilizantes antes de llegar al embalse.', 'Agregar más fertilizantes nitrogenados al agua.', 'Introducir peces invasores.', 'Eliminar toda la vegetación de las orillas.'],
                    correcta: 'A', explicacion: 'Reducir el ingreso de N y P detiene el exceso de nutrientes que origina la eutrofización.',
                    distractores: { B: 'Empeoraría la eutrofización.', C: 'Dañaría más el ecosistema.', D: 'Aumentaría la escorrentía de nutrientes.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 3.2 PLAGAS Y BIOTECNOLOGÍA
        // ---------------------------------------------------------------------
        {
            id: 'p3_s2', codigo: '3.2', titulo: 'Plagas y biotecnología',
            resumen: 'Control químico vs. control biológico de plagas, organismos transgénicos (OGM), insulina recombinante y debate CTS.',
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-bug"></i> Control Químico vs. Control Biológico</h4>
                        <ul>
                            <li><strong>Control químico (insecticidas):</strong> efecto rápido, pero contamina suelos/agua, mata polinizadores (abejas) y selecciona plagas resistentes.</li>
                            <li><strong>Control biológico:</strong> usa depredadores, hongos o avispas parasitoides específicos de la plaga; es sostenible y no tóxico, pero exige estudios previos para no introducir especies invasoras.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#c084fc;">
                        <h4><i class="fa-solid fa-dna"></i> Biotecnología y Transgénicos (OGM)</h4>
                        <p>Consiste en insertar un gen de interés de un organismo en el ADN de otro. <strong>Ventajas:</strong> producción de insulina humana en bacterias, cultivos resistentes a plagas o sequías (maíz Bt). <strong>Riesgos/Debates:</strong> pérdida de semillas criollas nativas, dependencia comercial y flujo génico a parientes silvestres.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(192,132,252,0.3);">
                    <svg viewBox="0 0 740 165" style="width:100%; max-width:740px; display:block; margin:auto;">
                        <text x="370" y="20" text-anchor="middle" fill="#c084fc" font-size="14" font-weight="800">PROCESO BÁSICO DE CREACIÓN DE UN CULTIVO TRANSGÉNICO (EJ. MAÍZ Bt)</text>
                        <rect x="20" y="45" width="160" height="95" rx="12" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>
                        <text x="100" y="76" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">1. Gen de Interés</text>
                        <text x="100" y="102" text-anchor="middle" fill="#e2e8f0" font-size="10.5">Se aísla gen Bt de</text>
                        <text x="100" y="118" text-anchor="middle" fill="#e2e8f0" font-size="10.5">bacteria del suelo</text>

                        <rect x="205" y="45" width="160" height="95" rx="12" fill="#3b235c" stroke="#c084fc" stroke-width="2"/>
                        <text x="285" y="76" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="800">2. Vector / Plásmido</text>
                        <text x="285" y="102" text-anchor="middle" fill="#e2e8f0" font-size="10.5">Se inserta el gen en un</text>
                        <text x="285" y="118" text-anchor="middle" fill="#e2e8f0" font-size="10.5">plásmido transportador</text>

                        <rect x="390" y="45" width="160" height="95" rx="12" fill="#14532d" stroke="#2ecc71" stroke-width="2"/>
                        <text x="470" y="76" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="800">3. Transformación</text>
                        <text x="470" y="102" text-anchor="middle" fill="#e2e8f0" font-size="10.5">El gen se integra en el</text>
                        <text x="470" y="118" text-anchor="middle" fill="#e2e8f0" font-size="10.5">ADN de células de maíz</text>

                        <rect x="575" y="45" width="150" height="95" rx="12" fill="#7c2d12" stroke="#f59e0b" stroke-width="2"/>
                        <text x="650" y="76" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">4. Planta OGM</text>
                        <text x="650" y="102" text-anchor="middle" fill="#e2e8f0" font-size="10.5">Produce proteína que</text>
                        <text x="650" y="118" text-anchor="middle" fill="#e2e8f0" font-size="10.5">repele orugas plaga</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Control biológico de la broca del café en Colombia', html: '<p>Caficultores del Huila y Eje Cafetero utilizan el hongo <em>Beauveria bassiana</em> y avispas parasitoides (<em>Cephalonomia stephanoderis</em>) para atacar específicamente a la broca sin contaminar el grano ni las quebradas.</p>' },
                { titulo: 'Insulina humana recombinante', html: '<p>Insertar el gen humano de la insulina en bacterias <em>E. coli</em> permitió producir insulina segura, económica y abundante para millones de personas con diabetes sin sacrificar animales.</p>' }
            ],
            video: { titulo: 'Bioeconomía y Biotecnología como alternativa sostenible', canal: 'DW Documental', embedId: 'CtvGfaL2Dtg', busqueda: 'DW Documental bioeconomia biotecnologia' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Un caficultor reemplaza un insecticida químico de amplio espectro por el hongo <em>Beauveria bassiana</em> que infecta solo a la broca del café.',
                    enunciado: '¿Cuál es la principal ventaja ecológica de este control biológico?',
                    opciones: ['Es específico para la plaga, protege a polinizadores como las abejas y no contamina el agua con pesticidas.', 'Elimina absolutamente todos los insectos del ecosistema.', 'Aumenta la salinidad del suelo.', 'No requiere ningún conocimiento del ciclo de la plaga.'],
                    correcta: 'A', explicacion: 'La especificidad del control biológico evita el daño colateral a polinizadores y fuentes hídricas.',
                    distractores: { B: 'Eso sería un defecto del químico de amplio espectro.', C: 'No saliniza suelos.', D: 'Requiere conocer bien la ecología de la plaga.' }
                },
                {
                    nivel: 2, competencia: 'explicacion',
                    contexto: 'Para producir insulina humana a escala industrial se inserta el gen humano de la insulina en el ADN de bacterias <em>Escherichia coli</em>.',
                    enunciado: '¿Por qué una bacteria es capaz de leer un gen humano y fabricar exactamente la misma proteína insulina?',
                    opciones: ['Porque el código genético es prácticamente universal en todos los seres vivos.', 'Porque las bacterias tienen páncreas microscópico.', 'Porque los humanos y las bacterias tienen el mismo número de cromosomas.', 'Porque la insulina es un carbohidrato simple.'],
                    correcta: 'A', explicacion: 'Los mismos codones (ej. AUG = Met) significan los mismos aminoácidos en bacterias y humanos.',
                    distractores: { B: 'Las bacterias son unicelulares.', C: 'Tienen estructuras genómicas muy distintas.', D: 'La insulina es una proteína.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'Un estudio agrícola compara durante 4 años dos parcelas atacadas por una plaga:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Parcela</th><th>Método</th><th>Plaga Año 1</th><th>Plaga Año 4</th><th>Abejas polinizadoras</th></tr></thead><tbody><tr><td>1</td><td>Químico repetido</td><td>Muy baja</td><td>Muy alta (resistente)</td><td>Reducción 70 %</td></tr><tr><td>2</td><td>Control biológico</td><td>Moderada</td><td>Baja y estable</td><td>Estables (100 %)</td></tr></tbody></table>`,
                    enunciado: '¿Qué conclusión respaldan los datos de la tabla?',
                    opciones: ['El control químico generó resistencia en la plaga y redujo polinizadores, mientras el biológico fue más sostenible a mediano plazo.', 'El control químico protegió a las abejas.', 'El control biológico fracasó en el año 4.', 'Ambos métodos dieron resultados idénticos.'],
                    correcta: 'A', explicacion: 'Los datos muestran rebrote por resistencia y daño a abejas en la parcela 1, frente a estabilidad en la 2.',
                    distractores: { B: 'Redujo 70 % las abejas.', C: 'Mantuvo la plaga baja y estable.', D: 'Son claramente opuestos.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Antes de liberar un insecto depredador traído de otro continente para controlar una plaga local, una autoridad ambiental exige 2 años de pruebas en laboratorio cerrado.',
                    enunciado: '¿Cuál es el riesgo ecológico principal que buscan prevenir con esas pruebas?',
                    opciones: ['Que el agente introducido ataque especies nativas benéficas y se convierta en una nueva especie invasora.', 'Que el insecto realice fotosíntesis.', 'Que el insecto aumente el pH de la lluvia.', 'Que los cultivos dejen de necesitar agua.'],
                    correcta: 'A', explicacion: 'Un controlador biológico mal evaluado puede atacar fauna nativa y desestabilizar el ecosistema.',
                    distractores: { B: 'Los insectos no fotosintetizan.', C: 'No altera la lluvia.', D: 'No cambia el requerimiento hídrico.' }
                },
                {
                    nivel: 5, competencia: 'explicacion',
                    contexto: 'En el debate sobre cultivos transgénicos en zonas de alta diversidad agrícola (como regiones andinas con decenas de variedades de maíz criollo), algunos científicos expresan preocupación ecológica.',
                    enunciado: '¿Cuál argumento científico es válido en este debate CTS?',
                    opciones: ['El monocultivo transgénico y el cruzamiento por polen pueden reducir la diversidad genética de las variedades criollas locales.', 'Los alimentos transgénicos convierten el ADN humano en ADN de planta al digerirse.', 'Los transgénicos no tienen células.', 'La ingeniería genética viola la ley de conservación de la masa.'],
                    correcta: 'A', explicacion: 'La erosión genética de variedades nativas es un riesgo ecológico real y documentado.',
                    distractores: { B: 'El ADN ingerido se digiere en nucleótidos; no se integra al genoma humano.', C: 'Son plantas celulares normales.', D: 'No viola leyes físicas.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 3.3 DISEÑO EXPERIMENTAL Y ANÁLISIS DE DATOS (ENTRENAMIENTO ICFES)
        // ---------------------------------------------------------------------
        {
            id: 'p3_s3', codigo: '3.3', titulo: 'Diseño experimental y análisis de datos (ICFES)',
            resumen: 'Pregunta de investigación, hipótesis, variable independiente, dependiente y de control, grupo control y validez de conclusiones.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Scientific_Method.png?width=900',
                    titulo: 'Ciclo del Método Científico y Control Experimental',
                    pie: 'Observación, pregunta, hipótesis verificable, experimentación controlada, análisis de datos y conclusión.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-sliders"></i> Las 3 Variables del Experimento</h4>
                        <ul>
                            <li><strong>Variable Independiente (VI):</strong> la que el investigador <em>manipula/cambia a propósito</em> (causa).</li>
                            <li><strong>Variable Dependiente (VD):</strong> la que se <em>mide como resultado</em> (efecto).</li>
                            <li><strong>Variables de Control (VC):</strong> las que se mantienen <em>estrictamente iguales</em> en todos los grupos para evitar confusión.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-flask-vial"></i> Grupo Control y Repeticiones</h4>
                        <p>El <strong>grupo control</strong> no recibe el tratamiento (sirve de referencia para saber si el cambio se debió realmente a la VI). Hacer <strong>repeticiones</strong> (ej. 20 plantas en vez de 1) reduce el error por azar.</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#ef4444;">
                        <h4><i class="fa-solid fa-ban"></i> Errores Clásicos Evaluados en el ICFES</h4>
                        <p><strong>Cambiar dos variables al mismo tiempo</strong> invalida el experimento (no sabrás cuál causó el efecto). Además, <strong>correlación no implica causalidad</strong>.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(56,189,248,0.3);">
                    <svg viewBox="0 0 740 175" style="width:100%; max-width:740px; display:block; margin:auto;">
                        <text x="370" y="20" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">DISEÑO EXPERIMENTAL VÁLIDO: EFECTO DE UN FERTILIZANTE EN FRÍJOL</text>
                        <rect x="30" y="40" width="210" height="115" rx="12" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
                        <text x="135" y="66" text-anchor="middle" fill="#e2e8f0" font-size="12.5" font-weight="800">GRUPO CONTROL (n = 15)</text>
                        <text x="135" y="90" text-anchor="middle" fill="#cbd5e1" font-size="11">0 g fertilizante (sin tratamiento)</text>
                        <text x="135" y="112" text-anchor="middle" fill="#86efac" font-size="10.5">Misma luz, agua, suelo y especie</text>
                        <text x="135" y="138" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Altura promedio: 14 cm</text>

                        <rect x="265" y="40" width="210" height="115" rx="12" fill="#14532d" stroke="#2ecc71" stroke-width="2.5"/>
                        <text x="370" y="66" text-anchor="middle" fill="#4ade80" font-size="12.5" font-weight="800">GRUPO EXPERIMENTAL (n = 15)</text>
                        <text x="370" y="90" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">VI: +10 g fertilizante orgánico</text>
                        <text x="370" y="112" text-anchor="middle" fill="#86efac" font-size="10.5">Misma luz, agua, suelo y especie</text>
                        <text x="370" y="138" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">VD: Altura promedio: 22 cm</text>

                        <rect x="500" y="40" width="215" height="115" rx="12" fill="#3b235c" stroke="#c084fc" stroke-width="2"/>
                        <text x="607" y="66" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="800">RESUMEN DE VARIABLES</text>
                        <text x="607" y="92" text-anchor="middle" fill="#fde68a" font-size="10.5">VI: Dosis de fertilizante</text>
                        <text x="607" y="114" text-anchor="middle" fill="#38bdf8" font-size="10.5">VD: Altura de la planta (cm)</text>
                        <text x="607" y="136" text-anchor="middle" fill="#86efac" font-size="10.5">VC: Luz, riego, suelo, especie</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Detectar un experimento mal diseñado', html: '<p>Si un estudiante coloca la Planta A con fertilizante <strong>al sol</strong> y la Planta B sin fertilizante <strong>a la sombra</strong>, el diseño es <strong>inválido</strong> porque cambió 2 variables a la vez (fertilizante y luz). Solución: poner ambas bajo la misma luz.</p>' },
                { titulo: 'Elegir la pregunta de investigación adecuada', html: '<p>Si la tabla mide <em>pH del suelo</em> vs. <em>número de flores</em>, la pregunta correcta es: <em>"¿Cómo influye el pH del suelo en la cantidad de flores producidas por la planta?"</em> (menciona VI y VD).</p>' }
            ],
            video: { titulo: 'Método Científico [6 Pasos y Diseño Experimental]', canal: 'A Cierta Ciencia', embedId: 'zMYRU4S_RSk', busqueda: 'A Cierta Ciencia metodo cientifico pasos' },
            miniTest: [
                {
                    nivel: 1, competencia: 'indagacion',
                    contexto: 'Un estudiante quiere probar si la temperatura del agua acelera la germinación de semillas de maíz. Coloca 30 semillas a 15 °C, 30 a 25 °C y 30 a 35 °C, todas con igual humedad y luz, y cuenta cuántas germinan al día 5.',
                    enunciado: '¿Cuáles son las variables independiente (VI) y dependiente (VD) de este experimento?',
                    opciones: ['VI: Temperatura del agua; VD: Número de semillas germinadas al día 5.', 'VI: Humedad; VD: Temperatura.', 'VI: Número de semillas germinadas; VD: Especie de maíz.', 'VI: Luz solar; VD: Humedad.'],
                    correcta: 'A', explicacion: 'Se manipula la temperatura (VI) y se mide la germinación resultante (VD); humedad y luz son de control.',
                    distractores: { B: 'La humedad se mantuvo constante (VC).', C: 'Invierte causa y efecto.', D: 'Ambas fueron constantes.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'Para evaluar un nuevo abono, un agricultor aplica el abono a un cultivo de tomate con riego diario y lo compara con otro cultivo de lechuga sin abono y sin riego.',
                    enunciado: '¿Por qué los resultados de este experimento NO permiten concluir si el abono funciona?',
                    opciones: ['Porque cambió simultáneamente el abono, el riego y la especie de planta, sin controlar las variables.', 'Porque usó muy pocas letras en el informe.', 'Porque las plantas no absorben abonos.', 'Porque el grupo control no debe recibir agua nunca.'],
                    correcta: 'A', explicacion: 'Al variar especie y riego además del abono, es imposible atribuir la diferencia al abono.',
                    distractores: { B: 'El error es de diseño experimental.', C: 'Sí absorben nutrientes.', D: 'El grupo control debe tener el mismo riego.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'En una prueba de un jabón antibacterial sobre bacterias en cajas de Petri se obtienen los siguientes resultados:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Caja de Petri</th><th>Tratamiento</th><th>Colonias a las 24 h</th></tr></thead><tbody><tr><td>1 (Control)</td><td>Solo agua estéril</td><td>120</td></tr><tr><td>2</td><td>Jabón marca X</td><td>18</td></tr><tr><td>3</td><td>Jabón marca Y</td><td>95</td></tr></tbody></table>`,
                    enunciado: '¿Qué función cumple la Caja 1 (solo agua estéril) en este experimento?',
                    opciones: ['Servir de grupo control para comparar cuántas bacterias crecen normalmente sin acción del jabón.', 'Aumentar la cantidad de jabón.', 'Demostrar que el agua mata todas las bacterias.', 'No cumple ninguna función útil.'],
                    correcta: 'A', explicacion: 'El grupo control establece la línea base (120 colonias) para medir la eficacia real de X e Y.',
                    distractores: { B: 'No tiene jabón.', C: 'Al contrario, crecieron 120 colonias.', D: 'Es indispensable para la validez.' }
                },
                {
                    nivel: 4, competencia: 'indagacion',
                    contexto: 'Un estudiante afirma que "tomar leche causa mayor estatura en jóvenes" basándose en un experimento hecho con solo 2 personas (1 que toma leche y 1 que no).',
                    enunciado: '¿Cuál es la principal debilidad metodológica de este estudio?',
                    opciones: ['El tamaño de muestra es demasiado pequeño (sin repeticiones) y no controla factores como genética y dieta total.', 'La leche no contiene calcio.', 'No usó microscopio electrónico.', 'Dos personas ya son suficientes para leyes universales.'],
                    correcta: 'A', explicacion: 'Con n=1 por grupo el azar y las diferencias genéticas individuales dominan el resultado.',
                    distractores: { B: 'No es el problema metodológico.', C: 'No se requiere microscopio.', D: 'Se requieren muestras amplias y representativas.' }
                },
                {
                    nivel: 5, competencia: 'indagacion',
                    contexto: 'Un registro municipal muestra que en los meses de mayor venta de helados también aumentan las picaduras de mosquitos.',
                    enunciado: '¿Cuál interpretación científica es correcta frente a esta correlación?',
                    opciones: ['Correlación no implica causalidad: ambos fenómenos aumentan porque dependen de una tercera variable (el aumento de temperatura ambiental).', 'Comer helado atrae biológicamente a todos los mosquitos de la ciudad.', 'Los mosquitos fabrican helados.', 'Prohibir helados erradicará el dengue.'],
                    correcta: 'A', explicacion: 'Dos variables pueden subir juntas por una causa común (clima cálido) sin que una cause a la otra.',
                    distractores: { B: 'Confunde correlación con causalidad.', C: 'Absurdo.', D: 'No ataca al vector ni al clima.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 3.4 ORIGEN DE LA VIDA Y TIEMPO GEOLÓGICO
        // ---------------------------------------------------------------------
        {
            id: 'p3_s4', codigo: '3.4', titulo: 'Origen de la vida y tiempo geológico',
            resumen: 'Refutación de la generación espontánea (Redi y Pasteur), síntesis abiótica (Oparin-Haldane y Miller-Urey), teoría endosimbiótica (Lynn Margulis) e hitos geológicos.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Miller-Urey_experiment-es.svg?width=900',
                    titulo: 'Experimento de Miller y Urey (1953)',
                    pie: 'Montaje experimental que demostró la síntesis abiótica de aminoácidos simulando la atmósfera y descargas de la Tierra primitiva.',
                    fondoClaro: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Endosymbiosis_evolution_diagram.svg?width=900',
                    titulo: 'Teoría Endosimbiótica (Lynn Margulis)',
                    pie: 'Origen evolutivo de mitocondrias y cloroplastos a partir de bacterias incorporadas por simbiosis en células eucariotas ancestrales.',
                    fondoClaro: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-flask"></i> Refutación y Síntesis Abiótica</h4>
                        <ul>
                            <li><strong>Pasteur (matraz cuello de cisne):</strong> demostró definitivamente que los microorganismos vienen del aire y NO por generación espontánea.</li>
                            <li><strong>Oparin-Haldane y Miller-Urey (1953):</strong> simularon la atmósfera primitiva (CH<sub>4</sub>, NH<sub>3</sub>, H<sub>2</sub>, H<sub>2</sub>O sin O<sub>2</sub>) con descargas eléctricas y obtuvieron <strong>aminoácidos</strong> espontáneamente.</li>
                        </ul>
                    </div>
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-circle-dot"></i> Teoría Endosimbiótica (Lynn Margulis)</h4>
                        <p>Explica el origen de <strong>mitocondrias y cloroplastos</strong>: antiguas bacterias aerobias y fotosintéticas fueron fagocitadas por una célula ancestral y establecieron simbiosis. <strong>Evidencias:</strong> poseen <strong>ADN circular propio</strong>, ribosomas tipo bacteriano y <strong>doble membrana</strong>.</p>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.3);">
                    <svg viewBox="0 0 760 155" style="width:100%; max-width:760px; display:block; margin:auto;">
                        <text x="380" y="20" text-anchor="middle" fill="#2ecc71" font-size="14" font-weight="800">LÍNEA DE TIEMPO GEOLÓGICO (Millones de años atrás — Ma)</text>
                        <line x1="40" y1="85" x2="720" y2="85" stroke="#2ecc71" stroke-width="4" stroke-linecap="round"/>
                        <circle cx="70" cy="85" r="8" fill="#ef4444"/><text x="70" y="65" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="700">4.500 Ma</text><text x="70" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Origen Tierra</text>
                        <circle cx="205" cy="85" r="8" fill="#f59e0b"/><text x="205" y="65" text-anchor="middle" fill="#fde68a" font-size="10.5" font-weight="700">3.800 Ma</text><text x="205" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Procariotas</text>
                        <circle cx="345" cy="85" r="8" fill="#38bdf8"/><text x="345" y="65" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-weight="700">2.400 Ma</text><text x="345" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Gran Oxidación</text>
                        <circle cx="485" cy="85" r="8" fill="#c084fc"/><text x="485" y="65" text-anchor="middle" fill="#e9d5ff" font-size="10.5" font-weight="700">1.800 Ma</text><text x="485" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Eucariotas</text>
                        <circle cx="610" cy="85" r="8" fill="#2ecc71"/><text x="610" y="65" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">540 Ma</text><text x="610" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Explosión Cámbrica</text>
                        <circle cx="705" cy="85" r="8" fill="#fff"/><text x="705" y="65" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">0,3 Ma</text><text x="705" y="114" text-anchor="middle" fill="#cbd5e1" font-size="10">Homo sapiens</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'El matraz de cuello de cisne de Louis Pasteur', html: '<p>Pasteur hirvió caldo en matraces con cuello curvo que dejaban entrar aire pero atrapaban el polvo y microbios en la curva: el caldo permaneció estéril indefinidamente. Al romper el cuello, aparecieron microbios, refutando la generación espontánea.</p>' },
                { titulo: '¿Por qué la Gran Oxidación cambió el planeta?', html: '<p>Las primeras cianobacterias fotosintéticas liberaron O<sub>2</sub> masivamente hace ~2.400 Ma, permitiendo luego la respiración aerobia (36 ATP) y la formación de la capa de ozono que protegió la vida terrestre.</p>' }
            ],
            video: { titulo: 'Cómo nacieron las células con núcleo: La Endosimbiosis', canal: 'Evolución desde los Dinosaurios', embedId: 'CRFbNezcojg', busqueda: 'teoria endosimbiotica origen de la vida' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Las mitocondrias y los cloroplastos poseen su propio ADN circular, ribosomas similares a los bacterianos y doble membrana.',
                    enunciado: '¿Qué teoría científica explican directamente estas evidencias?',
                    opciones: ['La teoría endosimbiótica de Lynn Margulis.', 'La teoría de la generación espontánea.', 'La herencia de caracteres adquiridos de Lamarck.', 'El fijismo creacionista.'],
                    correcta: 'A', explicacion: 'Estas características bacterianas demuestran que mitocondrias y cloroplastos fueron procariotas de vida libre incorporados por endosimbiosis.',
                    distractores: { B: 'Fue refutada por Pasteur.', C: 'No explica el origen de organelos.', D: 'Niega el cambio evolutivo.' }
                },
                {
                    nivel: 2, competencia: 'indagacion',
                    contexto: 'En 1861, Louis Pasteur hirvió caldo nutritivo en dos matraces con cuello de cisne: dejó uno intacto y rompió el cuello del otro.',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Matraz</th><th>Estado del cuello</th><th>Aire entra</th><th>Microbios a los 7 días</th></tr></thead><tbody><tr><td>1</td><td>Cuello curvo intacto</td><td>Sí</td><td>Ninguno (estéril)</td></tr><tr><td>2</td><td>Cuello roto</td><td>Sí</td><td>Abundantes microbios</td></tr></tbody></table>`,
                    enunciado: '¿Por qué fue tan importante que en el Matraz 1 SÍ pudiera entrar aire?',
                    opciones: ['Para refutar la excusa de que faltaba "fuerza vital" del aire, demostrando que son los microbios del polvo los que contaminan el caldo.', 'Para evitar que el agua se evaporara.', 'Para que el caldo hiciera fotosíntesis.', 'Porque las bacterias no existen en el aire.'],
                    correcta: 'A', explicacion: 'Dejar entrar aire sin dejar pasar partículas demostró que el aire limpio no genera vida espontáneamente.',
                    distractores: { B: 'No era el objetivo.', C: 'El caldo no fotosintetiza.', D: 'Al contrario, los microbios viajan en el polvo del aire.' }
                },
                {
                    nivel: 3, competencia: 'explicacion',
                    contexto: 'En el experimento de Miller y Urey (1953) se mezclaron gases de la atmósfera primitiva (metano, amoníaco, hidrógeno y vapor de agua) aplicando descargas eléctricas.',
                    enunciado: '¿Qué demostraron al encontrar aminoácidos en el agua condensada al final de la semana?',
                    opciones: ['Que moléculas orgánicas básicas (ladrillos de la vida) pueden formarse abióticamente a partir de compuestos inorgánicos.', 'Que se forman dinosaurios en una semana.', 'Que el oxígeno libre era el gas más abundante al inicio de la Tierra.', 'Que la vida llegó exclusivamente en meteoritos.'],
                    correcta: 'A', explicacion: 'Confirmó la hipótesis de síntesis prebiótica de Oparin-Haldane.',
                    distractores: { B: 'Solo se formaron moléculas orgánicas simples.', C: 'La atmósfera primitiva era reductora (sin O₂ libre).', D: 'Eso corresponde a la panspermia.' }
                },
                {
                    nivel: 4, competencia: 'explicacion',
                    contexto: 'Durante los primeros 1.500 millones de años de vida en la Tierra solo existieron organismos procariotas anaerobios.',
                    enunciado: '¿Qué evento permitió el surgimiento posterior de organismos eucariotas complejos y animales terrestres?',
                    opciones: ['La liberación masiva de oxígeno (Gran Oxidación) por cianobacterias, que habilitó la respiración aerobia y formó la capa de ozono.', 'La extinción de todas las bacterias.', 'La desaparición de los océanos.', 'El enfriamiento total del núcleo terrestre.'],
                    correcta: 'A', explicacion: 'El O₂ permitió metabolizar 18 veces más ATP y generó la capa de O₃ contra radiación UV.',
                    distractores: { B: 'Las bacterias siguen siendo los seres más abundantes.', C: 'Los océanos permanecieron.', D: 'El núcleo sigue caliente.' }
                },
                {
                    nivel: 5, competencia: 'uso',
                    contexto: 'Según el registro fósil y la escala del tiempo geológico, el orden de aparición de grandes grupos biológicos fue secuencial.',
                    enunciado: '¿Cuál secuencia cronológica es la correcta (de lo más antiguo a lo más reciente)?',
                    opciones: ['Procariotas → Eucariotas unicelulares → Animales multicelulares (Cámbrico) → Mamíferos y humanos.', 'Humanos → Procariotas → Eucariotas → Dinosaurios.', 'Eucariotas → Procariotas → Plantas → Virus.', 'Mamíferos → Peces → Bacterias.'],
                    correcta: 'A', explicacion: 'La vida inició con procariotas (~3.800 Ma), luego eucariotas (~1.800 Ma), explosión cámbrica (~540 Ma) y Homo sapiens (~0,3 Ma).',
                    distractores: { B: 'Orden invertido.', C: 'Procariotas surgieron mucho antes que eucariotas.', D: 'Orden invertido.' }
                }
            ]
        },

        // ---------------------------------------------------------------------
        // 3.5 BIOMAS Y ECOSISTEMAS DE COLOMBIA
        // ---------------------------------------------------------------------
        {
            id: 'p3_s5', codigo: '3.5', titulo: 'Biomas y ecosistemas estratégicos de Colombia',
            resumen: 'Pisos térmicos, páramos (fábricas de agua), bosque húmedo tropical, bosque seco, manglares, arrecifes y endemismo.',
            imagenes: [
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Espeletia_en_el_p%C3%A1ramo_de_Cumbal_01.jpg?width=900',
                    titulo: 'Páramo Colombiano y Frailejones (Espeletia)',
                    pie: 'Fotografía real en los Andes de Colombia: los frailejones captan agua de la neblina y regulan el caudal de nuestros ríos.',
                    fondoClaro: false, cover: true
                },
                {
                    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Espeletia_congestiflora.jpg?width=900',
                    titulo: 'Detalle de Hojas con Tricomas (Páramo de la Rusia)',
                    pie: 'Adaptación morfológica de la roseta peluda que protege a la planta contra heladas nocturnas y radiación UV extrema.',
                    fondoClaro: false, cover: true
                }
            ],
            teoriaHtml: `
                <div class="bio-cards-grid">
                    <div class="bio-card" style="border-top-color:#2ecc71;">
                        <h4><i class="fa-solid fa-mountain"></i> Pisos Térmicos y Megadiversidad</h4>
                        <p>En Colombia la temperatura depende principalmente de la <strong>altitud</strong> (disminuye ~6 °C cada 1.000 m). Las 3 cordilleras andinas crean barreras geográficas que favorecen la especiación y gran número de <strong>especies endémicas</strong> (únicas de una región).</p>
                    </div>
                    <div class="bio-card" style="border-top-color:#38bdf8;">
                        <h4><i class="fa-solid fa-droplet"></i> Ecosistemas Estratégicos</h4>
                        <ul>
                            <li><strong>Páramos (3.000–4.000 m):</strong> regulan el agua dulce del país; los <strong>frailejones</strong> capturan agua de la neblina con sus hojas peludas (tricomas) y resisten heladas y alta radiación UV.</li>
                            <li><strong>Bosque húmedo tropical (Amazonas/Chocó):</strong> mayor biodiversidad del planeta y sumidero de carbono.</li>
                            <li><strong>Manglares y Arrecifes:</strong> guarderías de peces, protegen costas contra tormentas y erosión.</li>
                        </ul>
                    </div>
                </div>
            `,
            graficoHtml: `
                <div style="overflow-x:auto; background:#09130d; border-radius:14px; padding:14px; border:1px solid rgba(46,204,113,0.3);">
                    <svg viewBox="0 0 740 215" style="width:100%; max-width:740px; display:block; margin:auto;">
                        <text x="370" y="20" text-anchor="middle" fill="#2ecc71" font-size="14" font-weight="800">PERFIL ALTITUDINAL DE PISOS TÉRMICOS EN COLOMBIA</text>
                        <polygon points="50,190 670,190 540,42" fill="url(#bioGradMtn)" stroke="#2ecc71" stroke-width="2"/>
                        <defs><linearGradient id="bioGradMtn" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#14532d"/><stop offset="45%" stop-color="#065f46"/><stop offset="75%" stop-color="#1e3a5f"/><stop offset="100%" stop-color="#e2e8f0"/></linearGradient></defs>
                        <line x1="80" y1="160" x2="650" y2="160" stroke="rgba(255,255,255,0.25)" stroke-dasharray="4"/>
                        <line x1="210" y1="125" x2="615" y2="125" stroke="rgba(255,255,255,0.25)" stroke-dasharray="4"/>
                        <line x1="340" y1="90" x2="585" y2="90" stroke="rgba(255,255,255,0.25)" stroke-dasharray="4"/>
                        <line x1="460" y1="62" x2="558" y2="62" stroke="rgba(255,255,255,0.25)" stroke-dasharray="4"/>
                        <text x="140" y="180" fill="#fde68a" font-size="11" font-weight="700">Cálido (0–1000 m, &gt;24°C) • Selva / Manglar</text>
                        <text x="240" y="148" fill="#86efac" font-size="11" font-weight="700">Templado (1000–2000 m, 17–24°C) • Zona Cafetera</text>
                        <text x="340" y="112" fill="#bae6fd" font-size="11" font-weight="700">Frío (2000–3000 m, 12–17°C) • Bosque de Niebla</text>
                        <text x="415" y="80" fill="#e9d5ff" font-size="11" font-weight="700">Páramo (3000–4000 m) • Frailejones</text>
                        <text x="540" y="40" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">Nieves (&gt;4500 m)</text>
                    </svg>
                </div>
            `,
            ejemplos: [
                { titulo: 'Adaptaciones del frailejón (<em>Espeletia</em>) al páramo', html: '<p>Sus hojas en roseta cubiertas de vellosidades blancas (tricomas) reflejan el exceso de radiación UV, atrapan gotitas de neblina y protegen el tallo contra heladas nocturnas, liberando agua lentamente hacia las quebradas.</p>' },
                { titulo: 'Importancia de los páramos del Huila (Macizo Colombiano)', html: '<p>En el Macizo Colombiano nacen los ríos Magdalena, Cauca, Patía y Caquetá. Proteger estos páramos frente a la minería y la ganadería extensiva garantiza agua potable para millones de colombianos.</p>' }
            ],
            video: { titulo: 'Los páramos de Colombia (Ecosistemas Estratégicos)', canal: 'DW Español', embedId: 'X3LjY3ZpJQo', busqueda: 'DW Espanol los paramos de Colombia' },
            miniTest: [
                {
                    nivel: 1, competencia: 'uso',
                    contexto: 'Los frailejones del páramo tienen hojas cubiertas de abundantes vellosidades blanquecinas y acumulan hojas secas alrededor del tallo.',
                    enunciado: '¿A qué factores abióticos del páramo responden estas adaptaciones?',
                    opciones: ['Bajas temperaturas nocturnas, alta radiación UV y captación de agua de la neblina.', 'Calor extremo superior a 40 °C y salinidad marina.', 'Ausencia total de luz solar.', 'Suelos inundados de agua salada.'],
                    correcta: 'A', explicacion: 'En el páramo la alta radiación UV y heladas seleccionaron hojas con tricomas y abrigo térmico.',
                    distractores: { B: 'Son condiciones de desierto o costa, no de páramo.', C: 'Hay altísima radiación solar.', D: 'Eso corresponde a manglares.' }
                },
                {
                    nivel: 2, competencia: 'explicacion',
                    contexto: 'A pesar de ocupar menos del 1 % de la superficie terrestre, Colombia alberga cerca del 10 % de la biodiversidad mundial y numerosas especies endémicas.',
                    enunciado: '¿Qué factor geográfico explica principalmente esta enorme diversidad biológica?',
                    opciones: ['Su ubicación ecuatorial combinada con las tres cordilleras andinas que crean múltiples pisos térmicos y aislamiento geográfico.', 'El tener estaciones extremas de invierno nevado en todo el país.', 'La ausencia total de ríos.', 'El predominio de desiertos helados en todo el territorio.'],
                    correcta: 'A', explicacion: 'La latitud tropical + variedad de altitudes y barreras cordilleranas generan decenas de ecosistemas y especiación.',
                    distractores: { B: 'Colombia no tiene estaciones térmicas templadas.', C: 'Es uno de los países más ricos en agua.', D: 'Predominan bosques y ecosistemas húmedos.' }
                },
                {
                    nivel: 3, competencia: 'indagacion',
                    contexto: 'Un estudio compara dos zonas costeras tras el paso de un huracán tropical:',
                    visualHtml: `<table class="bio-table"><thead><tr><th>Zona costera</th><th>Cobertura de manglar</th><th>Erosión de playa</th><th>Captura de peces (6 meses después)</th></tr></thead><tbody><tr><td>Costa A</td><td>Conservada (85 %)</td><td>Mínima</td><td>Alta</td></tr><tr><td>Costa B</td><td>Talada (10 %)</td><td>Severa</td><td>Caída del 65 %</td></tr></tbody></table>`,
                    enunciado: '¿Qué servicios ecosistémicos del manglar evidencian estos datos?',
                    opciones: ['Protección natural contra la erosión costera y función de criadero/refugio para peces juveniles.', 'Producción de agua dulce de páramo.', 'Aumento de la erosión por oleaje.', 'Eliminación de toda la pesca artesanal.'],
                    correcta: 'A', explicacion: 'Las raíces del manglar disipan energía del oleaje y protegen alevinos de depredadores.',
                    distractores: { B: 'El agua dulce de montaña es función del páramo.', C: 'Al contrario, frena la erosión.', D: 'Sostiene la pesca artesanal.' }
                },
                {
                    nivel: 4, competencia: 'explicacion',
                    contexto: 'Se propone drenar y reemplazar un páramo de alta montaña por cultivos de papa y potreros ganaderos.',
                    enunciado: '¿Cuál sería el impacto más grave para los municipios ubicados valle abajo?',
                    opciones: ['La pérdida de la capacidad de esponja y regulación hídrica del suelo, provocando sequías en verano y avalanchas en invierno.', 'El aumento permanente del caudal limpio de los ríos.', 'La aparición de arrecifes de coral en la montaña.', 'Ningún cambio en el agua de los acueductos.'],
                    correcta: 'A', explicacion: 'El suelo orgánico del páramo almacena y regula agua; compactarlo y ararlo destruye esa regulación.',
                    distractores: { B: 'Reduce la calidad y estabilidad del caudal.', C: 'Imposible.', D: 'Afecta directamente los acueductos.' }
                },
                {
                    nivel: 5, competencia: 'uso',
                    contexto: 'El oso de anteojos y el colibrí picoespada habitan bosques andinos y páramos, mientras una rana dorada específica solo existe en una pequeña cuenca del Chocó.',
                    enunciado: '¿Cómo se denomina biológicamente a una especie que solo habita de forma natural en una región geográfica restringida?',
                    opciones: ['Especie endémica.', 'Especie invasora.', 'Especie cosmopolita.', 'Especie extinta.'],
                    correcta: 'A', explicacion: 'Endémica = distribución exclusiva de una región geográfica particular.',
                    distractores: { B: 'Invasora es foránea dañina.', C: 'Cosmopolita vive en casi todo el mundo.', D: 'Aún existe.' }
                }
            ]
        }
    ];

    Bio11Engine.registrarPeriodo(3, {
        numero: 3,
        titulo: 'Alteraciones Ambientales, Indagación y Biogeografía',
        descripcion: 'Eutrofización, biomagnificación, control de plagas y biotecnología, diseño experimental ICFES, origen de la vida y biomas de Colombia.',
        subtemas
    });
})();

