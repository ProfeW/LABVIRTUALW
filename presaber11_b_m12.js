/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 12:
   FLUJO DE ENERGÍA, REDES TRÓFICAS Y CICLOS BIOGEOQUÍMICOS
   - Simulador Bio-Cyber-Lab: "EcoRed: Simulador Trófico y Ciclos"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Productores, Consumidores y Descomponedores', 'Regla del 10% (Flujo Unidireccional)', 'Efectos Cascada en Redes Tróficas', 'Ciclo del Carbono y del Agua', 'Ciclo del Nitrógeno (Bacterias Fijadoras)'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-arrows-spin"></i> 1. Energía (Unidireccional) vs. Materia (Cíclica)</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-fire" style="color:#f59e0b;"></i> Regla del 10%</h4>
                    <p>Solo ~<strong>10%</strong> de la energía química pasa de un nivel trófico al siguiente; el <strong>90%</strong> se disipa como calor. Por eso las pirámides energéticas siempre son más anchas en la base.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-diagram-project" style="color:#2ecc71;"></i> Redes Tróficas y Cascadas</h4>
                    <p>Las flechas apuntan <strong>hacia quien come</strong> (dirección del flujo de energía). Extinguir un depredador tope provoca explosión de herbívoros y caída de plantas (efecto cascada).</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-bacteria" style="color:#38bdf8;"></i> Descomponedores y Nitrógeno</h4>
                    <p>Hongos y bacterias reciclan materia orgánica en minerales. Las <strong>bacterias fijadoras</strong> convierten N<sub>2</sub> atmosférico en amonio/nitratos asimilables por plantas.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Cálculo de la Regla del 10%', contenidoHtml: '<p>Productores: 20.000 kcal → Herbívoros (1°): 2.000 kcal → Carnívoros (2°): 200 kcal → Depredador tope (3°): <strong>20 kcal</strong>.</p>' },
            { titulo: '¿Qué pasa si mueren todas las bacterias del suelo?', contenidoHtml: '<p>Se bloquea la descomposición y la fijación de nitrógeno: se acumula materia muerta y las plantas mueren por falta de nitratos.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'uso', contexto: 'En una sabana, los pastos captan 100.000 kcal/m²·año.', enunciado: '¿Cuánta energía aproximada llega a los leones (consumidores secundarios)?', opciones: ['1.000 kcal/m²·año.', '10.000 kcal/m²·año.', '100.000 kcal/m²·año.', '90.000 kcal/m²·año.'], correcta: 'A', explicacion: '100.000 → 10.000 (cebras) → 1.000 (leones).', distractores: { B: 'Es el nivel primario.', C: 'Se pierde 90% por nivel.', D: 'El 90% se disipa como calor.' } },
            { nivel: 5, competencia: 'explicacion', contexto: 'En un bosque: Pasto → Conejo → Zorro → Águila. Si una caza ilegal extingue a todos los zorros:', enunciado: '¿Qué efecto cascada inicial ocurrirá?', opciones: ['Aumentan los conejos por falta de depredador y disminuye el pasto por sobreconsumo.', 'Desaparecen los conejos inmediatamente.', 'Aumenta el pasto al triple.', 'Los conejos comen águilas.'], correcta: 'A', explicacion: 'Menos depredador → más presas → menor biomasa vegetal.', distractores: { B: 'Al contrario, crecen.', C: 'El exceso de conejos reduce el pasto.', D: 'Son herbívoros.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Al comparar una leguminosa (fríjol) con nódulos de bacterias <em>Rhizobium</em> vs. una sin bacterias en suelo pobre en nitratos, solo la primera crece vigorosa.', enunciado: '¿Qué proceso bioquímico realizan estas bacterias simbiontes?', opciones: ['Fijación biológica de nitrógeno (convierten N₂ del aire en amonio aprovechable por la planta).', 'Fotosíntesis subterránea.', 'Eliminación de agua.', 'Fermentación láctica.'], correcta: 'A', explicacion: 'Las plantas no pueden romper el triple enlace del N₂ sin bacterias fijadoras.', distractores: { B: 'No hay luz bajo tierra.', C: 'No es su función.', D: 'No aplica.' } }
        ]
    };

    const fase2 = {
        titulo: 'EcoRed: Simulador de Efectos Cascada & Pirámide del 10%',
        descripcion: 'Aplica perturbaciones a una red trófica (extinguir depredador tope, eliminar bacterias fijadoras o variar la energía solar) y observa el impacto en la pirámide energética y biomasas (Chart.js).',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b12-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Energía Productores (kcal)</span><strong id="b12-e-v" style="color:#2ecc71;">10.000</strong></div>
                                <input type="range" id="b12-e" min="1000" max="50000" step="1000" value="10000" style="width:100%; accent-color:#2ecc71;">
                            </div>
                            <label style="font-size:0.84rem; display:flex; gap:8px; align-items:center;"><input type="checkbox" id="b12-ext-dep" style="accent-color:#ef4444;"> Extinguir Depredador Tope (Jaguar)</label>
                            <label style="font-size:0.84rem; display:flex; gap:8px; align-items:center;"><input type="checkbox" id="b12-no-bac" style="accent-color:#f59e0b;"> Eliminar Bacterias Fijadoras de N₂</label>
                            <div id="b12-info" style="font-size:0.82rem; background:rgba(0,0,0,0.45); padding:12px; border-radius:10px; border:1px solid rgba(46,204,113,0.25);"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <canvas id="b12-chart" height="170"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b12-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO INFINITO: REGLA DEL 10% Y CASCADAS</strong>
                        <span id="b12-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b12-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #2ecc71; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b12-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b12-rfb" class="ps-feedback-box"></div>
                    <button id="b12-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Reto Trófico</button>
                </div>
            `;

            const rE = document.getElementById('b12-e');
            const chkDep = document.getElementById('b12-ext-dep');
            const chkBac = document.getElementById('b12-no-bac');
            let chart = null;

            function renderLibre() {
                const e0 = Number(rE.value);
                document.getElementById('b12-e-v').textContent = e0.toLocaleString('es-CO');
                const extD = chkDep.checked, noB = chkBac.checked;

                let prod = 100, herb = 100, carn = 100, tope = 100;
                const notas = [];
                if (extD) { tope = 0; carn = 145; herb = 68; prod = 122; notas.push('Sin Jaguar → crecen carnívoros medianos → caen herbívoros (cascada trófica).'); }
                if (noB) { prod = Math.round(prod * 0.35); herb = Math.round(herb * 0.4); carn = Math.round(carn * 0.4); tope = Math.round(tope * 0.35); notas.push('Sin bacterias fijadoras de N₂ → colapsa la productividad vegetal y toda la red.'); }

                document.getElementById('b12-info').innerHTML = `
                    <strong>Pirámide Energética (10%):</strong><br>
                    • Productores: <strong>${e0.toLocaleString('es-CO')} kcal</strong><br>
                    • Herbívoros (1°): <strong>${(e0 * 0.1).toLocaleString('es-CO')} kcal</strong><br>
                    • Carnívoros (2°): <strong>${(e0 * 0.01).toLocaleString('es-CO')} kcal</strong><br>
                    • Tope (3°): <strong>${(e0 * 0.001).toLocaleString('es-CO')} kcal</strong>
                    ${notas.length ? `<div style="color:#fde68a; margin-top:6px;">⚠ ${notas.join(' ')}</div>` : ''}
                `;

                const ctx = document.getElementById('b12-chart');
                if (chart) chart.destroy();
                if (typeof Chart !== 'undefined') {
                    chart = new Chart(ctx, {
                        type: 'bar',
                        data: { labels: ['Productores', 'Herbívoros', 'Carnívoros 2°', 'Depredador Tope'], datasets: [{ label: 'Biomasa relativa (%) tras perturbación', data: [prod, herb, carn, tope], backgroundColor: ['#2ecc71', '#38bdf8', '#f59e0b', '#ef4444'] }] },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 160 } } }
                    });
                }
            }

            let aciertos = 0;
            function nuevoReto() {
                const base = [10000, 20000, 50000, 80000][Math.floor(Math.random() * 4)];
                const nv = Math.random() < 0.5 ? 2 : 3;
                const okVal = nv === 2 ? base * 0.01 : base * 0.001;
                document.getElementById('b12-rq').innerHTML = `Los productores de un ecosistema fijan <strong>${base.toLocaleString('es-CO')} kcal</strong>. Aplicando la <strong>regla del 10%</strong>, ¿cuántas kcal quedan disponibles para los <strong>${nv === 2 ? 'consumidores secundarios (nivel 3)' : 'consumidores terciarios (nivel 4)'}</strong>?`;
                document.getElementById('b12-rfb').className = 'ps-feedback-box';
                const opts = [base * 0.1, base * 0.01, base * 0.001, base * 0.5];
                const box = document.getElementById('b12-ropts');
                box.innerHTML = opts.map(v => `<button class="ps-phase-btn" data-v="${v}">${v.toLocaleString('es-CO')} kcal</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = Number(b.dataset.v) === okVal;
                        if (ok) aciertos++;
                        document.getElementById('b12-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b12-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = ok ? `<strong>✔ ¡Exacto!</strong> Cada salto divide por 10 → ${okVal.toLocaleString('es-CO')} kcal.` : `<strong>✘ Era ${okVal.toLocaleString('es-CO')} kcal.</strong> Recuerda dividir por 10 en cada nivel trófico.`;
                    };
                });
            }

            [rE, chkDep, chkBac].forEach(el => el.oninput = renderLibre);
            document.getElementById('b12-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b12-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b12-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'En una red trófica, las flechas conectan los organismos (ej. Pasto → Saltamontes → Rana).', enunciado: '¿Qué indica exactamente el sentido de la flecha?', opciones: ['La dirección en que fluye la energía y la materia (de quien es comido hacia quien come).', 'Quién persigue a quién sin comerlo.', 'El tamaño de los animales.', 'La cantidad de agua.'], correcta: 'A', explicacion: 'Las flechas representan la transferencia de energía y biomasa.' },
        { nivel: 2, competencia: 'uso', contexto: 'Los hongos y bacterias saprófitos degradan hojas caídas y cadáveres en el bosque.', enunciado: '¿Qué papel ecológico vital cumplen estos descomponedores?', opciones: ['Reciclan la materia orgánica convirtiéndola nuevamente en nutrientes minerales disponibles para las plantas.', 'Captan energía solar directa.', 'Son depredadores tope.', 'Eliminan todo el carbono del planeta.'], correcta: 'A', explicacion: 'Sin descomponedores se detendrían los ciclos de materia.' },
        { nivel: 3, competencia: 'explicacion', contexto: 'La energía entra a los ecosistemas como luz solar y fluye por los niveles tróficos, pero NO puede reciclarse como el carbono o el nitrógeno.', enunciado: '¿Por qué el flujo de energía es unidireccional?', opciones: ['Porque en cada transformación metabólica gran parte se disipa al ambiente como calor irrecuperable para la fotosíntesis.', 'Porque las plantas destruyen la energía.', 'Porque el Sol solo alumbra un día.', 'Porque los carnívoros guardan el 100% de energía.'], correcta: 'A', explicacion: 'El calor disipado (2ª ley de la termodinámica) no puede volver a usarse como luz solar.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se mide la energía contenida en 4 niveles tróficos de un lago:', visualHtml: `<table class="ps-table"><thead><tr><th>Nivel</th><th>Algas</th><th>Zooplancton</th><th>Pez pequeño</th><th>Pez grande</th></tr></thead><tbody><tr><td>Energía (kcal)</td><td>40.000</td><td>4.100</td><td>390</td><td>42</td></tr></tbody></table>`, enunciado: '¿Qué porcentaje aproximado de energía se transfiere entre cada nivel?', opciones: ['Cerca del 10% (regla del diezmo ecológico).', '50%.', '90%.', '100%.'], correcta: 'A', explicacion: '4.100/40.000 ≈ 10%; 390/4.100 ≈ 9,5%.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'La quema masiva de carbón y petróleo altera el ciclo natural del carbono.', enunciado: '¿Cómo modifica esta actividad el equilibrio del ciclo del carbono?', opciones: ['Libera rápidamente a la atmósfera carbono que estuvo almacenado bajo tierra durante millones de años, superando la capacidad de absorción de bosques y océanos.', 'Elimina todo el CO₂ atmosférico.', 'Detiene la respiración de los animales.', 'Convierte el carbono en nitrógeno.'], correcta: 'A', explicacion: 'Desequilibra el balance entre emisiones y sumideros naturales.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'En una red trófica: Trigo → Ratón → Serpiente → Halcón. Un agricultor extermina a todas las serpientes del campo.', enunciado: '¿Qué problema agrícola inesperado puede provocar esta acción?', opciones: ['Una plaga de ratones que destruye el cultivo de trigo, al perder su principal depredador.', 'Desaparición total del trigo por falta de serpientes que lo polinicen.', 'Aumento inmediato de halcones.', 'Ningún cambio.'], correcta: 'A', explicacion: 'Las serpientes controlan biológicamente a los roedores.' },
        { nivel: 7, competencia: 'uso', contexto: 'En el ciclo del nitrógeno, las bacterias desnitrificantes en suelos anegados convierten nitratos (NO₃⁻) de nuevo en gas N₂.', enunciado: '¿Qué función cumple la desnitrificación en el ciclo global?', opciones: ['Cierra el ciclo devolviendo el nitrógeno a la atmósfera.', 'Fija N₂ en las raíces.', 'Produce glucosa.', 'Crea oxígeno puro.'], correcta: 'A', explicacion: 'Completa el retorno del nitrógeno del suelo al reservorio atmosférico.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Se requieren aproximadamente 10 kg de grano para producir 1 kg de carne de res.', enunciado: '¿Qué principio ecológico explica por qué una dieta basada en vegetales sostiene a más personas por hectárea que una dieta basada en carne?', opciones: ['La regla del 10%: al alimentarse directamente de productores se evita la pérdida del 90% de energía en el nivel de herbívoros.', 'Las plantas tienen más proteínas que cualquier animal.', 'Las vacas no comen plantas.', 'La carne no tiene calorías.'], correcta: 'A', explicacion: 'Cada escalón trófico adicional disipa ~90% de la energía original.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un ecólogo compara dos ecosistemas: Ecosistema A (una sola cadena simple de 4 especies) y Ecosistema B (una red trófica compleja con 30 especies interconectadas).', enunciado: '¿Cuál ecosistema es más resiliente si se extingue una especie de insecto herbívoro?', opciones: ['El Ecosistema B, porque los depredadores tienen múltiples presas alternativas que amortiguan la perturbación.', 'El Ecosistema A.', 'Ambos colapsan igual.', 'Ninguno tiene depredadores.'], correcta: 'A', explicacion: 'Mayor biodiversidad y conectividad en redes tróficas confiere mayor estabilidad.' },
        { nivel: 10, competencia: 'explicacion', contexto: 'La deforestación de la Amazonía reduce la evapotranspiración vegetal a gran escala.', enunciado: '¿Cómo impacta esto directamente el ciclo del agua regional?', opciones: ['Disminuye la humedad atmosférica ("ríos voladores") reduciendo las lluvias en amplias regiones de Sudamérica.', 'Aumenta las lluvias torrenciales permanentes en el desierto.', 'No tiene ninguna relación con el ciclo del agua.', 'Congela el río Amazonas.'], correcta: 'A', explicacion: 'Los bosques reciclan enormes volúmenes de vapor de agua hacia la atmósfera.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'Los organismos capaces de fabricar materia orgánica a partir de luz solar y CO₂ ocupan el primer nivel trófico.', enunciado: '¿Cómo se denominan?', opciones: ['Productores (autótrofos).', 'Consumidores terciarios.', 'Descomponedores.', 'Parásitos.'], correcta: 'A', explicacion: 'Plantas, algas y cianobacterias son los productores primarios.' },
        { nivel: 2, competencia: 'uso', contexto: 'En la cadena Alga → Pez herbívoro → Pez carnívoro → Garzas, ¿qué nivel ocupa el Pez carnívoro?', enunciado: 'Identifica su posición:', opciones: ['Consumidor secundario (tercer nivel trófico).', 'Productor.', 'Consumidor primario.', 'Descomponedor.'], correcta: 'A', explicacion: 'Alga (prod) → Pez herbívoro (1°) → Pez carnívoro (2°).' },
        { nivel: 3, competencia: 'explicacion', contexto: 'En una finca rotan cultivos de maíz con cultivos de fríjol o arveja (leguminosas) sin usar fertilizantes sintéticos.', enunciado: '¿Por qué esta rotación tradicional recupera la fertilidad del suelo?', opciones: ['Porque las bacterias simbióticas en las raíces de las leguminosas fijan nitrógeno atmosférico enriqueciendo el suelo para el siguiente cultivo.', 'Porque el fríjol fabrica agua.', 'Porque el maíz no usa nitrógeno.', 'Porque elimina las lombrices.'], correcta: 'A', explicacion: 'La simbiosis leguminosa–Rhizobium repone nitratos naturalmente.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'En un ecosistema marino, el fitoplancton fija 5.000 kcal. Si el zooplancton recibe 500 kcal y las sardinas 50 kcal:', enunciado: '¿Cuánta energía se disipó como calor al pasar del fitoplancton al zooplancton?', opciones: ['4.500 kcal (el 90%).', '500 kcal.', '50 kcal.', '5.000 kcal.'], correcta: 'A', explicacion: '5.000 − 500 = 4.500 kcal perdidas en respiración y calor.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al reintroducir lobos en el Parque Yellowstone en 1995, los bosques de sauces junto a los ríos volvieron a crecer vigorosamente.', enunciado: '¿Cómo pudieron los lobos (carnívoros) hacer crecer más árboles?', opciones: ['Mediante una cascada trófica: los lobos redujeron y ahuyentaron a los ciervos de las orillas, permitiendo la regeneración de los árboles.', 'Porque los lobos siembran semillas.', 'Porque los lobos comen pasto.', 'Por simple coincidencia sin relación ecológica.'], correcta: 'A', explicacion: 'El control tope-abajo (top-down) regula a los herbívoros y protege la vegetación.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un gráfico muestra el CO₂ atmosférico de un bosque templado durante 24 horas: baja al mediodía y sube en la madrugada.', visualHtml: `<table class="ps-table"><thead><tr><th>Hora</th><th>6:00</th><th>12:00</th><th>18:00</th><th>24:00</th></tr></thead><tbody><tr><td>CO₂ (ppm)</td><td>440</td><td>385</td><td>405</td><td>448</td></tr></tbody></table>`, enunciado: '¿Qué procesos del ciclo del carbono explican esta oscilación diaria?', opciones: ['Al mediodía la fotosíntesis absorbe más CO₂ del que se respira; de noche solo ocurre respiración, liberando CO₂.', 'De noche las plantas absorben CO₂.', 'Al mediodía se detiene la fotosíntesis.', 'El viento elimina el carbono al mediodía.'], correcta: 'A', explicacion: 'Balance diario entre fotosíntesis diurna y respiración continua.' },
        { nivel: 7, competencia: 'uso', contexto: 'Un oso pardo se alimenta tanto de bayas silvestres como de salmones.', enunciado: '¿Qué niveles tróficos puede ocupar simultáneamente en la red trófica?', opciones: ['Consumidor primario (al comer bayas) y consumidor secundario/terciario (al comer salmones), por ser omnívoro.', 'Solo productor.', 'Solo descomponedor.', 'Únicamente herbívoro.'], correcta: 'A', explicacion: 'Los omnívoros ocupan múltiples niveles tróficos.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'En una pirámide de números de un bosque, 1 solo árbol gigante puede sostener a 10.000 insectos herbívoros (pirámide invertida en números), pero la pirámide de ENERGÍA nunca se invierte.', enunciado: '¿Por qué la pirámide de energía JAMÁS puede invertirse?', opciones: ['Porque las leyes de la termodinámica impiden que un nivel superior contenga más energía útil que la captada por el nivel inferior que lo alimenta.', 'Porque siempre hay más lobos que árboles.', 'Porque los insectos no gastan energía.', 'Porque los árboles tienen menos energía que un insecto.'], correcta: 'A', explicacion: 'La conservación y disipación de energía garantizan siempre menor energía en niveles superiores.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Si un fungicida masivo destruye el 90% de los hongos del suelo en un bosque húmedo, ¿qué sucederá en los siguientes 5 años?', enunciado: 'Predice la consecuencia ecosistémica:', opciones: ['Se acumulará hojarasca sin descomponer, bajarán los nutrientes minerales del suelo y se afectará el crecimiento de los árboles.', 'Los árboles crecerán el doble de rápido.', 'Aumentarán los nitratos infinitamente.', 'No ocurrirá ningún cambio.'], correcta: 'A', explicacion: 'Los hongos son descomponedores clave y forman micorrizas esenciales para las raíces.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'A diferencia del carbono y el nitrógeno, el fósforo (P) casi no tiene fase gaseosa en la atmósfera y se libera lentamente por erosión de rocas.', enunciado: '¿Por qué la pérdida de fósforo por erosión agrícola hacia el fondo marino preocupa tanto a los ecólogos?', opciones: ['Porque su retorno geológico a los continentes tarda millones de años, convirtiéndolo en un nutriente limitante crítico para los ecosistemas y la agricultura.', 'Porque el fósforo se evapora rápido hacia las nubes.', 'Porque las plantas no necesitan fósforo para su ADN ni ATP.', 'Porque el fósforo destruye el agua.'], correcta: 'A', explicacion: 'El ciclo del fósforo es sedimentario y lento; el ADN y el ATP dependen de grupos fosfato.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 12, { fase1, fase2, fase3, fase4 });
})();

