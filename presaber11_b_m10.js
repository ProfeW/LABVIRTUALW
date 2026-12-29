/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 10:
   EVOLUCIÓN, SELECCIÓN NATURAL Y ESPECIACIÓN
   - Simulador Bio-Cyber-Lab: "EvoSim: Laboratorio de Selección Natural"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Lamarck vs. Darwin-Wallace', 'Requisitos de la Selección Natural', 'Resistencia a Antibióticos y Plaguicidas', 'Deriva Génica y Cuello de Botella', 'Especiación Alopátrica y Evidencias'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-paw"></i> 1. Mecanismos de la Evolución</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#ef4444;">
                    <h4><i class="fa-solid fa-ban" style="color:#ef4444;"></i> Trampa ICFES: Lamarckismo</h4>
                    <p>Descarta SIEMPRE opciones que digan que un organismo cambia <em>"por necesidad"</em>, <em>"se acostumbra"</em> o <em>"hereda lo que ejercitó en vida"</em>. ¡La evolución NO tiene intención!</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-check" style="color:#2ecc71;"></i> Selección Natural (Darwin)</h4>
                    <p>1) <strong>Variabilidad genética preexistente</strong> (mutaciones al azar) + 2) <strong>Presión ambiental</strong> + 3) <strong>Supervivencia y reproducción diferencial</strong> → cambia la frecuencia de alelos en la población.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-mountain" style="color:#38bdf8;"></i> Especiación y Deriva</h4>
                    <p><strong>Alopátrica:</strong> barrera geográfica corta el flujo génico hasta generar aislamiento reproductivo. <strong>Deriva génica:</strong> cambio aleatorio de frecuencias (muy fuerte en poblaciones pequeñas).</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Polillas del abedul durante la Revolución Industrial', contenidoHtml: '<p>En bosques claros predominaban polillas claras (camufladas). Cuando el hollín oscureció los troncos, las aves depredaron más a las claras y sobrevivieron/reprodujeron más las oscuras que <strong>ya existían</strong> por variación genética.</p>' },
            { titulo: 'Resistencia bacteriana a antibióticos', contenidoHtml: '<p>El antibiótico NO fabrica resistencia: selecciona a las bacterias que ya portaban una mutación aleatoria resistente.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'explicacion', contexto: 'Al aplicar un pesticida nuevo, muere el 95% de los insectos plaga, pero 5 generaciones después el 90% de la población es resistente.', enunciado: '¿Cuál explicación darwiniana es correcta?', opciones: ['El 5% sobreviviente ya tenía variantes genéticas resistentes; al reproducirse transmitieron esos alelos a la descendencia.', 'Los insectos decidieron volverse inmunes.', 'El pesticida enseñó a los insectos a resistir.', 'Todos los insectos mutaron igual al tocar el veneno.'], correcta: 'A', explicacion: 'Selección natural sobre variabilidad preexistente.', distractores: { B: 'Lamarckismo/finalismo.', C: 'Los aprendizajes no alteran el ADN.', D: 'Las mutaciones son aleatorias.' } },
            { nivel: 5, competencia: 'uso', contexto: 'Tras un incendio que mata al 98% de una población de venados al azar, los pocos sobrevivientes tienen frecuencias alélicas muy distintas a las originales.', enunciado: '¿Qué mecanismo evolutivo ocurrió?', opciones: ['Deriva génica (efecto cuello de botella).', 'Selección artificial.', 'Herencia de caracteres adquiridos.', 'Fotosíntesis.'], correcta: 'A', explicacion: 'Reducción drástica al azar de una población cambia frecuencias alélicas por deriva génica.', distractores: { B: 'No hubo intervención humana dirigida.', C: 'Erróneo.', D: 'No aplica.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Un río caudaloso divide una población de ardillas en dos orillas durante 2 millones de años. Al juntarlas en laboratorio, ya no logran producir crías fértiles.', enunciado: '¿Qué proceso evolutivo se completó?', opciones: ['Especiación alopátrica por aislamiento geográfico y posterior aislamiento reproductivo.', 'Extinción de ambas especies.', 'Clonación natural.', 'Mutación silenciosa.'], correcta: 'A', explicacion: 'La barrera física permitió divergencia evolutiva hasta formar dos especies distintas.', distractores: { B: 'Ambas siguen vivas.', C: 'Son sexuales.', D: 'Es un proceso macroevolutivo.' } }
        ]
    };

    const fase2 = {
        titulo: 'EvoSim: Simulador de Selección Natural y Frecuencias Fenotípicas',
        descripcion: 'Configura el entorno (Bosque Claro, Bosque Oscuro con Hollín o Cultivo con Antibiótico) y la presión selectiva para ver cómo cambian las frecuencias genéticas en 10 generaciones (Chart.js).',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b10-libre">
                    <div style="display:grid; grid-template-columns:300px 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(46,204,113,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <label style="font-size:0.78rem; color:#2ecc71; font-weight:800;">ENTORNO / PRESIÓN SELECTIVA</label>
                            <select id="b10-env" style="padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                <option value="claro">Bosque de Abedules Claros</option>
                                <option value="oscuro">Bosque Oscuro por Hollín Industrial</option>
                                <option value="antib">Cultivo Bacteriano con Antibiótico</option>
                            </select>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Intensidad de Selección</span><strong id="b10-pres-v" style="color:#f59e0b;">70%</strong></div>
                                <input type="range" id="b10-pres" min="10" max="100" value="70" style="width:100%; accent-color:#f59e0b;">
                            </div>
                            <div id="b10-info" style="font-size:0.83rem; color:#cbd5e1; background:rgba(0,0,0,0.45); padding:12px; border-radius:10px;"></div>
                        </div>
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px;">
                            <canvas id="b10-chart" height="170"></canvas>
                        </div>
                    </div>
                </div>
                <div id="b10-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-trophy"></i> RETO ANTI-LAMARCKISMO (EVOLUCIÓN)</strong>
                        <span id="b10-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b10-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #2ecc71; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b10-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b10-rfb" class="ps-feedback-box"></div>
                    <button id="b10-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Escenario</button>
                </div>
            `;

            const selEnv = document.getElementById('b10-env');
            const rngP = document.getElementById('b10-pres');
            let chart = null;

            function renderLibre() {
                const env = selEnv.value, pres = Number(rngP.value) / 100;
                document.getElementById('b10-pres-v').textContent = `${Math.round(pres * 100)}%`;

                let fA = env === 'antib' ? 0.08 : 0.5; // Fenotipo ventajoso inicial (oscuro en hollín, resistente en antibiótico, claro en bosque claro)
                const sA = [], sB = [];
                for (let g = 0; g <= 10; g++) {
                    sA.push(Math.round(fA * 100));
                    sB.push(Math.round((1 - fA) * 100));
                    const wA = 1, wB = 1 - pres * 0.65;
                    fA = (fA * wA) / (fA * wA + (1 - fA) * wB);
                }
                const lbls = env === 'claro' ? ['Polillas Claras (Camufladas)', 'Polillas Oscuras'] : (env === 'oscuro' ? ['Polillas Oscuras (Camufladas)', 'Polillas Claras'] : ['Bacterias Resistentes (Preexistentes)', 'Bacterias Sensibles']);
                document.getElementById('b10-info').innerHTML = `Generación 0: <strong>${sA[0]}%</strong> vs ${sB[0]}%<br>Generación 10: <strong style="color:#2ecc71;">${sA[10]}%</strong> vs ${sB[10]}%<br><small style="color:#94a3b8;">La selección natural actúa sobre la variación que ya existía en G0.</small>`;

                const ctx = document.getElementById('b10-chart');
                if (chart) chart.destroy();
                if (typeof Chart !== 'undefined') {
                    chart = new Chart(ctx, {
                        type: 'line',
                        data: {
                            labels: Array.from({ length: 11 }, (_, i) => `Gen ${i}`),
                            datasets: [
                                { label: lbls[0], data: sA, borderColor: '#2ecc71', backgroundColor: 'rgba(46,204,113,0.14)', fill: true, tension: 0.3 },
                                { label: lbls[1], data: sB, borderColor: '#ef4444', tension: 0.3 }
                            ]
                        },
                        options: { responsive: true, plugins: { legend: { labels: { color: '#e2e8f0' } } }, scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' }, min: 0, max: 100 } } }
                    });
                }
            }

            const retos = [
                { q: 'Las jirafas tienen cuellos largos. ¿Cuál explicación es DARWINIANA (correcta)?', ok: 'd', opts: [{ k: 'd', t: 'Jirafas con cuellos ligeramente más largos por variación genética alcanzaban más hojas y dejaron más crías.' }, { k: 'l', t: 'Estiraron tanto el cuello por necesidad que sus hijos nacieron con cuello largo.' }], exp: 'Darwin: variabilidad genética + reproducción diferencial; estirar el cuello en vida no modifica los genes (Lamarck).' },
                { q: 'Los peces cavernícolas que viven en oscuridad total son ciegos. ¿Por qué?', ok: 'd', opts: [{ k: 'd', t: 'Sin luz, las mutaciones que reducen ojos no perjudican la supervivencia y ahorran energía metabólica, fijándose con el tiempo.' }, { k: 'l', t: 'Dejaron de usar los ojos y decidieron eliminarlos para sus hijos.' }], exp: 'No hay "decisión" evolutiva; en oscuridad se relaja la selección a favor de la vista y se ahorra energía.' },
                { q: 'Tras una sequía severa en Galápagos, solo quedaron semillas duras y grandes; la generación siguiente de pinzones tuvo picos más gruesos.', ok: 'd', opts: [{ k: 'd', t: 'Los pinzones que ya tenían pico más grueso sobrevivieron a la sequía y heredaron ese rasgo.' }, { k: 'l', t: 'A los pinzones de pico delgado les creció el pico al esforzarse por romper semillas.' }], exp: 'Selección natural actuando sobre la variación heredable del grosor del pico.' }
            ];
            let aciertos = 0, rAct = null;
            function nuevoReto() {
                rAct = retos[Math.floor(Math.random() * retos.length)];
                document.getElementById('b10-rq').textContent = rAct.q;
                document.getElementById('b10-rfb').className = 'ps-feedback-box';
                const box = document.getElementById('b10-ropts');
                box.innerHTML = rAct.opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}" style="text-align:left;">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === rAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b10-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b10-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Razonamiento Darwiniano correcto!' : '✘ Cuidado, esa opción es lamarckista.'}</strong> ${rAct.exp}`;
                    };
                });
            }

            selEnv.onchange = renderLibre;
            rngP.oninput = renderLibre;
            document.getElementById('b10-rnext').onclick = nuevoReto;
            renderLibre();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b10-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b10-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'La teoría de la evolución por selección natural fue propuesta independientemente por dos naturalistas en 1858.', enunciado: '¿Quiénes fueron?', opciones: ['Charles Darwin y Alfred Russel Wallace.', 'Gregor Mendel y Louis Pasteur.', 'Jean-Baptiste Lamarck y Aristóteles.', 'Watson y Crick.'], correcta: 'A', explicacion: 'Darwin y Wallace presentaron conjuntamente el mecanismo de selección natural.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Si una población de conejos fuera 100% genéticamente idéntica (clones sin variación), ¿podría actuar la selección natural?', enunciado: 'Selecciona la respuesta correcta:', opciones: ['No, porque la variabilidad genética heredable es requisito indispensable para que exista selección diferencial.', 'Sí, porque se adaptarían por esfuerzo.', 'Sí, cambiando el clima.', 'No, porque los conejos no evolucionan.'], correcta: 'A', explicacion: 'Sin variación heredable no hay variantes que seleccionar.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'En una isla se mide la frecuencia de dos colores de lagartijas antes y después de una erupción que cubrió el suelo con lava negra:', visualHtml: `<table class="ps-table"><thead><tr><th>Año</th><th>Lagartijas arena</th><th>Lagartijas negras</th></tr></thead><tbody><tr><td>Antes de erupción</td><td>85%</td><td>15%</td></tr><tr><td>5 años después</td><td>18%</td><td>82%</td></tr></tbody></table>`, enunciado: '¿Qué explica el aumento de lagartijas negras de 15% a 82%?', opciones: ['Las lagartijas negras se camuflaban mejor sobre la lava frente a depredadores, sobreviviendo y reproduciéndose más.', 'Las lagartijas arena se pintaron de negro.', 'La lava creó genes negros a propósito.', 'Las aves dejaron de comer lagartijas.'], correcta: 'A', explicacion: 'La depredación selectiva favoreció el fenotipo oscuro preexistente.' },
        { nivel: 4, competencia: 'uso', contexto: 'El ala de una mariposa y el ala de un águila sirven ambas para volar, pero tienen orígenes embrionarios y estructuras completamente distintas.', enunciado: '¿Cómo se clasifican estas estructuras?', opciones: ['Órganos análogos (evolución convergente).', 'Órganos homólogos.', 'Órganos vestigiales.', 'Cromosomas homólogos.'], correcta: 'A', explicacion: 'Misma función pero distinto ancestro/estructura = análogos.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Los humanos aún tenemos muelas del juicio y coxis, y las ballenas conservan pequeños huesos pélvicos internos sin patas traseras.', enunciado: '¿Qué evidencian estos órganos vestigiales?', opciones: ['Ascendencia común con especies ancestrales en las que esas estructuras sí cumplían funciones activas.', 'Que las ballenas pronto tendrán piernas.', 'Que la evolución no existe.', 'Que fueron adquiridos por ejercicio.'], correcta: 'A', explicacion: 'Los órganos vestigiales son huellas anatómicas de ancestros evolutivos.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Una pequeña bandada de 12 aves es arrastrada por una tormenta a una isla desierta, fundando una nueva población con una alta frecuencia de un alelo raro.', enunciado: '¿Qué fenómeno evolutivo describe este evento?', opciones: ['Efecto fundador (un tipo de deriva génica).', 'Selección sexual.', 'Especiación instantánea por mitosis.', 'Lamarckismo.'], correcta: 'A', explicacion: 'Cuando pocos individuos fundan una colonia, sus frecuencias alélicas aleatorias dominan la nueva población.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'Al cruzar un caballo con un burro nace una mula, que es sana pero estéril (no puede dejar descendencia).', enunciado: 'Según el concepto biológico de especie, ¿son caballo y burro la misma especie?', opciones: ['No, porque la esterilidad del híbrido constituye una barrera de aislamiento reproductivo poscigótico.', 'Sí, porque pueden aparearse.', 'Sí, porque tienen 4 patas.', 'No, porque viven en continentes distintos.'], correcta: 'A', explicacion: 'Especie biológica = poblaciones capaces de producir descendencia fértil.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'En una zona donde la malaria es endémica, los heterocigotos portadores del alelo falciforme (AS) sobreviven mejor a la malaria que los homocigotos normales (AA) y no sufren anemia grave (SS).', enunciado: '¿Por qué el alelo falciforme sigue siendo frecuente en África pese a ser letal en SS?', opciones: ['Por ventaja del heterocigoto (selección balanceadora), ya que la protección contra la malaria compensa la pérdida de homocigotos SS.', 'Porque las personas eligen tener ese alelo.', 'Porque la malaria crea el alelo S.', 'Por error del microscopio.'], correcta: 'A', explicacion: 'La ventaja adaptativa en heterocigotos mantiene ambos alelos en la población.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Un ganadero selecciona durante 20 generaciones solo a las vacas que producen más leche para cruzarlas.', enunciado: '¿En qué se diferencia esta selección artificial de la selección natural?', opciones: ['El agente selector es la preferencia humana dirigida a un rasgo útil para nosotros, y no la supervivencia en el ambiente natural.', 'La selección artificial no usa genética.', 'La selección natural no cambia frecuencias alélicas.', 'Son procesos completamente incompatibles con la herencia.'], correcta: 'A', explicacion: 'El mecanismo hereditario es el mismo; cambia quién ejerce la presión selectiva.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'El registro fósil de cetáceos muestra una transición gradual desde mamíferos terrestres cuadrúpedos (Pakicetus) hacia formas semiacuáticas (Ambulocetus) hasta ballenas modernas.', enunciado: '¿Qué demuestra esta serie fósil transicional?', opciones: ['La evolución gradual de adaptaciones acuáticas a partir de ancestros mamíferos terrestres a lo largo de millones de años.', 'Que las ballenas son peces.', 'Que las especies son inmutables.', 'Que la evolución ocurre en una sola generación.'], correcta: 'A', explicacion: 'Los fósiles transicionales documentan la modificación gradual de estructuras homólogas.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'La fuente primaria y original de nuevos alelos en cualquier población biológica es:', enunciado: 'Selecciona la respuesta correcta:', opciones: ['Las mutaciones aleatorias en el ADN germinal.', 'El esfuerzo muscular.', 'El clima frío.', 'La alimentación diaria.'], correcta: 'A', explicacion: 'Solo las mutaciones crean alelos completamente nuevos.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Un estudiante escribe: "Los osos polares se volvieron blancos para poder cazar en la nieve".', enunciado: '¿Qué error conceptual contiene esa frase?', opciones: ['Atribuye propósito o intención a la evolución; en realidad, osos con pelaje más claro tuvieron mayor éxito cazando y dejaron más descendencia.', 'Los osos polares no viven en la nieve.', 'El pelaje no es heredable.', 'La frase es 100% precisa.'], correcta: 'A', explicacion: 'La selección natural no actúa "para" un objetivo futuro, sino filtrando variantes existentes.' },
        { nivel: 3, competencia: 'uso', contexto: 'La aleta de un delfín y el brazo de un ser humano comparten el mismo plan óseo heredado de un mamífero ancestral.', enunciado: '¿Qué tipo de órganos son?', opciones: ['Órganos homólogos.', 'Órganos análogos.', 'Estructuras bacterianas.', 'Mutaciones letales.'], correcta: 'A', explicacion: 'Mismo origen ancestral con funciones divergentes = homólogos.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Dos especies de ranas viven en el mismo bosque, pero la Especie 1 canta y se aparea en marzo y la Especie 2 en septiembre.', enunciado: '¿Qué tipo de barrera reproductiva mantiene separadas a estas dos especies?', opciones: ['Aislamiento temporal (barrera precigótica).', 'Aislamiento geográfico por océano.', 'Esterilidad del híbrido.', 'Deriva génica.'], correcta: 'A', explicacion: 'Distintas épocas reproductivas impiden el apareamiento (aislamiento temporal).' },
        { nivel: 5, competencia: 'indagacion', contexto: 'En una granja se aplica el antibiótico X al ganado durante 5 años y se registra la resistencia de bacterias intestinales:', visualHtml: `<table class="ps-table"><thead><tr><th>Año</th><th>1</th><th>2</th><th>3</th><th>5</th></tr></thead><tbody><tr><td>% Bacterias resistentes</td><td>4%</td><td>19%</td><td>54%</td><td>88%</td></tr></tbody></table>`, enunciado: '¿Qué ocurrirá probablemente si se suspende totalmente el antibiótico X durante varios años?', opciones: ['Si la resistencia tiene un costo metabólico, las bacterias sensibles volverán a competir mejor y aumentarán su proporción.', 'Todas las bacterias se extinguirán.', 'El 100% se volverán virus.', 'La resistencia subirá a 200%.'], correcta: 'A', explicacion: 'Al desaparecer la presión selectiva, la ventaja de las resistentes desaparece.' },
        { nivel: 6, competencia: 'explicacion', contexto: 'En muchos mamíferos y aves, los machos exhiben colas llamativas (como el pavo real) que incluso los hacen más visibles a depredadores.', enunciado: '¿Qué mecanismo evolutivo explica la persistencia de rasgos tan vistosos?', opciones: ['Selección sexual: las hembras eligen machos vistosos (señal de buena salud), compensando con mayor éxito reproductivo el riesgo de depredación.', 'Deriva génica pura.', 'Lamarckismo.', 'Extinción masiva.'], correcta: 'A', explicacion: 'Darwin propuso la selección sexual para explicar rasgos que aumentan el éxito de apareamiento.' },
        { nivel: 7, competencia: 'explicacion', contexto: 'Los cactus de América y las euforbias de África pertenecen a familias distintas, pero ambos tienen tallos carnosos y espinas sin hojas.', enunciado: '¿Qué fenómeno evolutivo explica su gran parecido externo?', opciones: ['Evolución convergente: ambientes desérticos similares seleccionaron adaptaciones parecidas de forma independiente.', 'Son exactamente la misma especie.', 'Hibridación reciente.', 'Deriva génica.'], correcta: 'A', explicacion: 'Presiones ambientales análogas moldean soluciones morfológicas convergentes.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Una población de 30 guepardos sufre un cuello de botella severo y hoy todos los guepardos son casi genéticamente idénticos.', enunciado: '¿Cuál es el mayor peligro para su conservación a largo plazo?', opciones: ['Baja variabilidad genética que los hace extremadamente vulnerables a epidemias o cambios climáticos.', 'Exceso de mutaciones ventajosas.', 'Aumento descontrolado de su población.', 'Especiación inmediata.'], correcta: 'A', explicacion: 'La pérdida de diversidad genética reduce la capacidad evolutiva de respuesta.' },
        { nivel: 9, competencia: 'uso', contexto: 'Dos poblaciones de una misma especie de insecto se separan al especializarse en dos árboles hospedadores diferentes dentro del MISMO bosque (sin barrera física).', enunciado: '¿Cómo se denomina la especiación que ocurre sin aislamiento geográfico?', opciones: ['Especiación simpátrica.', 'Especiación alopátrica.', 'Generación espontánea.', 'Endosimbiosis.'], correcta: 'A', explicacion: 'Simpátrica = en la misma área geográfica (por nicho, poliploidía o selección sexual).' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un investigador afirma que "evolución significa progreso hacia organismos cada vez más inteligentes y complejos".', enunciado: '¿Por qué la biología evolutiva moderna rechaza esa idea?', opciones: ['Porque la evolución no tiene una meta de "progreso": simplemente favorece rasgos adaptados al ambiente actual (ej. bacterias y parásitos simples son sumamente exitosos).', 'Porque los humanos no evolucionaron.', 'Porque solo los animales grandes evolucionan.', 'Porque la complejidad siempre desaparece.'], correcta: 'A', explicacion: 'La adaptación es local y contextual, no una escalera lineal hacia la complejidad.' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 10, { fase1, fase2, fase3, fase4 });
})();

