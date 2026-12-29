/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 09:
   GENÉTICA MOLECULAR: ADN, ARN, PROTEÍNAS Y MUTACIONES
   - Simulador Bio-Cyber-Lab: "RibosomaX: Traductor y Mutador de ADN"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const CODONES = {
        AUG: 'Met', UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu', CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu',
        AUU: 'Ile', AUC: 'Ile', AUA: 'Ile', GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val',
        UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser', AGU: 'Ser', AGC: 'Ser',
        CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro', ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
        GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala', UAU: 'Tyr', UAC: 'Tyr',
        CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln', AAU: 'Asn', AAC: 'Asn',
        AAA: 'Lys', AAG: 'Lys', GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu',
        UGU: 'Cys', UGC: 'Cys', UGG: 'Trp', CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg', AGA: 'Arg', AGG: 'Arg',
        GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly', UAA: 'STOP', UAG: 'STOP', UGA: 'STOP'
    };

    const fase1 = {
        mapaSubtemas: ['ADN vs. ARN', 'Replicación, Transcripción y Traducción', 'Lectura del Código Genético (Codones)', 'Mutaciones Puntuales (Silenciosa, Sentido Erróneo, Sin Sentido)', 'Corrimiento del Marco de Lectura'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-dna"></i> 1. Dogma Central y Mutaciones</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-arrow-right-arrow-left" style="color:#38bdf8;"></i> ADN → ARNm → Proteína</h4>
                    <p><strong>Transcripción (núcleo):</strong> A→U, T→A, C→G, G→C.<br><strong>Traducción (ribosoma):</strong> cada 3 bases (<strong>codón</strong>) codifican 1 aminoácido. <strong>AUG</strong> = inicio (Met); <strong>UAA/UAG/UGA</strong> = STOP.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-radiation" style="color:#f59e0b;"></i> Tipos de Mutaciones</h4>
                    <p><strong>Silenciosa:</strong> mismo aminoácido.<br><strong>Sentido erróneo:</strong> cambia 1 aminoácido (anemia falciforme).<br><strong>Sin sentido:</strong> codón STOP prematuro.<br><strong>Frameshift:</strong> inserción/deleción que desfasa toda la lectura.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Transcribir y traducir 3\'-TAC CTT GGA ATT-5\'', contenidoHtml: '<p>ARNm: <code>5\'-AUG GAA CCU UAA-3\'</code> → Proteína: <strong>Met − Glu − Pro − STOP</strong>.</p>' },
            { titulo: 'Efecto de una mutación puntual sobre GAA', contenidoHtml: '<p>GAA (Glu) → GAG (Glu) = <strong>silenciosa</strong>. GAA → GUA (Val) = <strong>sentido erróneo</strong>. GAA → UAA (STOP) = <strong>sin sentido</strong>.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'Una hebra molde de ADN tiene la secuencia 3\'-TAC-GGA-ATT-5\'.', enunciado: '¿Cuál es el ARNm transcrito?', opciones: ['5\'-AUG-CCU-UAA-3\'.', '5\'-ATG-CCT-TAA-3\'.', '5\'-UAC-GGA-AUU-3\'.', '5\'-GUA-UCC-AAU-3\'.'], correcta: 'A', explicacion: 'T→A, A→U, C→G, G→C.', distractores: { B: 'El ARN no lleva Timina.', C: 'No halló la complementaria.', D: 'Invirtió bases.' } },
            { nivel: 5, competencia: 'explicacion', contexto: 'Una sustitución cambia el codón CCU por CCC, ambos codificando Prolina.', enunciado: '¿Qué impacto tendrá esta mutación en la proteína?', opciones: ['Ninguno (mutación silenciosa), gracias a la redundancia del código genético.', 'Trunca la proteína.', 'Desfasa todos los codones siguientes.', 'Impide la transcripción.'], correcta: 'A', explicacion: 'Al mantenerse Prolina, la estructura proteica no cambia.', distractores: { B: 'No genera STOP.', C: 'No hubo inserción ni deleción.', D: 'Se transcribe normalmente.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Al borrar UNA sola base al principio del gen, todos los aminoácidos posteriores cambian por completo.', enunciado: '¿Cómo se llama este fenómeno molecular?', opciones: ['Corrimiento del marco de lectura (frameshift).', 'Mutación silenciosa.', 'Replicación semiconservativa.', 'Meiosis.'], correcta: 'A', explicacion: 'Eliminar 1 base desplaza la agrupación de tripletes en adelante.', distractores: { B: 'Altera drásticamente la proteína.', C: 'Es copia normal del ADN.', D: 'Es división celular.' } }
        ]
    };

    const fase2 = {
        titulo: 'RibosomaX: Editor, Traductor y Mutador de ADN en Vivo',
        descripcion: 'Haz clic en cualquier base de la cadena molde de ADN (A, T, C, G) para mutarla en tiempo real, observa la transcripción a ARNm, la proteína traducida y la clasificación automática de la mutación.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b9-libre" style="background:rgba(11,15,25,0.92); border:1px solid rgba(56,189,248,0.3); border-radius:14px; padding:18px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
                        <span style="font-size:0.86rem; color:#38bdf8; font-weight:800;"><i class="fa-solid fa-dna"></i> HAZ CLIC EN CUALQUIER BASE DEL ADN MOLDE (3'→5') PARA MUTARLA:</span>
                        <button id="b9-reset" class="ps-btn-print"><i class="fa-solid fa-rotate-left"></i> Restaurar Secuencia Original</button>
                    </div>
                    <div id="b9-dna-row" style="display:flex; gap:6px; flex-wrap:wrap; justify-content:center; margin-bottom:16px;"></div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:12px; margin-bottom:14px;">
                        <div style="background:rgba(46,204,113,0.08); border:1px solid #2ecc71; border-radius:10px; padding:12px;">
                            <div style="font-size:0.75rem; color:#4ade80; font-weight:800;">ARNm TRANSCRITO (5'→3')</div>
                            <div id="b9-mrna" style="font-family:'Fira Code',monospace; font-size:1.05rem; margin-top:4px; color:#fff;"></div>
                        </div>
                        <div style="background:rgba(245,158,11,0.08); border:1px solid #f59e0b; border-radius:10px; padding:12px;">
                            <div style="font-size:0.75rem; color:#fde68a; font-weight:800;">PROTEÍNA TRADUCIDA (RIBOSOMA)</div>
                            <div id="b9-prot" style="font-family:'Fira Code',monospace; font-size:1.05rem; margin-top:4px; color:#fff;"></div>
                        </div>
                    </div>
                    <div id="b9-diag" class="ps-feedback-box show ok"></div>
                </div>
                <div id="b9-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO INFINITO DE CÓDIGO GENÉTICO</strong>
                        <span id="b9-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b9-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #38bdf8; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b9-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b9-rfb" class="ps-feedback-box"></div>
                    <button id="b9-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Reto Molecular</button>
                </div>
            `;

            const ORIG = ['T', 'A', 'C', 'C', 'T', 'T', 'G', 'G', 'A', 'C', 'C', 'A', 'A', 'T', 'T'];
            let seq = [...ORIG];
            const comp = { A: 'U', T: 'A', C: 'G', G: 'C' };
            const nextB = { A: 'T', T: 'C', C: 'G', G: 'A' };
            const colB = { A: '#2ecc71', T: '#ef4444', C: '#38bdf8', G: '#f59e0b' };

            function traducir(arr) {
                const mrna = arr.map(b => comp[b]).join('');
                const cods = [];
                const aas = [];
                for (let i = 0; i + 2 < mrna.length; i += 3) {
                    const c = mrna.slice(i, i + 3);
                    cods.push(c);
                    const aa = CODONES[c] || '?';
                    aas.push(aa);
                    if (aa === 'STOP') break;
                }
                return { cods, aas };
            }

            const origRes = traducir(ORIG);

            function renderLibre() {
                const row = document.getElementById('b9-dna-row');
                row.innerHTML = seq.map((b, i) => {
                    const sep = (i > 0 && i % 3 === 0) ? '<span style="width:10px;"></span>' : '';
                    const mut = b !== ORIG[i];
                    return `${sep}<button data-i="${i}" style="width:38px; height:42px; border-radius:8px; font-family:'Fira Code',monospace; font-weight:800; font-size:1rem; cursor:pointer; background:${mut ? 'rgba(239,68,68,0.25)' : 'rgba(255,255,255,0.06)'}; color:${colB[b]}; border:2px solid ${mut ? '#ef4444' : colB[b]};">${b}</button>`;
                }).join('');
                row.querySelectorAll('button').forEach(btn => {
                    btn.onclick = () => {
                        const i = Number(btn.dataset.i);
                        seq[i] = nextB[seq[i]];
                        renderLibre();
                    };
                });

                const cur = traducir(seq);
                document.getElementById('b9-mrna').textContent = cur.cods.join(' - ');
                document.getElementById('b9-prot').textContent = cur.aas.join(' − ');

                const diag = document.getElementById('b9-diag');
                const cambioBase = seq.some((b, i) => b !== ORIG[i]);
                if (!cambioBase) {
                    diag.className = 'ps-feedback-box show ok';
                    diag.innerHTML = '<strong>Secuencia original intacta:</strong> Met − Glu − Pro − Gly − STOP.';
                } else if (cur.aas.join('-') === origRes.aas.join('-')) {
                    diag.className = 'ps-feedback-box show ok';
                    diag.innerHTML = '<strong>✔ MUTACIÓN SILENCIOSA:</strong> Cambiaste el ADN/ARNm, pero la proteína resultante es exactamente idéntica.';
                } else if (cur.aas.length < origRes.aas.length && cur.aas[cur.aas.length - 1] === 'STOP') {
                    diag.className = 'ps-feedback-box show err';
                    diag.innerHTML = '<strong>⚠ MUTACIÓN SIN SENTIDO (Nonsense):</strong> Se generó un codón STOP prematuro que trunca la proteína.';
                } else {
                    diag.className = 'ps-feedback-box show err';
                    diag.innerHTML = '<strong>⚠ MUTACIÓN DE SENTIDO ERRÓNEO (Missense):</strong> Cambió al menos un aminoácido en la proteína resultante.';
                }
            }

            const retos = [
                { q: 'Si el codón de ARNm GAA (Glu) muta a GAG (Glu), ¿qué tipo de mutación ocurrió?', ok: 'sil', exp: 'Mismo aminoácido → mutación silenciosa.' },
                { q: 'Si el codón de ARNm GAA (Glu) muta a UAA (STOP), ¿qué tipo de mutación ocurrió?', ok: 'sin', exp: 'Un codón de parada prematuro trunca la proteína → mutación sin sentido.' },
                { q: 'Si el codón de ARNm GAA (Glu) muta a GUA (Val) como en la anemia falciforme, ¿qué mutación ocurrió?', ok: 'err', exp: 'Sustituye un aminoácido por otro → mutación de sentido erróneo.' },
                { q: 'Si se inserta 1 nucleótido C al inicio de un gen desfasando todos los tripletes posteriores, ¿qué ocurrió?', ok: 'mar', exp: 'Desplazar la lectura de tripletes es corrimiento del marco (frameshift).' }
            ];
            let aciertos = 0, rAct = null;
            function nuevoReto() {
                rAct = retos[Math.floor(Math.random() * retos.length)];
                document.getElementById('b9-rq').textContent = rAct.q;
                document.getElementById('b9-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: 'sil', t: 'Silenciosa' },
                    { k: 'err', t: 'Sentido erróneo' },
                    { k: 'sin', t: 'Sin sentido (STOP)' },
                    { k: 'mar', t: 'Corrimiento de marco' }
                ];
                const box = document.getElementById('b9-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === rAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b9-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b9-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : '✘ Incorrecto.'}</strong> ${rAct.exp}`;
                    };
                });
            }

            document.getElementById('b9-reset').onclick = () => { seq = [...ORIG]; renderLibre(); };
            document.getElementById('b9-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b9-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b9-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Al comparar una molécula de ADN con una de ARN mensajero:', enunciado: '¿Qué base nitrogenada es exclusiva del ARN?', opciones: ['Uracilo (U).', 'Adenina (A).', 'Citosina (C).', 'Guanina (G).'], correcta: 'A', explicacion: 'El ARN usa Uracilo en lugar de Timina.' },
        { nivel: 2, competencia: 'uso', contexto: 'En las células eucariotas, el ADN nunca abandona el núcleo, pero las proteínas se ensamblan en los ribosomas del citoplasma.', enunciado: '¿Qué molécula lleva el mensaje genético del núcleo al ribosoma?', opciones: ['El ARN mensajero (ARNm).', 'La insulina.', 'La celulosa.', 'El glucógeno.'], correcta: 'A', explicacion: 'El ARNm transcrito sale por los poros nucleares hacia los ribosomas.' },
        { nivel: 3, competencia: 'uso', contexto: 'Dada la secuencia molde de ADN 3\'-TAC-AAA-GGA-ATT-5\' (AUG=Met, UUU=Phe, CCU=Pro, UAA=STOP):', enunciado: '¿Cuál es la secuencia de aminoácidos resultante?', opciones: ['Met − Phe − Pro (STOP).', 'Met − Pro − Phe.', 'Phe − Met − Pro.', 'Met − Lys − Gly.'], correcta: 'A', explicacion: 'ARNm = AUG-UUU-CCU-UAA → Met-Phe-Pro-STOP.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'El ARN de transferencia (ARNt) posee un anticodón en un extremo y un aminoácido específico en el otro.', enunciado: '¿Cuál es su función durante la traducción?', opciones: ['Leer los codones del ARNm por complementariedad y entregar el aminoácido exacto al ribosoma.', 'Replicar el ADN nuclear.', 'Romper la membrana celular.', 'Destruir las mitocondrias.'], correcta: 'A', explicacion: 'El ARNt actúa como adaptador entre el lenguaje de nucleótidos y el de aminoácidos.' },
        { nivel: 5, competencia: 'indagacion', contexto: 'Según la regla de Chargaff en ADN bicatenario, si una muestra tiene 22% de Adenina (A):', visualHtml: `<table class="ps-table"><thead><tr><th>Base</th><th>A</th><th>T</th><th>C</th><th>G</th></tr></thead><tbody><tr><td>%</td><td>22%</td><td>?</td><td>?</td><td>?</td></tr></tbody></table>`, enunciado: '¿Qué porcentaje corresponde a Guanina (G)?', opciones: ['28% (A=T=22%, suman 44%; queda 56% repartido en C=28% y G=28%).', '22%.', '56%.', '78%.'], correcta: 'A', explicacion: '(100 − 44) ÷ 2 = 28% de G y 28% de C.' },
        { nivel: 6, competencia: 'explicacion', contexto: 'La replicación del ADN se denomina "semiconservativa".', enunciado: '¿Qué significa exactamente esto?', opciones: ['Cada nueva doble hélice hija conserva una hebra original antigua y una hebra recién sintetizada.', 'Se destruye toda la molécula original.', 'Solo se copia la mitad de los cromosomas.', 'Las células hijas reciben ARN en vez de ADN.'], correcta: 'A', explicacion: 'Cada hebra parental sirve de molde para sintetizar su complementaria.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Se comparan dos mutaciones sobre el mismo gen:', visualHtml: `<table class="ps-table"><thead><tr><th>Mutación</th><th>Cambio en ARNm</th><th>Efecto</th></tr></thead><tbody><tr><td>X</td><td>Cambia codón 4 de UGG a UGA</td><td>STOP prematuro</td></tr><tr><td>Y</td><td>Cambia codón 4 de GGU a GGC</td><td>Ambos son Gly</td></tr></tbody></table>`, enunciado: '¿Cuál mutación provocará una proteína NO funcional?', opciones: ['La Mutación X (sin sentido), porque detiene la síntesis en el 4° aminoácido.', 'La Mutación Y.', 'Ambas por igual.', 'Ninguna.'], correcta: 'A', explicacion: 'X trunca la proteína; Y es silenciosa.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Una toxina de un hongo (alfa-amanitina) bloquea la enzima ARN polimerasa II en el núcleo.', enunciado: '¿Qué proceso se detiene directamente?', opciones: ['La transcripción de ADN a ARNm.', 'La ósmosis.', 'La fotosíntesis lumínica.', 'La división bacteriana.'], correcta: 'A', explicacion: 'La ARN polimerasa sintetiza ARNm a partir del ADN.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un gen tiene exactamente 300 nucleótidos en su región codificante de ARNm (incluyendo inicio AUG y codón STOP final).', enunciado: '¿Cuántos aminoácidos tendrá la proteína madura sintetizada (el codón STOP no añade aminoácido)?', opciones: ['99 aminoácidos (300 ÷ 3 = 100 codones menos 1 codón STOP).', '300 aminoácidos.', '100 aminoácidos.', '900 aminoácidos.'], correcta: 'A', explicacion: 'Cada aminoácido requiere 3 bases; el último triplete es STOP.' },
        { nivel: 10, competencia: 'explicacion', contexto: 'Todas las células de tu cuerpo (neurona, piel, hígado) tienen exactamente el mismo ADN, pero lucen y funcionan muy diferente.', enunciado: '¿Cómo se explica esta especialización celular?', opciones: ['Por regulación de la expresión génica: cada tipo celular activa (transcribe) un conjunto específico de genes y silencia otros.', 'Porque la neurona solo tiene genes de cerebro y no de piel.', 'Porque cada órgano tiene un código genético diferente.', 'Porque el ADN cambia cada día.'], correcta: 'A', explicacion: 'La diferenciación celular se debe a la expresión diferencial del mismo genoma.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El azúcar de 5 carbonos presente en los nucleótidos del ADN es:', enunciado: 'Selecciona la respuesta correcta:', opciones: ['Desoxirribosa.', 'Ribosa.', 'Glucosa.', 'Sacarosa.'], correcta: 'A', explicacion: 'ADN = Ácido Desoxirribonucleico.' },
        { nivel: 2, competencia: 'uso', contexto: 'El codón AUG en el ARNm indica el comienzo de la lectura en el ribosoma.', enunciado: '¿Qué aminoácido codifica AUG?', opciones: ['Metionina (Met).', 'STOP.', 'Prolina.', 'Valina.'], correcta: 'A', explicacion: 'AUG es el codón de inicio universal (Met).' },
        { nivel: 3, competencia: 'indagacion', contexto: 'Si una hebra de ADN es 5\'-ATG-CCG-3\', ¿cuál es su hebra complementaria de ADN?', enunciado: 'Aplica emparejamiento A–T y C–G:', opciones: ['3\'-TAC-GGC-5\'.', '3\'-UAC-GGC-5\'.', '3\'-ATG-CCG-5\'.', '3\'-GCA-TTA-5\'.'], correcta: 'A', explicacion: 'En ADN A empareja con T y C con G.' },
        { nivel: 4, competencia: 'explicacion', contexto: 'La anemia falciforme se produce al cambiar una sola base en el gen de la beta-globina (Ácido Glutámico → Valina).', enunciado: '¿Qué tipo de mutación puntual causa esta enfermedad?', opciones: ['Mutación de sentido erróneo (missense).', 'Mutación silenciosa.', 'Mutación sin sentido.', 'Duplicación cromosómica.'], correcta: 'A', explicacion: 'Sustituir 1 aminoácido por otro es sentido erróneo.' },
        { nivel: 5, competencia: 'indagacion', contexto: 'En una muestra de ácido nucleico viral se mide: A=25%, U=25%, C=25%, G=25%.', visualHtml: `<table class="ps-table"><thead><tr><th>Base</th><th>A</th><th>U</th><th>C</th><th>G</th></tr></thead><tbody><tr><td>%</td><td>25%</td><td>25%</td><td>25%</td><td>25%</td></tr></tbody></table>`, enunciado: '¿Qué tipo de molécula es este genoma viral?', opciones: ['ARN de doble cadena (tiene Uracilo y cumple A=U, C=G).', 'ADN de doble cadena.', 'Proteína.', 'Lípido.'], correcta: 'A', explicacion: 'Uracilo indica ARN y las igualdades A=U, C=G sugieren doble cadena.' },
        { nivel: 6, competencia: 'explicacion', contexto: '¿Por qué insertar 3 nucleótidos contiguos en un gen suele ser menos catastrófico que insertar 2 nucleótidos?', opciones: ['Porque 3 nucleótidos añaden 1 aminoácido sin desfasar el marco de lectura del resto de la proteína, mientras 2 nucleótidos corren todo el marco.', 'Porque 3 nucleótidos son siempre silenciosos.', 'Porque 2 nucleótidos no cambian nada.', 'Porque los codones tienen 2 bases.'], correcta: 'A', explicacion: 'Múltiplos de 3 preservan el marco de lectura.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Un experimento inserta el gen de la proteína verde fluorescente (GFP) de una medusa en el ADN de una bacteria, y la bacteria brilla en verde.', enunciado: '¿Qué propiedad del código genético demuestra este resultado?', opciones: ['Que el código genético es universal (los mismos codones se traducen igual en medusas y bacterias).', 'Que las bacterias son medusas.', 'Que el ADN no se traduce en bacterias.', 'Que las medusas son procariotas.'], correcta: 'A', explicacion: 'La universalidad del código permite la biotecnología recombinante.' },
        { nivel: 8, competencia: 'uso', contexto: 'Durante la traducción, si el codón en el ARNm es GGA, ¿cuál debe ser el anticodón complementario en el ARNt?', enunciado: 'Selecciona el anticodón correcto:', opciones: ['CCU.', 'CCT.', 'GGA.', 'AAU.'], correcta: 'A', explicacion: 'En ARN, G empareja con C y A con U → CCU.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'La radiación ultravioleta (UV) induce enlaces anómalos entre timinas vecinas en el ADN de la piel.', enunciado: 'Si fallan las enzimas reparadoras de ADN, ¿qué consecuencia puede aparecer?', opciones: ['Acumulación de mutaciones somáticas que pueden desencadenar cáncer de piel (melanoma).', 'Aumento de fotosíntesis.', 'Herencia directa al 100% de los hijos.', 'Conversión de ADN en almidón.'], correcta: 'A', explicacion: 'Los dímeros de timina sin reparar producen mutaciones somáticas oncogénicas.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Una mutación cambia el codón inicial AUG de un gen por GUG (que en eucariotas no inicia normalmente la traducción).', enunciado: '¿Qué sucederá con la producción de esa proteína?', opciones: ['El ribosoma no reconocerá el sitio de inicio y la proteína no se sintetizará (o se iniciará mucho más adelante perdiendo su función).', 'Se producirá el doble de proteína.', 'Será una mutación silenciosa.', 'Se detendrá la replicación de todos los cromosomas.'], correcta: 'A', explicacion: 'Sin codón de inicio AUG funcional falla el ensamblaje del complejo de traducción.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 9, { fase1, fase2, fase3, fase4 });
})();

