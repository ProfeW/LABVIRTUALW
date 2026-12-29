/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 08:
   GENÉTICA HUMANA, HERENCIA LIGADA AL SEXO Y PEDIGRÍES
   - Simulador Bio-Cyber-Lab: "PedigríScan: Detective Genético"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Cromosomas Sexuales XX / XY', 'Herencia Recesiva Ligada al X', 'Mujeres Portadoras (XᴰXᵈ)', 'Simbología de Pedigríes', 'Deducción de Patrones en 3 Generaciones'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-sitemap"></i> 1. Pedigríes y Herencia Ligada al Sexo</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-venus-mars" style="color:#38bdf8;"></i> Cromosomas XX / XY</h4>
                    <p>El padre determina el sexo (dona X a hijas, Y a hijos). Por ello, un padre <strong>nunca</strong> transmite un gen ligado al cromosoma X a su hijo varón.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#c084fc;">
                    <h4><i class="fa-solid fa-eye" style="color:#c084fc;"></i> Ligado al X Recesivo</h4>
                    <p>Daltonismo y hemofilia afectan mucho más a <strong>hombres (XᵈY)</strong>. Las mujeres <strong>XᴰXᵈ</strong> son portadoras sanas y tienen 50% de probabilidad de pasarlo a cada hijo varón.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-magnifying-glass" style="color:#2ecc71;"></i> Claves para Leer Pedigríes</h4>
                    <p><strong>Cuadrado = hombre; Círculo = mujer; Sombreado = afectado.</strong><br>• Padres sanos con hijo afectado → <strong>Recesivo</strong>.<br>• Afecta a casi todas las generaciones sin saltar → <strong>Dominante</strong>.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Descartar herencia ligada al X en un pedigrí', contenidoHtml: '<p>Si un padre afectado transmite el rasgo a su hijo varón, NO puede ser ligado al X (el padre solo le dio su cromosoma Y). Si dos padres sanos tienen una hija mujer afectada, es <strong>autosómico recesivo</strong>.</p>' },
            { titulo: 'Probabilidad con madre portadora (XᴴXʰ × XᴴY)', contenidoHtml: '<p>25% hija sana (XᴴXᴴ), 25% hija portadora (XᴴXʰ), 25% hijo sano (XᴴY), 25% hijo hemofílico (XʰY).</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'Un hombre daltónico (XᵈY) se casa con una mujer homocigota de visión normal (XᴰXᴰ).', enunciado: '¿Qué ocurrirá con sus hijas mujeres?', opciones: ['El 100% tendrá visión normal pero serán portadoras (XᴰXᵈ).', 'El 100% serán daltónicas.', 'El 0% serán portadoras.', 'Solo el 50% serán portadoras.'], correcta: 'A', explicacion: 'Todas reciben Xᵈ del padre y Xᴰ de la madre → 100% XᴰXᵈ.', distractores: { B: 'Xᴰ domina sobre Xᵈ.', C: 'Todas heredan el Xᵈ paterno.', D: 'El padre solo tiene un Xᵈ para dar a hijas.' } },
            { nivel: 5, competencia: 'indagacion', contexto: 'En un árbol genealógico, dos padres sanos tienen una hija mujer afectada por una enfermedad rara.', enunciado: '¿Qué patrón de herencia confirma este hallazgo?', opciones: ['Autosómico recesivo.', 'Recesivo ligado al X.', 'Ligado al cromosoma Y.', 'Autosómico dominante.'], correcta: 'A', explicacion: 'Para que una mujer tenga un rasgo recesivo ligado al X, su padre tendría que estar afectado; como es sano, es autosómico recesivo.', distractores: { B: 'El padre sano no puede darle X afectado.', C: 'Las mujeres no tienen Y.', D: 'En dominante, al menos un padre estaría afectado.' } },
            { nivel: 8, competencia: 'explicacion', contexto: 'En la familia real europea del siglo XIX, la reina Victoria era portadora sana de hemofilia y varios de sus hijos y nietos varones padecieron la enfermedad, pero ninguna de sus hijas la expresó.', enunciado: '¿Por qué la enfermedad saltaba generaciones a través de las mujeres?', opciones: ['Porque el alelo recesivo en el cromosoma X queda enmascarado en mujeres heterocigotas (portadoras), pero se expresa inmediatamente en varones hemicigotos (XY).', 'Porque los varones no heredan genes de su madre.', 'Porque el cromosoma Y causa hemofilia.', 'Porque las mujeres no tienen sangre.'], correcta: 'A', explicacion: 'Es el patrón clásico "en zigzag" de la herencia recesiva ligada al X.', distractores: { B: 'Los varones heredan su único X de la madre.', C: 'Está en el cromosoma X.', D: 'Absurdo.' } }
        ]
    };

    const fase2 = {
        titulo: 'PedigríScan: Detective de Árboles Genealógicos',
        descripcion: 'Explora pedigríes interactivos de 3 generaciones (Autosómico Recesivo, Autosómico Dominante y Ligado al X) y diagnostica casos clínicos aleatorios en el Reto Infinito.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b8-libre">
                    <div style="display:grid; grid-template-columns:290px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(192,132,252,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <label style="font-size:0.78rem; color:#c084fc; font-weight:800;">PATRÓN DE HERENCIA</label>
                            <select id="b8-pat" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="xrec">Recesivo Ligado al X (Daltonismo/Hemofilia)</option>
                                <option value="arec">Autosómico Recesivo (Albinismo)</option>
                                <option value="adom">Autosómico Dominante (Polidactilia)</option>
                            </select>
                            <label style="font-size:0.84rem; display:flex; gap:8px; align-items:center;"><input type="checkbox" id="b8-showg" checked style="accent-color:#2ecc71;"> Mostrar genotipos deducidos</label>
                            <div id="b8-desc" style="font-size:0.83rem; color:#cbd5e1; background:rgba(0,0,0,0.45); padding:12px; border-radius:10px;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <div id="b8-svg" style="background:#060c14; border-radius:12px; padding:12px;"></div>
                        </div>
                    </div>
                </div>
                <div id="b8-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-magnifying-glass"></i> RETO DETECTIVE DE PEDIGRÍES</strong>
                        <span id="b8-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b8-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #c084fc; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b8-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b8-rfb" class="ps-feedback-box"></div>
                    <button id="b8-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Pedigrí</button>
                </div>
            `;

            const selP = document.getElementById('b8-pat');
            const chkG = document.getElementById('b8-showg');

            function renderLibre() {
                const p = selP.value, sg = chkG.checked;
                const meta = {
                    xrec: { desc: '<strong>Recesivo Ligado al X:</strong> Predomina en varones. Madre portadora (XᴰXᵈ) transmite el rasgo al 50% de sus hijos varones. Nunca pasa de padre a hijo varón.', p1: { s: 'm', af: false, g: 'XᴰY' }, p2: { s: 'f', af: false, port: true, g: 'XᴰXᵈ' }, h: [{ s: 'm', af: true, g: 'XᵈY' }, { s: 'm', af: false, g: 'XᴰY' }, { s: 'f', af: false, port: true, g: 'XᴰXᵈ' }, { s: 'f', af: false, g: 'XᴰXᴰ' }] },
                    arec: { desc: '<strong>Autosómico Recesivo:</strong> Afecta por igual a hombres y mujeres. Padres sanos heterocigotos (Aa × Aa) tienen 25% de probabilidad de hijo o hija afectada (aa).', p1: { s: 'm', af: false, port: true, g: 'Aa' }, p2: { s: 'f', af: false, port: true, g: 'Aa' }, h: [{ s: 'f', af: true, g: 'aa' }, { s: 'm', af: false, port: true, g: 'Aa' }, { s: 'f', af: false, port: true, g: 'Aa' }, { s: 'm', af: false, g: 'AA' }] },
                    adom: { desc: '<strong>Autosómico Dominante:</strong> Aparece en todas las generaciones sin saltar; un padre afectado (Aa) con madre sana (aa) tiene 50% hijos afectados de cualquier sexo.', p1: { s: 'm', af: true, g: 'Aa' }, p2: { s: 'f', af: false, g: 'aa' }, h: [{ s: 'm', af: true, g: 'Aa' }, { s: 'f', af: true, g: 'Aa' }, { s: 'm', af: false, g: 'aa' }, { s: 'f', af: false, g: 'aa' }] }
                }[p];
                document.getElementById('b8-desc').innerHTML = meta.desc;

                const drawNode = (x, y, ind) => {
                    const fill = ind.af ? '#ef4444' : '#0f172a';
                    const stroke = ind.af ? '#fca5a5' : (ind.port ? '#f59e0b' : '#38bdf8');
                    const shape = ind.s === 'm'
                        ? `<rect x="${x - 16}" y="${y - 16}" width="32" height="32" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`
                        : `<circle cx="${x}" cy="${y}" r="17" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
                    const dot = ind.port && !ind.af ? `<circle cx="${x}" cy="${y}" r="5" fill="#f59e0b"/>` : '';
                    const lbl = sg ? `<text x="${x}" y="${y + 32}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">${ind.g}</text>` : '';
                    return shape + dot + lbl;
                };

                document.getElementById('b8-svg').innerHTML = `
                    <svg viewBox="0 0 560 205" style="width:100%; max-height:215px; display:block; margin:auto;">
                        <line x1="210" y1="45" x2="350" y2="45" stroke="#94a3b8" stroke-width="2.5"/>
                        <line x1="280" y1="45" x2="280" y2="105" stroke="#94a3b8" stroke-width="2.5"/>
                        <line x1="100" y1="105" x2="460" y2="105" stroke="#94a3b8" stroke-width="2.5"/>
                        ${[100, 220, 340, 460].map(x => `<line x1="${x}" y1="105" x2="${x}" y2="135" stroke="#94a3b8" stroke-width="2.5"/>`).join('')}
                        ${drawNode(210, 45, meta.p1)}
                        ${drawNode(350, 45, meta.p2)}
                        ${meta.h.map((h, i) => drawNode(100 + i * 120, 152, h)).join('')}
                        <text x="280" y="198" text-anchor="middle" fill="#94a3b8" font-size="10.5">■ Hombre • ● Mujer • Rojo = Afectado • Punto ámbar = Portador</text>
                    </svg>
                `;
            }

            const retos = [
                { q: 'En un pedigrí, dos padres sanos tienen una hija mujer afectada y un hijo varón sano. ¿Cuál es el patrón de herencia?', ok: 'arec', exp: 'Padres sanos con hija afectada descarta ligado al X recesivo y confirma autosómico recesivo.' },
                { q: 'En 3 generaciones, solo los varones presentan la condición y siempre la heredan de madres sanas portadoras (nunca de padre a hijo). ¿Qué patrón es?', ok: 'xrec', exp: 'Es la firma clásica de la herencia recesiva ligada al cromosoma X.' },
                { q: 'En un pedigrí, el rasgo aparece en todas las generaciones y un padre afectado lo transmite tanto a hijos varones como a hijas mujeres (~50%). ¿Qué patrón es?', ok: 'adom', exp: 'Transmisión padre→hijo varón descarta ligado al X y la presencia en cada generación indica autosómico dominante.' }
            ];
            let aciertos = 0, rAct = null;
            function nuevoReto() {
                rAct = retos[Math.floor(Math.random() * retos.length)];
                document.getElementById('b8-rq').textContent = rAct.q;
                document.getElementById('b8-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: 'xrec', t: 'Recesivo Ligado al X' },
                    { k: 'arec', t: 'Autosómico Recesivo' },
                    { k: 'adom', t: 'Autosómico Dominante' }
                ];
                const box = document.getElementById('b8-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === rAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b8-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b8-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Correcto!' : '✘ Incorrecto.'}</strong> ${rAct.exp}`;
                    };
                });
            }

            selP.onchange = renderLibre;
            chkG.onchange = renderLibre;
            document.getElementById('b8-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b8-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b8-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'En la especie humana, los gametos masculinos portan 22 autosomas más un cromosoma sexual.', enunciado: '¿Qué cromosomas sexuales pueden portar los espermatozoides?', opciones: ['X o Y en igual proporción (50% cada uno).', 'Solo X.', 'Solo Y.', 'Ambos X y Y juntos normalmente.'], correcta: 'A', explicacion: 'Los hombres (XY) producen 50% espermatozoides X y 50% Y.' },
        { nivel: 2, competencia: 'uso', contexto: 'En un árbol genealógico, un círculo completamente sombreado representa:', enunciado: 'Selecciona la interpretación correcta:', opciones: ['Una mujer que expresa el rasgo o condición estudiada.', 'Un hombre sano.', 'Un hombre afectado.', 'Una mujer fallecida.'], correcta: 'A', explicacion: 'Círculo = mujer; sombreado = afectada.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'El daltonismo afecta aproximadamente al 8% de los hombres pero solo al 0,5% de las mujeres.', enunciado: '¿Por qué existe esta enorme diferencia entre sexos?', opciones: ['Porque el gen está en el cromosoma X y es recesivo: los hombres necesitan solo 1 copia (XᵈY), mientras las mujeres necesitan 2 copias (XᵈXᵈ).', 'Porque los hombres no tienen ojos iguales.', 'Porque el gen está en el cromosoma Y.', 'Porque las mujeres no heredan daltonismo nunca.'], correcta: 'A', explicacion: 'La probabilidad de heredar dos alelos recesivos en XX es mucho menor que heredar uno en XY.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Una mujer portadora de hemofilia (XᴴXʰ) y un hombre sano (XᴴY) tienen un hijo varón.', enunciado: '¿Cuál es la probabilidad de que ese varón padezca hemofilia?', opciones: ['50%.', '0%.', '100%.', '25% entre los varones.'], correcta: 'A', explicacion: 'Al ser varón, hereda Y del padre y tiene 50% de recibir Xʰ de su madre.' },
        { nivel: 5, competencia: 'indagacion', contexto: 'Un hombre daltónico (XᵈY) y una mujer portadora (XᴰXᵈ) tienen hijos.', visualHtml: `<table class="ps-table"><thead><tr><th>Gametos</th><th>Xᵈ (padre)</th><th>Y (padre)</th></tr></thead><tbody><tr><td><strong>Xᴰ (madre)</strong></td><td>XᴰXᵈ</td><td>XᴰY</td></tr><tr><td><strong>Xᵈ (madre)</strong></td><td>XᵈXᵈ</td><td>XᵈY</td></tr></tbody></table>`, enunciado: '¿Pueden tener una hija mujer daltónica?', opciones: ['Sí, con 50% de probabilidad entre las hijas (25% del total), con genotipo XᵈXᵈ.', 'No, nunca existen mujeres daltónicas.', 'Sí, el 100% de las hijas serán daltónicas.', 'Solo si hereda Y del padre.'], correcta: 'A', explicacion: 'Al recibir Xᵈ de ambos progenitores se forma XᵈXᵈ.' },
        { nivel: 6, competencia: 'explicacion', contexto: 'Un rasgo raro se transmite exclusivamente de padre afectado al 100% de sus hijos varones, y ninguna mujer lo presenta ni lo transmite.', enunciado: '¿Dónde está ubicado ese gen?', opciones: ['En el cromosoma Y (herencia holándrica).', 'En el cromosoma X.', 'En un autosoma recesivo.', 'En el ADN mitocondrial.'], correcta: 'A', explicacion: 'Solo el cromosoma Y pasa íntegro de padre a todos los hijos varones.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'Un genetista analiza una enfermedad mitocondrial: todas las madres afectadas la transmiten al 100% de sus hijos e hijas, pero ningún padre afectado la transmite a ninguno de sus hijos.', enunciado: '¿Por qué ocurre esta herencia estrictamente materna?', opciones: ['Porque las mitocondrias del cigoto provienen prácticamente en su totalidad del citoplasma del óvulo materno.', 'Porque los hombres no tienen mitocondrias.', 'Porque el óvulo no tiene núcleo.', 'Porque los espermatozoides son células vegetales.'], correcta: 'A', explicacion: 'El ADN mitocondrial se hereda exclusivamente por vía materna.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Una mujer sana tiene padre hemofílico (XʰY).', enunciado: '¿Qué se puede afirmar con 100% de certeza sobre el genotipo de esta mujer?', opciones: ['Es obligatoriamente portadora (XᴴXʰ), pues heredó el único cromosoma Xʰ de su padre.', 'Es homocigota sana (XᴴXᴴ).', 'Es hemofílica (XʰXʰ).', 'No heredó ningún cromosoma de su padre.'], correcta: 'A', explicacion: 'Toda hija de un hombre con rasgo ligado al X hereda obligatoriamente su cromosoma X.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'En un pedigrí de enfermedad dominante ligada al cromosoma X, un hombre afectado (XᴬY) se casa con una mujer sana (XᵃXᵃ).', enunciado: '¿Qué proporción de hijos e hijas heredará la enfermedad?', opciones: ['100% de las hijas mujeres afectadas (XᴬXᵃ) y 0% de los hijos varones (XᵃY).', '100% de los varones afectados.', '50% de varones y 50% de mujeres.', '0% de todos los hijos.'], correcta: 'A', explicacion: 'El padre pasa Xᴬ a todas sus hijas y Y a todos sus hijos varones.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En un estudio clínico, dos padres afectados por una condición autosómica dominante tienen un hijo completamente sano.', enunciado: '¿Qué genotipos tenían obligatoriamente ambos padres?', opciones: ['Ambos heterocigotos (Aa × Aa), por lo que el hijo sano heredó aa (25% de probabilidad).', 'Ambos homocigotos dominantes (AA × AA).', 'AA × Aa.', 'aa × aa.'], correcta: 'A', explicacion: 'Solo si ambos portan el alelo recesivo oculto (Aa × Aa) puede nacer un hijo sano (aa).' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El cariotipo humano normal consta de 46 cromosomas.', enunciado: '¿Cuántos pares son autosómicos y cuántos sexuales?', opciones: ['22 pares autosómicos y 1 par sexual.', '23 pares sexuales.', '44 pares autosómicos y 2 sexuales.', '10 pares autosómicos y 13 sexuales.'], correcta: 'A', explicacion: '22 pares (44 autosomas) + 1 par sexual (XX o XY) = 46.' },
        { nivel: 2, competencia: 'uso', contexto: 'Una mujer tiene visión normal para los colores, pero su hijo varón nace daltónico.', enunciado: '¿Cuál es el genotipo de la madre?', opciones: ['Portadora heterocigota (XᴰXᵈ).', 'Homocigota dominante (XᴰXᴰ).', 'Homocigota recesiva (XᵈXᵈ).', 'XᵈY.'], correcta: 'A', explicacion: 'Al ser sana tiene Xᴰ, y al pasar Xᵈ a su hijo varón es XᴰXᵈ.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'Un padre hemofílico (XʰY) teme transmitir la hemofilia directamente a su hijo varón recién nacido (la madre es XᴴXᴴ).', enunciado: '¿Qué le explicaría un genetista?', opciones: ['Su hijo varón NO heredará la hemofilia porque recibió de él el cromosoma Y, no el cromosoma Xʰ.', 'Su hijo varón tiene 100% de probabilidad de ser hemofílico.', 'Tiene 50% de probabilidad.', 'El cromosoma Y porta la hemofilia.'], correcta: 'A', explicacion: 'La herencia ligada al X nunca pasa de padre a hijo varón.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En una pareja de padres sanos, el primer hijo nace con fibrosis quística (autosómica recesiva).', enunciado: 'Si desean tener un segundo hijo, ¿cuál es la probabilidad de que también nazca afectado?', opciones: ['25%, porque cada embarazo es un evento independiente (Aa × Aa).', '0%, porque ya tuvieron uno afectado.', '100%.', '75%.'], correcta: 'A', explicacion: 'Los eventos reproductivos son independientes; la probabilidad sigue siendo 1/4.' },
        { nivel: 5, competencia: 'indagacion', contexto: 'Se analiza una familia donde el abuelo materno era daltónico, su hija (madre) es sana y el padre es sano:', visualHtml: `<table class="ps-table"><thead><tr><th>Individuo</th><th>Fenotipo</th><th>Genotipo</th></tr></thead><tbody><tr><td>Abuelo materno</td><td>Daltónico</td><td>XᵈY</td></tr><tr><td>Madre</td><td>Sana</td><td>?</td></tr><tr><td>Padre</td><td>Sano</td><td>XᴰY</td></tr></tbody></table>`, enunciado: '¿Cuál es la probabilidad de que el primer hijo de esta pareja sea un varón daltónico (XᵈY)?', opciones: ['25% sobre el total de nacimientos (50% de ser varón × 50% de heredar Xᵈ de la madre portadora).', '0%.', '100%.', '75%.'], correcta: 'A', explicacion: 'La madre es 100% portadora XᴰXᵈ → 1 de 4 combinaciones es XᵈY (25%).' },
        { nivel: 6, competencia: 'explicacion', contexto: '¿Por qué los matrimonios entre familiares muy cercanos (consanguinidad) aumentan la probabilidad de enfermedades genéticas recesivas?', opciones: ['Porque aumentan la probabilidad de que ambos progenitores porten el mismo alelo recesivo raro heredado de un ancestro común y formen descendencia homocigota (aa).', 'Porque crean nuevos cromosomas.', 'Porque vuelven dominantes todos los genes.', 'Porque destruyen el cromosoma X.'], correcta: 'A', explicacion: 'La consanguinidad eleva la homocigosis de alelos recesivos deletéreos.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'En un pedigrí de 4 generaciones, ningún hijo afectado tiene ambos padres sanos (todo afectado tiene al menos un padre afectado) y afecta igual a hombres y mujeres.', enunciado: '¿Qué patrón de herencia es más probable?', opciones: ['Autosómico dominante.', 'Autosómico recesivo.', 'Ligado al cromosoma Y.', 'Mitocondrial.'], correcta: 'A', explicacion: 'Herencia vertical continua en ambos sexos = autosómico dominante.' },
        { nivel: 8, competencia: 'uso', contexto: 'Una pareja de padres ambos con daltonismo (XᵈXᵈ × XᵈY) tiene hijos.', enunciado: '¿Qué porcentaje de sus hijos e hijas será daltónico?', opciones: ['El 100% (todos los hijos y todas las hijas).', '50%.', '25%.', '0%.'], correcta: 'A', explicacion: 'Todos los cromosomas X disponibles portan el alelo d.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'En las mujeres (XX), uno de los dos cromosomas X se inactiva aleatoriamente en cada célula embrionaria (corpúsculo de Barr).', enunciado: '¿Por qué ocurre esta compensación de dosis?', opciones: ['Para evitar que las células femeninas produzcan el doble de proteínas de los genes del cromosoma X en comparación con los hombres (XY).', 'Para eliminar el núcleo celular.', 'Para convertir XX en XY.', 'Para impedir la mitosis.'], correcta: 'A', explicacion: 'La inactivación de un X (hipótesis de Lyon) equilibra la expresión génica entre XX y XY.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un hombre con una rara enfermedad dominante ligada al X tiene 2 hijas y 2 hijos con una mujer sana.', enunciado: 'Si ninguna de las 2 hijas presenta la enfermedad, ¿qué debes concluir sobre tu hipótesis inicial?', opciones: ['La hipótesis de herencia dominante ligada al X es FALSA, pues el 100% de sus hijas debería estar afectada.', 'Se confirma plenamente.', 'Las hijas no heredan el cromosoma X del padre.', 'La enfermedad es ligada al Y.'], correcta: 'A', explicacion: 'En dominante ligado al X, un padre afectado transmite obligatoriamente el rasgo a todas sus hijas.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 8, { fase1, fase2, fase3, fase4 });
})();

