/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 08:
   REACCIONES QUÍMICAS Y BALANCEO DE ECUACIONES
   - Simulador Cyber-Lab: "ReactoBalance & Clasificador" (Balanza Atómica + Termómetro)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const SVG_PERFIL_ENERGIA = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(168,85,247,0.28); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#c084fc; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-fire"></i> DIAGRAMAS DE PERFIL ENERGÉTICO: EXOTÉRMICA (ΔH &lt; 0) vs. ENDOTÉRMICA (ΔH &gt; 0)
        </div>
        <svg viewBox="0 0 820 200" width="100%" style="max-height:200px; display:block;">
            <!-- Exotérmica -->
            <g transform="translate(20,10)">
                <line x1="35" y1="165" x2="360" y2="165" stroke="#64748b" stroke-width="2"/>
                <line x1="35" y1="15" x2="35" y2="165" stroke="#64748b" stroke-width="2"/>
                <path d="M 45 80 L 115 80 Q 175 10 235 135 L 340 135" fill="none" stroke="#ff3b6b" stroke-width="3.5"/>
                <text x="80" y="72" text-anchor="middle" fill="#cbd5e1" font-size="11">Reactivos</text>
                <text x="295" y="127" text-anchor="middle" fill="#cbd5e1" font-size="11">Productos</text>
                <text x="175" y="22" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Ea (Activación)</text>
                <text x="200" y="185" text-anchor="middle" fill="#ff3b6b" font-size="12" font-weight="800">EXOTÉRMICA (Libera calor, ↑ T)</text>
            </g>
            <!-- Endotérmica -->
            <g transform="translate(430,10)">
                <line x1="35" y1="165" x2="360" y2="165" stroke="#64748b" stroke-width="2"/>
                <line x1="35" y1="15" x2="35" y2="165" stroke="#64748b" stroke-width="2"/>
                <path d="M 45 135 L 115 135 Q 175 15 235 72 L 340 72" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
                <text x="80" y="127" text-anchor="middle" fill="#cbd5e1" font-size="11">Reactivos</text>
                <text x="295" y="64" text-anchor="middle" fill="#cbd5e1" font-size="11">Productos</text>
                <text x="175" y="22" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">Ea (Activación)</text>
                <text x="200" y="185" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">ENDOTÉRMICA (Absorbe calor, ↓ T)</text>
            </g>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: ['Ley de Conservación de la Masa (Lavoisier)', 'Tipos de Reacciones Químicas', 'Balanceo por Tanteo (Coeficientes)', 'Sistemas Abiertos vs. Cerrados', 'Reacciones Exotérmicas y Endotérmicas'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-scale-balanced"></i> 1. Conservación de la Masa y Tipos de Reacciones</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-equals" style="color:#38bdf8;"></i> Ley de Lavoisier</h4>
                    <p>En toda reacción química, la masa total de los reactivos es <strong>igual</strong> a la masa total de los productos porque los átomos solo se reordenan (ni se crean ni se destruyen). Si en un vaso <em>abierto</em> la balanza baja, es porque escapó un gas (ej. CO₂ o H₂).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-diagram-project" style="color:#a855f7;"></i> 5 Tipos de Reacciones</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Síntesis:</strong> A + B → AB</li>
                        <li><strong>Descomposición:</strong> AB → A + B</li>
                        <li><strong>Sustitución simple:</strong> A + BC → AC + B</li>
                        <li><strong>Doble sustitución:</strong> AB + CD → AD + CB</li>
                        <li><strong>Combustión:</strong> Hidrocarburo + O₂ → CO₂ + H₂O + calor</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-list-ol" style="color:#2ecc71;"></i> Regla de Oro del Balanceo</h4>
                    <p>Solo se pueden modificar los <strong>coeficientes estequiométricos</strong> (números grandes delante de cada fórmula), <strong>NUNCA los subíndices</strong>. Orden sugerido: Metales → No metales → Hidrógeno → Oxígeno.</p>
                </div>
            </div>
            ${SVG_PERFIL_ENERGIA}
            <figure class="ps-img-figure">
                <img src="img_ps11_m08_reaccion.jpg" alt="Reacción química exotérmica en matraz Erlenmeyer liberando calor y vapor">
                <figcaption><strong>Figura 1. Reacción exotérmica:</strong> Al formarse enlaces más estables en los productos se libera energía en forma de calor y luz (ΔH &lt; 0), elevando la temperatura registrada por el termómetro.</figcaption>
            </figure>
        `,
        ejemplos: [
            { titulo: 'Balancear la combustión del metano (CH₄ + O₂ → CO₂ + H₂O)', contenidoHtml: `<p><strong>1. Carbono:</strong> 1 C a cada lado (OK). <strong>2. Hidrógeno:</strong> 4 H en reactivos → poner <strong>2</strong> en H₂O. <strong>3. Oxígeno:</strong> 2 + 2 = 4 O en productos → poner <strong>2</strong> en O₂. Resultado: <strong>CH₄ + 2 O₂ → CO₂ + 2 H₂O</strong>.</p>` },
            { titulo: 'Conservación de masa en sistema abierto vs. cerrado', contenidoHtml: `<p>Al mezclar 10 g de vinagre + 2 g de bicarbonato en un matraz <strong>cerrado con globo</strong>, la masa sigue siendo <strong>12 g</strong>. En un vaso <strong>abierto</strong> la balanza marca 11,2 g porque <strong>0,8 g de CO₂ gaseoso</strong> escaparon al aire.</p>` },
            { titulo: 'Interpretar ΔH en un diagrama de energía', contenidoHtml: `<p>Si la energía de los reactivos es 120 kJ y la de los productos es 50 kJ, ΔH = 50 − 120 = <strong>−70 kJ (Exotérmica)</strong>: la reacción libera 70 kJ al entorno.</p>` }
        ],
        preguntasModelo: [
            {
                nivel: 3, competencia: 'uso',
                contexto: 'La síntesis industrial del amoníaco (proceso Haber) sigue la ecuación sin balancear: N₂ + H₂ → NH₃.',
                enunciado: '¿Cuáles son los coeficientes estequiométricos correctos para balancear la ecuación?',
                opciones: ['1 N₂ + 3 H₂ → 2 NH₃', '2 N₂ + 3 H₂ → 2 NH₃', '1 N₂ + 2 H₂ → 2 NH₃', '1 N₂ + 3 H₂ → 1 NH₃'],
                correcta: 'A', explicacion: 'Izquierda: 2 N y 6 H; Derecha: 2 N y 6 H.',
                distractores: { B: '4 N vs 2 N.', C: '4 H vs 6 H.', D: '2 N vs 1 N.' }
            },
            {
                nivel: 5, competencia: 'explicacion',
                contexto: 'Un estudiante quema 10 g de papel en un plato abierto y al pesar las cenizas obtiene solo 1,5 g.',
                enunciado: '¿Se violó la ley de conservación de la masa en este experimento?',
                opciones: ['No; los 8,5 g faltantes corresponden a gases (CO₂ y vapor de H₂O) que escaparon al aire por ser un sistema abierto.', 'Sí; el fuego destruye materia permanentemente.', 'No; la balanza estaba dañada.', 'Sí; la ley de Lavoisier no aplica a la combustión.'],
                correcta: 'A', explicacion: 'En sistemas abiertos los productos gaseosos se dispersan, pero la masa total (cenizas + gases) conserva exactamente la masa de papel + O₂ consumido.',
                distractores: { B: 'La materia nunca se destruye en reacciones químicas.', C: 'Es un fenómeno físico-químico real, no fallo de balanza.', D: 'Aplica a todas las reacciones químicas.' }
            },
            {
                nivel: 7, competencia: 'indagacion',
                contexto: 'Al disolver nitrato de amonio (NH₄NO₃) en agua dentro de una bolsa instantánea para lesiones deportivas, la temperatura del agua baja de 22 °C a 5 °C.',
                enunciado: '¿Cómo se clasifica este proceso y hacia dónde fluye el calor?',
                opciones: ['Endotérmico; el proceso absorbe calor del agua y del entorno enfriando la bolsa.', 'Exotérmico; el proceso libera frío al agua.', 'Exotérmico; los productos tienen menor energía que los reactivos.', 'Isotérmico; no hay intercambio de energía.'],
                correcta: 'A', explicacion: 'Si la temperatura del entorno (agua) disminuye, el sistema absorbió calor → endotérmico.',
                distractores: { B: 'El frío no es una forma de energía que se libere.', C: 'Eso elevaría la temperatura.', D: 'Hubo un descenso de 17 °C.' }
            }
        ]
    };

    const ECUACIONES_RB = [
        { eq: [['H₂', {H:2}], ['O₂', {O:2}]], prod: [['H₂O', {H:2, O:1}]], sol: [2,1,2], tipo: 'Síntesis', termo: 'Exotérmica (↑ 180 °C)' },
        { eq: [['N₂', {N:2}], ['H₂', {H:2}]], prod: [['NH₃', {N:1, H:3}]], sol: [1,3,2], tipo: 'Síntesis', termo: 'Exotérmica (↑ 45 °C)' },
        { eq: [['CH₄', {C:1, H:4}], ['O₂', {O:2}]], prod: [['CO₂', {C:1, O:2}], ['H₂O', {H:2, O:1}]], sol: [1,2,1,2], tipo: 'Combustión', termo: 'Exotérmica (↑ 240 °C)' },
        { eq: [['KClO₃', {K:1, Cl:1, O:3}]], prod: [['KCl', {K:1, Cl:1}], ['O₂', {O:2}]], sol: [2,2,3], tipo: 'Descomposición', termo: 'Endotérmica (requiere calor)' },
        { eq: [['Zn', {Zn:1}], ['HCl', {H:1, Cl:1}]], prod: [['ZnCl₂', {Zn:1, Cl:2}], ['H₂', {H:2}]], sol: [1,2,1,1], tipo: 'Sustitución Simple', termo: 'Exotérmica (↑ 38 °C)' },
        { eq: [['Fe', {Fe:1}], ['O₂', {O:2}]], prod: [['Fe₂O₃', {Fe:2, O:3}]], sol: [4,3,2], tipo: 'Síntesis', termo: 'Exotérmica (↑ 65 °C)' }
    ];

    const fase2 = {
        titulo: 'ReactoBalance & Clasificador Atómico',
        descripcion: 'Ajusta los coeficientes estequiométricos con +/- hasta equilibrar cada elemento en la balanza atómica y clasifica la reacción.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                        <select id="rb-sel" style="padding:9px 14px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(0,242,254,0.35); font-size:0.9rem;">
                            ${ECUACIONES_RB.map((e, i) => `<option value="${i}">Reacción ${i + 1}: ${e.eq.map(x => x[0]).join(' + ')} → ${e.prod.map(x => x[0]).join(' + ')}</option>`).join('')}
                        </select>
                        <div style="display:flex; gap:8px; align-items:center;">
                            <span id="rb-badge-info" style="font-size:0.84rem; color:#f59e0b; font-weight:700;"></span>
                            <button id="rb-random" class="ps-btn-print"><i class="fa-solid fa-shuffle"></i> Ecuación Aleatoria</button>
                        </div>
                    </div>

                    <div id="rb-eq-bar" style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.28); border-radius:14px; padding:22px; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:14px; font-size:1.3rem; font-weight:800;"></div>

                    <div id="rb-balance-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px;"></div>
                    <div id="rb-status" class="ps-feedback-box show err" style="text-align:center; font-weight:700;"></div>
                </div>
            `;

            const sel = document.getElementById('rb-sel');
            let coefs = [];

            function loadEq(idx) {
                const r = ECUACIONES_RB[idx];
                coefs = Array(r.eq.length + r.prod.length).fill(1);
                document.getElementById('rb-badge-info').textContent = `Tipo: ${r.tipo} • ${r.termo}`;
                renderEq();
            }

            function renderEq() {
                const r = ECUACIONES_RB[Number(sel.value)];
                const bar = document.getElementById('rb-eq-bar');
                let html = '';
                r.eq.forEach((item, i) => {
                    if (i > 0) html += `<span style="color:#94a3b8;">+</span>`;
                    html += `<div style="display:inline-flex; align-items:center; gap:6px; background:rgba(56,189,248,0.12); border:1px solid #38bdf8; padding:8px 12px; border-radius:10px;">
                        <button class="ps-btn-print" style="padding:2px 8px;" onclick="window.__rbStep(${i},-1)">−</button>
                        <span style="color:#00f2fe; min-width:20px; text-align:center; font-family:'Fira Code',monospace;">${coefs[i]}</span>
                        <button class="ps-btn-print" style="padding:2px 8px;" onclick="window.__rbStep(${i},1)">+</button>
                        <span style="color:#fff; margin-left:4px;">${item[0]}</span>
                    </div>`;
                });
                html += `<span style="color:#f59e0b; font-size:1.6rem;">→</span>`;
                r.prod.forEach((item, j) => {
                    const idx = r.eq.length + j;
                    if (j > 0) html += `<span style="color:#94a3b8;">+</span>`;
                    html += `<div style="display:inline-flex; align-items:center; gap:6px; background:rgba(168,85,247,0.12); border:1px solid #a855f7; padding:8px 12px; border-radius:10px;">
                        <button class="ps-btn-print" style="padding:2px 8px;" onclick="window.__rbStep(${idx},-1)">−</button>
                        <span style="color:#c084fc; min-width:20px; text-align:center; font-family:'Fira Code',monospace;">${coefs[idx]}</span>
                        <button class="ps-btn-print" style="padding:2px 8px;" onclick="window.__rbStep(${idx},1)">+</button>
                        <span style="color:#fff; margin-left:4px;">${item[0]}</span>
                    </div>`;
                });
                bar.innerHTML = html;

                // Contar átomos por elemento
                const izq = {}, der = {}, elems = new Set();
                r.eq.forEach((item, i) => Object.entries(item[1]).forEach(([el, cnt]) => { elems.add(el); izq[el] = (izq[el] || 0) + cnt * coefs[i]; }));
                r.prod.forEach((item, j) => Object.entries(item[1]).forEach(([el, cnt]) => { elems.add(el); der[el] = (der[el] || 0) + cnt * coefs[r.eq.length + j]; }));

                let todoOk = true;
                document.getElementById('rb-balance-grid').innerHTML = [...elems].map(el => {
                    const l = izq[el] || 0, d = der[el] || 0, eq = l === d;
                    if (!eq) todoOk = false;
                    return `<div style="background:rgba(11,15,25,0.85); border:1px solid ${eq ? '#2ecc71' : '#ff3b6b'}; border-radius:10px; padding:12px; text-align:center;">
                        <div style="font-size:0.8rem; color:#94a3b8;">Átomos de <strong style="color:#fff;">${el}</strong></div>
                        <div style="font-size:1.3rem; font-weight:800; color:${eq ? '#2ecc71' : '#ff3b6b'}; margin-top:4px;">${l} ${eq ? '=' : '≠'} ${d}</div>
                    </div>`;
                }).join('');

                const st = document.getElementById('rb-status');
                if (todoOk) {
                    st.className = 'ps-feedback-box show ok';
                    st.innerHTML = `<i class="fa-solid fa-scale-balanced"></i> ¡ECUACIÓN BALANCEADA! Conservación de masa verificada • ${r.tipo} • ${r.termo}`;
                } else {
                    st.className = 'ps-feedback-box show err';
                    st.innerHTML = `<i class="fa-solid fa-scale-unbalanced"></i> Balanza desnivelada: ajusta los coeficientes hasta igualar todos los átomos.`;
                }
            }

            window.__rbStep = (idx, delta) => {
                coefs[idx] = Math.max(1, Math.min(8, coefs[idx] + delta));
                renderEq();
            };

            sel.onchange = () => loadEq(Number(sel.value));
            document.getElementById('rb-random').onclick = () => {
                sel.value = String(Math.floor(Math.random() * ECUACIONES_RB.length));
                loadEq(Number(sel.value));
            };
            loadEq(0);
            return { setMode: () => {} };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'En la reacción 2 H₂ + O₂ → 2 H₂O se combinan dos sustancias simples para formar un solo compuesto.', enunciado: '¿Qué tipo de reacción química es?', opciones: ['Síntesis (combinación).', 'Descomposición.', 'Sustitución simple.', 'Doble sustitución.'], correcta: 'A', explicacion: 'A + B → AB corresponde a síntesis.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Observa la fotografía de una reacción en un matraz que libera luz, calor y vapor:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m08_reaccion.jpg" alt="Reacción exotérmica"></figure>`, enunciado: '¿Cómo se clasifica energéticamente esta reacción?', opciones: ['Exotérmica (ΔH < 0), porque libera energía hacia el entorno.', 'Endotérmica (ΔH > 0).', 'Sin cambio energético.', 'Reacción nuclear fría.'], correcta: 'A', explicacion: 'Liberar calor y luz caracteriza a las reacciones exotérmicas.' },
        { nivel: 3, competencia: 'uso', contexto: 'Al balancear __ Fe + __ O₂ → __ Fe₂O₃:', enunciado: '¿Cuáles son los coeficientes menores enteros correctos?', opciones: ['4, 3, 2', '2, 3, 2', '2, 1, 1', '4, 2, 2'], correcta: 'A', explicacion: '4 Fe + 3 O₂ → 2 Fe₂O₃ (4 Fe y 6 O a cada lado).' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En un frasco hermético cerrado se hacen reaccionar 12 g de C con 32 g de O₂ formando CO₂.', enunciado: '¿Qué masa total marcará la balanza al terminar la reacción?', opciones: ['44 g exactos.', '32 g.', '20 g.', '0 g porque el CO₂ es un gas.'], correcta: 'A', explicacion: 'En sistema cerrado la masa total se conserva: 12 + 32 = 44 g.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Para balancear H₂ + O₂ → H₂O, un estudiante escribe H₂ + O₂ → H₂O₂.', enunciado: '¿Por qué es incorrecto el procedimiento del estudiante?', opciones: ['Porque cambió el subíndice transformando el agua (H₂O) en peróxido de hidrógeno (H₂O₂), una sustancia totalmente diferente.', 'Porque no usó suficiente oxígeno.', 'Porque los subíndices siempre se pueden cambiar.', 'Porque el agua no se puede balancear.'], correcta: 'A', explicacion: 'Balancear solo permite ajustar coeficientes; cambiar subíndices altera la identidad química.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'La ecuación CaCO₃ + calor → CaO + CO₂ representa la producción industrial de cal.', enunciado: '¿Cómo se clasifica esta reacción según su tipo y energía?', opciones: ['Descomposición y endotérmica.', 'Síntesis y exotérmica.', 'Combustión y exotérmica.', 'Doble sustitución y endotérmica.'], correcta: 'A', explicacion: 'Un reactivo se divide en dos productos (descomposición) y requiere calor (endotérmica).' },
        { nivel: 7, competencia: 'uso', contexto: 'Balancea la combustión completa del propano: C₃H₈ + __ O₂ → __ CO₂ + __ H₂O.', enunciado: '¿Cuál es el coeficiente del O₂?', opciones: ['5', '3', '4', '7'], correcta: 'A', explicacion: 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O (6 + 4 = 10 O → 5 O₂).' },
        { nivel: 8, competencia: 'explicacion', contexto: 'En un perfil energético, los reactivos están a 80 kJ, el complejo activado (pico) a 150 kJ y los productos a 30 kJ.', enunciado: '¿Cuál es la energía de activación (Ea) y el cambio de entalpía (ΔH)?', opciones: ['Ea = 70 kJ y ΔH = −50 kJ (exotérmica).', 'Ea = 150 kJ y ΔH = +50 kJ.', 'Ea = 120 kJ y ΔH = −80 kJ.', 'Ea = 50 kJ y ΔH = +70 kJ.'], correcta: 'A', explicacion: 'Ea = 150 − 80 = 70 kJ; ΔH = 30 − 80 = −50 kJ.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante pesa 5,0 g de lana de acero (Fe) y la quema al aire libre formando óxido de hierro sólido (Fe₂O₃); al pesar el residuo obtiene 6,8 g.', enunciado: '¿Por qué aumentó la masa en 1,8 g sin violar la ley de Lavoisier?', opciones: ['Porque el hierro se combinó químicamente con 1,8 g de oxígeno gaseoso proveniente del aire.', 'Porque el fuego creó 1,8 g de hierro extra.', 'Porque la ley de conservación solo aplica cuando la masa baja.', 'Porque la lana absorbió agua del mechero.'], correcta: 'A', explicacion: 'El O₂ del aire se incorporó al sólido Fe₂O₃, explicando el aumento de 1,8 g.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Se tienen dos ecuaciones: (1) AgNO₃ + NaCl → AgCl↓ + NaNO₃ y (2) Zn + CuSO₄ → ZnSO₄ + Cu.', enunciado: '¿Qué tipos de reacción corresponden a (1) y (2)?', opciones: ['(1) Doble sustitución (precipitación) y (2) Sustitución simple.', '(1) Síntesis y (2) Descomposición.', '(1) Combustión y (2) Doble sustitución.', 'Ambas son descomposición.'], correcta: 'A', explicacion: '(1) intercambia dos parejas de iones; (2) Zn desplaza a Cu.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'La ecuación 2 H₂O₂ → 2 H₂O + O₂ muestra cómo el agua oxigenada se separa en agua y oxígeno.', enunciado: '¿Qué tipo de reacción es?', opciones: ['Descomposición.', 'Síntesis.', 'Combustión.', 'Doble sustitución.'], correcta: 'A', explicacion: 'Un solo reactivo genera dos productos → descomposición.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Las compresas químicas calientes para manos liberan calor al activarse.', enunciado: '¿Cómo es la energía de los productos frente a los reactivos en una reacción exotérmica?', opciones: ['Los productos tienen menor energía que los reactivos; la diferencia se libera como calor.', 'Los productos tienen mayor energía.', 'Ambos tienen energía cero.', 'No hay cambio de energía.'], correcta: 'A', explicacion: 'ΔH = E_productos − E_reactivos < 0.' },
        { nivel: 3, competencia: 'uso', contexto: 'Al balancear __ Al + __ O₂ → __ Al₂O₃:', enunciado: 'Los coeficientes correctos son:', opciones: ['4, 3, 2', '2, 3, 1', '2, 2, 1', '3, 2, 2'], correcta: 'A', explicacion: '4 Al + 3 O₂ → 2 Al₂O₃.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Al mezclar 20 g de ácido con 15 g de carbonato en un vaso abierto, la balanza marca 31 g al terminar el burbujeo.', enunciado: '¿Cuántos gramos de gas CO₂ escaparon del vaso?', opciones: ['4 g', '31 g', '35 g', '15 g'], correcta: 'A', explicacion: 'Masa inicial 20 + 15 = 35 g; 35 − 31 = 4 g de CO₂ liberado.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al quemar gas natural (CH₄) con falta de oxígeno (combustión incompleta) se produce monóxido de carbono (CO, gas tóxico) y hollín (C) en lugar de solo CO₂.', enunciado: '¿Qué precaución explica la química para evitar intoxicación por CO en estufas?', opciones: ['Garantizar buena ventilación (oxígeno suficiente) para que ocurra combustión completa formando CO₂ y H₂O.', 'Cerrar todas las ventanas.', 'Agregar agua a la llama.', 'Usar menos aire en el quemador.'], correcta: 'A', explicacion: 'Exceso de O₂ asegura combustión completa hacia CO₂ en vez de CO tóxico.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'La fotosíntesis sigue 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂.', enunciado: '¿Por qué es un proceso endotérmico?', opciones: ['Porque absorbe energía solar para construir enlaces de mayor energía en la glucosa.', 'Porque libera calor intenso.', 'Porque destruye átomos de carbono.', 'Porque ocurre sin luz.'], correcta: 'A', explicacion: 'Requiere aporte continuo de energía (ΔH > 0).' },
        { nivel: 7, competencia: 'uso', contexto: 'Balancea: __ Fe₂O₃ + __ CO → __ Fe + __ CO₂.', enunciado: 'Los coeficientes correctos son:', opciones: ['1, 3, 2, 3', '1, 2, 2, 2', '2, 3, 4, 3', '1, 1, 2, 1'], correcta: 'A', explicacion: 'Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂ (2 Fe, 3 C, 6 O en cada lado).' },
        { nivel: 8, competencia: 'explicacion', contexto: 'En un perfil energético, los reactivos están a 40 kJ, el pico a 110 kJ y los productos a 90 kJ.', enunciado: '¿Cuál es el valor de Ea y ΔH?', opciones: ['Ea = 70 kJ y ΔH = +50 kJ (endotérmica).', 'Ea = 50 kJ y ΔH = −70 kJ.', 'Ea = 110 kJ y ΔH = +90 kJ.', 'Ea = 20 kJ y ΔH = −50 kJ.'], correcta: 'A', explicacion: 'Ea = 110 − 40 = 70 kJ; ΔH = 90 − 40 = +50 kJ.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante quiere demostrar la ley de conservación de la masa usando bicarbonato + vinagre.', enunciado: '¿Cuál montaje experimental es el correcto para probar que la masa NO cambia?', opciones: ['Realizar la reacción dentro de una botella plástica bien sellada o matraz con globo acoplado sobre la balanza para retener el gas CO₂.', 'Hacerla en un vaso abierto.', 'Hervir el vinagre antes de pesar.', 'Pesar solo el bicarbonato.'], correcta: 'A', explicacion: 'Un sistema cerrado impide el escape de gases y permite verificar m_inicial = m_final.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'La combustión de 1 mol de CH₄ libera 890 kJ, mientras la de 1 mol de C₃H₈ libera 2.220 kJ.', enunciado: 'Si se queman 2 moles de CH₄ vs. 1 mol de C₃H₈, ¿cuál libera más calor total?', opciones: ['1 mol de C₃H₈ (2.220 kJ) libera más calor que 2 moles de CH₄ (1.780 kJ).', '2 moles de CH₄ liberan más calor.', 'Ambos liberan exactamente igual energía.', 'Ninguno libera calor.'], correcta: 'A', explicacion: '2 × 890 = 1.780 kJ < 2.220 kJ.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 8, { fase1, fase2, fase3, fase4 });
    }
})();

