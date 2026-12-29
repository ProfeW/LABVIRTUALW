/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 11:
   SISTEMÁTICA, TAXONOMÍA Y CLADOGRAMAS
   - Simulador Bio-Cyber-Lab: "CladoTree: Constructor Filogenético"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Categorías Taxonómicas y 3 Dominios', 'Homología vs. Analogía', 'Lectura de Cladogramas (Nodos y Ramas)', 'Caracteres Derivados Compartidos', 'Evidencia Molecular (ADN) en Filogenia'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-code-branch"></i> 1. Sistemática y Lectura de Cladogramas</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-sitemap" style="color:#2ecc71;"></i> Jerarquía Taxonómica</h4>
                    <p><strong>Dominio → Reino → Filo → Clase → Orden → Familia → Género → Especie.</strong><br>3 Dominios: <em>Bacteria</em>, <em>Archaea</em> y <em>Eukarya</em>.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-diagram-project" style="color:#38bdf8;"></i> Cómo leer un Cladograma</h4>
                    <p>Cada <strong>nodo</strong> (bifurcación) representa un <strong>ancestro común</strong>. Dos especies están más emparentadas cuanto más reciente sea el nodo que comparten — NO por cuán juntas aparezcan sus puntas al girar una rama.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-dna" style="color:#f59e0b;"></i> Caracteres Derivados y ADN</h4>
                    <p>Una marca en una rama indica un <strong>carácter derivado</strong> presente en todos los descendientes de esa rama hacia arriba. Menos diferencias en el ADN = ancestro común más reciente.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: '¿Con quién está más emparentado un cocodrilo: con una lagartija o con un ave?', contenidoHtml: '<p>Aunque el cocodrilo se parece más a la lagartija, en los cladogramas modernos <strong>cocodrilos y aves</strong> comparten un ancestro común más reciente (arcosaurios) que con las lagartijas.</p>' },
            { titulo: 'Construir un cladograma desde una matriz de 0 y 1', contenidoHtml: '<p>El grupo externo (outgroup) tiene 0 en casi todos los rasgos derivados; las especies que comparten el mayor número de rasgos derivados (1) van en las ramas hermanas más cercanas.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'El tigre (<em>Panthera tigris</em>) y el león (<em>Panthera leo</em>) comparten el mismo primer nombre en su denominación científica.', enunciado: '¿Qué categoría taxonómica comparten obligatoriamente?', opciones: ['El mismo Género (Panthera), y por ende la misma Familia, Orden, Clase, Filo, Reino y Dominio.', 'La misma Especie exacta.', 'Solo el Reino.', 'Ninguna categoría.'], correcta: 'A', explicacion: 'En nomenclatura binomial (Linneo), la primera palabra es el Género y la segunda el epíteto específico.', distractores: { B: 'Son especies distintas (tigris vs. leo).', C: 'Comparten todas las categorías superiores al género.', D: 'Comparten el género.' } },
            { nivel: 5, competencia: 'indagacion', contexto: 'En una matriz de ADN, la especie A difiere en 2 bases respecto a B, en 9 bases respecto a C y en 18 respecto a D.', enunciado: '¿Qué par de especies comparte el ancestro común más reciente?', opciones: ['A y B.', 'A y D.', 'B y D.', 'C y D.'], correcta: 'A', explicacion: 'Menor número de diferencias genéticas (2 bases) implica divergencia más reciente.', distractores: { B: 'Son las más distantes.', C: 'Muy distantes.', D: 'No hay menor distancia que A–B.' } },
            { nivel: 8, competencia: 'explicacion', contexto: 'En un cladograma de plantas: Musgos → (Tejido vascular) → Helechos → (Semillas) → Pinos → (Flores y frutos) → Orquídeas.', enunciado: '¿Qué características poseen los Pinos según este cladograma?', opciones: ['Tejido vascular y semillas, pero NO flores ni frutos.', 'Solo flores.', 'Ni tejido vascular ni semillas.', 'Semillas y frutos.'], correcta: 'A', explicacion: 'Los pinos están después de tejido vascular y semillas, pero antes de flores y frutos.', distractores: { B: 'Las flores aparecen después.', C: 'Eso sería los musgos.', D: 'Los pinos son gimnospermas (semilla desnuda).' } }
        ]
    };

    const fase2 = {
        titulo: 'CladoTree: Constructor Filogenético y Buscador de Ancestro Común',
        descripcion: 'Selecciona dos especies en el árbol evolutivo de vertebrados o plantas para iluminar su ancestro común más reciente y sus caracteres derivados compartidos, o resuelve matrices en el Reto Infinito.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b11-libre">
                    <div style="display:grid; grid-template-columns:290px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <label style="font-size:0.78rem; color:#2ecc71; font-weight:800;">COMPARAR DOS ESPECIES</label>
                            <select id="b11-sp1" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="0">Tiburón (Pez cartilaginoso)</option>
                                <option value="1">Rana (Anfibio)</option>
                                <option value="2">Lagartija (Reptil)</option>
                                <option value="3" selected>Águila (Ave)</option>
                                <option value="4">Jaguar (Mamífero)</option>
                            </select>
                            <select id="b11-sp2" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="0">Tiburón (Pez cartilaginoso)</option>
                                <option value="1">Rana (Anfibio)</option>
                                <option value="2" selected>Lagartija (Reptil)</option>
                                <option value="3">Águila (Ave)</option>
                                <option value="4">Jaguar (Mamífero)</option>
                            </select>
                            <div id="b11-res" style="font-size:0.83rem; background:rgba(0,0,0,0.45); padding:12px; border-radius:10px; border:1px solid rgba(56,189,248,0.3);"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <div id="b11-svg" style="background:#060c14; border-radius:12px; padding:10px;"></div>
                        </div>
                    </div>
                </div>
                <div id="b11-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO FILOGENÉTICO (MATRICES Y ADN)</strong>
                        <span id="b11-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b11-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #38bdf8; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b11-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b11-rfb" class="ps-feedback-box"></div>
                    <button id="b11-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nueva Matriz</button>
                </div>
            `;

            const SPS = [
                { n: 'Tiburón', x: 110, rasgos: ['Columna vertebral'] },
                { n: 'Rana', x: 210, rasgos: ['Columna vertebral', '4 Patas (Tetrápodo)'] },
                { n: 'Lagartija', x: 310, rasgos: ['Columna vertebral', '4 Patas (Tetrápodo)', 'Huevo amniota'] },
                { n: 'Águila', x: 410, rasgos: ['Columna vertebral', '4 Patas (Tetrápodo)', 'Huevo amniota', 'Plumas / Endotermia'] },
                { n: 'Jaguar', x: 510, rasgos: ['Columna vertebral', '4 Patas (Tetrápodo)', 'Huevo amniota', 'Pelo / Glándulas mamarias'] }
            ];
            const NODOS = [
                { x: 110, y: 165, lbl: 'Nodo 1: Vertebrados' },
                { x: 210, y: 138, lbl: 'Nodo 2: Tetrápodos' },
                { x: 310, y: 111, lbl: 'Nodo 3: Amniotas' },
                { x: 410, y: 84, lbl: 'Nodo 4: Amniotas derivados' }
            ];

            function renderLibre() {
                const i1 = Number(document.getElementById('b11-sp1').value);
                const i2 = Number(document.getElementById('b11-sp2').value);
                const lo = Math.min(i1, i2);
                const nodoIdx = Math.min(lo, 3);
                const nodo = NODOS[nodoIdx];
                const comunes = SPS[i1].rasgos.filter(r => SPS[i2].rasgos.includes(r));

                document.getElementById('b11-res').innerHTML = `
                    <strong>Ancestro común más reciente:</strong><br><span style="color:#f59e0b; font-weight:800;">${nodo.lbl}</span><br><br>
                    <strong>Caracteres derivados compartidos:</strong><br>• ${comunes.join('<br>• ')}
                `;

                document.getElementById('b11-svg').innerHTML = `
                    <svg viewBox="0 0 580 205" style="width:100%; max-height:215px; display:block; margin:auto;">
                        <line x1="60" y1="180" x2="510" y2="55" stroke="#2ecc71" stroke-width="3.5"/>
                        ${SPS.map((s, idx) => {
                            const sel = idx === i1 || idx === i2;
                            const yBase = 165 - idx * 27;
                            return `<line x1="${s.x}" y1="${yBase}" x2="${s.x}" y2="42" stroke="${sel ? '#00f2fe' : '#64748b'}" stroke-width="${sel ? 3.5 : 2}"/>
                                    <text x="${s.x}" y="30" text-anchor="middle" fill="${sel ? '#00f2fe' : '#e2e8f0'}" font-size="11.5" font-weight="${sel ? 800 : 600}">${s.n}</text>`;
                        }).join('')}
                        ${NODOS.map((nd, idx) => `<circle cx="${nd.x}" cy="${nd.y}" r="${idx === nodoIdx ? 9 : 5}" fill="${idx === nodoIdx ? '#f59e0b' : '#2ecc71'}" stroke="#fff" stroke-width="${idx === nodoIdx ? 2 : 0}"/>`).join('')}
                        <text x="290" y="196" text-anchor="middle" fill="#fde68a" font-size="11">Nodo resaltado en ámbar = Ancestro común más reciente entre ${SPS[i1].n} y ${SPS[i2].n}</text>
                    </svg>
                `;
            }

            const retos = [
                { q: 'Secuencias de ADN: Especie X = ATG-CCG-TTA | Especie Y = ATG-CCG-TTT | Especie Z = ACC-GGG-AAA. ¿Qué par está más emparentado?', ok: 'XY', opts: ['X y Y (1 diferencia)', 'X y Z', 'Y y Z'], exp: 'X y Y difieren en solo 1 base → ancestro común más reciente.' },
                { q: 'Matriz: Pez (columna), Anfibio (columna+patas), Reptil (columna+patas+amniota), Mamífero (columna+patas+amniota+pelo). ¿Con quién está más emparentado el Mamífero?', ok: 'Rep', opts: ['Reptil (comparte 3 rasgos derivados)', 'Pez (comparte 1 rasgo)', 'Anfibio (comparte 2 rasgos)'], exp: 'Mamíferos y reptiles comparten el huevo amniota (ancestro amniota más reciente).' },
                { q: 'Una ballena y un tiburón tienen cuerpo hidrodinámico y aletas, pero la ballena tiene pulmones, pelo embrionario y leche. ¿Con quién está más emparentada la ballena?', ok: 'Hip', opts: ['Hipopótamo / Vaca (mamíferos)', 'Tiburón (pez cartilaginoso)', 'Atún (pez óseo)'], exp: 'La forma hidrodinámica es convergencia (analogía); las homologías de mamífero confirman su parentesco con ungulados.' }
            ];
            let aciertos = 0, rAct = null;
            function nuevoReto() {
                rAct = retos[Math.floor(Math.random() * retos.length)];
                document.getElementById('b11-rq').textContent = rAct.q;
                document.getElementById('b11-rfb').className = 'ps-feedback-box';
                const box = document.getElementById('b11-ropts');
                box.innerHTML = rAct.opts.map(o => `<button class="ps-phase-btn" data-o="${o}">${o}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.o.startsWith(rAct.ok);
                        if (ok) aciertos++;
                        document.getElementById('b11-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b11-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : '✘ Incorrecto.'}</strong> ${rAct.exp}`;
                    };
                });
            }

            document.getElementById('b11-sp1').onchange = renderLibre;
            document.getElementById('b11-sp2').onchange = renderLibre;
            document.getElementById('b11-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b11-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b11-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'La clasificación moderna agrupa a todos los seres vivos en 3 grandes Dominios.', enunciado: '¿Cuáles son los 3 Dominios de la vida?', opciones: ['Bacteria, Archaea y Eukarya.', 'Animal, Vegetal y Mineral.', 'Virus, Hongos y Plantas.', 'Procariota, Animal y Hongo.'], correcta: 'A', explicacion: 'Carl Woese propuso los 3 dominios basados en ARN ribosómico.' },
        { nivel: 2, competencia: 'uso', contexto: 'El nombre científico del perro es <em>Canis lupus</em> y el del coyote es <em>Canis latrans</em>.', enunciado: '¿Qué indica que compartan el término <em>Canis</em>?', opciones: ['Que pertenecen al mismo Género y tienen un ancestro común cercano.', 'Que son exactamente la misma especie.', 'Que pertenecen a reinos distintos.', 'Que no tienen parentesco.'], correcta: 'A', explicacion: 'Mismo género implica estrecho parentesco evolutivo.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'Observa la siguiente matriz de presencia (1) y ausencia (0) de caracteres en 4 plantas:', visualHtml: `<table class="ps-table"><thead><tr><th>Planta</th><th>Vasos</th><th>Semillas</th><th>Flores</th></tr></thead><tbody><tr><td>Musgo</td><td>0</td><td>0</td><td>0</td></tr><tr><td>Helecho</td><td>1</td><td>0</td><td>0</td></tr><tr><td>Pino</td><td>1</td><td>1</td><td>0</td></tr><tr><td>Rosa</td><td>1</td><td>1</td><td>1</td></tr></tbody></table>`, enunciado: '¿Cuál planta actúa como grupo externo (más basal) en el cladograma?', opciones: ['El Musgo, pues carece de los 3 caracteres derivados.', 'La Rosa.', 'El Pino.', 'El Helecho.'], correcta: 'A', explicacion: 'El grupo externo carece de las innovaciones evolutivas del clado.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'Durante siglos los hongos se clasificaron dentro del Reino Plantae porque no se desplazan y crecen en el suelo.', enunciado: '¿Por qué la taxonomía moderna los separa en su propio Reino Fungi?', opciones: ['Porque son heterótrofos por absorción, carecen de clorofila y tienen pared celular de quitina (no celulosa).', 'Porque son procariotas.', 'Porque hacen fotosíntesis nocturna.', 'Porque no tienen ADN.'], correcta: 'A', explicacion: 'Fungi es evolutivamente más cercano a los animales que a las plantas.' },
        { nivel: 5, competencia: 'indagacion', contexto: 'Se comparan las diferencias en aminoácidos de la proteína citocromo c respecto al ser humano:', visualHtml: `<table class="ps-table"><thead><tr><th>Especie</th><th>Chimpancé</th><th>Perro</th><th>Atún</th><th>Levadura</th></tr></thead><tbody><tr><td>Diferencias</td><td>0</td><td>11</td><td>21</td><td>44</td></tr></tbody></table>`, enunciado: '¿Qué especie comparte el ancestro común más antiguo (más lejano) con el humano?', opciones: ['La Levadura (44 diferencias acumuladas).', 'El Chimpancé.', 'El Perro.', 'El Atún.'], correcta: 'A', explicacion: 'Mayor número de diferencias moleculares indica mayor tiempo desde la divergencia.' },
        { nivel: 6, competencia: 'explicacion', contexto: 'Un grupo monofilético (clado) incluye a un ancestro común y a TODOS sus descendientes.', enunciado: '¿Por qué "Reptiles" sin incluir a las Aves es un grupo parafilético (incompleto)?', opciones: ['Porque las aves descienden del mismo ancestro que cocodrilos y dinosaurios, por lo que excluirlas deja fuera una rama descendiente.', 'Porque las aves son mamíferos.', 'Porque los cocodrilos son anfibios.', 'Porque los reptiles no tienen ancestro común.'], correcta: 'A', explicacion: 'Las aves son evolutivamente dinosaurios terópodos emplumados.' },
        { nivel: 7, competencia: 'uso', contexto: '¿Cuál secuencia ordena las categorías taxonómicas de la MÁS amplia (general) a la MÁS específica?', enunciado: 'Selecciona el orden jerárquico correcto:', opciones: ['Reino → Filo → Clase → Orden → Familia → Género → Especie.', 'Especie → Género → Familia → Reino.', 'Clase → Reino → Orden → Especie.', 'Filo → Reino → Género → Clase.'], correcta: 'A', explicacion: 'Cada categoría engloba a la siguiente hasta llegar a especie.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Si giras las dos ramas hermanas de un nodo en un cladograma (cambiando el orden izquierda-derecha de A y B), ¿cambia el parentesco evolutivo que representa el árbol?', enunciado: 'Evalúa esta regla de lectura filogenética:', opciones: ['No cambia en absoluto, porque el parentesco depende únicamente de la conectividad de los nodos, no del orden en que se dibujen las puntas.', 'Sí, A pasa a ser ancestro de B.', 'Sí, se destruye el árbol.', 'Solo si son bacterias.'], correcta: 'A', explicacion: 'Los nodos actúan como bisagras rotables sin alterar las relaciones filogenéticas.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Las bacterias y las arqueas son ambas procariotas sin núcleo, pero están separadas en dos Dominios distintos.', enunciado: '¿Qué evidencia motivó separar Archaea de Bacteria?', opciones: ['Sus secuencias de ARN ribosómico y composición de membrana/pared son profundamente distintas; de hecho, Archaea está más emparentada con Eukarya.', 'Las arqueas tienen cloroplastos.', 'Las bacterias son animales.', 'Las arqueas no tienen ribosomas.'], correcta: 'A', explicacion: 'El análisis molecular de ARNr 16S reveló la profunda divergencia entre Bacteria y Archaea.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Dos especies de aves casi idénticas en plumaje resultan tener 14% de diferencia en su ADN mitocondrial y no se cruzan en la naturaleza.', enunciado: '¿Cómo clasifica la sistemática moderna a estas dos poblaciones?', opciones: ['Como dos especies distintas (especies crípticas), priorizando el aislamiento reproductivo y la divergencia genética sobre el parecido externo.', 'Como la misma especie por su color.', 'Como hongos.', 'Como clones.'], correcta: 'A', explicacion: 'Las especies crípticas lucen similares pero son genéticamente y reproductivamente independientes.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El sistema binomial de nomenclatura científica (Género + epíteto específico) fue establecido por:', enunciado: 'Selecciona el científico:', opciones: ['Carl von Linneo.', 'Charles Darwin.', 'Gregor Mendel.', 'Louis Pasteur.'], correcta: 'A', explicacion: 'Linneo sistematizó la taxonomía binomial.' },
        { nivel: 2, competencia: 'uso', contexto: 'El gato doméstico (<em>Felis catus</em>) y el jaguar (<em>Panthera onca</em>) pertenecen ambos a la Familia Felidae.', enunciado: '¿Qué otras categorías taxonómicas comparten necesariamente?', opciones: ['Orden (Carnivora), Clase (Mammalia), Filo (Chordata), Reino (Animalia) y Dominio (Eukarya).', 'El mismo Género.', 'La misma Especie.', 'Ninguna otra.'], correcta: 'A', explicacion: 'Si comparten Familia, comparten todas las categorías superiores a Familia.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Un estudiante clasifica a murciélagos y aves en el mismo grupo "Voladores" por tener alas.', enunciado: '¿Por qué esa clasificación NO refleja la historia evolutiva real?', opciones: ['Porque el vuelo evolucionó independientemente (analogía); los murciélagos son mamíferos más emparentados con ratones que con aves.', 'Porque los murciélagos son aves nocturnas.', 'Porque las aves tienen pelo.', 'Porque el vuelo no existe en mamíferos.'], correcta: 'A', explicacion: 'La cladística agrupa por homologías heredadas de ancestro común, no por analogías.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Un cladograma muestra: (A, (B, (C, D))).', enunciado: '¿Cuál afirmación es VERDADERA sobre este árbol?', opciones: ['C y D son especies hermanas que comparten el ancestro común más reciente.', 'A y D son las más cercanas.', 'B es más cercana a A que a C.', 'Todas divergieron al mismo tiempo.'], correcta: 'A', explicacion: 'El paréntesis más interno (C, D) indica el nodo más reciente.' },
        { nivel: 5, competencia: 'indagacion', contexto: 'Se analiza una matriz de 3 caracteres en 4 animales:', visualHtml: `<table class="ps-table"><thead><tr><th>Animal</th><th>Pelo</th><th>Leche</th><th>Placenta</th></tr></thead><tbody><tr><td>Lagarto</td><td>0</td><td>0</td><td>0</td></tr><tr><td>Ornitorrinco</td><td>1</td><td>1</td><td>0</td></tr><tr><td>Canguro</td><td>1</td><td>1</td><td>0</td></tr><tr><td>Humano</td><td>1</td><td>1</td><td>1</td></tr></tbody></table>`, enunciado: '¿Qué carácter derivado reúne a Ornitorrinco, Canguro y Humano excluyendo al Lagarto?', opciones: ['Presencia de pelo y producción de leche (rasgos propios de Mamíferos).', 'Presencia de placenta.', 'Ausencia de columna.', 'Plumas.'], correcta: 'A', explicacion: 'Pelo y glándulas mamarias son sinapomorfías de toda la Clase Mammalia.' },
        { nivel: 6, competencia: 'explicacion', contexto: 'Los virus no suelen incluirse dentro de los 3 Dominios de la vida (Bacteria, Archaea, Eukarya).', enunciado: '¿Cuál es la razón biológica principal?', opciones: ['Porque son acelulares, carecen de ribosomas y metabolismo propio, y dependen obligatoriamente de una célula huésped para replicarse.', 'Porque no contienen material genético.', 'Porque son demasiado grandes.', 'Porque pertenecen al Reino Fungi.'], correcta: 'A', explicacion: 'Al no tener células ni ribosomas, quedan fuera del árbol celular de la vida.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Al comparar secuencias de un gen en 3 plantas: P1 y P2 tienen 99% similitud; P1 y P3 tienen 91%; P2 y P3 tienen 90%.', enunciado: '¿Cómo se agrupan correctamente en un cladograma?', opciones: ['P1 y P2 forman un clado hermano, y P3 se ramifica antes como pariente más lejano.', 'P1 y P3 son hermanas.', 'P2 y P3 son hermanas.', 'No tienen ancestro común.'], correcta: 'A', explicacion: '99% de identidad sitúa a P1 y P2 como ramas hermanas.' },
        { nivel: 8, competencia: 'uso', contexto: 'En una clave dicotómica para identificar artrópodos: 1a) 6 patas → Insecto; 1b) 8 patas → Arácnido.', enunciado: 'Si encuentras un organismo con 8 patas y sin antenas, ¿cómo se clasifica?', opciones: ['Arácnido.', 'Insecto.', 'Vertebrado.', 'Anélido.'], correcta: 'A', explicacion: 'Las claves dicotómicas guían la identificación paso a paso por rasgos excluyentes.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Los fósiles de dinosaurios con plumas descubiertos en China transformaron la clasificación evolutiva.', enunciado: '¿Qué hipótesis filogenética confirmaron estos fósiles?', opciones: ['Que las plumas surgieron antes del vuelo (aislamiento/exhibición) y que las aves evolucionaron directamente de dinosaurios terópodos.', 'Que las aves evolucionaron de mamíferos.', 'Que los dinosaurios eran anfibios.', 'Que las plumas son exclusivas de peces.'], correcta: 'A', explicacion: 'Las plumas son una homología compartida entre terópodos y aves.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Al reconstruir un cladograma, los biólogos aplican el principio de "máxima parsimonia".', enunciado: '¿Qué significa elegir el árbol más parsimonioso?', opciones: ['Elegir la hipótesis evolutiva que explica los datos con el menor número de cambios evolutivos (evitando suponer que un rasgo complejo apareció y desapareció muchas veces al azar).', 'Elegir el árbol con más ramas posibles.', 'Ignorar los datos de ADN.', 'Ordenar las especies alfabéticamente.'], correcta: 'A', explicacion: 'Parsimonia = explicación evolutiva más simple consistente con las homologías observadas.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 11, { fase1, fase2, fase3, fase4 });
})();

