/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 13:
   QUÍMICA DEL CARBONO E HIDROCARBUROS
   - Simulador Cyber-Lab: "Carbón3D: Arquitecto Molecular" (Tetravalencia + IUPAC + P. Ebullición)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Tetravalencia del Carbono (4 Enlaces)', 'Alcanos, Alquenos, Alquinos y Aromáticos', 'Fórmulas Estructurales, Condensadas y Esqueléticas', 'Isomería Estructural (Cadena y Posición)', 'Destilación del Petróleo y Punto de Ebullición'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-hexagon-nodes"></i> 1. Tetravalencia e Hidrocarburos</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-4" style="color:#38bdf8;"></i> Regla de Oro: Tetravalencia</h4>
                    <p>Todo átomo de carbono en moléculas orgánicas estables forma exactamente <strong>4 enlaces covalentes</strong>. Si ves un carbono con 3 o 5 enlaces en una estructura del ICFES, ¡esa estructura es inválida!</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-link" style="color:#a855f7;"></i> Familias de Hidrocarburos</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Alcanos (C<sub>n</sub>H<sub>2n+2</sub>):</strong> solo enlaces simples (C−C), terminación <em>-ano</em> (metano, etano, propano, butano).</li>
                        <li><strong>Alquenos (C<sub>n</sub>H<sub>2n</sub>):</strong> al menos un doble enlace (C=C), terminación <em>-eno</em> (eteno, propeno).</li>
                        <li><strong>Alquinos (C<sub>n</sub>H<sub>2n−2</sub>):</strong> al menos un triple enlace (C≡C), terminación <em>-ino</em> (etino).</li>
                        <li><strong>Aromáticos:</strong> anillo de benceno (C₆H₆) con dobles enlaces alternados.</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-code-branch" style="color:#2ecc71;"></i> Isómeros y Punto de Ebullición</h4>
                    <p><strong>Isómeros estructurales:</strong> tienen la <em>misma fórmula molecular</em> (ej. C₄H₁₀) pero diferente orden/conectividad de átomos (n-butano vs. isobutano). A <strong>mayor longitud de cadena</strong> (más carbonos), mayores fuerzas de dispersión y <strong>mayor punto de ebullición</strong>.</p>
                </div>
            </div>
            <figure class="ps-img-figure">
                <img src="img_ps11_m13_organica.jpg" alt="Modelo molecular tridimensional de compuestos orgánicos de carbono">
                <figcaption><strong>Figura 1. Arquitectura molecular del carbono:</strong> La capacidad del carbono de enlazarse consigo mismo formando cadenas lineales, ramificadas y anillos da origen a la diversidad de hidrocarburos y biomoléculas.</figcaption>
            </figure>
        `,
        ejemplos: [
            { titulo: 'Leer una fórmula esquelética (zig-zag)', contenidoHtml: `<p>En una estructura esquelética, cada vértice y extremo representa un átomo de <strong>Carbono</strong> con los hidrógenos necesarios para completar 4 enlaces. Un zig-zag de 5 vértices sin enlaces dobles es <strong>pentano (C₅H₁₂)</strong>.</p>` },
            { titulo: 'Comprobar si dos moléculas son isómeros estructurales', contenidoHtml: `<p><strong>n-Butano:</strong> CH₃−CH₂−CH₂−CH₃ → <strong>C₄H₁₀</strong>.<br><strong>2-metilpropano (isobutano):</strong> CH₃−CH(CH₃)−CH₃ → <strong>C₄H₁₀</strong>.<br>Misma fórmula molecular, distinta estructura → <strong>sí son isómeros de cadena</strong>.</p>` },
            { titulo: 'Predecir fracciones en la torre de destilación del petróleo', contenidoHtml: `<p>Gases (C₁–C₄) salen por arriba (menor Te), gasolina (C₅–C₁₂) en la zona media-alta, diésel (C₁₂–C₂₀) abajo y asfalto (>C₃₀) en el fondo (mayor Te).</p>` }
        ],
        preguntasModelo: [
            {
                nivel: 3, competencia: 'uso',
                contexto: 'Un hidrocarburo lineal de 4 carbonos presenta un enlace doble entre el carbono 1 y el carbono 2.',
                enunciado: '¿Cuál es su fórmula molecular y su nombre IUPAC?',
                opciones: ['C₄H₈ — 1-buteno (alqueno).', 'C₄H₁₀ — butano.', 'C₄H₆ — 1-butino.', 'C₄H₈ — 2-buteno.'],
                correcta: 'A', explicacion: 'Alqueno con n = 4 → C₄H₈; el doble enlace empieza en C1 → 1-buteno.',
                distractores: { B: 'Sería un alcano sin enlace doble.', C: 'Sería un alquino con triple enlace.', D: 'El doble enlace está en posición 1, no 2.' }
            },
            {
                nivel: 6, competencia: 'explicacion',
                contexto: 'El propano (C₃H₈, Te = −42 °C) es gas a temperatura ambiente, mientras el octano (C₈H₁₈, Te = 126 °C) es líquido.',
                enunciado: '¿Por qué aumenta el punto de ebullición al pasar de 3 a 8 carbonos?',
                opciones: ['Porque las cadenas más largas tienen mayor masa molar y superficie de contacto, aumentando las fuerzas intermoleculares de dispersión (London).', 'Porque el octano tiene enlace iónico.', 'Porque el propano no contiene enlaces C−H.', 'Porque el octano forma puentes de hidrógeno.'],
                correcta: 'A', explicacion: 'En moléculas apolares, mayores cadenas incrementan las fuerzas de dispersión de London.',
                distractores: { B: 'Ambos son covalentes apolares.', C: 'El propano tiene 8 enlaces C−H.', D: 'Ninguno tiene O, N o F para puentes de hidrógeno.' }
            },
            {
                nivel: 8, competencia: 'indagacion',
                contexto: 'Un estudiante dibuja la estructura: CH₃ − CH₂ = CH₂ − CH₃.',
                enunciado: '¿Por qué esta estructura es químicamente IMPOSIBLE?',
                opciones: ['Porque los dos carbonos centrales tienen 5 enlaces cada uno (2 con H + 1 simple + 2 del doble), violando la tetravalencia del carbono.', 'Porque el carbono solo puede formar enlaces simples.', 'Porque una cadena no puede tener 4 carbonos.', 'Porque el hidrógeno debe formar 2 enlaces.'],
                correcta: 'A', explicacion: 'Cada carbono del enlace doble debe llevar solo 1 H (CH₃−CH=CH−CH₃) para cumplir exactamente 4 enlaces.',
                distractores: { B: 'El carbono sí forma enlaces dobles y triples.', C: 'Existen cadenas de cientos de carbonos.', D: 'El hidrógeno solo forma 1 enlace.' }
            }
        ]
    };

    const PREFIJOS = ['', 'Met', 'Et', 'Prop', 'But', 'Pent', 'Hex', 'Hept', 'Oct'];
    const fase2 = {
        titulo: 'Carbón3D: Arquitecto Molecular de Hidrocarburos',
        descripcion: 'Construye cadenas de 2 a 8 carbonos, cambia el orden de enlace (simple, doble, triple), valida la tetravalencia y estima el punto de ebullición.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 300px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Número de Carbonos (n)</span><strong id="c3-n-v" style="color:#00f2fe;">4</strong></div>
                            <input type="range" id="c3-n" min="2" max="8" step="1" value="4" style="width:100%; accent-color:#00f2fe;">
                        </div>
                        <div>
                            <label style="font-size:0.8rem; color:#94a3b8;">Tipo de Enlace Principal (C1–C2):</label>
                            <select id="c3-bond" style="width:100%; padding:9px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(168,85,247,0.4); margin-top:4px;">
                                <option value="1">Simple (Alcano: −ano)</option>
                                <option value="2">Doble (Alqueno: −eno)</option>
                                <option value="3">Triple (Alquino: −ino)</option>
                            </select>
                        </div>
                        <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(0,242,254,0.22); border-radius:10px; padding:12px; font-size:0.84rem; display:flex; flex-direction:column; gap:6px;">
                            <div>Nombre IUPAC: <strong id="c3-iupac" style="color:#00f2fe;">Butano</strong></div>
                            <div>Fórmula Molecular: <strong id="c3-form" style="color:#c084fc; font-family:'Fira Code',monospace;">C₄H₁₀</strong></div>
                            <div>P. Ebullición aprox.: <strong id="c3-te" style="color:#f59e0b;">−1 °C (Gas)</strong></div>
                            <div>Tetravalencia: <strong style="color:#2ecc71;">✔ 4 enlaces por C</strong></div>
                        </div>
                    </div>
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:14px; justify-content:center; align-items:center; min-height:240px;">
                        <div id="c3-svg" style="width:100%;"></div>
                        <div id="c3-cond" style="font-family:'Fira Code',monospace; font-size:1.05rem; color:#e2e8f0; background:rgba(255,255,255,0.05); padding:8px 16px; border-radius:8px;"></div>
                    </div>
                </div>
            `;

            const rngN = document.getElementById('c3-n');
            const selB = document.getElementById('c3-bond');

            function update() {
                const n = Number(rngN.value), b = Number(selB.value);
                document.getElementById('c3-n-v').textContent = n;
                const h = b === 1 ? (2 * n + 2) : (b === 2 ? 2 * n : 2 * n - 2);
                const suf = b === 1 ? 'ano' : (b === 2 ? 'eno' : 'ino');
                const pref = b > 1 && n >= 4 ? `1-${PREFIJOS[n].toLowerCase()}${suf}` : `${PREFIJOS[n]}${suf}`;
                const teEst = Math.round(-160 + n * 38 + (b === 3 ? 6 : 0));
                const est = teEst < 25 ? 'Gas a 25 °C' : 'Líquido a 25 °C';

                document.getElementById('c3-iupac').textContent = pref;
                document.getElementById('c3-form').textContent = `C${n}H${h}`;
                document.getElementById('c3-te').textContent = `${teEst} °C (${est})`;

                // Fórmula condensada
                const piezas = [];
                for (let i = 1; i <= n; i++) {
                    let hCount = (i === 1 || i === n) ? 3 : 2;
                    if (i === 1 || i === 2) hCount -= (b - 1);
                    const sub = hCount === 0 ? '' : (hCount === 1 ? 'H' : `H${hCount}`);
                    piezas.push(`C${sub}`);
                }
                const sym = b === 1 ? '−' : (b === 2 ? '=' : '≡');
                let cond = piezas[0] + sym + piezas[1];
                for (let i = 2; i < n; i++) cond += '−' + piezas[i];
                document.getElementById('c3-cond').textContent = cond;

                // SVG estructural
                const step = Math.min(72, 540 / n);
                const startX = (600 - (n - 1) * step) / 2;
                let lines = '', nodes = '';
                for (let i = 0; i < n - 1; i++) {
                    const x1 = startX + i * step, x2 = startX + (i + 1) * step;
                    const y1 = 80 + (i % 2 === 0 ? -12 : 12), y2 = 80 + ((i + 1) % 2 === 0 ? -12 : 12);
                    const ord = i === 0 ? b : 1;
                    if (ord === 1) lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="3"/>`;
                    else if (ord === 2) {
                        lines += `<line x1="${x1}" y1="${y1-4}" x2="${x2}" y2="${y2-4}" stroke="#a855f7" stroke-width="3"/>`;
                        lines += `<line x1="${x1}" y1="${y1+4}" x2="${x2}" y2="${y2+4}" stroke="#a855f7" stroke-width="3"/>`;
                    } else {
                        lines += `<line x1="${x1}" y1="${y1-6}" x2="${x2}" y2="${y2-6}" stroke="#ff3b6b" stroke-width="2.5"/>`;
                        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ff3b6b" stroke-width="2.5"/>`;
                        lines += `<line x1="${x1}" y1="${y1+6}" x2="${x2}" y2="${y2+6}" stroke="#ff3b6b" stroke-width="2.5"/>`;
                    }
                }
                for (let i = 0; i < n; i++) {
                    const x = startX + i * step, y = 80 + (i % 2 === 0 ? -12 : 12);
                    nodes += `<circle cx="${x}" cy="${y}" r="16" fill="#0f172a" stroke="#00f2fe" stroke-width="2.5"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">${piezas[i]}</text>`;
                }
                document.getElementById('c3-svg').innerHTML = `<svg viewBox="0 0 600 160" width="100%" style="max-height:160px;">${lines}${nodes}</svg>`;
            }

            rngN.oninput = update; selB.onchange = update;
            update();
            return { setMode: () => {} };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'El carbono pertenece al Grupo 14 y posee 4 electrones de valencia.', enunciado: '¿Cuántos enlaces covalentes forma un átomo de carbono en compuestos orgánicos estables?', opciones: ['4 enlaces.', '2 enlaces.', '6 enlaces.', '1 enlace.'], correcta: 'A', explicacion: 'Propiedad fundamental: tetravalencia del carbono.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'El gas natural domiciliario está compuesto principalmente por metano (CH₄).', enunciado: '¿A qué familia de hidrocarburos pertenece el metano?', opciones: ['Alcano (solo enlaces simples C−H).', 'Alqueno.', 'Alquino.', 'Aromático.'], correcta: 'A', explicacion: 'Cumple C_n H_{2n+2} con n = 1.' },
        { nivel: 3, competencia: 'uso', contexto: 'Un alquino lineal tiene 3 átomos de carbono (propino).', enunciado: '¿Cuál es su fórmula molecular?', opciones: ['C₃H₄', 'C₃H₈', 'C₃H₆', 'C₃H₃'], correcta: 'A', explicacion: 'C_n H_{2n−2} → C₃H₄.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se tienen dos estructuras: (I) CH₃−CH₂−CH₂−CH₂−CH₃ y (II) CH₃−CH(CH₃)−CH₂−CH₃.', enunciado: '¿Qué relación existe entre (I) y (II)?', opciones: ['Son isómeros estructurales de cadena (ambos son C₅H₁₂).', 'Son exactamente la misma molécula.', 'Tienen distinta fórmula molecular.', '(II) es un alqueno.'], correcta: 'A', explicacion: 'Ambas tienen 5 C y 12 H pero distinta conectividad.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'En una torre de destilación fraccionada del petróleo crudo, la gasolina (C₅–C₁₂) se recoge más arriba que el aceite lubricante (C₂₀–C₃₅).', enunciado: '¿Por qué la gasolina asciende más alto en la torre antes de condensarse?', opciones: ['Porque sus cadenas son más cortas, tienen menor punto de ebullición y permanecen en fase vapor a temperaturas más bajas.', 'Porque la gasolina es más densa que el asfalto.', 'Porque contiene enlaces triples.', 'Porque es soluble en agua.'], correcta: 'A', explicacion: 'Menor longitud de cadena → menor Te → condensa en zonas más frías (arriba).' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Una estructura esquelética muestra un hexágono con tres enlaces dobles alternados en su interior.', enunciado: '¿Qué compuesto aromático representa?', opciones: ['Benceno (C₆H₆).', 'Ciclohexano (C₆H₁₂).', 'Hexano (C₆H₁₄).', 'Hexino (C₆H₁₀).'], correcta: 'A', explicacion: 'Anillo aromático de 6 carbonos con 3 dobles enlaces conjugados = benceno.' },
        { nivel: 7, competencia: 'uso', contexto: 'Compara los isómeros 1-buteno (CH₂=CH−CH₂−CH₃) y 2-buteno (CH₃−CH=CH−CH₃).', enunciado: '¿Qué tipo de isomería presentan entre sí?', opciones: ['Isomería de posición (cambia la ubicación del enlace doble).', 'Isomería de función.', 'No son isómeros.', 'Isomería nuclear.'], correcta: 'A', explicacion: 'Misma cadena lineal de 4 C, distinta posición del doble enlace.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'El n-pentano (lineal, Te = 36 °C) y el neopentano (muy ramificado, Te = 9,5 °C) son isómeros (ambos C₅H₁₂).', enunciado: '¿Por qué el isómero ramificado tiene menor punto de ebullición que el lineal?', opciones: ['Porque su forma casi esférica reduce el área de contacto superficial entre moléculas, debilitando las fuerzas de dispersión.', 'Porque tiene menos carbonos.', 'Porque tiene menor masa molar.', 'Porque es iónico.'], correcta: 'A', explicacion: 'Ramificación reduce superficie de contacto → menores fuerzas de London → menor Te.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'La tabla muestra puntos de ebullición de alcanos lineales:', visualHtml: `<table><thead><tr><th>Alcano</th><th>CH₄</th><th>C₂H₆</th><th>C₃H₈</th><th>C₄H₁₀</th><th>C₅H₁₂</th></tr></thead><tbody><tr><td><strong>Te (°C)</strong></td><td>-162</td><td>-89</td><td>-42</td><td>-1</td><td>36</td></tr></tbody></table>`, enunciado: '¿Qué valor estimado de Te es más coherente para el hexano (C₆H₁₄)?', opciones: ['~69 °C (líquido a temperatura ambiente).', '−10 °C.', '36 °C.', '250 °C.'], correcta: 'A', explicacion: 'Cada grupo −CH₂− suma ~30–35 °C en alcanos pequeños: 36 + 33 ≈ 69 °C.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Al burbujear dos gases (etano C₂H₆ y eteno C₂H₄) por separado en agua de bromo (café-rojiza), el eteno decolora instantáneamente el bromo mientras el etano no produce cambio.', enunciado: '¿Qué propiedad estructural diferencia al eteno del etano en esta prueba?', opciones: ['La presencia de un enlace doble C=C (insaturación) en el eteno permite reacciones de adición rápidas con el bromo.', 'El eteno tiene más hidrógenos que el etano.', 'El etano es un compuesto aromático.', 'El bromo solo reacciona con alcanos.'], correcta: 'A', explicacion: 'La prueba de bromo detecta insaturaciones (enlaces dobles/triples).' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Un alcano contiene 5 átomos de carbono.', enunciado: '¿Cuál es su fórmula molecular?', opciones: ['C₅H₁₂ (pentano).', 'C₅H₁₀.', 'C₅H₈.', 'C₅H₅.'], correcta: 'A', explicacion: 'C_n H_{2n+2} → C₅H₁₂.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'El acetileno (etino, HC≡CH) se emplea en sopletes de soldadura por su llama muy caliente.', enunciado: '¿Qué tipo de enlace une a los dos carbonos del acetileno?', opciones: ['Triple enlace covalente (alquino).', 'Enlace simple.', 'Enlace doble.', 'Enlace iónico.'], correcta: 'A', explicacion: 'Alquino → enlace triple C≡C.' },
        { nivel: 3, competencia: 'uso', contexto: 'Observa la estructura condensada: CH₃−CH₂−CH=CH−CH₃.', enunciado: '¿Cuál es el nombre IUPAC correcto?', opciones: ['2-penteno.', '3-penteno.', '1-penteno.', 'Pentano.'], correcta: 'A', explicacion: 'Se numera desde el extremo más cercano al doble enlace → posición 2 → 2-penteno.' },
        { nivel: 4, competencia: 'indagacion', contexto: '¿Cuál de los siguientes pares corresponde a ISÓMEROS estructurales?', opciones: ['C₄H₁₀ lineal (butano) y C₄H₁₀ ramificado (2-metilpropano).', 'Etano (C₂H₆) y eteno (C₂H₄).', 'Propano (C₃H₈) y butano (C₄H₁₀).', 'Benceno (C₆H₆) y hexano (C₆H₁₄).'], correcta: 'A', explicacion: 'Deben tener exactamente la misma fórmula molecular.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al derramarse petróleo en el mar, forma una mancha oscura que flota sobre el agua sin disolverse.', enunciado: '¿Qué dos propiedades de los hidrocarburos explican este fenómeno?', opciones: ['Son moléculas apolares (insolubles en agua polar) y tienen menor densidad que el agua de mar.', 'Son iónicos y más densos que el agua.', 'Forman puentes de hidrógeno con el agua.', 'Son gases a 25 °C.'], correcta: 'A', explicacion: 'Apolaridad (inmiscibilidad) + menor densidad.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un estudiante escribe la fórmula CH₃−C≡CH₂−CH₃.', enunciado: '¿Cuál carbono viola la tetravalencia en esa estructura?', opciones: ['El tercer carbono, pues aparece con 6 enlaces (3 del triple + 2 con H + 1 simple).', 'El primer carbono.', 'El cuarto carbono.', 'Ninguno la viola.'], correcta: 'A', explicacion: 'Un carbono con enlace triple y uno simple ya tiene 4 enlaces y no puede llevar hidrógenos (CH₃−C≡C−CH₃).' },
        { nivel: 7, competencia: 'uso', contexto: 'El ciclohexano tiene 6 carbonos unidos en anillo con enlaces simples.', enunciado: '¿Cuál es su fórmula molecular?', opciones: ['C₆H₁₂', 'C₆H₁₄', 'C₆H₆', 'C₆H₁₀'], correcta: 'A', explicacion: 'Al cerrar un anillo se pierden 2 H respecto al alcano lineal → C_n H_{2n} = C₆H₁₂.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Entre etano (C₂H₆), pentano (C₅H₁₂) y decano (C₁₀H₂₂):', enunciado: '¿Cuál tiene el MAYOR punto de ebullición?', opciones: ['Decano (C₁₀H₂₂), por tener la cadena más larga y mayores fuerzas de dispersión.', 'Etano (C₂H₆).', 'Pentano (C₅H₁₂).', 'Todos hierven a 100 °C.'], correcta: 'A', explicacion: 'A mayor cadena hidrocarbonada, mayor punto de ebullición.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'La combustión completa de un alcano desconocido produce 4 moles de CO₂ y 5 moles de H₂O por cada mol de alcano quemado.', enunciado: '¿Cuál es la fórmula molecular del alcano?', opciones: ['C₄H₁₀ (butano).', 'C₅H₁₂.', 'C₄H₈.', 'C₂H₆.'], correcta: 'A', explicacion: '4 CO₂ → 4 C; 5 H₂O → 10 H → C₄H₁₀.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Una refinería necesita convertir hidrocarburos pesados de 16 carbonos (poco demandados) en gasolina (C₈) y alquenos ligeros.', enunciado: '¿Qué proceso químico industrial rompe cadenas largas de alcanos en cadenas más cortas?', opciones: ['Cracking (craqueo térmico o catalítico).', 'Filtración simple.', 'Decantación.', 'Polimerización.'], correcta: 'A', explicacion: 'El craqueo rompe moléculas grandes de hidrocarburos en fracciones más ligeras y valiosas.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 13, { fase1, fase2, fase3, fase4 });
    }
})();

