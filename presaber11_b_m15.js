/* ==========================================================================
   PRESABER 11 - BIOLOGÍA • MÓDULO 15:
   INDAGACIÓN CIENTÍFICA INTEGRAL EN BIOLOGÍA (SIMULACRO FINAL)
   - Simulador Bio-Cyber-Lab: "BioDetective: Laboratorio de Variables ICFES"
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Pregunta Investigable e Hipótesis', 'Variable Independiente (VI) y Dependiente (VD)', 'Variables de Control y Grupo Control', 'Tamaño de Muestra y Repeticiones', 'Validez de Conclusiones y Correlación ≠ Causalidad'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-magnifying-glass-chart"></i> 1. Indagación Científica Tipo ICFES (40% de la Prueba)</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-sliders" style="color:#38bdf8;"></i> Control de Variables</h4>
                    <p><strong>VI:</strong> la ÚNICA variable que cambias a propósito (causa).<br><strong>VD:</strong> la que mides (efecto).<br><strong>VC:</strong> todo lo demás debe permanecer <strong>estrictamente igual</strong>.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-vials" style="color:#2ecc71;"></i> Grupo Control y Repeticiones</h4>
                    <p>El <strong>grupo control</strong> (sin tratamiento) da el punto de referencia. Múltiples <strong>repeticiones</strong> evitan confundir un resultado casual con una ley biológica.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#ef4444;">
                    <h4><i class="fa-solid fa-triangle-exclamation" style="color:#ef4444;"></i> Errores que Invalidan un Experimento</h4>
                    <p>1) Cambiar 2 variables a la vez.<br>2) No tener grupo control.<br>3) Concluir más allá de los datos o confundir <strong>correlación con causalidad</strong>.</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Evaluar si un montaje prueba realmente una hipótesis', contenidoHtml: '<p>Hipótesis: <em>"La luz azul acelera más la fotosíntesis que la luz roja"</em>. Montaje válido: misma especie de planta, misma temperatura, misma distancia de lámpara (VC), cambiando <strong>solo el color de luz</strong> (VI) y midiendo burbujas de O<sub>2</sub> (VD).</p>' },
            { titulo: 'Elegir la conclusión respaldada por la tabla', contenidoHtml: '<p>Nunca elijas conclusiones que hablen de variables que <strong>no se midieron</strong> en la tabla o que contradigan los números observados.</p>' }
        ],
        preguntasModelo: [
            { nivel: 2, competencia: 'indagacion', contexto: 'Un estudiante quiere saber si la salinidad afecta la germinación del fríjol. Riega el Grupo 1 con agua dulce al sol y el Grupo 2 con agua salada en un cuarto oscuro.', enunciado: '¿Por qué este diseño experimental es INVÁLIDO?', opciones: ['Porque varió dos factores al mismo tiempo (salinidad y luz), impidiendo saber cuál causó la diferencia en la germinación.', 'Porque usó semillas de fríjol.', 'Porque la luz no afecta las plantas.', 'Porque necesitaba cambiar también la temperatura.'], correcta: 'A', explicacion: 'Para probar salinidad, la luz debe ser una variable de control idéntica en ambos grupos.', distractores: { B: 'El fríjol es válido.', C: 'Sí puede influir.', D: 'Cambiar más variables empeoraría el diseño.' } },
            { nivel: 5, competencia: 'indagacion', contexto: 'En una prueba de un nuevo antibiótico sobre bacterias en cajas de Petri, se añade una caja extra con solo agua destilada (sin antibiótico).', enunciado: '¿Qué papel cumple esta caja con agua destilada?', opciones: ['Grupo control negativo para comprobar que las bacterias crecen normalmente en el medio sin el fármaco.', 'Aumentar la potencia del antibiótico.', 'Eliminar todas las bacterias.', 'Ahorrar reactivos.'], correcta: 'A', explicacion: 'Sin grupo control no sabrías si las bacterias murieron por el antibiótico o porque el agar estaba dañado.', distractores: { B: 'No potencia nada.', C: 'Sirve para que crezcan normal.', D: 'Es un requisito metodológico.' } },
            { nivel: 8, competencia: 'indagacion', contexto: 'Una gráfica muestra que al aumentar la dosis de un fertilizante de 0 a 20 g/L sube el crecimiento del tomate, pero a 40 g/L el crecimiento cae por debajo del control.', enunciado: '¿Qué conclusión SÍ está respaldada por estos datos?', opciones: ['El fertilizante favorece el crecimiento hasta una dosis óptima (~20 g/L), pero en exceso (40 g/L) resulta perjudicial.', 'Mientras más fertilizante se agregue, siempre crecerá más el tomate.', 'El fertilizante no sirve en ninguna dosis.', 'El tomate no necesita agua.'], correcta: 'A', explicacion: 'Describe fielmente el máximo óptimo y la inhibición por sobredosis.', distractores: { B: 'Contradice el dato de 40 g/L.', C: 'Contradice el beneficio a 20 g/L.', D: 'No se midió el agua.' } }
        ]
    };

    const fase2 = {
        titulo: 'BioDetective: Consola de Diseño Experimental ICFES',
        descripcion: 'Configura dos montajes experimentales (Control vs. Experimental) eligiendo qué variable manipular y cuáles mantener constantes. El motor audita en vivo si tu experimento es VÁLIDO o NO CONCLUYENTE.',
        render: function (stage) {
            stage.innerHTML = `
                <div id="b15-libre">
                    <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(56,189,248,0.35); border-radius:14px; padding:18px;">
                        <div style="margin-bottom:14px; padding:12px; background:rgba(46,204,113,0.1); border:1px solid rgba(46,204,113,0.35); border-radius:10px; font-size:0.9rem;">
                            <strong style="color:#4ade80;"><i class="fa-solid fa-bullseye"></i> HIPÓTESIS A PROBAR:</strong> "La <strong>temperatura</strong> del agua modifica la velocidad de germinación de semillas de maíz."
                        </div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:14px; margin-bottom:14px;">
                            <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.12); border-radius:12px; padding:14px; display:flex; flex-direction:column; gap:8px;">
                                <strong style="color:#38bdf8;">MONTAJE A (Control)</strong>
                                <label style="font-size:0.8rem;">Temperatura: <select id="b15-ta" style="background:#0f172a; color:#fff; padding:4px; border-radius:6px;"><option value="15">15 °C</option><option value="25" selected>25 °C</option><option value="35">35 °C</option></select></label>
                                <label style="font-size:0.8rem;">Luz: <select id="b15-la" style="background:#0f172a; color:#fff; padding:4px; border-radius:6px;"><option value="sol" selected>Luz solar</option><option value="osc">Oscuridad</option></select></label>
                                <label style="font-size:0.8rem;">Riego: <select id="b15-ra" style="background:#0f172a; color:#fff; padding:4px; border-radius:6px;"><option value="igual" selected>20 mL/día</option><option value="doble">50 mL/día</option></select></label>
                                <label style="font-size:0.8rem;">Semillas (n): <select id="b15-na" style="background:#0f172a; color:#fff; padding:4px; border-radius:6px;"><option value="1">1 semilla</option><option value="30" selected>30 semillas</option></select></label>
                            </div>
                            <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.12); border-radius:12px; padding:14px; display:flex; flex-direction:column; gap:8px;">
                                <strong style="color:#f59e0b;">MONTAJE B (Experimental)</strong>
                                <label style="font-size:0.8rem;">Temperatura: <select id="b15-tb" style="background:#0f172a; color:#fff; padding:4px; border-radius:6px;"><option value="15">15 °C</option><option value="25">25 °C</option><option value="35" selected>35 °C</option></select></label>
                                <label style="font-size:0.8rem;">Luz: <select id="b15-lb" style="background:#0f172a; color:#fff; padding:4px; border-radius:6px;"><option value="sol" selected>Luz solar</option><option value="osc">Oscuridad</option></select></label>
                                <label style="font-size:0.8rem;">Riego: <select id="b15-rb" style="background:#0f172a; color:#fff; padding:4px; border-radius:6px;"><option value="igual" selected>20 mL/día</option><option value="doble">50 mL/día</option></select></label>
                                <label style="font-size:0.8rem;">Semillas (n): <select id="b15-nb" style="background:#0f172a; color:#fff; padding:4px; border-radius:6px;"><option value="1">1 semilla</option><option value="30" selected>30 semillas</option></select></label>
                            </div>
                        </div>
                        <button id="b15-run" class="ps-btn-primary"><i class="fa-solid fa-play"></i> Auditar y Ejecutar Experimento</button>
                        <div id="b15-audit" class="ps-feedback-box" style="margin-top:14px;"></div>
                    </div>
                </div>
                <div id="b15-reto" style="display:none; background:rgba(11,15,25,0.92); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:20px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
                        <strong style="color:#f59e0b;"><i class="fa-solid fa-user-secret"></i> DETECTIVE DE INDAGACIÓN ICFES</strong>
                        <span id="b15-rscore" style="color:#2ecc71; font-weight:800;">Aciertos: 0</span>
                    </div>
                    <div id="b15-rq" style="background:rgba(255,255,255,0.05); border-left:4px solid #38bdf8; padding:14px; border-radius:8px; margin-bottom:14px;"></div>
                    <div id="b15-ropts" style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"></div>
                    <div id="b15-rfb" class="ps-feedback-box"></div>
                    <button id="b15-rnext" class="ps-btn-primary" style="margin-top:10px;"><i class="fa-solid fa-shuffle"></i> Nuevo Expediente Experimental</button>
                </div>
            `;

            function auditar() {
                const ta = document.getElementById('b15-ta').value, tb = document.getElementById('b15-tb').value;
                const la = document.getElementById('b15-la').value, lb = document.getElementById('b15-lb').value;
                const ra = document.getElementById('b15-ra').value, rb = document.getElementById('b15-rb').value;
                const na = Number(document.getElementById('b15-na').value), nb = Number(document.getElementById('b15-nb').value);

                const fallas = [];
                if (ta === tb) fallas.push('No cambiaste la variable independiente (Temperatura es igual en A y B).');
                if (la !== lb) fallas.push('Cambiaste la Luz entre A y B (variable extraña sin controlar).');
                if (ra !== rb) fallas.push('Cambiaste el Riego entre A y B (variable extraña sin controlar).');
                if (na < 10 || nb < 10) fallas.push('Tamaño de muestra demasiado pequeño (n=1 no elimina el error por azar).');

                const box = document.getElementById('b15-audit');
                if (fallas.length) {
                    box.className = 'ps-feedback-box show err';
                    box.innerHTML = `<strong>✘ EXPERIMENTO NO CONCLUYENTE:</strong><br>• ${fallas.join('<br>• ')}`;
                } else {
                    const germ = { '15': '43%', '25': '90%', '35': '74%' };
                    box.className = 'ps-feedback-box show ok';
                    box.innerHTML = `<strong>✔ DISEÑO EXPERIMENTAL VÁLIDO:</strong> Única VI = Temperatura (${ta}°C vs ${tb}°C); Luz, Riego y n=30 controlados.<br>Resultado: Montaje A germinó <strong>${germ[ta]}</strong> vs. Montaje B germinó <strong>${germ[tb]}</strong> → Hipótesis respaldada.`;
                }
            }

            const retos = [
                { q: 'Para probar un fertilizante en lechugas, un estudiante usa tierra negra con fertilizante en el Grupo 1 y arena sin fertilizante en el Grupo 2. ¿Cuál es el error?', ok: '2var', exp: 'Cambió el tipo de sustrato además del fertilizante (dos variables independientes simultáneas).' },
                { q: 'Un médico prueba una pastilla contra el dolor de cabeza en 50 pacientes y 40 mejoran, pero no incluyó ningún grupo sin pastilla (placebo). ¿Qué falta?', ok: 'ctrl', exp: 'Falta un grupo control para saber cuántos habrían mejorado espontáneamente sin la pastilla.' },
                { q: 'En una ciudad donde hay más cigüeñas en primavera también nacen más bebés en primavera. Alguien concluye que las cigüeñas traen bebés. ¿Qué falacia es?', ok: 'corr', exp: 'Correlación no implica causalidad.' }
            ];
            let aciertos = 0, rAct = null;
            function nuevoReto() {
                rAct = retos[Math.floor(Math.random() * retos.length)];
                document.getElementById('b15-rq').textContent = rAct.q;
                document.getElementById('b15-rfb').className = 'ps-feedback-box';
                const opts = [
                    { k: '2var', t: 'Cambió 2 variables al mismo tiempo' },
                    { k: 'ctrl', t: 'Falta grupo control' },
                    { k: 'corr', t: 'Confundió correlación con causalidad' }
                ];
                const box = document.getElementById('b15-ropts');
                box.innerHTML = opts.map(o => `<button class="ps-phase-btn" data-k="${o.k}">${o.t}</button>`).join('');
                box.querySelectorAll('button').forEach(b => {
                    b.onclick = () => {
                        const ok = b.dataset.k === rAct.ok;
                        if (ok) aciertos++;
                        document.getElementById('b15-rscore').textContent = `Aciertos: ${aciertos}`;
                        const fb = document.getElementById('b15-rfb');
                        fb.className = `ps-feedback-box show ${ok ? 'ok' : 'err'}`;
                        fb.innerHTML = `<strong>${ok ? '✔ ¡Excelente detective!' : '✘ Revisa la falla.'}</strong> ${rAct.exp}`;
                    };
                });
            }

            document.getElementById('b15-run').onclick = auditar;
            document.getElementById('b15-rnext').onclick = nuevoReto;
            auditar();
            nuevoReto();
            return {
                setMode: (m) => {
                    document.getElementById('b15-libre').style.display = m === 'libre' ? 'block' : 'none';
                    document.getElementById('b15-reto').style.display = m === 'reto' ? 'block' : 'none';
                }
            };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'indagacion', contexto: 'Una estudiante mide cuánto crece una planta de tomate según la cantidad diaria de agua (10, 20 y 40 mL), manteniendo igual luz y tierra.', enunciado: '¿Cuál es la variable dependiente (VD)?', opciones: ['La altura o crecimiento de la planta de tomate.', 'La cantidad de agua aplicada.', 'La intensidad de luz.', 'El tipo de tierra.'], correcta: 'A', explicacion: 'VD = el resultado que se mide como efecto.' },
        { nivel: 2, competencia: 'indagacion', contexto: '¿Cuál de las siguientes preguntas es científicamente investigable mediante un experimento biológico?', enunciado: 'Selecciona la pregunta investigable:', opciones: ['¿Cómo influye el pH del suelo en la masa fresca de las raíces de café tras 30 días?', '¿Cuál es la flor más bonita del mundo?', '¿Por qué es bueno cuidar la naturaleza?', '¿Qué color de planta prefieren los poetas?'], correcta: 'A', explicacion: 'Relaciona variables medibles (pH y masa radicular) susceptibles de prueba empírica.' },
        { nivel: 3, competencia: 'indagacion', contexto: 'En una prueba de enzima catalasa en hígado con agua oxigenada se mide la altura de espuma a 4 valores de pH:', visualHtml: `<table class="ps-table"><thead><tr><th>pH</th><th>2</th><th>5</th><th>7</th><th>11</th></tr></thead><tbody><tr><td>Espuma (cm)</td><td>0,5</td><td>4,2</td><td>8,5</td><td>1,0</td></tr></tbody></table>`, enunciado: '¿Cuál conclusión respaldan los datos?', opciones: ['La catalasa presenta su mayor actividad cerca del pH neutro (pH 7) y disminuye drásticamente en medios muy ácidos o muy básicos.', 'La catalasa funciona mejor a pH 2.', 'El pH no afecta a la enzima.', 'A pH 11 la actividad es máxima.'], correcta: 'A', explicacion: 'El pico máximo de 8,5 cm ocurre a pH 7.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Para probar si la cafeína acelera el ritmo cardíaco de pulgas de agua (Daphnia), un grupo usa 1 pulga con cafeína y 1 con agua.', enunciado: '¿Qué mejora metodológica es indispensable para dar validez estadística al experimento?', opciones: ['Aumentar el número de repeticiones (ej. 20 individuos por grupo) y medir también el ritmo basal antes de aplicar la cafeína.', 'Usar un microscopio más caro.', 'Cambiar también la temperatura.', 'Eliminar el grupo con agua.'], correcta: 'A', explicacion: 'Las repeticiones reducen la variabilidad individual y el azar.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'En un ensayo clínico "doble ciego", ni los pacientes ni los médicos que evalúan saben quién recibió el medicamento real y quién recibió el placebo.', enunciado: '¿Por qué se aplica el protocolo doble ciego en investigación biomédica?', opciones: ['Para eliminar el efecto placebo y los sesgos inconscientes de expectativa del investigador al registrar los resultados.', 'Para confundir a los pacientes sin motivo.', 'Porque los médicos olvidan las dosis.', 'Para reducir el tamaño de muestra.'], correcta: 'A', explicacion: 'El doble ciego garantiza objetividad en la recolección de evidencia.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se mide la concentración de O₂ en un acuario con plantas durante 24 horas: máximo a las 15:00 y mínimo a las 05:00.', enunciado: '¿Qué gráfica representa mejor estos datos?', opciones: ['Una gráfica de líneas con Hora del día en el eje X (VI) y Oxígeno disuelto en el eje Y (VD), mostrando una onda que sube de día y baja de noche.', 'Un gráfico circular de porcentajes.', 'Una línea recta constante.', 'Poner O₂ en el eje X y especie en Y.'], correcta: 'A', explicacion: 'Series temporales continuas se representan con gráfica de líneas (tiempo en X, variable medida en Y).' },
        { nivel: 7, competencia: 'uso', contexto: 'Un investigador formula: "Si aumentamos la salinidad del suelo, entonces disminuirá el porcentaje de germinación de las semillas de arroz".', enunciado: '¿Qué elemento del método científico acaba de redactar?', opciones: ['Una hipótesis verificable.', 'Una conclusión final.', 'Una tabla de datos.', 'Una variable de control.'], correcta: 'A', explicacion: 'Una predicción comprobable en formato Si... entonces... es una hipótesis.' },
        { nivel: 8, competencia: 'indagacion', contexto: 'Dos equipos repiten el mismo experimento de fermentación de levaduras, pero el Equipo 1 obtiene el doble de CO₂ que el Equipo 2. Al revisar, el Equipo 1 trabajó a 32 °C y el Equipo 2 a 15 °C.', enunciado: '¿Qué falló entre ambos equipos?', opciones: ['No estandarizaron la temperatura como variable de control, impidiendo comparar directamente sus resultados.', 'Las levaduras no fermentan.', 'El CO₂ no es un gas.', 'Usaron demasiadas repeticiones.'], correcta: 'A', explicacion: 'La reproducibilidad exige controlar las mismas condiciones ambientales.' },
        { nivel: 9, competencia: 'explicacion', contexto: 'Un estudio observacional encuentra que las personas que tienen más encendedores en el bolsillo presentan mayor tasa de cáncer de pulmón.', enunciado: '¿Por qué sería erróneo concluir que "llevar encendedores causa cáncer"?', opciones: ['Porque existe una variable confusora (el hábito de fumar cigarrillo) que causa tanto llevar encendedor como el cáncer de pulmón.', 'Porque los encendedores curan el cáncer.', 'Porque el estudio tiene pocos datos.', 'Porque la correlación siempre prueba causalidad.'], correcta: 'A', explicacion: 'Una tercera variable confusora explica la correlación espuria.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Tras 5 experimentos controlados con n=100, los datos refutan consistentemente la hipótesis inicial de un científico.', enunciado: '¿Cuál es el proceder científico ético y riguroso?', opciones: ['Rechazar o reformular la hipótesis a la luz de la evidencia empírica y reportar honestamente los resultados.', 'Borrar los datos que no coincidan con la hipótesis.', 'Cambiar los números en la tabla.', 'Dejar de investigar el tema.'], correcta: 'A', explicacion: 'La ciencia avanza falsando hipótesis frente a evidencia reproducible.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'indagacion', contexto: 'Un biólogo compara la velocidad de descomposición de hojas en 3 suelos con distinto porcentaje de humedad (10%, 40%, 80%), manteniendo igual temperatura y tipo de hoja.', enunciado: '¿Cuál es la variable independiente (VI)?', opciones: ['El porcentaje de humedad del suelo.', 'La velocidad de descomposición.', 'La temperatura.', 'El tipo de hoja.'], correcta: 'A', explicacion: 'La humedad es el factor manipulado por el investigador.' },
        { nivel: 2, competencia: 'indagacion', contexto: 'Un estudiante quiere probar si la música clásica hace crecer más rápido a las plantas. Coloca Plantas A con música y abono, y Plantas B sin música ni abono.', enunciado: '¿Cómo debe corregir el experimento?', opciones: ['Aplicar exactamente la misma cantidad de abono (o ninguno) a ambos grupos, cambiando únicamente la presencia de música.', 'Quitar la luz al grupo B.', 'Usar cactus en A y rosas en B.', 'Medir solo una planta.'], correcta: 'A', explicacion: 'Debe aislarse la única VI de interés (música).' },
        { nivel: 3, competencia: 'indagacion', contexto: 'Se mide el crecimiento de una bacteria a 3 temperaturas durante 12 horas:', visualHtml: `<table class="ps-table"><thead><tr><th>Temperatura</th><th>10 °C</th><th>37 °C</th><th>70 °C</th></tr></thead><tbody><tr><td>Colonias</td><td>12</td><td>480</td><td>0</td></tr></tbody></table>`, enunciado: '¿Qué pregunta de investigación responde exactamente esta tabla?', opciones: ['¿Cómo afecta la temperatura el número de colonias bacterianas formadas en 12 horas?', '¿Qué antibiótico mata más bacterias?', '¿Cuál es el pH del agua?', '¿Cómo influye la luz en los hongos?'], correcta: 'A', explicacion: 'Incluye la VI (temperatura) y la VD (colonias en 12 h).' },
        { nivel: 4, competencia: 'uso', contexto: 'En una gráfica científica estándar, ¿en qué eje se ubica convencionalmente la variable independiente (causa o tiempo)?', enunciado: 'Selecciona la convención correcta:', opciones: ['En el eje horizontal (eje X).', 'En el eje vertical (eje Y).', 'Fuera de la gráfica.', 'Solo en el título.'], correcta: 'A', explicacion: 'Por convención, eje X = VI y eje Y = VD.' },
        { nivel: 5, competencia: 'explicacion', contexto: '¿Por qué los artículos científicos pasan por "revisión por pares" (peer review) antes de publicarse?', opciones: ['Para que otros científicos independientes evalúen el rigor del diseño experimental, el análisis estadístico y si las conclusiones están respaldadas por la evidencia.', 'Para censurar resultados nuevos.', 'Para cobrar más dinero.', 'Para traducirlos a latín.'], correcta: 'A', explicacion: 'La revisión por pares es el filtro de calidad y reproducibilidad de la ciencia.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Un agricultor prueba un biopesticida en 50 plantas de tomate y observa que sobreviven 45. Concluye que el biopesticida salvó el 90% del cultivo.', enunciado: '¿Qué dato crucial falta para validar esa conclusión?', opciones: ['Un grupo control de 50 plantas sin biopesticida en la misma parcela para saber cuántas habrían sobrevivido sin aplicarlo.', 'El color del envase.', 'Probarlo en lechugas.', 'Aplicar doble dosis sin medir.'], correcta: 'A', explicacion: 'Si en el grupo control también sobrevivían 45 de 50, el biopesticida no tuvo efecto real.' },
        { nivel: 7, competencia: 'indagacion', contexto: 'En un experimento de ósmosis con papas en 4 concentraciones de azúcar (0%, 5%, 10%, 15%), todos los trozos se pesaron antes y después de 30 minutos.', visualHtml: `<table class="ps-table"><thead><tr><th>Azúcar (%)</th><th>0%</th><th>5%</th><th>10%</th><th>15%</th></tr></thead><tbody><tr><td>Cambio masa (%)</td><td>+14%</td><td>+3%</td><td>−5%</td><td>−13%</td></tr></tbody></table>`, enunciado: 'Según la tabla, ¿entre qué concentraciones se encuentra el punto isotónico (0% cambio de masa) de la papa?', opciones: ['Entre 5% y 10% de azúcar (aproximadamente 6,5%–7%).', 'En 0%.', 'Por encima de 15%.', 'No existe punto isotónico.'], correcta: 'A', explicacion: 'El cambio de signo de +3% a −5% ocurre entre 5% y 10%.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Un estudiante afirma: "Como la evolución es solo una teoría, no está comprobada".', enunciado: '¿Qué confusión sobre el lenguaje científico presenta esta afirmación?', opciones: ['Confunde "teoría" en lenguaje cotidiano (suposición) con Teoría Científica (explicación robusta, unificadora y respaldada por miles de evidencias independientes).', 'Tiene razón: teoría significa mentira.', 'Las teorías científicas nunca usan datos.', 'La evolución es una opinión personal.'], correcta: 'A', explicacion: 'En ciencia, una teoría (celular, evolutiva, atómica) es el nivel más alto de explicación respaldada por evidencia.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Al medir la frecuencia cardíaca de 5 personas tras tomar café, los aumentos fueron: +8, +10, +9, +11 y +42 lpm (la persona 5 acababa de subir corriendo 4 pisos).', enunciado: '¿Cómo debe tratarse el dato de la persona 5 (+42 lpm) en el análisis?', opciones: ['Identificarlo como dato anómalo por falla en el control de variable (ejercicio previo) y no mezclarlo con el promedio en reposo.', 'Usarlo como el único valor real.', 'Inventar un número distinto.', 'Multiplicar todos por 42.'], correcta: 'A', explicacion: 'El ejercicio previo violó las condiciones de control del experimento.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un estudio de 10 años en 50 bosques demuestra que a mayor diversidad de aves insectívoras, menor es el daño por plagas en los árboles.', enunciado: '¿Cuál conclusión práctica para la agricultura sostenible se deriva directamente de esta evidencia?', opciones: ['Conservar parches de bosque y árboles nativos alrededor de los cultivos favorece el control natural de plagas por aves, reduciendo la necesidad de pesticidas.', 'Talar los bosques reduce las plagas.', 'Las aves destruyen los cultivos de árboles.', 'Solo los insecticidas controlan insectos.'], correcta: 'A', explicacion: 'Articula evidencia empírica ecológica con toma de decisiones sostenibles (Indagación + CTS).' }
    ];

    PreSaber11Engine.registrarModulo('biologia', 15, { fase1, fase2, fase3, fase4 });
})();

