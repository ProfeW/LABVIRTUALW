/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 01:
   PROPIEDADES DE LA MATERIA Y CAMBIOS DE ESTADO
   Incluye:
   - Fase 1: Teoría Interactiva + 2 SVG anotados + 3 Ejemplos Paso a Paso + 3 Preguntas Modelo
   - Fase 2: Simulador Cyber-Lab "TermoLab 3D & Curvas de Fase" (Libre + Reto Infinito)
   - Fase 3: Práctica TRI (10 Preguntas, Niveles 1-10, 40% Indagación / 30% Uso / 30% Explicación)
   - Fase 4: Evaluación Formal ICFES (10 Preguntas inéditas, Niveles 1-10)
   ========================================================================== */

(function () {
    // =========================================================================
    // GRÁFICOS SVG NATIVOS PARA FASE 1
    // =========================================================================
    const SVG_ESTADOS_AGREGACION = `
    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(0,242,254,0.22); border-radius:14px; padding:18px; margin:18px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px; display:flex; align-items:center; gap:8px;">
            <i class="fa-solid fa-diagram-project"></i> DIAGRAMA DE ESTADOS DE AGREGACIÓN Y CAMBIOS DE FASE
        </div>
        <svg viewBox="0 0 860 310" width="100%" style="max-height:310px; display:block;">
            <defs>
                <marker id="arrEndo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                    <path d="M0,1 L10,5 L0,9 Z" fill="#ff3b6b"/>
                </marker>
                <marker id="arrExo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                    <path d="M0,1 L10,5 L0,9 Z" fill="#38bdf8"/>
                </marker>
                <linearGradient id="gSol" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#1e3a8a" stop-opacity="0.75"/>
                    <stop offset="100%" stop-color="#0f172a" stop-opacity="0.9"/>
                </linearGradient>
                <linearGradient id="gLiq" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#581c87" stop-opacity="0.75"/>
                    <stop offset="100%" stop-color="#0f172a" stop-opacity="0.9"/>
                </linearGradient>
                <linearGradient id="gGas" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#065f46" stop-opacity="0.75"/>
                    <stop offset="100%" stop-color="#0f172a" stop-opacity="0.9"/>
                </linearGradient>
            </defs>

            <!-- Leyenda -->
            <rect x="20" y="10" width="820" height="32" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
            <line x1="40" y1="26" x2="80" y2="26" stroke="#ff3b6b" stroke-width="3" marker-end="url(#arrEndo)"/>
            <text x="92" y="30" fill="#fda4af" font-size="12" font-weight="600">Procesos Endotérmicos (absorben calor, ↑ energía cinética)</text>
            <line x1="475" y1="26" x2="515" y2="26" stroke="#38bdf8" stroke-width="3" marker-end="url(#arrExo)"/>
            <text x="527" y="30" fill="#bae6fd" font-size="12" font-weight="600">Procesos Exotérmicos (liberan calor, ↓ energía cinética)</text>

            <!-- SÓLIDO -->
            <rect x="35" y="100" width="180" height="145" rx="14" fill="url(#gSol)" stroke="#38bdf8" stroke-width="2"/>
            <text x="125" y="124" text-anchor="middle" fill="#38bdf8" font-size="15" font-weight="800">SÓLIDO</text>
            <text x="125" y="220" text-anchor="middle" fill="#cbd5e1" font-size="11">Forma y volumen fijos</text>
            <text x="125" y="235" text-anchor="middle" fill="#94a3b8" font-size="10">Vibración en red fija</text>
            <!-- Red ordenada de partículas -->
            <g fill="#38bdf8" stroke="#e0f2fe" stroke-width="1">
                <circle cx="85" cy="148" r="7"/><circle cx="105" cy="148" r="7"/><circle cx="125" cy="148" r="7"/><circle cx="145" cy="148" r="7"/><circle cx="165" cy="148" r="7"/>
                <circle cx="85" cy="168" r="7"/><circle cx="105" cy="168" r="7"/><circle cx="125" cy="168" r="7"/><circle cx="145" cy="168" r="7"/><circle cx="165" cy="168" r="7"/>
                <circle cx="85" cy="188" r="7"/><circle cx="105" cy="188" r="7"/><circle cx="125" cy="188" r="7"/><circle cx="145" cy="188" r="7"/><circle cx="165" cy="188" r="7"/>
            </g>

            <!-- LÍQUIDO -->
            <rect x="340" y="100" width="180" height="145" rx="14" fill="url(#gLiq)" stroke="#a855f7" stroke-width="2"/>
            <text x="430" y="124" text-anchor="middle" fill="#c084fc" font-size="15" font-weight="800">LÍQUIDO</text>
            <text x="430" y="220" text-anchor="middle" fill="#cbd5e1" font-size="11">Volumen fijo, forma variable</text>
            <text x="430" y="235" text-anchor="middle" fill="#94a3b8" font-size="10">Partículas se deslizan</text>
            <!-- Partículas fluidas -->
            <g fill="#c084fc" stroke="#f3e8ff" stroke-width="1">
                <circle cx="385" cy="155" r="7"/><circle cx="408" cy="150" r="7"/><circle cx="430" cy="160" r="7"/><circle cx="454" cy="152" r="7"/><circle cx="475" cy="162" r="7"/>
                <circle cx="378" cy="178" r="7"/><circle cx="402" cy="175" r="7"/><circle cx="424" cy="184" r="7"/><circle cx="448" cy="176" r="7"/><circle cx="470" cy="185" r="7"/>
                <circle cx="395" cy="195" r="7"/><circle cx="418" cy="197" r="7"/><circle cx="442" cy="195" r="7"/><circle cx="465" cy="198" r="7"/>
            </g>

            <!-- GAS -->
            <rect x="645" y="100" width="180" height="145" rx="14" fill="url(#gGas)" stroke="#10b981" stroke-width="2"/>
            <text x="735" y="124" text-anchor="middle" fill="#34d399" font-size="15" font-weight="800">GAS</text>
            <text x="735" y="220" text-anchor="middle" fill="#cbd5e1" font-size="11">Forma y volumen variables</text>
            <text x="735" y="235" text-anchor="middle" fill="#94a3b8" font-size="10">Alta velocidad y choques</text>
            <!-- Partículas dispersas -->
            <g fill="#34d399" stroke="#d1fae5" stroke-width="1">
                <circle cx="675" cy="145" r="6"/><circle cx="725" cy="138" r="6"/><circle cx="788" cy="148" r="6"/>
                <circle cx="705" cy="174" r="6"/><circle cx="760" cy="168" r="6"/><circle cx="805" cy="182" r="6"/>
                <circle cx="678" cy="196" r="6"/><circle cx="742" cy="195" r="6"/>
            </g>

            <!-- FLECHAS SÓLIDO <-> LÍQUIDO -->
            <line x1="220" y1="152" x2="332" y2="152" stroke="#ff3b6b" stroke-width="3" marker-end="url(#arrEndo)"/>
            <text x="276" y="144" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="700">Fusión</text>
            <line x1="335" y1="192" x2="223" y2="192" stroke="#38bdf8" stroke-width="3" marker-end="url(#arrExo)"/>
            <text x="276" y="210" text-anchor="middle" fill="#bae6fd" font-size="12" font-weight="700">Solidificación</text>

            <!-- FLECHAS LÍQUIDO <-> GAS -->
            <line x1="525" y1="152" x2="637" y2="152" stroke="#ff3b6b" stroke-width="3" marker-end="url(#arrEndo)"/>
            <text x="581" y="144" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="700">Vaporización</text>
            <line x1="640" y1="192" x2="528" y2="192" stroke="#38bdf8" stroke-width="3" marker-end="url(#arrExo)"/>
            <text x="581" y="210" text-anchor="middle" fill="#bae6fd" font-size="12" font-weight="700">Condensación</text>

            <!-- SUBLIMACIÓN Y DEPOSICIÓN -->
            <path d="M 125 96 Q 430 46 735 96" fill="none" stroke="#ff3b6b" stroke-width="2.5" stroke-dasharray="6,4" marker-end="url(#arrEndo)"/>
            <text x="430" y="64" text-anchor="middle" fill="#fda4af" font-size="12" font-weight="700">Sublimación Progresiva (directa)</text>

            <path d="M 735 250 Q 430 302 125 250" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6,4" marker-end="url(#arrExo)"/>
            <text x="430" y="294" text-anchor="middle" fill="#bae6fd" font-size="12" font-weight="700">Sublimación Regresiva / Deposición</text>
        </svg>
    </div>`;

    const SVG_CURVA_CALENTAMIENTO = `
    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(168,85,247,0.28); border-radius:14px; padding:18px; margin:18px 0;">
        <div style="font-size:0.85rem; color:#c084fc; font-weight:700; margin-bottom:10px; display:flex; align-items:center; gap:8px;">
            <i class="fa-solid fa-chart-line"></i> CURVA DE CALENTAMIENTO ANOTADA DEL AGUA (1 atm) — MESETAS DE CAMBIO DE FASE
        </div>
        <svg viewBox="0 0 860 320" width="100%" style="max-height:320px; display:block;">
            <!-- Ejes -->
            <line x1="75" y1="270" x2="820" y2="270" stroke="#64748b" stroke-width="2"/>
            <line x1="75" y1="25" x2="75" y2="270" stroke="#64748b" stroke-width="2"/>
            <text x="450" y="305" text-anchor="middle" fill="#cbd5e1" font-size="13" font-weight="700">Tiempo de calentamiento / Calor suministrado (Q)</text>
            <text x="24" y="150" text-anchor="middle" fill="#cbd5e1" font-size="13" font-weight="700" transform="rotate(-90 24 150)">Temperatura (°C)</text>

            <!-- Líneas guía horizontales -->
            <line x1="75" y1="215" x2="810" y2="215" stroke="rgba(56,189,248,0.25)" stroke-dasharray="5,5"/>
            <text x="66" y="219" text-anchor="end" fill="#38bdf8" font-size="12" font-weight="700">0 °C</text>

            <line x1="75" y1="95" x2="810" y2="95" stroke="rgba(255,59,107,0.25)" stroke-dasharray="5,5"/>
            <text x="66" y="99" text-anchor="end" fill="#ff3b6b" font-size="12" font-weight="700">100 °C</text>

            <text x="66" y="268" text-anchor="end" fill="#94a3b8" font-size="11">-20 °C</text>
            <text x="66" y="45" text-anchor="end" fill="#94a3b8" font-size="11">130 °C</text>

            <!-- Zonas sombreadas de mesetas -->
            <rect x="165" y="200" width="145" height="30" rx="6" fill="rgba(56,189,248,0.16)" stroke="rgba(56,189,248,0.4)"/>
            <rect x="465" y="80" width="215" height="30" rx="6" fill="rgba(255,59,107,0.16)" stroke="rgba(255,59,107,0.4)"/>

            <!-- Curva principal -->
            <polyline points="85,260 165,215 310,215 465,95 680,95 790,42"
                      fill="none" stroke="#00f2fe" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>

            <!-- Puntos clave -->
            <g fill="#0b0f19" stroke="#00f2fe" stroke-width="3">
                <circle cx="85" cy="260" r="5"/><circle cx="165" cy="215" r="5"/>
                <circle cx="310" cy="215" r="5"/><circle cx="465" cy="95" r="5"/>
                <circle cx="680" cy="95" r="5"/><circle cx="790" cy="42" r="5"/>
            </g>

            <!-- Etiquetas de tramos -->
            <text x="115" y="255" fill="#93c5fd" font-size="11" font-weight="700">1. Sólido</text>
            <text x="237" y="191" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">MESETA 1: FUSIÓN</text>
            <text x="237" y="246" text-anchor="middle" fill="#bae6fd" font-size="10.5">Sólido + Líquido (T = cte)</text>
            <text x="237" y="260" text-anchor="middle" fill="#f59e0b" font-size="10">Calor latente rompe red</text>

            <text x="398" y="165" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="800" transform="rotate(-38 398 165)">3. Líquido (↑ Ec)</text>

            <text x="572" y="70" text-anchor="middle" fill="#ff3b6b" font-size="12" font-weight="800">MESETA 2: EBULLICIÓN</text>
            <text x="572" y="126" text-anchor="middle" fill="#fecdd3" font-size="10.5">Líquido + Vapor (T = cte)</text>
            <text x="572" y="140" text-anchor="middle" fill="#f59e0b" font-size="10">Calor latente vence atracciones</text>

            <text x="748" y="80" text-anchor="middle" fill="#34d399" font-size="12" font-weight="800">5. Vapor</text>
        </svg>
    </div>`;

    // =========================================================================
    // FASE 1: TEORÍA INTERACTIVA, 3 EJEMPLOS Y 3 PREGUNTAS MODELO
    // =========================================================================
    const fase1 = {
        mapaSubtemas: [
            'Propiedades Físicas vs. Químicas',
            'Intensivas vs. Extensivas',
            'Densidad y Flotabilidad (d = m/V)',
            'Calor Sensible vs. Calor Latente',
            'Curvas de Calentamiento y Enfriamiento'
        ],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-layer-group"></i> 1. Clasificación de las Propiedades de la Materia</h3>
            <p style="color:#cbd5e1; margin-bottom:16px; line-height:1.65;">
                En el ICFES Saber 11°, identificar una sustancia o predecir su comportamiento en un experimento depende de distinguir qué propiedades <strong>cambian con la cantidad de muestra</strong> y cuáles <strong>identifican la identidad química</strong> de la sustancia.
            </p>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-scale-balanced" style="color:#38bdf8;"></i> Extensivas vs. Intensivas</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Extensivas (dependen de la masa):</strong> masa (<i>m</i>), volumen (<i>V</i>), longitud, calor total absorbido. Si cortas un bloque de hierro a la mitad, su masa y volumen se reducen a la mitad.</li>
                        <li><strong>Intensivas (NO dependen de la masa):</strong> densidad (<i>d</i>), punto de fusión (<i>T</i><sub>f</sub>), punto de ebullición (<i>T</i><sub>e</sub>), solubilidad, color, conductividad. Sirven para <em>identificar</em> sustancias puras.</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-fire-flame-curved" style="color:#a855f7;"></i> Físicas vs. Químicas</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Físicas:</strong> se miden u observan sin alterar la composición molecular (fusión, ebullición, densidad, ductilidad). El agua líquida y el vapor siguen siendo H<sub>2</sub>O.</li>
                        <li><strong>Químicas:</strong> describen la capacidad de transformarse en nuevas sustancias (combustión, oxidación del hierro, acidez, fermentación).</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-cube" style="color:#2ecc71;"></i> Densidad y Flotabilidad</h4>
                    <p style="margin-bottom:8px;">Es la relación entre masa y volumen:</p>
                    <div style="background:rgba(46,204,113,0.12); border:1px solid rgba(46,204,113,0.35); border-radius:8px; padding:8px 12px; text-align:center; font-family:'Fira Code',monospace; font-size:1.05rem; color:#2ecc71; font-weight:700; margin-bottom:8px;">
                        d = m / V &nbsp;(g/mL o g/cm³)
                    </div>
                    <p><strong>Regla clave ICFES:</strong> En líquidos inmiscibles, el menos denso flota arriba y el más denso va al fondo. Un sólido flota si <i>d</i><sub>sólido</sub> &lt; <i>d</i><sub>líquido</sub>.</p>
                </div>
            </div>

            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:16px; margin:16px 0;">
                <figure class="ps-img-figure" style="margin:0;">
                    <img src="img_ps11_m01_densidad.jpg" alt="Columna de densidades con glicerina, agua y aceite en probeta de laboratorio">
                    <figcaption><strong>Figura 1. Columna de densidades:</strong> Los líquidos inmiscibles se ordenan por densidad creciente hacia el fondo (aceite arriba, agua en medio, glicerina abajo). El cubo metálico descansa en la interfase agua-glicerina y el corcho flota sobre el aceite.</figcaption>
                </figure>
                <figure class="ps-img-figure" style="margin:0;">
                    <img src="img_ps11_m01_ebullicion.jpg" alt="Ebullición y fusión controladas con termómetro digital en laboratorio">
                    <figcaption><strong>Figura 2. Cambios de fase con control térmico:</strong> Tanto la fusión del hielo (0 °C) como la ebullición del agua (100 °C a 1 atm) ocurren a temperatura constante mientras se suministra calor latente.</figcaption>
                </figure>
            </div>

            <h3 class="ps-section-title"><i class="fa-solid fa-temperature-high"></i> 2. Cambios de Estado, Calor Sensible y Calor Latente</h3>
            ${SVG_ESTADOS_AGREGACION}
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-arrow-trend-up" style="color:#f59e0b;"></i> ¿Por qué la temperatura NO sube en las mesetas?</h4>
                    <p>
                        En los tramos inclinados el calor aumenta la <strong>energía cinética</strong> promedio de las partículas (calor sensible: sube la temperatura).
                        En cambio, durante la <strong>fusión</strong> o la <strong>ebullición</strong> (mesetas horizontales), toda la energía térmica suministrada se invierte en <strong>vencer las fuerzas intermoleculares</strong> para cambiar de fase (<strong>calor latente</strong>), por lo que la temperatura permanece constante hasta que toda la muestra cambie de estado.
                    </p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#00f2fe;">
                    <h4><i class="fa-solid fa-mountain" style="color:#00f2fe;"></i> Efecto de la Presión y la Masa</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Si aumentas la masa:</strong> el punto de ebullición NO cambia (es intensivo), pero la <em>meseta dura más tiempo</em> porque se requiere más energía total.</li>
                        <li><strong>Si disminuye la presión atmosférica</strong> (ej. en Bogotá a 2.600 m): el agua hierve a menor temperatura (~92 °C) porque las moléculas necesitan menos energía para escapar al aire.</li>
                    </ul>
                </div>
            </div>
            ${SVG_CURVA_CALENTAMIENTO}
        `,
        ejemplos: [
            {
                titulo: 'Cálculo de densidad y predicción de capas en líquidos inmiscibles',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Un estudiante vierte en una probeta 3 líquidos que no se mezclan entre sí: aceite (<i>d</i> = 0,85 g/mL), agua (<i>d</i> = 1,00 g/mL) y glicerina (<i>d</i> = 1,26 g/mL). Luego deja caer un cubo metálico de masa 27 g y volumen 25 cm³.</p>
                    <p style="margin-top:8px;"><strong>Paso 1 — Calcular la densidad del cubo:</strong> <i>d</i> = <i>m</i> / <i>V</i> = 27 g / 25 cm³ = <strong>1,08 g/cm³</strong> (recuerda que 1 cm³ = 1 mL).</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Ordenar los líquidos de arriba hacia abajo:</strong> Arriba el menos denso (aceite: 0,85), en medio agua (1,00), en el fondo glicerina (1,26).</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — Ubicar el cubo:</strong> Como 1,08 &gt; 1,00 (se hunde en el agua), pero 1,08 &lt; 1,26 (flota sobre la glicerina), el cubo queda <strong>en la interfase entre el agua y la glicerina</strong>.</p>
                `
            },
            {
                titulo: 'Interpretación de mesetas en una curva de calentamiento',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Se calienta una sustancia pura sólida desde -10 °C hasta 110 °C. La gráfica muestra una primera meseta horizontal a 15 °C (del minuto 2 al 5) y una segunda meseta a 82 °C (del minuto 9 al 15).</p>
                    <p style="margin-top:8px;"><strong>Paso 1 — Identificar <i>T</i><sub>f</sub> y <i>T</i><sub>e</sub>:</strong> La primera meseta siempre corresponde al punto de fusión (<i>T</i><sub>f</sub> = 15 °C) y la segunda al punto de ebullición (<i>T</i><sub>e</sub> = 82 °C).</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Determinar el estado físico a 25 °C (temperatura ambiente):</strong> Como 15 °C &lt; 25 °C &lt; 82 °C, la sustancia ya se fundió pero aún no hierve; por tanto, es <strong>líquida</strong>.</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — ¿Qué ocurre en el minuto 12?</strong> Está dentro de la segunda meseta (9 a 15 min): coexisten <strong>líquido y gas</strong> en equilibrio a 82 °C constantes.</p>
                `
            },
            {
                titulo: 'Indagación: Control de variables al comparar el calentamiento de dos líquidos',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Laura quiere comprobar si el etanol hierve más rápido que el agua. Para ello calienta 100 g de agua en un mechero a llama alta y 50 g de etanol en un mechero a llama baja.</p>
                    <p style="margin-top:8px;"><strong>Paso 1 — Identificar la variable independiente (lo que debe cambiar):</strong> El tipo de sustancia (agua vs. etanol).</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Identificar la variable dependiente (lo que se mide):</strong> El tiempo que tarda en hervir o la temperatura alcanzada.</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — Detectar el error experimental:</strong> Laura NO controló la <strong>masa</strong> (100 g vs. 50 g) ni la <strong>potencia térmica</strong> (llama alta vs. baja). Su conclusión <strong>no es válida</strong> hasta que mantenga igual masa, igual temperatura inicial e igual fuente de calor en ambas muestras.</p>
                `
            }
        ],
        preguntasModelo: [
            {
                nivel: 3,
                competencia: 'uso',
                contexto: 'Un estudiante encuentra dos bloques metálicos del mismo material puro: el bloque X tiene una masa de 40 g y un volumen de 5 cm³, mientras que el bloque Y tiene una masa de 120 g.',
                enunciado: 'Si ambos bloques están hechos del mismo metal puro y se miden a la misma temperatura, ¿cuál es la densidad y el volumen del bloque Y?',
                opciones: [
                    'Densidad de 8 g/cm³ y volumen de 15 cm³.',
                    'Densidad de 24 g/cm³ y volumen de 5 cm³.',
                    'Densidad de 8 g/cm³ y volumen de 5 cm³.',
                    'Densidad de 24 g/cm³ y volumen de 15 cm³.'
                ],
                correcta: 'A',
                explicacion: 'La densidad es una propiedad intensiva: no depende de la masa. Para el bloque X, d = 40 g / 5 cm³ = 8 g/cm³. Por tanto, el bloque Y del mismo material también tiene d = 8 g/cm³, y su volumen es V = m/d = 120 / 8 = 15 cm³.',
                distractores: {
                    B: 'Error conceptual: asume que al triplicar la masa la densidad se triplica manteniendo el volumen fijo.',
                    C: 'Mantiene bien la densidad, pero olvida que el volumen es extensivo y debe triplicarse al triplicar la masa.',
                    D: 'Triplica tanto la densidad como el volumen, contradiciendo d = m/V.'
                }
            },
            {
                nivel: 5,
                competencia: 'explicacion',
                contexto: 'Al calentar un cubo de hielo a -10 °C en una estufa a potencia constante, un termómetro registra que la temperatura sube hasta 0 °C, se detiene durante 4 minutos mientras el hielo se derrite y luego vuelve a subir.',
                enunciado: '¿Por qué la temperatura registrada por el termómetro NO aumenta durante esos 4 minutos a pesar de que la estufa sigue suministrando calor?',
                opciones: [
                    'Porque el calor suministrado se usa para romper las interacciones entre las moléculas del sólido en lugar de aumentar su energía cinética.',
                    'Porque el hielo deja de absorber energía térmica de la estufa hasta que la última partícula se convierte en líquido.',
                    'Porque a 0 °C el agua libera exactamente la misma cantidad de calor que recibe de la estufa, anulando el cambio de fase.',
                    'Porque el termómetro solo puede medir energía potencial y no registra cambios cuando coexisten dos fases.'
                ],
                correcta: 'A',
                explicacion: 'Durante la fusión actúa el calor latente: la energía absorbida vence las fuerzas intermoleculares de la red cristalina del hielo sin incrementar la energía cinética promedio (temperatura).',
                distractores: {
                    B: 'Falso: si dejara de absorber calor, el hielo jamás se derretiría.',
                    C: 'Falso: la fusión es un proceso endotérmico (absorbe calor neto, no lo libera).',
                    D: 'Falso: el termómetro mide temperatura (asociada a energía cinética promedio), y esta realmente es constante en la meseta.'
                }
            },
            {
                nivel: 7,
                competencia: 'indagacion',
                contexto: 'Un grupo de laboratorio quiere determinar si la masa de agua influye en su temperatura de ebullición. En la tabla se muestran los montajes propuestos:',
                visualHtml: `
                    <table>
                        <thead><tr><th>Montaje</th><th>Sustancia</th><th>Masa (g)</th><th>Potencia estufa</th><th>Presión</th></tr></thead>
                        <tbody>
                            <tr><td>1</td><td>Agua pura</td><td>100</td><td>500 W</td><td>1 atm</td></tr>
                            <tr><td>2</td><td>Agua pura</td><td>200</td><td>500 W</td><td>1 atm</td></tr>
                            <tr><td>3</td><td>Agua con sal</td><td>200</td><td>500 W</td><td>1 atm</td></tr>
                            <tr><td>4</td><td>Agua pura</td><td>200</td><td>1000 W</td><td>0.8 atm</td></tr>
                        </tbody>
                    </table>
                `,
                enunciado: '¿Qué pareja de montajes permite evaluar correctamente la pregunta de investigación?',
                opciones: [
                    'Montajes 1 y 2, porque únicamente varía la masa de agua mientras las demás variables se mantienen constantes.',
                    'Montajes 1 y 4, porque al cambiar masa, potencia y presión se obtiene una diferencia más fácil de observar.',
                    'Montajes 2 y 3, porque ambos tienen 200 g y permiten comparar el efecto de la masa sobre la ebullición.',
                    'Montajes 3 y 4, porque en ambos hay 200 g de líquido y se mide la temperatura final.'
                ],
                correcta: 'A',
                explicacion: 'En un experimento controlado válido solo debe variar la variable independiente (la masa de agua: 100 g vs. 200 g), manteniendo constantes la sustancia, potencia y presión (Montajes 1 y 2).',
                distractores: {
                    B: 'Altera tres variables a la vez (masa, potencia y presión), impidiendo saber cuál causó el cambio.',
                    C: 'Mantiene la masa constante (200 g) y cambia la composición (agua pura vs. salada); evalúa otra pregunta.',
                    D: 'Cambia simultáneamente composición, potencia y presión, dejando fija la masa.'
                }
            }
        ]
    };

    // =========================================================================
    // FASE 2: SIMULADOR CYBER-LAB — TERMOLAB 3D & CURVAS DE FASE
    // =========================================================================
    const SUSTANCIAS_LAB = {
        agua:      { nombre: 'Agua (H₂O)', tf: 0, te: 100, tMin: -30, tMax: 135, cSol: 2.1, cLiq: 4.18, cGas: 2.0, Lf: 334, Lv: 2260, color: '#38bdf8' },
        etanol:    { nombre: 'Etanol (C₂H₅OH)', tf: -114, te: 78, tMin: -135, tMax: 115, cSol: 1.4, cLiq: 2.44, cGas: 1.5, Lf: 109, Lv: 841, color: '#a855f7' },
        mercurio:  { nombre: 'Mercurio (Hg)', tf: -39, te: 357, tMin: -70, tMax: 410, cSol: 0.14, cLiq: 0.14, cGas: 0.11, Lf: 11.4, Lv: 295, color: '#94a3b8' },
        hierro:    { nombre: 'Hierro (Fe)', tf: 1538, te: 2862, tMin: 1200, tMax: 3100, cSol: 0.45, cLiq: 0.82, cGas: 0.5, Lf: 247, Lv: 6090, color: '#f59e0b' },
        incognita: { nombre: 'Sustancia Incógnita X (Ácido Acético)', tf: 16, te: 118, tMin: -15, tMax: 150, cSol: 1.6, cLiq: 2.05, cGas: 1.4, Lf: 192, Lv: 395, color: '#10b981' }
    };

    const BANCO_RETOS_TERMO = [
        { nombre: 'Ácido Acético', tf: 17, te: 118 },
        { nombre: 'Benceno', tf: 5, te: 80 },
        { nombre: 'Ciclohexano', tf: 6, te: 81 },
        { nombre: 'Naftaleno', tf: 80, te: 218 },
        { nombre: 'Agua Pura', tf: 0, te: 100 },
        { nombre: 'Acetona', tf: -95, te: 56 },
        { nombre: 'Etanol', tf: -114, te: 78 },
        { nombre: 'Glicerina', tf: 18, te: 290 },
        { nombre: 'Tolueno', tf: -95, te: 111 },
        { nombre: 'Fenol', tf: 41, te: 182 }
    ];

    const fase2 = {
        titulo: 'TermoLab 3D & Curvas de Fase',
        descripcion: 'Observa el comportamiento molecular en vivo sincronizado con la curva Temperatura vs. Tiempo (mesetas de fusión y ebullición).',
        render: function (stage) {
            stage.innerHTML = `
                <!-- MODO LIBRE -->
                <div id="termo-libre-view">
                    <div style="display:grid; grid-template-columns: 310px 1fr; gap:18px; align-items:start;" class="termo-grid">
                        <!-- Panel de Controles -->
                        <div style="background:rgba(11,15,25,0.8); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:14px;">
                            <div>
                                <label style="font-size:0.82rem; color:#94a3b8; font-weight:600; display:block; margin-bottom:6px;">Sustancia a estudiar</label>
                                <select id="tl-sustancia" style="width:100%; padding:9px 12px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(0,242,254,0.35); font-size:0.88rem;">
                                    <option value="agua">Agua (Tf: 0°C | Te: 100°C)</option>
                                    <option value="etanol">Etanol (Tf: -114°C | Te: 78°C)</option>
                                    <option value="mercurio">Mercurio (Tf: -39°C | Te: 357°C)</option>
                                    <option value="hierro">Hierro (Tf: 1538°C | Te: 2862°C)</option>
                                    <option value="incognita">Sustancia Incógnita X (¿Tf y Te?)</option>
                                </select>
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:4px;">
                                    <span style="color:#94a3b8;">Potencia Térmica</span>
                                    <strong id="tl-pow-val" style="color:#f59e0b;">800 W</strong>
                                </div>
                                <input type="range" id="tl-potencia" min="200" max="2000" step="100" value="800" style="width:100%; accent-color:#f59e0b;">
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:4px;">
                                    <span style="color:#94a3b8;">Masa de la Muestra</span>
                                    <strong id="tl-mass-val" style="color:#00f2fe;">100 g</strong>
                                </div>
                                <input type="range" id="tl-masa" min="50" max="300" step="25" value="100" style="width:100%; accent-color:#00f2fe;">
                            </div>

                            <div style="display:flex; gap:8px;">
                                <button id="tl-btn-play" class="ps-btn-primary" style="flex:1; justify-content:center; padding:10px; font-size:0.86rem;">
                                    <i class="fa-solid fa-play"></i> Iniciar
                                </button>
                                <button id="tl-btn-reset" style="padding:10px 14px; border-radius:10px; background:rgba(255,255,255,0.08); color:#fff; border:1px solid rgba(255,255,255,0.15); cursor:pointer; font-weight:600;">
                                    <i class="fa-solid fa-rotate-left"></i>
                                </button>
                            </div>

                            <!-- Telemetría en vivo -->
                            <div style="background:rgba(0,0,0,0.45); border:1px solid rgba(0,242,254,0.2); border-radius:10px; padding:12px; display:grid; grid-template-columns:1fr 1fr; gap:8px; text-align:center;">
                                <div>
                                    <div style="font-size:0.7rem; color:#94a3b8; text-transform:uppercase;">Temperatura</div>
                                    <div id="tl-temp-read" style="font-size:1.3rem; font-weight:800; color:#00f2fe; font-family:'Fira Code',monospace;">-30.0 °C</div>
                                </div>
                                <div>
                                    <div style="font-size:0.7rem; color:#94a3b8; text-transform:uppercase;">Tiempo</div>
                                    <div id="tl-time-read" style="font-size:1.3rem; font-weight:800; color:#f8fafc; font-family:'Fira Code',monospace;">0.0 s</div>
                                </div>
                                <div style="grid-column:1/-1; border-top:1px solid rgba(255,255,255,0.08); padding-top:8px;">
                                    <div style="font-size:0.7rem; color:#94a3b8; text-transform:uppercase;">Estado / Fase Actual</div>
                                    <div id="tl-phase-read" style="font-size:0.95rem; font-weight:800; color:#38bdf8;">SÓLIDO (Red ordenada)</div>
                                </div>
                            </div>
                        </div>

                        <!-- Visualización Dual: Cámara Molecular Canvas + Gráfica Chart.js -->
                        <div style="display:grid; grid-template-columns: 1fr 1.25fr; gap:16px;" class="termo-viz">
                            <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.22); border-radius:14px; padding:14px;">
                                <div style="font-size:0.78rem; color:#00f2fe; font-weight:700; margin-bottom:8px; display:flex; justify-content:space-between;">
                                    <span><i class="fa-solid fa-atom"></i> CÁMARA MOLECULAR</span>
                                    <span id="tl-heat-badge" style="color:#f59e0b;">🔥 Llama apagada</span>
                                </div>
                                <canvas id="tl-canvas" width="320" height="270" style="width:100%; height:270px; background:#060a14; border-radius:10px; border:1px solid rgba(255,255,255,0.08); display:block;"></canvas>
                            </div>
                            <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(168,85,247,0.25); border-radius:14px; padding:14px;">
                                <div style="font-size:0.78rem; color:#c084fc; font-weight:700; margin-bottom:8px;">
                                    <i class="fa-solid fa-chart-line"></i> CURVA EN VIVO: TEMPERATURA (°C) vs. TIEMPO (s)
                                </div>
                                <div style="height:270px; position:relative;">
                                    <canvas id="tl-chart"></canvas>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- MODO RETO INFINITO -->
                <div id="termo-reto-view" style="display:none;">
                    <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:18px; align-items:start;">
                        <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.28); border-radius:14px; padding:16px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                                <span style="font-size:0.84rem; color:#00f2fe; font-weight:700;"><i class="fa-solid fa-wave-square"></i> CURVA DE CALENTAMIENTO DE SUSTANCIA INCÓGNITA</span>
                                <span id="tr-streak" style="font-size:0.8rem; background:rgba(46,204,113,0.15); color:#2ecc71; border:1px solid rgba(46,204,113,0.35); padding:3px 10px; border-radius:999px; font-weight:700;">Racha: 0</span>
                            </div>
                            <div style="height:290px; position:relative;">
                                <canvas id="tr-chart"></canvas>
                            </div>
                        </div>

                        <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(245,158,11,0.3); border-radius:14px; padding:18px; display:flex; flex-direction:column; gap:14px;">
                            <div style="font-size:0.9rem; color:#f59e0b; font-weight:700;">
                                <i class="fa-solid fa-trophy"></i> MISIÓN DE IDENTIFICACIÓN EXPERIMENTAL
                            </div>
                            <p id="tr-enunciado" style="font-size:0.88rem; color:#e2e8f0; line-height:1.55;"></p>
                            <div id="tr-tabla" class="ps-q-visual" style="margin:0; padding:8px;"></div>

                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                                <div>
                                    <label style="font-size:0.78rem; color:#94a3b8; display:block; margin-bottom:4px;">1. Sustancia incógnita:</label>
                                    <select id="tr-sel-sust" style="width:100%; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);"></select>
                                </div>
                                <div>
                                    <label style="font-size:0.78rem; color:#94a3b8; display:block; margin-bottom:4px;">2. Estado físico en <strong id="tr-t-label" style="color:#00f2fe;">t</strong>:</label>
                                    <select id="tr-sel-estado" style="width:100%; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2);">
                                        <option value="">Selecciona...</option>
                                        <option value="Sólido">Sólido</option>
                                        <option value="Fusión (Sólido + Líquido)">Fusión (Sólido + Líquido)</option>
                                        <option value="Líquido">Líquido</option>
                                        <option value="Ebullición (Líquido + Gas)">Ebullición (Líquido + Gas)</option>
                                        <option value="Gas">Gas</option>
                                    </select>
                                </div>
                            </div>

                            <div style="display:flex; gap:10px;">
                                <button id="tr-btn-check" class="ps-btn-primary" style="flex:1; justify-content:center; padding:10px;">
                                    <i class="fa-solid fa-check"></i> Comprobar
                                </button>
                                <button id="tr-btn-next" style="padding:10px 16px; border-radius:10px; background:rgba(0,242,254,0.15); color:#00f2fe; border:1px solid #00f2fe; cursor:pointer; font-weight:700;">
                                    Nuevo Reto <i class="fa-solid fa-arrow-right"></i>
                                </button>
                            </div>
                            <div id="tr-feedback" class="ps-feedback-box" style="margin-top:0;"></div>
                        </div>
                    </div>
                </div>
            `;

            // --- LÓGICA MODO LIBRE ---
            const selSust = document.getElementById('tl-sustancia');
            const rngPow = document.getElementById('tl-potencia');
            const rngMass = document.getElementById('tl-masa');
            const btnPlay = document.getElementById('tl-btn-play');
            const btnReset = document.getElementById('tl-btn-reset');
            const canvas = document.getElementById('tl-canvas');
            const ctx = canvas.getContext('2d');

            let running = false;
            let animId = null;
            let simTime = 0;
            let energyQ = 0; // Joules acumulados (escalados para fluidez visual)
            let currentTemp = -30;
            let currentPhase = 'solido';
            let chartFree = null;

            // Partículas
            const N = 36;
            const particles = [];
            function initParticles() {
                particles.length = 0;
                const cols = 6;
                for (let i = 0; i < N; i++) {
                    const col = i % cols;
                    const row = Math.floor(i / cols);
                    const bx = 95 + col * 26;
                    const by = 140 + row * 20;
                    particles.push({
                        x: bx, y: by, bx, by,
                        vx: (Math.random() - 0.5) * 2,
                        vy: (Math.random() - 0.5) * 2
                    });
                }
            }

            function computeStateFromQ(s, m, Q) {
                const q1 = m * s.cSol * (s.tf - s.tMin);
                const q2 = q1 + m * s.Lf;
                const q3 = q2 + m * s.cLiq * (s.te - s.tf);
                const q4 = q3 + m * s.Lv;
                const q5 = q4 + m * s.cGas * (s.tMax - s.te);

                if (Q <= q1) {
                    const T = s.tMin + Q / (m * s.cSol);
                    return { T, phase: 'solido', label: 'SÓLIDO (Red fija vibrando)', color: '#38bdf8', done: false };
                } else if (Q <= q2) {
                    return { T: s.tf, phase: 'fusion', label: `FUSIÓN — MESETA (${s.tf} °C cte.)`, color: '#f59e0b', done: false };
                } else if (Q <= q3) {
                    const T = s.tf + (Q - q2) / (m * s.cLiq);
                    return { T, phase: 'liquido', label: 'LÍQUIDO (Partículas deslizándose)', color: '#c084fc', done: false };
                } else if (Q <= q4) {
                    return { T: s.te, phase: 'ebullicion', label: `EBULLICIÓN — MESETA (${s.te} °C cte.)`, color: '#ff3b6b', done: false };
                } else if (Q < q5) {
                    const T = s.te + (Q - q4) / (m * s.cGas);
                    return { T, phase: 'gas', label: 'GAS / VAPOR (Alta energía cinética)', color: '#34d399', done: false };
                }
                return { T: s.tMax, phase: 'gas', label: 'GAS (Temperatura máxima alcanzada)', color: '#34d399', done: true };
            }

            function initChartFree() {
                const s = SUSTANCIAS_LAB[selSust.value];
                if (chartFree) chartFree.destroy();
                chartFree = new Chart(document.getElementById('tl-chart').getContext('2d'), {
                    type: 'line',
                    data: {
                        datasets: [{
                            label: 'Temperatura (°C)',
                            data: [{ x: 0, y: s.tMin }],
                            borderColor: '#00f2fe',
                            backgroundColor: 'rgba(0,242,254,0.12)',
                            borderWidth: 3,
                            pointRadius: 0,
                            fill: true,
                            tension: 0.05
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        animation: false,
                        scales: {
                            x: { type: 'linear', title: { display: true, text: 'Tiempo (s)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } },
                            y: { min: s.tMin - 10, max: s.tMax + 10, title: { display: true, text: 'Temperatura (°C)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        },
                        plugins: { legend: { labels: { color: '#e2e8f0' } } }
                    }
                });
            }

            function drawMolecularCanvas() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const s = SUSTANCIAS_LAB[selSust.value];

                // Recipiente
                ctx.strokeStyle = 'rgba(255,255,255,0.22)';
                ctx.lineWidth = 2;
                ctx.strokeRect(20, 15, canvas.width - 40, canvas.height - 45);

                // Llama si está encendido
                if (running) {
                    const powRatio = (Number(rngPow.value) - 200) / 1800;
                    const grad = ctx.createRadialGradient(canvas.width / 2, canvas.height - 15, 5, canvas.width / 2, canvas.height - 15, 70 + powRatio * 55);
                    grad.addColorStop(0, 'rgba(255, 120, 40, 0.9)');
                    grad.addColorStop(0.6, 'rgba(255, 59, 107, 0.4)');
                    grad.addColorStop(1, 'rgba(255, 59, 107, 0)');
                    ctx.fillStyle = grad;
                    ctx.fillRect(20, canvas.height - 42, canvas.width - 40, 32);
                }

                // Actualizar y dibujar partículas según fase
                for (let i = 0; i < particles.length; i++) {
                    const p = particles[i];
                    if (currentPhase === 'solido') {
                        const vib = running ? 2.2 : 0.8;
                        p.x = p.bx + (Math.random() - 0.5) * vib;
                        p.y = p.by + (Math.random() - 0.5) * vib;
                    } else if (currentPhase === 'fusion') {
                        p.x += (Math.random() - 0.5) * 3.5;
                        p.y += (Math.random() - 0.5) * 3.0 + 0.25;
                        p.x = Math.max(32, Math.min(canvas.width - 32, p.x));
                        p.y = Math.max(125, Math.min(canvas.height - 38, p.y));
                    } else if (currentPhase === 'liquido') {
                        p.vx += (Math.random() - 0.5) * 0.6;
                        p.vy += (Math.random() - 0.5) * 0.6;
                        p.vx = Math.max(-2.4, Math.min(2.4, p.vx));
                        p.vy = Math.max(-2.0, Math.min(2.0, p.vy));
                        p.x += p.vx; p.y += p.vy;
                        if (p.x < 30 || p.x > canvas.width - 30) p.vx *= -1;
                        if (p.y < 120 || p.y > canvas.height - 36) p.vy *= -1;
                        p.x = Math.max(30, Math.min(canvas.width - 30, p.x));
                        p.y = Math.max(120, Math.min(canvas.height - 36, p.y));
                    } else if (currentPhase === 'ebullicion') {
                        const speed = i % 3 === 0 ? 4.2 : 2.2;
                        p.vx += (Math.random() - 0.5) * 0.9;
                        p.vy += (Math.random() - 0.5) * 0.9 - (i % 3 === 0 ? 0.15 : 0);
                        p.vx = Math.max(-speed, Math.min(speed, p.vx));
                        p.vy = Math.max(-speed, Math.min(speed, p.vy));
                        p.x += p.vx; p.y += p.vy;
                        if (p.x < 30 || p.x > canvas.width - 30) p.vx *= -1;
                        if (p.y < 24 || p.y > canvas.height - 36) p.vy *= -1;
                    } else {
                        // Gas
                        p.vx += (Math.random() - 0.5) * 1.1;
                        p.vy += (Math.random() - 0.5) * 1.1;
                        p.vx = Math.max(-5.2, Math.min(5.2, p.vx));
                        p.vy = Math.max(-5.2, Math.min(5.2, p.vy));
                        p.x += p.vx; p.y += p.vy;
                        if (p.x < 28 || p.x > canvas.width - 28) p.vx *= -1;
                        if (p.y < 24 || p.y > canvas.height - 36) p.vy *= -1;
                        p.x = Math.max(28, Math.min(canvas.width - 28, p.x));
                        p.y = Math.max(24, Math.min(canvas.height - 36, p.y));
                    }

                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
                    ctx.fillStyle = s.color;
                    ctx.fill();
                    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }

            let frameCount = 0;
            function loop() {
                if (running) {
                    const s = SUSTANCIAS_LAB[selSust.value];
                    const m = Number(rngMass.value);
                    const P = Number(rngPow.value);
                    const dt = 0.25;
                    simTime += dt;
                    // Factor de aceleración pedagógica para ver la curva completa en ~20-35s
                    const escala = (s.Lv * m) / 14000;
                    energyQ += P * dt * Math.max(1.2, escala);

                    const st = computeStateFromQ(s, m, energyQ);
                    currentTemp = st.T;
                    currentPhase = st.phase;

                    document.getElementById('tl-temp-read').textContent = `${st.T.toFixed(1)} °C`;
                    document.getElementById('tl-time-read').textContent = `${simTime.toFixed(1)} s`;
                    const pEl = document.getElementById('tl-phase-read');
                    pEl.textContent = st.label;
                    pEl.style.color = st.color;

                    frameCount++;
                    if (frameCount % 3 === 0 && chartFree) {
                        chartFree.data.datasets[0].data.push({ x: Number(simTime.toFixed(1)), y: Number(st.T.toFixed(1)) });
                        chartFree.update('none');
                    }
                    if (st.done) {
                        running = false;
                        btnPlay.innerHTML = '<i class="fa-solid fa-play"></i> Completado';
                        document.getElementById('tl-heat-badge').textContent = '✅ Ciclo completo';
                    }
                }
                drawMolecularCanvas();
                if (document.getElementById('tl-canvas')) {
                    animId = requestAnimationFrame(loop);
                }
            }

            function resetFree() {
                running = false;
                simTime = 0;
                energyQ = 0;
                const s = SUSTANCIAS_LAB[selSust.value];
                currentTemp = s.tMin;
                currentPhase = 'solido';
                initParticles();
                initChartFree();
                btnPlay.innerHTML = '<i class="fa-solid fa-play"></i> Iniciar';
                document.getElementById('tl-heat-badge').textContent = '🔥 Llama apagada';
                document.getElementById('tl-temp-read').textContent = `${s.tMin.toFixed(1)} °C`;
                document.getElementById('tl-time-read').textContent = '0.0 s';
                const pEl = document.getElementById('tl-phase-read');
                pEl.textContent = 'SÓLIDO (Red fija vibrando)';
                pEl.style.color = '#38bdf8';
            }

            rngPow.addEventListener('input', () => document.getElementById('tl-pow-val').textContent = `${rngPow.value} W`);
            rngMass.addEventListener('input', () => document.getElementById('tl-mass-val').textContent = `${rngMass.value} g`);
            selSust.addEventListener('change', resetFree);
            btnReset.addEventListener('click', resetFree);
            btnPlay.addEventListener('click', () => {
                running = !running;
                btnPlay.innerHTML = running ? '<i class="fa-solid fa-pause"></i> Pausar' : '<i class="fa-solid fa-play"></i> Continuar';
                document.getElementById('tl-heat-badge').textContent = running ? `🔥 Calentando (${rngPow.value} W)` : '⏸ Pausado';
            });

            resetFree();
            loop();

            // --- LÓGICA MODO RETO INFINITO ---
            let chartReto = null;
            let retoActual = null;
            let racha = 0;

            function generarReto() {
                const mezcladas = [...BANCO_RETOS_TERMO].sort(() => Math.random() - 0.5).slice(0, 4);
                const objetivo = mezcladas[Math.floor(Math.random() * 4)];

                // Generar tiempos aleatorios de la curva (t0=0, t1, t2, t3, t4, t5)
                const t1 = 2 + Math.floor(Math.random() * 3); // 2-4
                const t2 = t1 + 3 + Math.floor(Math.random() * 3); // fusión
                const t3 = t2 + 4 + Math.floor(Math.random() * 3); // líquido
                const t4 = t3 + 4 + Math.floor(Math.random() * 4); // ebullición
                const t5 = t4 + 3 + Math.floor(Math.random() * 3); // gas

                const tMin = objetivo.tf - 25;
                const tMax = objetivo.te + 25;

                // Elegir un tiempo tObjetivo al azar en uno de los 5 tramos
                const tramos = [
                    { t: Number((t1 / 2).toFixed(1)), estado: 'Sólido' },
                    { t: Number(((t1 + t2) / 2).toFixed(1)), estado: 'Fusión (Sólido + Líquido)' },
                    { t: Number(((t2 + t3) / 2).toFixed(1)), estado: 'Líquido' },
                    { t: Number(((t3 + t4) / 2).toFixed(1)), estado: 'Ebullición (Líquido + Gas)' },
                    { t: Number(((t4 + t5) / 2).toFixed(1)), estado: 'Gas' }
                ];
                const elegido = tramos[Math.floor(Math.random() * tramos.length)];

                const puntos = [
                    { x: 0, y: tMin },
                    { x: t1, y: objetivo.tf },
                    { x: t2, y: objetivo.tf },
                    { x: t3, y: objetivo.te },
                    { x: t4, y: objetivo.te },
                    { x: t5, y: tMax }
                ];

                retoActual = { objetivo, mezcladas, elegido, puntos, t1, t2, t3, t4, t5 };

                document.getElementById('tr-enunciado').innerHTML =
                    `Analiza las <strong>dos mesetas</strong> de la gráfica y compáralas con la tabla de propiedades. Identifica la sustancia incógnita y determina su estado físico exacto en el tiempo <strong style="color:#00f2fe;">t = ${elegido.t} min</strong>.`;
                document.getElementById('tr-t-label').textContent = `t = ${elegido.t} min`;

                document.getElementById('tr-tabla').innerHTML = `
                    <table>
                        <thead><tr><th>Sustancia</th><th>Punto Fusión (°C)</th><th>Punto Ebullición (°C)</th></tr></thead>
                        <tbody>
                            ${mezcladas.map(m => `<tr><td><strong>${m.nombre}</strong></td><td>${m.tf} °C</td><td>${m.te} °C</td></tr>`).join('')}
                        </tbody>
                    </table>
                `;

                const selS = document.getElementById('tr-sel-sust');
                selS.innerHTML = `<option value="">Selecciona...</option>` +
                    mezcladas.map(m => `<option value="${m.nombre}">${m.nombre}</option>`).join('');
                document.getElementById('tr-sel-estado').value = '';
                document.getElementById('tr-feedback').className = 'ps-feedback-box';

                if (chartReto) chartReto.destroy();
                chartReto = new Chart(document.getElementById('tr-chart').getContext('2d'), {
                    type: 'line',
                    data: {
                        datasets: [
                            {
                                label: 'Curva Sustancia Incógnita',
                                data: puntos,
                                borderColor: '#00f2fe',
                                backgroundColor: 'rgba(0,242,254,0.1)',
                                borderWidth: 3,
                                pointRadius: 4,
                                pointBackgroundColor: '#f59e0b',
                                fill: true
                            },
                            {
                                label: `Tiempo evaluado (t = ${elegido.t} min)`,
                                data: [{ x: elegido.t, y: tMin - 10 }, { x: elegido.t, y: tMax + 10 }],
                                borderColor: '#ff3b6b',
                                borderDash: [6, 4],
                                borderWidth: 2,
                                pointRadius: 0
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: { type: 'linear', title: { display: true, text: 'Tiempo (min)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } },
                            y: { title: { display: true, text: 'Temperatura (°C)', color: '#94a3b8' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                        },
                        plugins: { legend: { labels: { color: '#e2e8f0' } } }
                    }
                });
            }

            document.getElementById('tr-btn-check').addEventListener('click', () => {
                if (!retoActual) return;
                const respS = document.getElementById('tr-sel-sust').value;
                const respE = document.getElementById('tr-sel-estado').value;
                const fb = document.getElementById('tr-feedback');

                if (!respS || !respE) {
                    fb.className = 'ps-feedback-box show err';
                    fb.innerHTML = 'Selecciona tanto la sustancia como el estado físico antes de comprobar.';
                    return;
                }

                const okS = respS === retoActual.objetivo.nombre;
                const okE = respE === retoActual.elegido.estado;

                if (okS && okE) {
                    racha++;
                    document.getElementById('tr-streak').textContent = `Racha: ${racha}`;
                    fb.className = 'ps-feedback-box show ok';
                    fb.innerHTML = `<strong>¡Excelente diagnóstico!</strong> Las mesetas a <strong>${retoActual.objetivo.tf} °C</strong> (fusión) y <strong>${retoActual.objetivo.te} °C</strong> (ebullición) identifican de forma única a <strong>${retoActual.objetivo.nombre}</strong>, y en t = ${retoActual.elegido.t} min se encuentra en fase <strong>${retoActual.elegido.estado}</strong>.`;
                } else {
                    racha = 0;
                    document.getElementById('tr-streak').textContent = `Racha: 0`;
                    fb.className = 'ps-feedback-box show err';
                    fb.innerHTML = `<strong>Revisa la curva:</strong> La 1ª meseta marca <i>T</i><sub>f</sub> = ${retoActual.objetivo.tf} °C y la 2ª marca <i>T</i><sub>e</sub> = ${retoActual.objetivo.te} °C → la sustancia es <strong>${retoActual.objetivo.nombre}</strong>. Observa la línea roja vertical en t = ${retoActual.elegido.t} min: cae en el tramo de <strong>${retoActual.elegido.estado}</strong>.`;
                }
            });

            document.getElementById('tr-btn-next').addEventListener('click', generarReto);

            return {
                setMode: (mode) => {
                    document.getElementById('termo-libre-view').style.display = mode === 'libre' ? 'block' : 'none';
                    document.getElementById('termo-reto-view').style.display = mode === 'reto' ? 'block' : 'none';
                    if (mode === 'reto' && !retoActual) generarReto();
                }
            };
        }
    };

    // =========================================================================
    // FASE 3: EVALUACIÓN DE PRÁCTICA (10 PREGUNTAS — NIVELES 1 AL 10)
    // Distribución: 4 Indagación (40%), 3 Uso (30%), 3 Explicación (30%)
    // 7/10 con recurso visual nativo (tablas/SVG)
    // =========================================================================
    const fase3 = [
        {
            nivel: 1,
            competencia: 'uso',
            contexto: 'En una cocina se ponen a hervir 200 mL de agua en una olla pequeña y 2.000 mL de agua en una olla grande, ambas al nivel del mar (1 atm).',
            enunciado: 'Al comparar ambas muestras de agua pura cuando alcanzan la ebullición, ¿qué propiedad tiene exactamente el mismo valor en las dos ollas?',
            opciones: [
                'La temperatura de ebullición (100 °C).',
                'El volumen de agua que se evapora por minuto.',
                'La masa total de agua contenida en cada recipiente.',
                'La cantidad total de calor necesaria para hervir toda el agua.'
            ],
            correcta: 'A',
            explicacion: 'El punto de ebullición es una propiedad intensiva que depende de la identidad de la sustancia y la presión, NO de la masa o volumen de la muestra.'
        },
        {
            nivel: 2,
            competencia: 'explicacion',
            contexto: 'Al sacar una botella fría de la nevera en un día húmedo, aparecen gotas de agua líquida en la superficie externa del vidrio.',
            enunciado: '¿Qué cambio de estado explica la aparición de esas gotas sobre la botella?',
            opciones: [
                'Condensación del vapor de agua del aire al perder calor al contacto con el vidrio frío.',
                'Fusión del hielo microscópico que atraviesa las paredes de vidrio desde el interior.',
                'Evaporación del líquido interno de la botella hacia la superficie exterior.',
                'Sublimación del oxígeno del aire al enfriarse bruscamente.'
            ],
            correcta: 'A',
            explicacion: 'El vapor de agua presente en el aire cede energía térmica al vidrio frío y pasa del estado gaseoso al estado líquido (condensación).'
        },
        {
            nivel: 3,
            competencia: 'uso',
            contexto: 'En un laboratorio se registraron las propiedades de cuatro sustancias sólidas a 1 atm:',
            visualHtml: `
                <table>
                    <thead><tr><th>Sustancia</th><th>Masa (g)</th><th>Volumen (cm³)</th><th>Punto de fusión (°C)</th></tr></thead>
                    <tbody>
                        <tr><td>P</td><td>20</td><td>10</td><td>80</td></tr>
                        <tr><td>Q</td><td>40</td><td>20</td><td>80</td></tr>
                        <tr><td>R</td><td>20</td><td>25</td><td>115</td></tr>
                        <tr><td>S</td><td>40</td><td>10</td><td>115</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: 'Con base en la tabla, ¿qué par de muestras corresponden con mayor probabilidad a la MISMA sustancia pura?',
            opciones: [
                'P y Q, porque tienen la misma densidad (2,0 g/cm³) y el mismo punto de fusión (80 °C).',
                'P y R, porque ambas tienen exactamente la misma masa de 20 g.',
                'R y S, porque tienen el mismo punto de fusión aunque sus densidades sean diferentes.',
                'Q y S, porque ambas presentan la misma masa de 40 g.'
            ],
            correcta: 'A',
            explicacion: 'Las propiedades intensivas (densidad y punto de fusión) identifican una sustancia pura. P y Q comparten d = 2,0 g/cm³ y Tf = 80 °C.'
        },
        {
            nivel: 4,
            competencia: 'indagacion',
            contexto: 'Un estudiante sumerge un trozo irregular de mineral de 54 g en una probeta que inicialmente contiene 40 mL de agua. El nivel del agua sube hasta 60 mL.',
            visualHtml: `
                <svg viewBox="0 0 420 130" width="100%" style="max-height:130px; display:block; margin:auto;">
                    <rect x="70" y="15" width="55" height="100" rx="4" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <rect x="72" y="65" width="51" height="48" fill="rgba(56,189,248,0.45)"/>
                    <text x="97" y="128" text-anchor="middle" fill="#cbd5e1" font-size="11">Inicial: 40 mL</text>
                    <text x="210" y="70" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="800">→ + 54 g →</text>
                    <rect x="290" y="15" width="55" height="100" rx="4" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <rect x="292" y="42" width="51" height="71" fill="rgba(56,189,248,0.45)"/>
                    <polygon points="306,108 328,108 332,92 315,86 303,95" fill="#94a3b8" stroke="#fff"/>
                    <text x="317" y="128" text-anchor="middle" fill="#00f2fe" font-size="11" font-weight="700">Final: 60 mL</text>
                </svg>
            `,
            enunciado: '¿Cuál es la densidad del mineral medida por desplazamiento de agua?',
            opciones: [
                '2,7 g/mL',
                '0,9 g/mL',
                '1,35 g/mL',
                '0,37 g/mL'
            ],
            correcta: 'A',
            explicacion: 'El volumen del mineral es V = 60 mL - 40 mL = 20 mL. Luego d = m / V = 54 g / 20 mL = 2,7 g/mL.'
        },
        {
            nivel: 5,
            competencia: 'explicacion',
            contexto: 'Un excursionista hierve agua para preparar café en Cartagena (0 m s.n.m.) y al día siguiente repite el proceso en el Nevado del Ruiz (4.800 m s.n.m.).',
            enunciado: '¿Por qué el agua hierve a una temperatura menor en el Nevado del Ruiz que en Cartagena?',
            opciones: [
                'Porque a mayor altitud la presión atmosférica es menor y las moléculas necesitan menos energía para pasar a vapor.',
                'Porque el agua de montaña tiene menor densidad y se transforma en gas sin absorber calor latente.',
                'Porque la temperatura ambiente fría acelera el rompimiento de los enlaces covalentes del agua.',
                'Porque la masa molar del agua disminuye al alejarse del nivel del mar.'
            ],
            correcta: 'A',
            explicacion: 'Un líquido hierve cuando su presión de vapor iguala la presión externa. Al disminuir la presión atmosférica con la altura, se requiere menor temperatura para hervir.'
        },
        {
            nivel: 6,
            competencia: 'indagacion',
            contexto: 'La gráfica muestra el calentamiento de una sustancia pura sólida desde -20 °C hasta 120 °C:',
            visualHtml: `
                <svg viewBox="0 0 520 190" width="100%" style="max-height:190px; display:block; margin:auto;">
                    <line x1="55" y1="160" x2="490" y2="160" stroke="#64748b" stroke-width="2"/>
                    <line x1="55" y1="15" x2="55" y2="160" stroke="#64748b" stroke-width="2"/>
                    <polyline points="60,150 120,125 220,125 320,55 430,55 480,25" fill="none" stroke="#00f2fe" stroke-width="3"/>
                    <line x1="55" y1="125" x2="480" y2="125" stroke="rgba(255,255,255,0.12)" stroke-dasharray="4,4"/>
                    <line x1="55" y1="55" x2="480" y2="55" stroke="rgba(255,255,255,0.12)" stroke-dasharray="4,4"/>
                    <text x="48" y="129" text-anchor="end" fill="#38bdf8" font-size="11">10 °C</text>
                    <text x="48" y="59" text-anchor="end" fill="#ff3b6b" font-size="11">85 °C</text>
                    <text x="120" y="175" text-anchor="middle" fill="#94a3b8" font-size="10">t=2</text>
                    <text x="220" y="175" text-anchor="middle" fill="#94a3b8" font-size="10">t=6</text>
                    <text x="320" y="175" text-anchor="middle" fill="#94a3b8" font-size="10">t=10</text>
                    <text x="430" y="175" text-anchor="middle" fill="#94a3b8" font-size="10">t=16</text>
                    <text x="275" y="188" text-anchor="middle" fill="#cbd5e1" font-size="11">Tiempo (min)</text>
                </svg>
            `,
            enunciado: 'Según la gráfica, ¿en qué estado(s) físico(s) se encuentra la sustancia en t = 4 min y a 25 °C respectivamente?',
            opciones: [
                'En t = 4 min coexisten sólido y líquido; a 25 °C es únicamente líquido.',
                'En t = 4 min es únicamente sólido; a 25 °C coexisten líquido y gas.',
                'En t = 4 min es únicamente líquido; a 25 °C es sólido.',
                'En t = 4 min coexisten líquido y gas; a 25 °C es gas.'
            ],
            correcta: 'A',
            explicacion: 'Entre t = 2 y t = 6 min ocurre la meseta de fusión a 10 °C (sólido + líquido). Como 25 °C está entre Tf (10 °C) y Te (85 °C), a 25 °C la sustancia es líquida.'
        },
        {
            nivel: 7,
            competencia: 'uso',
            contexto: 'Se tienen 3 líquidos inmiscibles en una probeta: Cloroformo (d = 1,49 g/mL), Agua (d = 1,00 g/mL) y Hexano (d = 0,66 g/mL). Se introducen dos esferas insolubles: Esfera 1 (d = 0,85 g/mL) y Esfera 2 (d = 1,25 g/mL).',
            visualHtml: `
                <table>
                    <thead><tr><th>Líquido</th><th>Densidad (g/mL)</th><th>Esfera</th><th>Densidad (g/mL)</th></tr></thead>
                    <tbody>
                        <tr><td>Hexano</td><td>0,66</td><td>Esfera 1</td><td>0,85</td></tr>
                        <tr><td>Agua</td><td>1,00</td><td>Esfera 2</td><td>1,25</td></tr>
                        <tr><td>Cloroformo</td><td>1,49</td><td>—</td><td>—</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿En qué posición final se ubicarán la Esfera 1 y la Esfera 2 dentro de la probeta?',
            opciones: [
                'Esfera 1 entre el hexano y el agua; Esfera 2 entre el agua y el cloroformo.',
                'Esfera 1 flotando sobre el hexano; Esfera 2 en el fondo bajo el cloroformo.',
                'Ambas esferas quedan flotando en la interfase entre el agua y el cloroformo.',
                'Esfera 1 entre el agua y el cloroformo; Esfera 2 entre el hexano y el agua.'
            ],
            correcta: 'A',
            explicacion: 'Hexano (0,66) < Esfera 1 (0,85) < Agua (1,00) < Esfera 2 (1,25) < Cloroformo (1,49). Cada esfera se hunde en el líquido menos denso y flota sobre el más denso.'
        },
        {
            nivel: 8,
            competencia: 'explicacion',
            contexto: 'Un estudiante calienta 100 g de etanol en el Experimento 1 y luego calienta 200 g de etanol con la misma estufa (misma potencia) en el Experimento 2, ambos desde 20 °C hasta 90 °C (Te del etanol = 78 °C).',
            enunciado: '¿Cómo se compara la curva de calentamiento del Experimento 2 respecto a la del Experimento 1?',
            opciones: [
                'La meseta de ebullición ocurre a los mismos 78 °C, pero tarda el doble de tiempo en completarse.',
                'La meseta de ebullición sube hasta 156 °C porque hay el doble de moléculas de etanol.',
                'La temperatura sube a la misma velocidad, pero la meseta de ebullición dura la mitad del tiempo.',
                'Ambas curvas son idénticas porque el etanol es la misma sustancia pura.'
            ],
            correcta: 'A',
            explicacion: 'Al duplicar la masa manteniendo la potencia constante, el punto de ebullición (78 °C, intensivo) no cambia, pero se requiere el doble de energía (Q = m·Lv), duplicando la duración de la meseta.'
        },
        {
            nivel: 9,
            competencia: 'indagacion',
            contexto: 'Un investigador enfría un líquido desconocido a tasa constante y obtiene la siguiente tabla de datos:',
            visualHtml: `
                <table>
                    <thead><tr><th>Tiempo (min)</th><th>0</th><th>2</th><th>4</th><th>6</th><th>8</th><th>10</th><th>12</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Temperatura (°C)</strong></td><td>90</td><td>74</td><td>62</td><td>58</td><td>53</td><td>47</td><td>35</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: 'Al comparar estos datos con los de una sustancia pura que solidifica a 58 °C, ¿qué conclusión está mejor respaldada por la evidencia?',
            opciones: [
                'La muestra probablemente es una mezcla, porque su temperatura desciende continuamente sin formar una meseta constante de solidificación.',
                'La muestra es una sustancia pura porque pasó por 58 °C en el minuto 6.',
                'La muestra no cambió de estado porque la temperatura nunca llegó a 0 °C.',
                'El experimento falló porque en el enfriamiento la temperatura siempre debe aumentar durante la solidificación.'
            ],
            correcta: 'A',
            explicacion: 'Las sustancias puras exhiben mesetas a temperatura constante durante un cambio de fase; las mezclas suelen cambiar de fase en un rango gradual de temperaturas sin meseta plana.'
        },
        {
            nivel: 10,
            competencia: 'indagacion',
            contexto: 'Para evaluar cómo afecta la presencia de sal (NaCl) al punto de ebullición del agua, un estudiante diseña dos ensayos: Ensayo A (100 mL de agua pura en Bogotá, 0,74 atm) y Ensayo B (100 mL de agua + 20 g de sal en Cali, 0,90 atm). Obtiene 92 °C en A y 99 °C en B, concluyendo que "20 g de sal aumentan el punto de ebullición en 7 °C".',
            visualHtml: `
                <table>
                    <thead><tr><th>Ensayo</th><th>Composición</th><th>Presión atmosférica</th><th>T ebullición medida</th></tr></thead>
                    <tbody>
                        <tr><td>A (Bogotá)</td><td>100 mL agua pura</td><td>0,74 atm</td><td>92 °C</td></tr>
                        <tr><td>B (Cali)</td><td>100 mL agua + 20 g sal</td><td>0,90 atm</td><td>99 °C</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿Por qué es inválida la conclusión cuantitativa del estudiante?',
            opciones: [
                'Porque no controló la presión atmosférica; parte del aumento de 7 °C se debe a la mayor presión en Cali y no solo a la sal.',
                'Porque la sal disminuye el punto de ebullición y nunca puede elevarlo por encima de 92 °C.',
                'Porque debía usar 200 mL de agua en Cali para compensar la diferencia de altitud.',
                'Porque el punto de ebullición no depende de la presión sino exclusivamente de la masa de sal.'
            ],
            correcta: 'A',
            explicacion: 'Al realizar los ensayos en ciudades con distinta presión atmosférica (variable de control no mantenida constante), se confunde el efecto de la presión con el efecto coligativo de la sal.'
        },
        // --- VARIANTES B (NIVELES 1 AL 10) PARA BANCO ALEATORIO ANTI-COPIA FASE 3 ---
        {
            nivel: 1,
            competencia: 'uso',
            contexto: 'Observa la fotografía de una columna de densidades con tres líquidos inmiscibles (aceite, agua y glicerina) y dos sólidos (corcho y cubo metálico):',
            visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m01_densidad.jpg" alt="Columna de densidades"></figure>`,
            enunciado: 'Con base en el orden vertical observado en la probeta, ¿qué sustancia posee la MENOR densidad del sistema?',
            opciones: [
                'La esfera de corcho que flota sobre la capa superior de aceite.',
                'La capa de glicerina dorada ubicada en el fondo de la probeta.',
                'El cubo metálico ubicado entre el agua y la glicerina.',
                'La capa intermedia de agua líquida.'
            ],
            correcta: 'A',
            explicacion: 'Los cuerpos y líquidos menos densos siempre se ubican en la parte superior; el corcho flota incluso sobre el aceite, confirmando que es el menos denso.'
        },
        {
            nivel: 2,
            competencia: 'explicacion',
            contexto: 'En la imagen se muestra agua hirviendo vigorosamente en un vaso de precipitados sobre una plancha digital mientras un vaso pequeño junto a ella contiene hielo derritiéndose:',
            visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m01_ebullicion.jpg" alt="Ebullición y fusión"></figure>`,
            enunciado: '¿Qué característica comparten la fusión del hielo y la ebullición del agua pura a presión constante?',
            opciones: [
                'Ambos son procesos endotérmicos que ocurren a temperatura constante mientras coexisten dos fases.',
                'Ambos liberan calor al entorno haciendo que la temperatura del termómetro baje bruscamente.',
                'Ambos rompen los enlaces covalentes internos del agua convirtiéndola en hidrógeno y oxígeno.',
                'Ambos dependen de la masa de agua para definir su temperatura exacta de transición.'
            ],
            correcta: 'A',
            explicacion: 'Tanto la fusión como la ebullición absorben calor latente (endotérmicos) manteniendo la temperatura constante durante la meseta de cambio de estado.'
        },
        {
            nivel: 3,
            competencia: 'uso',
            contexto: 'Un joyero recibe un anillo dorado de 24 g que desplaza 2,0 mL de agua en una probeta. Consulta la siguiente tabla de metales:',
            visualHtml: `
                <table>
                    <thead><tr><th>Metal</th><th>Oro puro (Au)</th><th>Cobre (Cu)</th><th>Plomo (Pb)</th><th>Aleación X</th></tr></thead>
                    <tbody><tr><td><strong>Densidad (g/cm³)</strong></td><td>19,3</td><td>8,9</td><td>11,3</td><td>12,0</td></tr></tbody>
                </table>
            `,
            enunciado: 'A partir de la medición experimental, ¿qué puede concluir el joyero sobre el anillo?',
            opciones: [
                'No es oro puro, porque su densidad experimental (12,0 g/cm³) coincide con la Aleación X.',
                'Es oro puro porque 24 g es una masa superior a 19,3 g.',
                'Es cobre puro porque el volumen desplazado es menor que la masa.',
                'No se puede saber porque la densidad cambia si el anillo se pule.'
            ],
            correcta: 'A',
            explicacion: 'd = 24 g / 2,0 cm³ = 12,0 g/cm³, mucho menor que la del oro puro (19,3 g/cm³) y exacta para la Aleación X.'
        },
        {
            nivel: 4,
            competencia: 'indagacion',
            contexto: 'Se mide la masa y el volumen de cuatro muestras de un mismo aceite vegetal y se grafican en el plano Masa vs. Volumen:',
            visualHtml: `
                <svg viewBox="0 0 460 175" width="100%" style="max-height:175px; display:block; margin:auto;">
                    <line x1="55" y1="145" x2="430" y2="145" stroke="#64748b" stroke-width="2"/>
                    <line x1="55" y1="15" x2="55" y2="145" stroke="#64748b" stroke-width="2"/>
                    <line x1="55" y1="145" x2="395" y2="30" stroke="#2ecc71" stroke-width="3"/>
                    <circle cx="140" cy="116" r="5" fill="#00f2fe"/><text x="148" y="128" fill="#cbd5e1" font-size="10">(10 mL, 9 g)</text>
                    <circle cx="225" cy="87" r="5" fill="#00f2fe"/><text x="233" y="99" fill="#cbd5e1" font-size="10">(20 mL, 18 g)</text>
                    <circle cx="310" cy="59" r="5" fill="#00f2fe"/><text x="318" y="71" fill="#cbd5e1" font-size="10">(30 mL, 27 g)</text>
                    <text x="245" y="168" text-anchor="middle" fill="#cbd5e1" font-size="11">Volumen (mL)</text>
                    <text x="20" y="85" text-anchor="middle" fill="#cbd5e1" font-size="11" transform="rotate(-90 20 85)">Masa (g)</text>
                </svg>
            `,
            enunciado: 'Según la pendiente de la recta obtenida, ¿cuál es la densidad del aceite y qué masa tendrían 50 mL?',
            opciones: [
                'Densidad = 0,9 g/mL y masa = 45 g.',
                'Densidad = 1,1 g/mL y masa = 55 g.',
                'Densidad = 0,9 g/mL y masa = 36 g.',
                'Densidad = 9,0 g/mL y masa = 450 g.'
            ],
            correcta: 'A',
            explicacion: 'La pendiente m/V = 9/10 = 18/20 = 27/30 = 0,9 g/mL. Para 50 mL: m = 0,9 × 50 = 45 g.'
        },
        {
            nivel: 5,
            competencia: 'explicacion',
            contexto: 'Un estudiante compara la curva de calentamiento del agua (Lv = 2260 J/g) con la del etanol (Lv = 841 J/g) usando igual masa (100 g) e igual estufa (500 W).',
            visualHtml: `
                <table>
                    <thead><tr><th>Líquido (100 g)</th><th>Punto de Ebullición (°C)</th><th>Calor Latente de Vaporización (J/g)</th></tr></thead>
                    <tbody>
                        <tr><td>Agua</td><td>100</td><td>2260</td></tr>
                        <tr><td>Etanol</td><td>78</td><td>841</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿Por qué la meseta de ebullición del agua dura casi tres veces más tiempo que la del etanol?',
            opciones: [
                'Porque el agua requiere mucha más energía por gramo para vencer sus fuertes puentes de hidrógeno y pasar a vapor.',
                'Porque el etanol tiene un punto de ebullición más alto que el agua.',
                'Porque el agua pierde la mitad de su masa antes de comenzar a hervir.',
                'Porque el calor latente solo aplica al agua y no a líquidos orgánicos.'
            ],
            correcta: 'A',
            explicacion: 'El tiempo de la meseta es t = (m · Lv) / P. Como Lv del agua (2260 J/g) es casi 2,7 veces el del etanol (841 J/g), su meseta dura casi el triple.'
        },
        {
            nivel: 6,
            competencia: 'indagacion',
            contexto: 'Se calientan dos bloques metálicos de distinta masa (Muestra 1 y Muestra 2) con la misma fuente térmica:',
            visualHtml: `
                <svg viewBox="0 0 500 180" width="100%" style="max-height:180px; display:block; margin:auto;">
                    <line x1="55" y1="150" x2="470" y2="150" stroke="#64748b" stroke-width="2"/>
                    <line x1="55" y1="15" x2="55" y2="150" stroke="#64748b" stroke-width="2"/>
                    <polyline points="60,140 120,80 200,80 260,30" fill="none" stroke="#38bdf8" stroke-width="3"/>
                    <polyline points="60,140 180,80 340,80 440,30" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6,3"/>
                    <text x="48" y="84" text-anchor="end" fill="#fff" font-size="11">232 °C</text>
                    <text x="165" y="68" fill="#38bdf8" font-size="11" font-weight="700">Muestra 1</text>
                    <text x="295" y="68" fill="#f59e0b" font-size="11" font-weight="700">Muestra 2</text>
                    <text x="260" y="172" text-anchor="middle" fill="#cbd5e1" font-size="11">Tiempo (min)</text>
                </svg>
            `,
            enunciado: 'A partir de las dos curvas, ¿qué relación existe entre las muestras 1 y 2?',
            opciones: [
                'Son la misma sustancia pura (Tf = 232 °C), pero la Muestra 2 tiene el doble de masa que la Muestra 1.',
                'Son sustancias diferentes porque tardan distinto tiempo en fundirse.',
                'Tienen la misma masa, pero la Muestra 2 tiene un punto de fusión mayor.',
                'La Muestra 1 es una mezcla y la Muestra 2 es un compuesto puro.'
            ],
            correcta: 'A',
            explicacion: 'Ambas funden exactamente a 232 °C (misma sustancia, estaño), pero la Muestra 2 tarda el doble en calentarse y en completar la meseta porque posee el doble de masa.'
        },
        {
            nivel: 7,
            competencia: 'uso',
            contexto: 'Un técnico clasifica cuatro transformaciones observadas en una planta industrial:',
            visualHtml: `
                <table>
                    <thead><tr><th>Proceso</th><th>Descripción</th></tr></thead>
                    <tbody>
                        <tr><td>I</td><td>Destilación de alcohol etílico a 78 °C</td></tr>
                        <tr><td>II</td><td>Oxidación de vigas de hierro formando óxido rojizo</td></tr>
                        <tr><td>III</td><td>Sublimación de hielo seco (CO₂ sólido a gas)</td></tr>
                        <tr><td>IV</td><td>Combustión de gas metano en una caldera</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿Cuáles procesos corresponden a cambios FÍSICOS y cuáles a cambios QUÍMICOS?',
            opciones: [
                'Físicos: I y III; Químicos: II y IV.',
                'Físicos: I y II; Químicos: III y IV.',
                'Físicos: II y III; Químicos: I y IV.',
                'Físicos: III y IV; Químicos: I y II.'
            ],
            correcta: 'A',
            explicacion: 'Destilar (I) y sublimar (III) son cambios de estado (físicos). Oxidar hierro (II) y quemar metano (IV) producen nuevas sustancias (químicos).'
        },
        {
            nivel: 8,
            competencia: 'explicacion',
            contexto: 'En países con inviernos extremos, las tuberías de agua llenas pueden fracturarse cuando la temperatura desciende por debajo de 0 °C.',
            visualHtml: `
                <table>
                    <thead><tr><th>Estado del agua</th><th>Temperatura</th><th>Densidad (g/cm³)</th></tr></thead>
                    <tbody>
                        <tr><td>Agua líquida</td><td>4 °C</td><td>1,000</td></tr>
                        <tr><td>Hielo sólido</td><td>0 °C</td><td>0,917</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: 'Usando los datos de la tabla, ¿por qué se rompen las tuberías al congelarse el agua?',
            opciones: [
                'Porque al congelarse la densidad disminuye y, al mantenerse constante la masa, el volumen del agua se expande ejerciendo presión.',
                'Porque la masa de agua aumenta al formarse hielo dentro de la tubería.',
                'Porque el hielo es más denso que el agua líquida y contrae el metal.',
                'Porque al congelarse el agua libera gases inflamables dentro del tubo.'
            ],
            correcta: 'A',
            explicacion: 'Como V = m / d, si la masa es constante y la densidad baja de 1,000 a 0,917 g/cm³, el volumen aumenta cerca de un 9%, fracturando la tubería.'
        },
        {
            nivel: 9,
            competencia: 'indagacion',
            contexto: 'Un estudiante busca verificar si la potencia de la estufa cambia el punto de ebullición del agua. Registra los siguientes resultados con 150 g de agua a 1 atm:',
            visualHtml: `
                <table>
                    <thead><tr><th>Ensayo</th><th>Potencia (W)</th><th>Tiempo para hervir (min)</th><th>Temperatura de ebullición (°C)</th></tr></thead>
                    <tbody>
                        <tr><td>1</td><td>400 W</td><td>8,4</td><td>100,0</td></tr>
                        <tr><td>2</td><td>800 W</td><td>4,2</td><td>100,0</td></tr>
                        <tr><td>3</td><td>1600 W</td><td>2,1</td><td>100,0</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿Qué conclusión está respaldada rigurosamente por los datos de la tabla?',
            opciones: [
                'Aumentar la potencia reduce inversamente el tiempo para alcanzar la ebullición, pero NO modifica la temperatura de ebullición.',
                'A mayor potencia térmica, mayor es la temperatura máxima que alcanza el agua líquida.',
                'El tiempo para hervir es independiente de la potencia de la estufa.',
                'La temperatura de ebullición depende directamente del tiempo de calentamiento.'
            ],
            correcta: 'A',
            explicacion: 'Al duplicar la potencia (400→800→1600 W), el tiempo cae a la mitad (8,4→4,2→2,1 min), mientras la temperatura de ebullición permanece invariable en 100,0 °C.'
        },
        {
            nivel: 10,
            competencia: 'indagacion',
            contexto: 'Se enfrían simultáneamente dos muestras de 50 g (Sustancia A y Sustancia B) en un congelador a -20 °C y se registra su temperatura cada 2 minutos:',
            visualHtml: `
                <table>
                    <thead><tr><th>Tiempo (min)</th><th>0</th><th>2</th><th>4</th><th>6</th><th>8</th><th>10</th></tr></thead>
                    <tbody>
                        <tr><td><strong>Sustancia A (°C)</strong></td><td>30</td><td>14</td><td>0</td><td>0</td><td>0</td><td>-12</td></tr>
                        <tr><td><strong>Sustancia B (°C)</strong></td><td>30</td><td>18</td><td>8</td><td>3</td><td>-4</td><td>-12</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿Cuál hipótesis explica mejor la diferencia entre la curva de enfriamiento de A y de B?',
            opciones: [
                'A es una sustancia pura que solidifica a 0 °C (meseta constante), mientras B es una solución/mezcla que congela gradualmente en un rango térmico.',
                'B es agua pura porque se enfría más rápido que A entre el minuto 0 y el 2.',
                'A nunca se congeló porque su temperatura quedó detenida en 0 °C.',
                'Ambos son sólidos desde el minuto 0 porque terminan a -12 °C.'
            ],
            correcta: 'A',
            explicacion: 'La meseta constante en 0 °C (min 4 a 8) caracteriza el cambio de fase de una sustancia pura (agua), mientras el descenso continuo sin meseta es típico de una mezcla.'
        }
    ];

    // =========================================================================
    // FASE 4: EVALUACIÓN FORMAL CALIFICABLE (10 PREGUNTAS INÉDITAS — NIVELES 1-10)
    // =========================================================================
    const fase4 = [
        {
            nivel: 1,
            competencia: 'uso',
            contexto: 'Un herrero funde un lingote de cobre sólido hasta convertirlo en líquido y luego lo vierte en un molde para fabricar una pieza decorativa. Al enfriarse, el cobre vuelve a ser sólido.',
            enunciado: 'El proceso descrito corresponde exclusivamente a cambios físicos porque:',
            opciones: [
                'El cobre cambia su estado de agregación y su forma, pero conserva su composición química.',
                'El cobre reacciona con el aire del molde formando un nuevo metal más resistente.',
                'La densidad del cobre sólido desaparece al calentarlo en el horno.',
                'Se rompe la estructura atómica del cobre para formar nuevos elementos.'
            ],
            correcta: 'A',
            explicacion: 'La fusión y la solidificación son cambios físicos: alteran el estado físico y la forma, pero la sustancia sigue siendo cobre (Cu).'
        },
        {
            nivel: 2,
            competencia: 'explicacion',
            contexto: 'Las bolitas de naftalina usadas para proteger la ropa disminuyen de tamaño progresivamente dentro del armario sin humedecer las prendas ni dejar líquido.',
            enunciado: '¿Qué transformación de fase experimenta la naftalina en estas condiciones?',
            opciones: [
                'Sublimación, pasando directamente del estado sólido al estado gaseoso.',
                'Fusión rápida seguida de filtración hacia las fibras de la ropa.',
                'Condensación directa del sólido hacia el aire del armario.',
                'Solidificación progresiva por disminución de la presión interna.'
            ],
            correcta: 'A',
            explicacion: 'La sublimación es el paso directo de sólido a gas sin pasar por el estado líquido, por lo cual no moja la ropa.'
        },
        {
            nivel: 3,
            competencia: 'uso',
            contexto: 'En una fábrica de reciclaje se separan plásticos por flotación en agua (d = 1,00 g/cm³). La tabla indica las propiedades de cuatro polímeros:',
            visualHtml: `
                <table>
                    <thead><tr><th>Plástico</th><th>Masa muestra (g)</th><th>Volumen muestra (cm³)</th></tr></thead>
                    <tbody>
                        <tr><td>Polietileno (PE)</td><td>18,4</td><td>20,0</td></tr>
                        <tr><td>Polipropileno (PP)</td><td>9,0</td><td>10,0</td></tr>
                        <tr><td>PVC</td><td>28,0</td><td>20,0</td></tr>
                        <tr><td>PET</td><td>27,6</td><td>20,0</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: 'Al sumergir trozos de los cuatro plásticos en un tanque con agua pura, ¿cuáles flotarán en la superficie?',
            opciones: [
                'PE y PP, porque sus densidades (0,92 y 0,90 g/cm³) son menores que la del agua.',
                'PVC y PET, porque tienen mayor masa y mayor volumen desplazado.',
                'Únicamente PP, porque es el plástico con menor masa total en la tabla.',
                'Todos se hundirán porque los sólidos siempre son más densos que los líquidos.'
            ],
            correcta: 'A',
            explicacion: 'd(PE) = 18,4/20 = 0,92 g/cm³ y d(PP) = 9,0/10 = 0,90 g/cm³; ambos son menores a 1,00 g/cm³, por lo que flotan. PVC (1,40) y PET (1,38) se hunden.'
        },
        {
            nivel: 4,
            competencia: 'indagacion',
            contexto: 'Para determinar la densidad de un líquido desconocido, un técnico pesa una probeta vacía (45,0 g) y luego vuelve a pesarla con 50,0 mL del líquido (85,0 g).',
            visualHtml: `
                <table>
                    <thead><tr><th>Medición</th><th>Resultado</th></tr></thead>
                    <tbody>
                        <tr><td>Masa probeta vacía</td><td>45,0 g</td></tr>
                        <tr><td>Masa probeta + 50,0 mL líquido</td><td>85,0 g</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿Cuál es la densidad correcta del líquido desconocido?',
            opciones: [
                '0,80 g/mL',
                '1,70 g/mL',
                '0,90 g/mL',
                '1,25 g/mL'
            ],
            correcta: 'A',
            explicacion: 'Masa del líquido = 85,0 g - 45,0 g = 40,0 g. Luego d = 40,0 g / 50,0 mL = 0,80 g/mL.'
        },
        {
            nivel: 5,
            competencia: 'explicacion',
            contexto: 'Al aplicar alcohol antiséptico (etanol) sobre la piel, se siente una sensación inmediata de frescura mucho mayor que al aplicar agua a la misma temperatura.',
            enunciado: '¿Cuál es la explicación científica de esta sensación de enfriamiento?',
            opciones: [
                'El alcohol se evapora rápidamente absorbiendo calor (proceso endotérmico) desde la piel.',
                'El alcohol se congela al tocar la piel liberando frío hacia el interior del cuerpo.',
                'El alcohol tiene una temperatura inicial mucho menor que la del ambiente aunque esté en el mismo cuarto.',
                'La evaporación del alcohol es exotérmica y transfiere energía térmica hacia la piel.'
            ],
            correcta: 'A',
            explicacion: 'La vaporización es un proceso endotérmico: las moléculas de etanol toman energía térmica de la piel para vencer sus fuerzas intermoleculares y evaporarse, enfriando la superficie.'
        },
        {
            nivel: 6,
            competencia: 'indagacion',
            contexto: 'Se registra la curva de enfriamiento de un vapor puro que pierde calor de forma constante:',
            visualHtml: `
                <svg viewBox="0 0 520 185" width="100%" style="max-height:185px; display:block; margin:auto;">
                    <line x1="55" y1="155" x2="490" y2="155" stroke="#64748b" stroke-width="2"/>
                    <line x1="55" y1="15" x2="55" y2="155" stroke="#64748b" stroke-width="2"/>
                    <polyline points="60,25 120,55 230,55 320,120 420,120 480,148" fill="none" stroke="#a855f7" stroke-width="3"/>
                    <text x="48" y="59" text-anchor="end" fill="#ff3b6b" font-size="11">78 °C</text>
                    <text x="48" y="124" text-anchor="end" fill="#38bdf8" font-size="11">-114 °C</text>
                    <text x="175" y="47" text-anchor="middle" fill="#fda4af" font-size="10.5" font-weight="700">Tramo II</text>
                    <text x="275" y="102" text-anchor="middle" fill="#c084fc" font-size="10.5" font-weight="700">Tramo III</text>
                    <text x="370" y="112" text-anchor="middle" fill="#bae6fd" font-size="10.5" font-weight="700">Tramo IV</text>
                    <text x="275" y="176" text-anchor="middle" fill="#cbd5e1" font-size="11">Tiempo de enfriamiento (min)</text>
                </svg>
            `,
            enunciado: '¿Qué procesos ocurren en el Tramo II y en el Tramo IV respectivamente?',
            opciones: [
                'Condensación en el Tramo II y solidificación en el Tramo IV.',
                'Ebullición en el Tramo II y fusión en el Tramo IV.',
                'Sublimación en el Tramo II y evaporación en el Tramo IV.',
                'Aumento de energía cinética en el Tramo II y en el Tramo IV.'
            ],
            correcta: 'A',
            explicacion: 'En una curva de enfriamiento (de gas a sólido), la primera meseta (78 °C) corresponde a la condensación y la segunda (-114 °C) a la solidificación.'
        },
        {
            nivel: 7,
            competencia: 'uso',
            contexto: 'Un laboratorio almacena cuatro sustancias puras en un cuarto climatizado a 25 °C (1 atm). Sus puntos de cambio de fase se muestran en la tabla:',
            visualHtml: `
                <table>
                    <thead><tr><th>Sustancia</th><th>Punto de Fusión (°C)</th><th>Punto de Ebullición (°C)</th></tr></thead>
                    <tbody>
                        <tr><td>W</td><td>-182</td><td>-161</td></tr>
                        <tr><td>X</td><td>-39</td><td>357</td></tr>
                        <tr><td>Y</td><td>42</td><td>182</td></tr>
                        <tr><td>Z</td><td>-7</td><td>59</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿Cuáles sustancias se encuentran en estado LÍQUIDO dentro del cuarto a 25 °C?',
            opciones: [
                'X y Z únicamente.',
                'W y X únicamente.',
                'Y y Z únicamente.',
                'X, Y y Z.'
            ],
            correcta: 'A',
            explicacion: 'Una sustancia es líquida si Tf < 25 °C < Te. Esto se cumple para X (-39 < 25 < 357) y Z (-7 < 25 < 59). W es gas (25 > -161) y Y es sólido (25 < 42).'
        },
        {
            nivel: 8,
            competencia: 'explicacion',
            contexto: 'En una olla a presión cerrada, los alimentos se cocinan en mucho menos tiempo que en una olla destapada usando la misma estufa.',
            enunciado: '¿Cuál es el principio fisicoquímico que explica la cocción más rápida en la olla a presión?',
            opciones: [
                'El vapor acumulado aumenta la presión interna, elevando el punto de ebullición del agua por encima de 100 °C.',
                'La tapa hermética impide que el agua absorba calor latente y la mantiene líquida a 80 °C.',
                'La presión interna reduce la densidad del vapor haciendo que el agua hierva a 70 °C.',
                'Al cerrar la olla se incrementa la masa de agua y con ello la energía de los enlaces covalentes.'
            ],
            correcta: 'A',
            explicacion: 'Al aumentar la presión sobre el líquido, se requiere mayor temperatura para que la presión de vapor iguale la presión interna; así el agua líquida alcanza ~120 °C y cocina más rápido.'
        },
        {
            nivel: 9,
            competencia: 'indagacion',
            contexto: 'Un equipo quiere comprobar la hipótesis: "El área superficial expuesta al aire aumenta la rapidez de evaporación del agua". Para ello colocan agua a 25 °C en tres recipientes durante 3 horas:',
            visualHtml: `
                <table>
                    <thead><tr><th>Recipiente</th><th>Volumen inicial</th><th>Área de boca</th><th>Ubicación</th><th>Volumen evaporado</th></tr></thead>
                    <tbody>
                        <tr><td>1 (Probeta)</td><td>100 mL</td><td>5 cm²</td><td>Interior (25 °C)</td><td>2 mL</td></tr>
                        <tr><td>2 (Vaso)</td><td>100 mL</td><td>25 cm²</td><td>Interior (25 °C)</td><td>9 mL</td></tr>
                        <tr><td>3 (Bandeja)</td><td>100 mL</td><td>100 cm²</td><td>Interior (25 °C)</td><td>34 mL</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: 'Con respecto al diseño experimental y los resultados de la tabla, ¿qué afirmación es correcta?',
            opciones: [
                'El diseño es válido y los datos respaldan la hipótesis, pues se controlaron volumen y temperatura mientras aumentó la evaporación con el área.',
                'El diseño no es válido porque el volumen evaporado cambió entre los tres recipientes.',
                'Los datos refutan la hipótesis porque la bandeja perdió menos agua por centímetro cuadrado.',
                'No se puede concluir nada porque no se hirvió el agua hasta 100 °C.'
            ],
            correcta: 'A',
            explicacion: 'Se varió únicamente el área superficial (variable independiente), manteniendo constantes volumen inicial y temperatura (variables de control); el volumen evaporado (dependiente) creció claramente con el área.'
        },
        {
            nivel: 10,
            competencia: 'indagacion',
            contexto: 'Un estudiante afirma que "el hielo siempre flota sobre cualquier líquido porque el agua sólida tiene enlaces de hidrógeno". Para poner a prueba esta afirmación, su docente le entrega la siguiente tabla de densidades a 0 °C:',
            visualHtml: `
                <table>
                    <thead><tr><th>Sustancia (0 °C)</th><th>Densidad (g/cm³)</th></tr></thead>
                    <tbody>
                        <tr><td>Hielo (agua sólida)</td><td>0,92</td></tr>
                        <tr><td>Agua líquida</td><td>1,00</td></tr>
                        <tr><td>Etanol líquido</td><td>0,81</td></tr>
                        <tr><td>Aceite vegetal</td><td>0,91</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: 'A partir de la evidencia de la tabla, ¿qué predicción experimental refutaría la afirmación del estudiante?',
            opciones: [
                'Colocar un cubo de hielo en etanol líquido (0,81 g/cm³) y observar que el hielo se hunde hasta el fondo.',
                'Colocar un cubo de hielo en agua líquida (1,00 g/cm³) y observar que el hielo flota en la superficie.',
                'Congelar etanol líquido y comprobar que su masa permanece igual antes y después de congelarse.',
                'Mezclar agua y etanol para observar si el volumen final es exactamente la suma de ambos.'
            ],
            correcta: 'A',
            explicacion: 'El hielo (0,92 g/cm³) es MÁS denso que el etanol (0,81 g/cm³) y el aceite (0,91 g/cm³), por lo que se hunde en etanol, refutando que "siempre flota sobre cualquier líquido".'
        },
        // --- VARIANTES B (NIVELES 1 AL 10) PARA BANCO ALEATORIO ANTI-COPIA FASE 4 ---
        {
            nivel: 1,
            competencia: 'uso',
            contexto: 'Un estudiante corta una barra uniforme de aluminio de 100 g en dos trozos desiguales: uno de 70 g y otro de 30 g.',
            visualHtml: `
                <table>
                    <thead><tr><th>Trozo</th><th>Masa (g)</th><th>Propiedad A</th><th>Propiedad B</th></tr></thead>
                    <tbody>
                        <tr><td>Grande</td><td>70</td><td>25,9 cm³</td><td>2,70 g/cm³</td></tr>
                        <tr><td>Pequeño</td><td>30</td><td>11,1 cm³</td><td>2,70 g/cm³</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: 'De acuerdo con la tabla, ¿cómo se clasifican las Propiedades A y B respectivamente?',
            opciones: [
                'Propiedad A es extensiva (volumen) y Propiedad B es intensiva (densidad).',
                'Propiedad A es intensiva (densidad) y Propiedad B es extensiva (volumen).',
                'Ambas son propiedades químicas del aluminio.',
                'Ambas son propiedades extensivas porque cambian con la forma.'
            ],
            correcta: 'A',
            explicacion: 'El volumen (Propiedad A) cambia al variar la masa (extensiva), mientras la densidad (Propiedad B = 2,70 g/cm³) permanece idéntica (intensiva).'
        },
        {
            nivel: 2,
            competencia: 'explicacion',
            contexto: 'Durante una madrugada fría en el páramo, el vapor de agua del aire forma escarcha (cristales de hielo) directamente sobre las hojas sin pasar por rocío líquido.',
            enunciado: '¿Cómo se denomina este cambio de estado y qué sucede con el calor?',
            opciones: [
                'Deposición (sublimación inversa); el vapor libera calor (proceso exotérmico).',
                'Sublimación directa; las hojas absorben hielo líquido.',
                'Fusión inversa; el vapor absorbe calor del ambiente.',
                'Evaporación rápida; el agua líquida gana energía cinética.'
            ],
            correcta: 'A',
            explicacion: 'El paso directo de gas a sólido se llama deposición o sublimación inversa y es exotérmico (libera calor).'
        },
        {
            nivel: 3,
            competencia: 'uso',
            contexto: 'Observa la fotografía de laboratorio de una columna de densidades con tres líquidos inmiscibles y dos sólidos:',
            visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m01_densidad.jpg" alt="Columna de densidades"></figure>`,
            enunciado: 'Si la glicerina tiene d = 1,26 g/mL, el agua d = 1,00 g/mL y el aceite d = 0,85 g/mL, ¿qué valor es posible para la densidad del cubo metálico ubicado entre el agua y la glicerina?',
            opciones: [
                '1,12 g/cm³',
                '0,75 g/cm³',
                '1,45 g/cm³',
                '0,92 g/cm³'
            ],
            correcta: 'A',
            explicacion: 'Para hundirse en agua (> 1,00) y flotar sobre glicerina (< 1,26), su densidad debe estar estrictamente entre 1,00 y 1,26 g/cm³ (1,12 g/cm³).'
        },
        {
            nivel: 4,
            competencia: 'indagacion',
            contexto: 'Un estudiante mide el volumen de una piedra por desplazamiento de agua: nivel inicial 25,0 mL, nivel final 40,0 mL. En la balanza, la piedra registra 45,0 g.',
            visualHtml: `
                <table>
                    <thead><tr><th>Masa piedra</th><th>Volumen inicial agua</th><th>Volumen final agua + piedra</th></tr></thead>
                    <tbody><tr><td>45,0 g</td><td>25,0 mL</td><td>40,0 mL</td></tr></tbody>
                </table>
            `,
            enunciado: '¿Cuál es la densidad de la piedra?',
            opciones: [
                '3,0 g/mL',
                '1,8 g/mL',
                '1,125 g/mL',
                '0,33 g/mL'
            ],
            correcta: 'A',
            explicacion: 'Volumen de la piedra = 40,0 - 25,0 = 15,0 mL. Densidad = 45,0 g / 15,0 mL = 3,0 g/mL.'
        },
        {
            nivel: 5,
            competencia: 'explicacion',
            contexto: 'Observa el montaje de laboratorio donde un vaso de agua hierve sobre una plancha térmica mientras se registra la temperatura con un termómetro digital:',
            visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m01_ebullicion.jpg" alt="Agua hirviendo con termómetro"></figure>`,
            enunciado: 'Si el estudiante duplica la potencia de la plancha cuando el agua ya está hirviendo a 100 °C (1 atm), ¿qué ocurrirá con la lectura del termómetro y la rapidez de evaporación?',
            opciones: [
                'La temperatura seguirá en 100 °C, pero el agua se evaporará el doble de rápido.',
                'La temperatura subirá inmediatamente a 200 °C mientras el agua sigue líquida.',
                'La temperatura bajará a 90 °C por exceso de burbujas.',
                'Ni la temperatura ni la rapidez de evaporación cambiarán.'
            ],
            correcta: 'A',
            explicacion: 'Mientras quede agua líquida a 1 atm, la temperatura permanece fija en 100 °C; el exceso de potencia solo aporta calor latente más rápido, acelerando la ebullición.'
        },
        {
            nivel: 6,
            competencia: 'indagacion',
            contexto: 'La gráfica representa el calentamiento de una sustancia pura X que parte del estado sólido:',
            visualHtml: `
                <svg viewBox="0 0 500 180" width="100%" style="max-height:180px; display:block; margin:auto;">
                    <line x1="55" y1="150" x2="470" y2="150" stroke="#64748b" stroke-width="2"/>
                    <line x1="55" y1="15" x2="55" y2="150" stroke="#64748b" stroke-width="2"/>
                    <polyline points="60,140 120,110 210,110 300,50 410,50 460,25" fill="none" stroke="#10b981" stroke-width="3"/>
                    <text x="48" y="114" text-anchor="end" fill="#38bdf8" font-size="11">41 °C</text>
                    <text x="48" y="54" text-anchor="end" fill="#ff3b6b" font-size="11">182 °C</text>
                    <text x="165" y="102" text-anchor="middle" fill="#bae6fd" font-size="10">Meseta 1</text>
                    <text x="355" y="42" text-anchor="middle" fill="#fecdd3" font-size="10">Meseta 2</text>
                    <text x="260" y="172" text-anchor="middle" fill="#cbd5e1" font-size="11">Calor suministrado (kJ)</text>
                </svg>
            `,
            enunciado: 'Si esta sustancia X se guarda en un laboratorio a 25 °C y luego se calienta hasta 100 °C, ¿qué estados físicos tendrá a 25 °C y a 100 °C?',
            opciones: [
                'Sólido a 25 °C y líquido a 100 °C.',
                'Líquido a 25 °C y gas a 100 °C.',
                'Sólido a 25 °C y gas a 100 °C.',
                'Líquido a 25 °C y líquido a 100 °C.'
            ],
            correcta: 'A',
            explicacion: 'Como Tf = 41 °C y Te = 182 °C: a 25 °C (< 41 °C) es sólido; a 100 °C (entre 41 y 182 °C) es líquido.'
        },
        {
            nivel: 7,
            competencia: 'uso',
            contexto: 'Un barco de carga navega desde un río de agua dulce (d = 1,00 g/cm³) hacia el mar abierto (agua salada, d = 1,03 g/cm³) sin cambiar su carga.',
            enunciado: 'Al entrar al mar, ¿cómo cambia la línea de flotación del barco y por qué?',
            opciones: [
                'El barco flota un poco más arriba (se sumerge menos), porque el agua salada es más densa y ejerce mayor empuje por unidad de volumen.',
                'El barco se hunde más porque la sal aumenta la masa del casco.',
                'La línea de flotación no cambia porque la densidad del barco es la misma.',
                'El barco solo flota en agua salada y se hundiría inmediatamente en el río.'
            ],
            correcta: 'A',
            explicacion: 'A mayor densidad del líquido (1,03 vs 1,00 g/cm³), se necesita desplazar menor volumen de agua para equilibrar el mismo peso del barco.'
        },
        {
            nivel: 8,
            competencia: 'explicacion',
            contexto: 'Un científico observa que el gas propano en un cilindro doméstico se encuentra en estado líquido a temperatura ambiente (25 °C), aunque su punto de ebullición normal a 1 atm es -42 °C.',
            enunciado: '¿Qué condición dentro del cilindro mantiene al propano en estado líquido a 25 °C?',
            opciones: [
                'La alta presión interna acerca las moléculas y eleva el punto de ebullición por encima de 25 °C.',
                'El cilindro metálico mantiene el interior congelado por debajo de -42 °C.',
                'El propano reacciona con el acero cambiando su fórmula química.',
                'La ausencia de oxígeno impide que el propano se evapore.'
            ],
            correcta: 'A',
            explicacion: 'Al comprimir un gas a alta presión dentro del cilindro, su punto de licuefacción/ebullición aumenta por encima de la temperatura ambiente, manteniéndolo líquido.'
        },
        {
            nivel: 9,
            competencia: 'indagacion',
            contexto: 'Para determinar cuál de tres metales (Al, Fe, Cu) tiene mayor densidad, un grupo propone cuatro procedimientos. ¿Cuál es el diseño experimental más riguroso?',
            visualHtml: `
                <table>
                    <thead><tr><th>Diseño</th><th>Variable independiente</th><th>Variables de control</th><th>Variable dependiente</th></tr></thead>
                    <tbody>
                        <tr><td>1</td><td>Tipo de metal</td><td>Igual volumen (10 cm³) y temperatura (20 °C)</td><td>Masa medida en balanza (g)</td></tr>
                        <tr><td>2</td><td>Tipo de metal</td><td>Distinto volumen y distinta masa</td><td>Color del metal</td></tr>
                        <tr><td>3</td><td>Temperatura</td><td>Igual masa de aluminio</td><td>Volumen desplazado</td></tr>
                        <tr><td>4</td><td>Forma del bloque</td><td>Igual metal (hierro)</td><td>Punto de fusión</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: '¿Qué diseño responde directamente la pregunta de investigación con control correcto de variables?',
            opciones: [
                'Diseño 1, porque al fijar igual volumen para los tres metales, el de mayor masa tendrá directamente mayor densidad.',
                'Diseño 2, porque el color permite distinguir metales puros sin usar balanza.',
                'Diseño 3, porque solo evalúa el aluminio a distintas temperaturas.',
                'Diseño 4, porque el punto de fusión es igual a la densidad.'
            ],
            correcta: 'A',
            explicacion: 'Como d = m / V, si V es constante (10 cm³) para los tres metales, la masa medida (variable dependiente) ordena directamente los metales por densidad.'
        },
        {
            nivel: 10,
            competencia: 'indagacion',
            contexto: 'Un laboratorio recibe una muestra líquida desconocida y realiza tres pruebas independientes:',
            visualHtml: `
                <table>
                    <thead><tr><th>Prueba</th><th>Resultado obtenido</th></tr></thead>
                    <tbody>
                        <tr><td>Densidad a 20 °C</td><td>0,79 g/mL</td></tr>
                        <tr><td>Curva de calentamiento (1 atm)</td><td>Meseta plana única de ebullición a 78,4 °C</td></tr>
                        <tr><td>Ensayo de llama</td><td>Arde con llama azul pálido formando CO₂ y H₂O</td></tr>
                    </tbody>
                </table>
            `,
            enunciado: 'Con base en el conjunto completo de evidencias, ¿qué clasificación e identificación son más sólidas?',
            opciones: [
                'Es una sustancia pura combustible (compatible con etanol), comprobada por su meseta plana de ebullición y propiedades intensivas consistentes.',
                'Es una mezcla de agua y aceite porque arde con llama azul.',
                'Es agua pura con impurezas porque su densidad es menor a 1,00 g/mL.',
                'No puede ser una sustancia pura porque presentó un cambio químico en la prueba de llama.'
            ],
            correcta: 'A',
            explicacion: 'La meseta de ebullición constante a 78,4 °C confirma una sustancia pura (no mezcla), y junto con d = 0,79 g/mL y combustión limpia identifica al etanol.'
        }
    ];

    // Registrar Módulo 1 en el Motor PreSaber 11
    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 1, {
            fase1,
            fase2,
            fase3,
            fase4
        });
    }
})();
