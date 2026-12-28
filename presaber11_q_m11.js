/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 11:
   VELOCIDAD DE REACCIÓN Y EQUILIBRIO QUÍMICO
   - Simulador Cyber-Lab: "CineQuilibra: Control de Reacción" (Chart.js doble + Le Châtelier)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const SVG_CATALIZADOR = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-bolt"></i> EFECTO REAL DE UN CATALIZADOR SOBRE LA ENERGÍA DE ACTIVACIÓN (Ea)
        </div>
        <svg viewBox="0 0 820 190" width="100%" style="max-height:190px; display:block;">
            <line x1="65" y1="160" x2="770" y2="160" stroke="#64748b" stroke-width="2"/>
            <line x1="65" y1="15" x2="65" y2="160" stroke="#64748b" stroke-width="2"/>
            <!-- Sin catalizador -->
            <path d="M 80 95 L 220 95 Q 395 -15 570 135 L 740 135" fill="none" stroke="#ff3b6b" stroke-width="3" stroke-dasharray="6,4"/>
            <text x="395" y="28" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="800">Sin catalizador (Ea alta → lenta)</text>
            <!-- Con catalizador -->
            <path d="M 80 95 L 220 95 Q 395 45 570 135 L 740 135" fill="none" stroke="#2ecc71" stroke-width="3.5"/>
            <text x="395" y="80" text-anchor="middle" fill="#2ecc71" font-size="12" font-weight="800">Con catalizador (Ea menor → más rápida)</text>
            <text x="150" y="86" text-anchor="middle" fill="#cbd5e1" font-size="11">Reactivos</text>
            <text x="660" y="126" text-anchor="middle" fill="#cbd5e1" font-size="11">Productos (ΔH NO cambia)</text>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: ['Teoría de Colisiones Efectivas', 'Factores Cinéticos (T, [C], Superficie)', 'Función Real de los Catalizadores', 'Equilibrio Dinámico Reversible', 'Principio de Le Châtelier'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-gauge-high"></i> 1. Cinética Química y Factores de Velocidad</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-burst" style="color:#38bdf8;"></i> 4 Factores que Aceleran una Reacción</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>↑ Temperatura:</strong> moléculas más rápidas → más choques con energía ≥ Ea.</li>
                        <li><strong>↑ Concentración:</strong> más partículas por volumen → mayor frecuencia de choques.</li>
                        <li><strong>↑ Superficie de contacto:</strong> un sólido pulverizado reacciona mucho más rápido que una pastilla entera.</li>
                        <li><strong>Catalizador:</strong> disminuye la <strong>Energía de Activación (Ea)</strong> sin consumirse ni alterar el ΔH ni el rendimiento final.</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-arrows-left-right" style="color:#a855f7;"></i> Equilibrio Químico Dinámico (⇌)</h4>
                    <p>Se alcanza cuando la <strong>velocidad directa = velocidad inversa</strong>. Las concentraciones permanecen constantes (no necesariamente iguales), pero ambas reacciones siguen ocurriendo continuamente.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-scale-balanced" style="color:#2ecc71;"></i> Principio de Le Châtelier</h4>
                    <p>Si un sistema en equilibrio es perturbado (cambio de concentración, presión o temperatura), el equilibrio se desplaza en la dirección que <strong>contrarreste</strong> dicha perturbación. <em>Nota clave:</em> un catalizador acelera ambos sentidos por igual y <strong>NO desplaza el equilibrio</strong>.</p>
                </div>
            </div>
            ${SVG_CATALIZADOR}
        `,
        ejemplos: [
            { titulo: 'Pastilla efervescente entera vs. pulverizada', contenidoHtml: `<p>Al triturar una pastilla de Alka-Seltzer se multiplica el <strong>área superficial</strong> expuesta al agua, produciendo más choques efectivos por segundo y reduciendo drásticamente el tiempo de reacción, aunque la cantidad total de CO₂ liberado es la misma.</p>` },
            { titulo: 'Aplicar Le Châtelier al Proceso Haber: N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) + calor', contenidoHtml: `<p><strong>• ↑ Presión:</strong> desplaza hacia menos moles de gas (4 mol → 2 mol: hacia <strong>NH₃</strong>).<br><strong>• ↓ Temperatura:</strong> como es exotérmica, enfriar desplaza hacia <strong>NH₃</strong>.<br><strong>• Catalizador de Fe:</strong> alcanza el equilibrio más rápido, pero NO aumenta la proporción final de NH₃.</p>` },
            { titulo: 'Control de variables en un experimento de velocidad', contenidoHtml: `<p>Para evaluar si la temperatura acelera la reacción Zn + HCl, debes mantener constantes la masa de Zn, su tamaño de partícula y la concentración/volumen de HCl, variando únicamente la temperatura.</p>` }
        ],
        preguntasModelo: [
            {
                nivel: 4, competencia: 'uso',
                contexto: 'Las enzimas del estómago actúan como catalizadores biológicos en la digestión de proteínas.',
                enunciado: '¿Cómo logra un catalizador acelerar una reacción química?',
                opciones: ['Ofreciendo una ruta alternativa con menor energía de activación (Ea) sin consumirse en el proceso.', 'Aumentando el calor liberado (ΔH) de los productos.', 'Aumentando la masa de los reactivos.', 'Desplazando el equilibrio hacia los productos sin cambiar la velocidad inversa.'],
                correcta: 'A', explicacion: 'Un catalizador reduce Ea y se recupera intacto al final; no cambia ΔH ni la posición de equilibrio.',
                distractores: { B: 'ΔH depende solo de reactivos y productos.', C: 'El catalizador no es un reactivo que aporte masa al producto.', D: 'Acelera igual la reacción directa y la inversa.' }
            },
            {
                nivel: 6, competencia: 'explicacion',
                contexto: 'En el equilibrio N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) (exotérmica), un ingeniero retira continuamente el NH₃ a medida que se forma.',
                enunciado: 'Según el Principio de Le Châtelier, ¿hacia dónde se desplaza el equilibrio?',
                opciones: ['Hacia la derecha (productos), consumiendo más N₂ y H₂ para reponer el NH₃ retirado.', 'Hacia la izquierda (reactivos).', 'No se desplaza en ninguna dirección.', 'La reacción se detiene por completo.'],
                correcta: 'A', explicacion: 'Al disminuir la concentración de un producto, el sistema compensa produciendo más NH₃.',
                distractores: { B: 'Eso reduciría aún más el NH₃.', C: 'Cambiar concentraciones sí desplaza el equilibrio.', D: 'Al contrario, favorece la producción.' }
            },
            {
                nivel: 8, competencia: 'indagacion',
                contexto: 'Un estudiante mide el tiempo que tarda 1 g de Mg en disolverse en 50 mL de HCl bajo 4 condiciones:',
                visualHtml: `<table><thead><tr><th>Ensayo</th><th>Forma del Mg</th><th>[HCl]</th><th>T (°C)</th><th>Tiempo (s)</th></tr></thead><tbody><tr><td>1</td><td>Cinta entera</td><td>1 M</td><td>20</td><td>95</td></tr><tr><td>2</td><td>Polvo fino</td><td>1 M</td><td>20</td><td>24</td></tr><tr><td>3</td><td>Cinta entera</td><td>2 M</td><td>20</td><td>48</td></tr><tr><td>4</td><td>Cinta entera</td><td>1 M</td><td>40</td><td>32</td></tr></tbody></table>`,
                enunciado: '¿Qué pareja de ensayos demuestra específicamente el efecto de la superficie de contacto sobre la velocidad?',
                opciones: ['Ensayos 1 y 2, porque solo cambia la forma del Mg (cinta vs. polvo) manteniendo constantes [HCl] y T.', 'Ensayos 2 y 3.', 'Ensayos 3 y 4.', 'Ensayos 1 y 4.'],
                correcta: 'A', explicacion: '1 y 2 mantienen fija [HCl]=1 M y T=20 °C, variando únicamente el área superficial.',
                distractores: { B: 'Cambian forma y concentración a la vez.', C: 'Cambian concentración y temperatura.', D: 'Evalúan el efecto de la temperatura.' }
            }
        ]
    };

    const fase2 = {
        titulo: 'CineQuilibra: Control de Cinética y Equilibrio (Haber)',
        descripcion: 'Manipula T, Presión, tamaño de partícula y Catalizador en N₂ + 3H₂ ⇌ 2NH₃ + calor. Observa simultáneamente la curva de equilibrio y el perfil de Ea.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 300px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Temperatura</span><strong id="cq-t-v" style="color:#f59e0b;">400 °C</strong></div>
                            <input type="range" id="cq-t" min="200" max="600" step="25" value="400" style="width:100%; accent-color:#f59e0b;">
                        </div>
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Presión</span><strong id="cq-p-v" style="color:#38bdf8;">150 atm</strong></div>
                            <input type="range" id="cq-p" min="50" max="300" step="25" value="150" style="width:100%; accent-color:#38bdf8;">
                        </div>
                        <div>
                            <label style="font-size:0.8rem; color:#94a3b8;">Superficie del Catalizador/Sólido:</label>
                            <select id="cq-surf" style="width:100%; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); margin-top:4px;">
                                <option value="1">Bloque entero (baja área)</option>
                                <option value="2.2" selected>Polvo fino (alta área)</option>
                            </select>
                        </div>
                        <label style="display:flex; align-items:center; gap:10px; background:rgba(46,204,113,0.12); border:1px solid rgba(46,204,113,0.35); padding:10px; border-radius:10px; cursor:pointer; font-size:0.85rem; font-weight:700;">
                            <input type="checkbox" id="cq-cat" style="transform:scale(1.2); accent-color:#2ecc71;">
                            <span>Agregar Catalizador (Fe)</span>
                        </label>
                        <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(0,242,254,0.2); border-radius:10px; padding:12px; font-size:0.82rem; display:flex; flex-direction:column; gap:5px;">
                            <div>Velocidad relativa: <strong id="cq-vel" style="color:#00f2fe;">—</strong></div>
                            <div>Rendimiento NH₃ en equilibrio: <strong id="cq-eq" style="color:#2ecc71;">—</strong></div>
                            <div>Energía de Activación (Ea): <strong id="cq-ea" style="color:#f59e0b;">—</strong></div>
                        </div>
                    </div>
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:14px;">
                        <div style="height:290px; position:relative;"><canvas id="cq-chart"></canvas></div>
                    </div>
                </div>
            `;

            const rngT = document.getElementById('cq-t');
            const rngP = document.getElementById('cq-p');
            const selS = document.getElementById('cq-surf');
            const chkC = document.getElementById('cq-cat');
            let chart = null;

            function update() {
                const T = Number(rngT.value), P = Number(rngP.value), surf = Number(selS.value), cat = chkC.checked;
                document.getElementById('cq-t-v').textContent = `${T} °C`;
                document.getElementById('cq-p-v').textContent = `${P} atm`;

                // Rendimiento de equilibrio (exotérmica: favorece baja T y alta P; catalizador NO lo cambia)
                const eqNH3 = Math.max(10, Math.min(92, Math.round(55 + (P - 150) * 0.16 - (T - 400) * 0.14)));
                // Constante de velocidad (favorece alta T, alta superficie y catalizador)
                const kVel = ((T / 250) * surf * (cat ? 2.4 : 1.0));
                const ea = cat ? '45 kJ/mol (Reducida)' : '95 kJ/mol (Sin catalizador)';

                document.getElementById('cq-vel').textContent = `${kVel.toFixed(1)}×`;
                document.getElementById('cq-eq').textContent = `${eqNH3}% NH₃`;
                document.getElementById('cq-ea').textContent = ea;

                const times = [0, 1, 2, 3, 4, 5, 6, 8, 10];
                const nh3Curve = times.map(t => Number((eqNH3 * (1 - Math.exp(-0.28 * kVel * t))).toFixed(1)));
                const reactCurve = times.map((t, i) => Number((100 - nh3Curve[i]).toFixed(1)));

                if (chart) chart.destroy();
                chart = new Chart(document.getElementById('cq-chart').getContext('2d'), {
                    type: 'line',
                    data: {
                        labels: times.map(t => `${t} min`),
                        datasets: [
                            { label: '% Producto NH₃', data: nh3Curve, borderColor: '#2ecc71', backgroundColor: 'rgba(46,204,113,0.12)', borderWidth: 3, fill: true, tension: 0.3 },
                            { label: '% Reactivos (N₂ + H₂)', data: reactCurve, borderColor: '#38bdf8', borderWidth: 2.5, borderDash: [5, 3], tension: 0.3 }
                        ]
                    },
                    options: {
                        responsive: true, maintainAspectRatio: false, animation: false,
                        scales: {
                            x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } },
                            y: { min: 0, max: 100, title: { display: true, text: 'Composición (%)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        },
                        plugins: { legend: { labels: { color: '#e2e8f0' } } }
                    }
                });
            }

            rngT.oninput = update; rngP.oninput = update; selS.onchange = update; chkC.onchange = update;
            update();
            return { setMode: () => {} };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Los alimentos se guardan en la nevera (4 °C) para evitar que se descompongan rápidamente.', enunciado: '¿Por qué la baja temperatura retrasa la descomposición?', opciones: ['Porque disminuye la energía cinética molecular y reduce la frecuencia de colisiones efectivas.', 'Porque congela las bacterias en oro.', 'Porque aumenta la concentración de oxígeno.', 'Porque actúa como catalizador.'], correcta: 'A', explicacion: 'Menor temperatura → menor velocidad de reacción.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Un tronco de madera arde lentamente, pero el mismo tronco convertido en aserrín puede arder en segundos.', enunciado: '¿Qué factor cinético explica esta enorme diferencia?', opciones: ['Aumento del área superficial de contacto con el oxígeno del aire.', 'Cambio en la fórmula química de la madera.', 'Disminución de la energía de activación por catalizador.', 'Aumento de la presión atmosférica.'], correcta: 'A', explicacion: 'Mayor superficie de contacto aumenta las colisiones efectivas por segundo.' },
        { nivel: 3, competencia: 'uso', contexto: 'En una reacción reversible A + B ⇌ C + D en equilibrio dinámico:', enunciado: '¿Qué afirmación es SIEMPRE verdadera en el equilibrio?', opciones: ['La velocidad directa es igual a la velocidad inversa y las concentraciones permanecen constantes.', 'Las concentraciones de reactivos y productos son obligatoriamente iguales (50/50).', 'La reacción se detiene por completo.', 'Se agotan todos los reactivos.'], correcta: 'A', explicacion: 'Equilibrio dinámico = v_directa = v_inversa; concentraciones constantes.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En la descomposición de H₂O₂, agregar MnO₂ sólido acelera el burbujeo de O₂ y al final se recupera exactamente la misma masa de MnO₂.', enunciado: '¿Qué papel cumple el MnO₂?', opciones: ['Catalizador (disminuye Ea sin consumirse).', 'Reactivo límite.', 'Producto principal.', 'Inhibidor.'], correcta: 'A', explicacion: 'Acelera la reacción y se recupera intacto → catalizador.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'En el equilibrio endotérmico CaCO₃(s) + calor ⇌ CaO(s) + CO₂(g):', enunciado: '¿Hacia dónde se desplaza el equilibrio si aumentamos la temperatura?', opciones: ['Hacia la derecha (productos), absorbiendo el exceso de calor.', 'Hacia la izquierda (reactivos).', 'No se desplaza.', 'Desaparece el CaCO₃ sin formar CO₂.'], correcta: 'A', explicacion: 'En reacciones endotérmicas, el calor actúa como reactivo: ↑ T desplaza hacia productos.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Para el equilibrio 2 NO₂(g, café) ⇌ N₂O₄(g, incoloro) + calor, se sumerge un tubo sellado en agua con hielo y el gas se vuelve casi incoloro.', enunciado: '¿Qué explica el cambio de color café a incoloro al enfriar?', opciones: ['Al enfriar la reacción exotérmica se desplaza hacia la derecha formando N₂O₄ incoloro para liberar calor.', 'El frío destruye el nitrógeno.', 'Al enfriar se forma más NO₂ café.', 'El catalizador cambió el color.'], correcta: 'A', explicacion: 'Enfriar una exotérmica favorece el sentido directo (N₂O₄ incoloro).' },
        { nivel: 7, competencia: 'uso', contexto: 'En 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) (3 mol gas → 2 mol gas):', enunciado: 'Si aumentamos la presión reduciendo el volumen del reactor, ¿hacia dónde se desplaza el equilibrio?', opciones: ['Hacia la derecha (SO₃), donde hay menor número de moles gaseosos.', 'Hacia la izquierda (SO₂ y O₂).', 'No cambia porque todos son gases.', 'Se congela el SO₃.'], correcta: 'A', explicacion: 'Aumentar P desplaza hacia el lado con menos moles de gas (3 → 2).' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Un ingeniero agrega un catalizador de platino a un sistema que YA estaba en equilibrio químico.', enunciado: '¿Qué sucederá con las concentraciones de equilibrio?', opciones: ['No cambiarán en absoluto; el catalizador acelera por igual ambas direcciones pero no altera la posición de equilibrio.', 'Se duplicarán los productos.', 'Se duplicarán los reactivos.', 'Se invertirá el signo de ΔH.'], correcta: 'A', explicacion: 'Un catalizador solo reduce el tiempo para alcanzar el equilibrio, nunca modifica la composición final.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'En una gráfica [A] vs. tiempo, la concentración de A cae de 1,0 M a 0,3 M entre t = 0 y t = 4 min, y de t = 4 a t = 10 min se mantiene plana en 0,3 M.', enunciado: '¿Qué ocurrió exactamente a partir de t = 4 min?', opciones: ['El sistema alcanzó el equilibrio dinámico (v_directa = v_inversa) sin agotar por completo a A.', 'Se agotó totalmente el reactivo A.', 'La reacción se volvió irreversible.', 'El termómetro falló.'], correcta: 'A', explicacion: 'Cuando las concentraciones se vuelven constantes sin llegar a cero, se estableció el equilibrio.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En el proceso Haber (exotérmico), aunque temperaturas bajas favorecen el rendimiento teórico de NH₃, las industrias operan a ~450 °C con catalizador de hierro.', enunciado: '¿Cuál razón científica explica este compromiso industrial?', opciones: ['A bajas temperaturas la reacción sería demasiado lenta para ser rentable; 450 °C + catalizador logran una velocidad rápida con un rendimiento aceptable.', 'A 450 °C el catalizador cambia el equilibrio al 100%.', 'El hierro solo existe a 450 °C.', 'A bajas temperaturas el N₂ se vuelve sólido.'], correcta: 'A', explicacion: 'Compromiso cinético-termodinámico: velocidad práctica vs. rendimiento de equilibrio.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Dos tabletas efervescentes iguales se agregan a 100 mL de agua: una a 10 °C y otra a 60 °C.', enunciado: '¿Cuál se disuelve más rápido?', opciones: ['La del agua a 60 °C, por mayor energía cinética y choques efectivos.', 'La del agua a 10 °C.', 'Tardan exactamente lo mismo.', 'Ninguna reacciona.'], correcta: 'A', explicacion: 'Mayor temperatura aumenta la velocidad de reacción.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Un inhibidor (conservante) se agrega a un alimento para prolongar su vida útil.', enunciado: '¿Qué efecto tiene el inhibidor sobre la velocidad de oxidación del alimento?', opciones: ['La disminuye (aumenta la energía de activación efectiva o bloquea sitios activos).', 'La duplica.', 'Aumenta la temperatura del envase.', 'Convierte el alimento en plástico.'], correcta: 'A', explicacion: 'Un inhibidor reduce la rapidez de reacción.' },
        { nivel: 3, competencia: 'uso', contexto: 'En el equilibrio H₂(g) + I₂(g) ⇌ 2 HI(g) hay 2 moles de gas en reactivos y 2 moles de gas en productos.', enunciado: '¿Cómo afecta un aumento de presión al equilibrio de esta reacción?', opciones: ['No desplaza el equilibrio porque ambos lados tienen igual número de moles de gas (2 = 2).', 'Desplaza hacia la derecha.', 'Desplaza hacia la izquierda.', 'Detiene la reacción.'], correcta: 'A', explicacion: 'Sin diferencia de moles gaseosos (Δn = 0), la presión no desplaza el equilibrio.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se agrega ácido clorhídrico 3 M vs. 0,5 M a trozos idénticos de zinc a 25 °C.', enunciado: '¿Por qué el HCl 3 M libera burbujas de H₂ mucho más rápido?', opciones: ['Porque la mayor concentración aumenta el número de colisiones efectivas por segundo.', 'Porque el HCl 3 M tiene menor masa molar.', 'Porque el zinc cambia de elemento.', 'Porque disminuye el área superficial.'], correcta: 'A', explicacion: 'Mayor concentración → mayor frecuencia de colisiones.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Los convertidores catalíticos de los carros contienen platino y rodio para transformar CO y NOx tóxicos en CO₂ y N₂.', enunciado: '¿Por qué el platino del convertidor dura años sin agotarse?', opciones: ['Porque actúa como catalizador: acelera la reacción reduciendo Ea y se regenera intacto al final.', 'Porque reacciona formando gasolina.', 'Porque es un reactivo límite.', 'Porque se congela con los gases.'], correcta: 'A', explicacion: 'Los catalizadores no se consumen en la reacción global.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'En el equilibrio CO(g) + 2 H₂(g) ⇌ CH₃OH(g) + calor, se inyecta más gas CO al reactor.', enunciado: '¿Qué cambio ocurrirá para restablecer el equilibrio?', opciones: ['Se desplazará a la derecha produciendo más metanol (CH₃OH) y consumiendo H₂.', 'Se desplazará a la izquierda.', 'No habrá ningún cambio.', 'Desaparecerá el metanol.'], correcta: 'A', explicacion: 'Aumentar un reactivo desplaza hacia productos (Le Châtelier).' },
        { nivel: 7, competencia: 'uso', contexto: 'Al comparar la misma reacción con y sin catalizador en un diagrama de energía:', enunciado: '¿Qué magnitud permanece exactamente IGUAL en ambas curvas?', opciones: ['La diferencia de energía entre reactivos y productos (ΔH).', 'La energía de activación (Ea).', 'El tiempo para alcanzar el equilibrio.', 'La altura del pico del complejo activado.'], correcta: 'A', explicacion: 'El catalizador baja Ea pero deja invariable ΔH.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'En un vaso cerrado con agua líquida y vapor en equilibrio a 25 °C, el nivel del agua no baja.', enunciado: '¿Significa eso que el agua dejó de evaporarse?', opciones: ['No; la evaporación continúa, pero ocurre a la misma velocidad que la condensación (equilibrio dinámico).', 'Sí, las moléculas dejaron de moverse.', 'Sí, porque a 25 °C no existe vapor.', 'No, porque el agua se está congelando.'], correcta: 'A', explicacion: 'Equilibrio líquido-vapor: v_evaporación = v_condensación.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un grupo compara dos ensayos de CaCO₃ + HCl: en el Ensayo A usa mármol en polvo a 40 °C y en el B usa un bloque de mármol a 20 °C.', enunciado: '¿Por qué NO pueden concluir si fue la temperatura o el polvo lo que aceleró el Ensayo A?', opciones: ['Porque cambiaron dos variables independientes simultáneamente (temperatura y área superficial) sin control experimental.', 'Porque el mármol no reacciona con ácido.', 'Porque debieron usar distinto ácido en cada uno.', 'Porque 40 °C es menor que 20 °C.'], correcta: 'A', explicacion: 'Para aislar causas se debe variar solo una variable independiente a la vez.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'En la sangre, el equilibrio CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ regula el pH sanguíneo. Al hiperventilar se elimina excesivo CO₂ por los pulmones.', enunciado: 'Según Le Châtelier, ¿cómo responde el equilibrio al perder CO₂?', opciones: ['Se desplaza hacia la izquierda consumiendo H⁺ para reponer CO₂, lo que eleva el pH sanguíneo (alcalosis respiratoria).', 'Se desplaza hacia la derecha produciendo más H⁺.', 'No afecta el equilibrio ácido-base.', 'Congela el bicarbonato.'], correcta: 'A', explicacion: 'Al caer [CO₂], el sistema se desplaza a la izquierda reduciendo [H⁺] y subiendo el pH.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 11, { fase1, fase2, fase3, fase4 });
    }
})();

