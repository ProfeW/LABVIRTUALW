/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 02:
   ESTRUCTURA ATÓMICA Y CONFIGURACIÓN ELECTRÓNICA
   - Fase 1: Teoría + 2 SVG anotados + Imagen científica + 3 Ejemplos + 3 Modelo
   - Fase 2: Simulador Cyber-Lab "Constructor Cuántico de Átomos" (Libre + Reto Infinito)
   - Fase 3: Banco 20 preguntas Práctica (2 variantes por nivel 1-10)
   - Fase 4: Banco 20 preguntas Evaluación Formal inéditas (2 variantes por nivel 1-10)
   ========================================================================== */

(function () {
    const SVG_NOTACION_ISOTOPICA = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(0,242,254,0.24); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#00f2fe; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-atom"></i> NOTACIÓN ISOTÓPICA ANOTADA Y PARTÍCULAS SUBATÓMICAS
        </div>
        <svg viewBox="0 0 840 250" width="100%" style="max-height:250px; display:block;">
            <!-- Símbolo central -->
            <rect x="330" y="55" width="175" height="145" rx="16" fill="rgba(168,85,247,0.12)" stroke="#a855f7" stroke-width="2"/>
            <text x="415" y="155" text-anchor="middle" fill="#ffffff" font-size="84" font-weight="800">Mg</text>
            <text x="352" y="96" text-anchor="end" fill="#f59e0b" font-size="30" font-weight="800">24</text>
            <text x="352" y="185" text-anchor="end" fill="#38bdf8" font-size="30" font-weight="800">12</text>
            <text x="485" y="94" text-anchor="start" fill="#2ecc71" font-size="28" font-weight="800">2+</text>

            <!-- Callout A -->
            <line x1="315" y1="84" x2="225" y2="55" stroke="#f59e0b" stroke-width="2"/>
            <rect x="20" y="20" width="205" height="62" rx="10" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/>
            <text x="32" y="42" fill="#f59e0b" font-size="13" font-weight="800">A = Número Másico (24)</text>
            <text x="32" y="60" fill="#e2e8f0" font-size="11">Protones + Neutrones (Z + n)</text>
            <text x="32" y="74" fill="#94a3b8" font-size="10.5">Aquí: n = 24 - 12 = 12 neutrones</text>

            <!-- Callout Z -->
            <line x1="315" y1="175" x2="225" y2="195" stroke="#38bdf8" stroke-width="2"/>
            <rect x="20" y="160" width="205" height="64" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/>
            <text x="32" y="182" fill="#38bdf8" font-size="13" font-weight="800">Z = Número Atómico (12)</text>
            <text x="32" y="200" fill="#e2e8f0" font-size="11">Cantidad de protones (p⁺)</text>
            <text x="32" y="214" fill="#94a3b8" font-size="10.5">Define la identidad del elemento</text>

            <!-- Callout Carga -->
            <line x1="520" y1="84" x2="595" y2="55" stroke="#2ecc71" stroke-width="2"/>
            <rect x="595" y="20" width="225" height="72" rx="10" fill="rgba(46,204,113,0.12)" stroke="#2ecc71"/>
            <text x="608" y="42" fill="#2ecc71" font-size="13" font-weight="800">Carga Neta: q = p⁺ - e⁻ (+2)</text>
            <text x="608" y="60" fill="#e2e8f0" font-size="11">Catión (+): perdió 2 electrones</text>
            <text x="608" y="76" fill="#94a3b8" font-size="10.5">Aquí: e⁻ = 12 - 2 = 10 electrones</text>

            <!-- Callout Valencia -->
            <rect x="595" y="150" width="225" height="74" rx="10" fill="rgba(0,242,254,0.1)" stroke="#00f2fe"/>
            <text x="608" y="172" fill="#00f2fe" font-size="12.5" font-weight="800">Configuración electrónica</text>
            <text x="608" y="191" fill="#e2e8f0" font-size="11">Mg neutro (12 e⁻): 1s² 2s² 2p⁶ 3s²</text>
            <text x="608" y="209" fill="#94a3b8" font-size="10.5">Mg²⁺ (10 e⁻): 1s² 2s² 2p⁶ (octeto)</text>
        </svg>
    </div>`;

    const SVG_MODELO_BOHR_ISOTOPOS = `
    <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(168,85,247,0.25); border-radius:14px; padding:18px; margin:16px 0;">
        <div style="font-size:0.85rem; color:#c084fc; font-weight:700; margin-bottom:10px;">
            <i class="fa-solid fa-circle-nodes"></i> COMPARACIÓN DE ISÓTOPOS DEL CARBONO (MISMO Z = 6, DISTINTO A)
        </div>
        <svg viewBox="0 0 840 215" width="100%" style="max-height:215px; display:block;">
            <!-- C-12 -->
            <g transform="translate(145,105)">
                <circle r="76" fill="none" stroke="rgba(56,189,248,0.45)" stroke-dasharray="4,4"/>
                <circle r="44" fill="none" stroke="rgba(56,189,248,0.65)"/>
                <circle r="20" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2"/>
                <text y="4" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">6p⁺ 6n</text>
                <circle cx="44" cy="0" r="5" fill="#00f2fe"/><circle cx="-44" cy="0" r="5" fill="#00f2fe"/>
                <circle cx="0" cy="-76" r="5" fill="#00f2fe"/><circle cx="0" cy="76" r="5" fill="#00f2fe"/>
                <circle cx="76" cy="0" r="5" fill="#00f2fe"/><circle cx="-76" cy="0" r="5" fill="#00f2fe"/>
                <text y="102" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">Carbono-12 (Estable)</text>
            </g>
            <!-- C-13 -->
            <g transform="translate(420,105)">
                <circle r="76" fill="none" stroke="rgba(168,85,247,0.45)" stroke-dasharray="4,4"/>
                <circle r="44" fill="none" stroke="rgba(168,85,247,0.65)"/>
                <circle r="20" fill="#581c87" stroke="#c084fc" stroke-width="2"/>
                <text y="4" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">6p⁺ 7n</text>
                <circle cx="44" cy="0" r="5" fill="#00f2fe"/><circle cx="-44" cy="0" r="5" fill="#00f2fe"/>
                <circle cx="0" cy="-76" r="5" fill="#00f2fe"/><circle cx="0" cy="76" r="5" fill="#00f2fe"/>
                <circle cx="76" cy="0" r="5" fill="#00f2fe"/><circle cx="-76" cy="0" r="5" fill="#00f2fe"/>
                <text y="102" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="800">Carbono-13 (Estable)</text>
            </g>
            <!-- C-14 -->
            <g transform="translate(695,105)">
                <circle r="76" fill="none" stroke="rgba(255,59,107,0.45)" stroke-dasharray="4,4"/>
                <circle r="44" fill="none" stroke="rgba(255,59,107,0.65)"/>
                <circle r="20" fill="#881337" stroke="#ff3b6b" stroke-width="2"/>
                <text y="4" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">6p⁺ 8n</text>
                <circle cx="44" cy="0" r="5" fill="#00f2fe"/><circle cx="-44" cy="0" r="5" fill="#00f2fe"/>
                <circle cx="0" cy="-76" r="5" fill="#00f2fe"/><circle cx="0" cy="76" r="5" fill="#00f2fe"/>
                <circle cx="76" cy="0" r="5" fill="#00f2fe"/><circle cx="-76" cy="0" r="5" fill="#00f2fe"/>
                <text y="102" text-anchor="middle" fill="#ff3b6b" font-size="13" font-weight="800">Carbono-14 (Radiactivo)</text>
            </g>
        </svg>
    </div>`;

    const fase1 = {
        mapaSubtemas: [
            'Evolución de Modelos Atómicos',
            'Número Atómico (Z) y Másico (A)',
            'Isótopos y Estabilidad Nuclear',
            'Cationes, Aniones y Carga Neta',
            'Configuración Electrónica y Valencia'
        ],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-atom"></i> 1. Partículas Subatómicas y Modelos Atómicos</h3>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-timeline" style="color:#38bdf8;"></i> Evolución del Modelo Atómico</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Dalton (1808):</strong> esfera sólida indivisible.</li>
                        <li><strong>Thomson (1904):</strong> descubre el electrón (e⁻); "budín de pasas".</li>
                        <li><strong>Rutherford (1911):</strong> lámina de oro → núcleo pequeño y positivo; átomo casi vacío.</li>
                        <li><strong>Bohr (1913):</strong> electrones en niveles cuantizados de energía (K, L, M...).</li>
                        <li><strong>Modelo Cuántico actual:</strong> orbitales (s, p, d, f) como zonas de alta probabilidad electrónica.</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#a855f7;">
                    <h4><i class="fa-solid fa-hashtag" style="color:#a855f7;"></i> Identidad, Masa y Carga</h4>
                    <ul style="padding-left:18px;">
                        <li><strong>Número atómico (Z):</strong> número de protones. NUNCA cambia en una reacción química.</li>
                        <li><strong>Número másico (A):</strong> <strong>A = Z + n</strong> (suma de protones y neutrones en el núcleo).</li>
                        <li><strong>Átomo neutro:</strong> p⁺ = e⁻.</li>
                        <li><strong>Catión (+):</strong> pierde electrones (p⁺ &gt; e⁻).</li>
                        <li><strong>Anión (−):</strong> gana electrones (e⁻ &gt; p⁺).</li>
                    </ul>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-bolt" style="color:#2ecc71;"></i> Electrones de Valencia y Reactividad</h4>
                    <p>Los electrones ubicados en el <strong>último nivel de energía</strong> (electrones de valencia) determinan cómo reacciona el elemento y qué tipo de enlace forma. Los elementos del mismo grupo tienen igual cantidad de electrones de valencia y propiedades químicas similares (regla del octeto: buscan completar 8 e⁻ en su capa externa).</p>
                </div>
            </div>

            <figure class="ps-img-figure">
                <img src="img_ps11_m02_atomo.jpg" alt="Representación cuántica del núcleo atómico y orbitales electrónicos">
                <figcaption><strong>Figura 1. Estructura cuántica del átomo:</strong> El núcleo concentra casi toda la masa (protones positivos y neutrones neutros), mientras los electrones ocupan niveles cuantizados y nubes de probabilidad alrededor del núcleo.</figcaption>
            </figure>

            ${SVG_NOTACION_ISOTOPICA}
            <h3 class="ps-section-title"><i class="fa-solid fa-radiation"></i> 2. Isótopos e Isoelectrónicos</h3>
            <p style="color:#cbd5e1; line-height:1.65;">
                Los <strong>isótopos</strong> son átomos del <em>mismo elemento</em> (igual Z, mismas propiedades químicas) que difieren en el número de <strong>neutrones</strong> (distinto A). Cuando la relación neutrones/protones se desequilibra, el núcleo se vuelve inestable (radiactivo), como el Carbono-14 usado en datación arqueológica.
            </p>
            ${SVG_MODELO_BOHR_ISOTOPOS}
        `,
        ejemplos: [
            {
                titulo: 'Determinar protones, neutrones y electrones en un anión (O²⁻)',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Se tiene el ion óxido <sup>17</sup><sub>8</sub>O<sup>2−</sup>.</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — Protones:</strong> Z = 8 → tiene <strong>8 protones</strong>.</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Neutrones:</strong> n = A − Z = 17 − 8 = <strong>9 neutrones</strong> (es el isótopo oxígeno-17).</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — Electrones:</strong> La carga 2− indica que ganó 2 electrones respecto al neutro: e⁻ = 8 + 2 = <strong>10 electrones</strong> (configuración 1s² 2s² 2p⁶, isoelectrónico con el Neón).</p>
                `
            },
            {
                titulo: 'Identificar isótopos a partir de una tabla de partículas subatómicas',
                contenidoHtml: `
                    <p><strong>Situación:</strong> El átomo X tiene 17 p⁺ y 18 n; el átomo Y tiene 18 p⁺ y 18 n; el átomo W tiene 17 p⁺ y 20 n.</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — Comparar Z (protones):</strong> X y W tienen ambos Z = 17 (son Cloro), mientras Y tiene Z = 18 (es Argón).</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Verificar neutrones:</strong> X tiene 18 n (A = 35) y W tiene 20 n (A = 37).</p>
                    <p style="margin-top:6px;"><strong>Conclusión:</strong> <strong>X y W son isótopos</strong> entre sí; Y es un elemento diferente aunque coincida en neutrones con X.</p>
                `
            },
            {
                titulo: 'Relación entre configuración electrónica, grupo y formación de iones',
                contenidoHtml: `
                    <p><strong>Situación:</strong> Un elemento neutro tiene configuración 1s² 2s² 2p⁶ 3s¹.</p>
                    <p style="margin-top:6px;"><strong>Paso 1 — Contar electrones totales:</strong> 2 + 2 + 6 + 1 = 11 → Z = 11 (Sodio, Na).</p>
                    <p style="margin-top:6px;"><strong>Paso 2 — Nivel máximo y electrones de valencia:</strong> Último nivel = 3 (Periodo 3), con <strong>1 electrón de valencia</strong> (Grupo IA / 1).</p>
                    <p style="margin-top:6px;"><strong>Paso 3 — Predicción de ion:</strong> Al perder fácilmente ese único electrón, adquiere la configuración estable del gas noble anterior (1s² 2s² 2p⁶) formando el catión <strong>Na⁺</strong>.</p>
                `
            }
        ],
        preguntasModelo: [
            {
                nivel: 3,
                competencia: 'uso',
                contexto: 'El aluminio metálico (Z = 13, A = 27) pierde 3 electrones cuando reacciona con ácido clorhídrico formando el catión Al³⁺.',
                enunciado: '¿Cuántos protones, neutrones y electrones posee el ion Al³⁺?',
                opciones: [
                    '13 protones, 14 neutrones y 10 electrones.',
                    '10 protones, 14 neutrones y 13 electrones.',
                    '13 protones, 27 neutrones y 16 electrones.',
                    '13 protones, 14 neutrones y 16 electrones.'
                ],
                correcta: 'A',
                explicacion: 'Los protones (Z = 13) y neutrones (27 − 13 = 14) no cambian. Al tener carga 3+, perdió 3 electrones: 13 − 3 = 10 electrones.',
                distractores: {
                    B: 'Resta 3 a los protones en lugar de a los electrones (cambiar protones cambiaría de elemento).',
                    C: 'Confunde A con neutrones y suma 3 electrones en vez de restarlos.',
                    D: 'Confunde catión (+) con ganancia de electrones.'
                }
            },
            {
                nivel: 5,
                competencia: 'explicacion',
                contexto: 'En el experimento de Rutherford (1911), al bombardear una lámina delgada de oro con partículas alfa positivas, la gran mayoría atravesó la lámina sin desviarse y solo 1 de cada 10.000 rebotó hacia atrás.',
                enunciado: '¿Qué conclusión sobre la estructura del átomo explicó este resultado experimental?',
                opciones: [
                    'El átomo es mayoritariamente espacio vacío y toda su carga positiva y masa se concentran en un núcleo diminuto y denso.',
                    'Los electrones tienen carga positiva y ocupan uniformemente todo el volumen del átomo.',
                    'Los átomos de oro son esferas compactas sin espacios vacíos entre sí.',
                    'Las partículas alfa son neutras y por eso nunca interactúan con el oro.'
                ],
                correcta: 'A',
                explicacion: 'Que casi todas pasen sin desviarse demuestra el espacio vacío; que unas pocas reboten demuestra un núcleo muy pequeño, masivo y de carga positiva que las repele.',
                distractores: {
                    B: 'Eso correspondía al modelo de Thomson, el cual fue refutado precisamente por este experimento.',
                    C: 'Si fueran esferas compactas, ninguna partícula alfa habría atravesado la lámina.',
                    D: 'Las partículas alfa tienen carga 2+, por lo que sí sufren repulsión electrostática.'
                }
            },
            {
                nivel: 7,
                competencia: 'indagacion',
                contexto: 'Un espectrómetro de masas analiza una muestra natural de Cloro y reporta dos picos de abundancia:',
                visualHtml: `
                    <table>
                        <thead><tr><th>Especie</th><th>Protones</th><th>Neutrones</th><th>Masa isotópica (uma)</th><th>Abundancia natural</th></tr></thead>
                        <tbody>
                            <tr><td>Cloro-35</td><td>17</td><td>18</td><td>35,0</td><td>75%</td></tr>
                            <tr><td>Cloro-37</td><td>17</td><td>20</td><td>37,0</td><td>25%</td></tr>
                        </tbody>
                    </table>
                `,
                enunciado: '¿Por qué la masa atómica del cloro en la tabla periódica es 35,5 uma y no exactamente 36,0 uma?',
                opciones: [
                    'Porque es un promedio ponderado según la abundancia natural, y el isótopo Cloro-35 es tres veces más abundante que el Cloro-37.',
                    'Porque el cloro pierde medio protón cuando se combina con otros elementos.',
                    'Porque el espectrómetro no detecta los electrones de valencia del Cloro-37.',
                    'Porque la masa atómica solo promedia los neutrones y no los protones.'
                ],
                correcta: 'A',
                explicacion: 'Masa promedio = (35 × 0,75) + (37 × 0,25) = 26,25 + 9,25 = 35,5 uma.',
                distractores: {
                    B: 'No existen fracciones de protón.',
                    C: 'Los electrones tienen masa despreciable y no explican la diferencia de 0,5 uma.',
                    D: 'La masa atómica incluye tanto protones como neutrones.'
                }
            }
        ]
    };

    // =========================================================================
    // FASE 2: SIMULADOR CYBER-LAB — CONSTRUCTOR CUÁNTICO DE ÁTOMOS
    // =========================================================================
    const ELEMENTOS_18 = [
        null,
        { z: 1, sim: 'H', nom: 'Hidrógeno', nEst: [0, 1], grp: 1, per: 1 },
        { z: 2, sim: 'He', nom: 'Helio', nEst: [1, 2], grp: 18, per: 1 },
        { z: 3, sim: 'Li', nom: 'Litio', nEst: [3, 4], grp: 1, per: 2 },
        { z: 4, sim: 'Be', nom: 'Berilio', nEst: [5], grp: 2, per: 2 },
        { z: 5, sim: 'B', nom: 'Boro', nEst: [5, 6], grp: 13, per: 2 },
        { z: 6, sim: 'C', nom: 'Carbono', nEst: [6, 7], grp: 14, per: 2 },
        { z: 7, sim: 'N', nom: 'Nitrógeno', nEst: [7, 8], grp: 15, per: 2 },
        { z: 8, sim: 'O', nom: 'Oxígeno', nEst: [8, 9, 10], grp: 16, per: 2 },
        { z: 9, sim: 'F', nom: 'Flúor', nEst: [10], grp: 17, per: 2 },
        { z: 10, sim: 'Ne', nom: 'Neón', nEst: [10, 11, 12], grp: 18, per: 2 },
        { z: 11, sim: 'Na', nom: 'Sodio', nEst: [12], grp: 1, per: 3 },
        { z: 12, sim: 'Mg', nom: 'Magnesio', nEst: [12, 13, 14], grp: 2, per: 3 },
        { z: 13, sim: 'Al', nom: 'Aluminio', nEst: [14], grp: 13, per: 3 },
        { z: 14, sim: 'Si', nom: 'Silicio', nEst: [14, 15, 16], grp: 14, per: 3 },
        { z: 15, sim: 'P', nom: 'Fósforo', nEst: [16], grp: 15, per: 3 },
        { z: 16, sim: 'S', nom: 'Azufre', nEst: [16, 17, 18, 20], grp: 16, per: 3 },
        { z: 17, sim: 'Cl', nom: 'Cloro', nEst: [18, 20], grp: 17, per: 3 },
        { z: 18, sim: 'Ar', nom: 'Argón', nEst: [18, 20, 22], grp: 18, per: 3 }
    ];

    const fase2 = {
        titulo: 'Constructor Cuántico de Átomos',
        descripcion: 'Construye átomos neutros, cationes, aniones e isótopos. Observa la estabilidad nuclear en vivo y alterna entre Modelo de Bohr y Nube Electrónica.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 300px 1fr 270px; gap:16px; align-items:start;" class="qc-grid">
                    <!-- Panel Controles -->
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:14px;">
                        <div id="qc-reto-box" style="display:none; background:rgba(245,158,11,0.12); border:1px solid #f59e0b; border-radius:10px; padding:12px;">
                            <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:#f59e0b; font-weight:800; margin-bottom:6px;">
                                <span><i class="fa-solid fa-trophy"></i> MISIÓN CUÁNTICA</span>
                                <span id="qc-streak">Racha: 0</span>
                            </div>
                            <p id="qc-mission-text" style="font-size:0.86rem; color:#fff; line-height:1.45; margin-bottom:10px;"></p>
                            <div style="display:flex; gap:8px;">
                                <button id="qc-check" class="ps-btn-primary" style="flex:1; padding:8px; font-size:0.82rem; justify-content:center;">Comprobar</button>
                                <button id="qc-next" style="padding:8px 12px; border-radius:8px; background:rgba(0,242,254,0.15); color:#00f2fe; border:1px solid #00f2fe; cursor:pointer; font-weight:700; font-size:0.8rem;">Nuevo</button>
                            </div>
                            <div id="qc-fb" class="ps-feedback-box" style="margin-top:8px; padding:10px; font-size:0.8rem;"></div>
                        </div>

                        <div style="display:flex; flex-direction:column; gap:10px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,59,107,0.1); border:1px solid rgba(255,59,107,0.35); padding:10px 12px; border-radius:10px;">
                                <div><strong style="color:#ff3b6b;">Protones (p⁺)</strong><div style="font-size:0.72rem; color:#94a3b8;">Define elemento (Z)</div></div>
                                <div style="display:flex; align-items:center; gap:8px;">
                                    <button class="ps-btn-print" style="padding:4px 10px;" id="qc-p-minus">−</button>
                                    <strong id="qc-p-val" style="min-width:24px; text-align:center; font-family:'Fira Code',monospace; font-size:1.1rem;">6</strong>
                                    <button class="ps-btn-print" style="padding:4px 10px;" id="qc-p-plus">+</button>
                                </div>
                            </div>

                            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(148,163,184,0.1); border:1px solid rgba(148,163,184,0.35); padding:10px 12px; border-radius:10px;">
                                <div><strong style="color:#cbd5e1;">Neutrones (n⁰)</strong><div style="font-size:0.72rem; color:#94a3b8;">Define isótopo</div></div>
                                <div style="display:flex; align-items:center; gap:8px;">
                                    <button class="ps-btn-print" style="padding:4px 10px;" id="qc-n-minus">−</button>
                                    <strong id="qc-n-val" style="min-width:24px; text-align:center; font-family:'Fira Code',monospace; font-size:1.1rem;">6</strong>
                                    <button class="ps-btn-print" style="padding:4px 10px;" id="qc-n-plus">+</button>
                                </div>
                            </div>

                            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,242,254,0.1); border:1px solid rgba(0,242,254,0.35); padding:10px 12px; border-radius:10px;">
                                <div><strong style="color:#00f2fe;">Electrones (e⁻)</strong><div style="font-size:0.72rem; color:#94a3b8;">Define carga neta</div></div>
                                <div style="display:flex; align-items:center; gap:8px;">
                                    <button class="ps-btn-print" style="padding:4px 10px;" id="qc-e-minus">−</button>
                                    <strong id="qc-e-val" style="min-width:24px; text-align:center; font-family:'Fira Code',monospace; font-size:1.1rem;">6</strong>
                                    <button class="ps-btn-print" style="padding:4px 10px;" id="qc-e-plus">+</button>
                                </div>
                            </div>
                        </div>

                        <div style="display:flex; gap:8px;">
                            <button id="qc-view-bohr" class="ps-mode-pill active" style="flex:1; justify-content:center; padding:7px; font-size:0.78rem;">Modelo Bohr</button>
                            <button id="qc-view-cloud" class="ps-mode-pill" style="flex:1; justify-content:center; padding:7px; font-size:0.78rem;">Nube Cuántica</button>
                        </div>
                    </div>

                    <!-- Canvas Atómico -->
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:14px; text-align:center;">
                        <canvas id="qc-canvas" width="380" height="340" style="width:100%; max-width:380px; height:340px; background:#060a14; border-radius:12px; margin:auto; display:block;"></canvas>
                        <div id="qc-stability" style="margin-top:10px; font-size:0.86rem; font-weight:700; color:#2ecc71;">● Núcleo Estable</div>
                    </div>

                    <!-- Ficha Dinámica y Mini-Tabla -->
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(168,85,247,0.3); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <div style="text-align:center; background:rgba(168,85,247,0.12); border:1px solid rgba(168,85,247,0.4); border-radius:12px; padding:14px; position:relative;">
                            <span id="qc-card-a" style="position:absolute; top:10px; left:14px; font-weight:800; color:#f59e0b; font-size:1rem;">12</span>
                            <span id="qc-card-z" style="position:absolute; bottom:10px; left:14px; font-weight:800; color:#38bdf8; font-size:1rem;">6</span>
                            <span id="qc-card-q" style="position:absolute; top:10px; right:14px; font-weight:800; color:#2ecc71; font-size:1rem;">0</span>
                            <div id="qc-card-sym" style="font-size:2.8rem; font-weight:800; color:#fff; line-height:1.1;">C</div>
                            <div id="qc-card-name" style="font-size:0.9rem; color:#cbd5e1; font-weight:600;">Carbono</div>
                        </div>
                        <div style="font-size:0.82rem; color:#cbd5e1; display:flex; flex-direction:column; gap:6px;">
                            <div><strong>Tipo:</strong> <span id="qc-type" style="color:#00f2fe;">Átomo Neutro</span></div>
                            <div><strong>Capas (K, L, M):</strong> <span id="qc-shells" style="font-family:'Fira Code',monospace; color:#f59e0b;">2, 4</span></div>
                            <div><strong>e⁻ de Valencia:</strong> <span id="qc-valencia" style="color:#2ecc71; font-weight:800;">4</span></div>
                            <div><strong>Ubicación:</strong> <span id="qc-loc">Periodo 2 • Grupo 14</span></div>
                        </div>
                    </div>
                </div>
            `;

            let p = 6, n = 6, e = 6, viewMode = 'bohr', angle = 0;
            let reto = null, racha = 0;
            const canvas = document.getElementById('qc-canvas');
            const ctx = canvas.getContext('2d');

            function updateUI() {
                document.getElementById('qc-p-val').textContent = p;
                document.getElementById('qc-n-val').textContent = n;
                document.getElementById('qc-e-val').textContent = e;

                const el = ELEMENTOS_18[p] || ELEMENTOS_18[1];
                const A = p + n;
                const q = p - e;
                const qStr = q === 0 ? '0' : (q > 0 ? `${q}+` : `${Math.abs(q)}−`);
                const estable = el.nEst.includes(n);

                document.getElementById('qc-card-a').textContent = A;
                document.getElementById('qc-card-z').textContent = p;
                document.getElementById('qc-card-q').textContent = qStr;
                document.getElementById('qc-card-sym').textContent = el.sim;
                document.getElementById('qc-card-name').textContent = `${el.nom}-${A}`;
                document.getElementById('qc-type').textContent = q === 0 ? 'Átomo Neutro' : (q > 0 ? `Catión (${qStr})` : `Anión (${qStr})`);
                document.getElementById('qc-loc').textContent = `Periodo ${el.per} • Grupo ${el.grp}`;

                const stabEl = document.getElementById('qc-stability');
                stabEl.innerHTML = estable
                    ? '<i class="fa-solid fa-circle-check"></i> Núcleo Estable'
                    : '<i class="fa-solid fa-radiation"></i> Núcleo Inestable / Radiactivo';
                stabEl.style.color = estable ? '#2ecc71' : '#ff3b6b';

                // Capas K=2, L=8, M=8
                const c1 = Math.min(2, e);
                const c2 = Math.min(8, Math.max(0, e - 2));
                const c3 = Math.max(0, e - 10);
                const capas = [c1, c2, c3].filter(x => x > 0);
                document.getElementById('qc-shells').textContent = capas.length ? capas.join(', ') : '0';
                document.getElementById('qc-valencia').textContent = capas.length ? capas[capas.length - 1] : 0;
            }

            function draw() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const cx = canvas.width / 2, cy = canvas.height / 2;
                const el = ELEMENTOS_18[p] || ELEMENTOS_18[1];
                const estable = el.nEst.includes(n);

                const c1 = Math.min(2, e);
                const c2 = Math.min(8, Math.max(0, e - 2));
                const c3 = Math.max(0, e - 10);
                const shells = [
                    { count: c1, r: 58 },
                    { count: c2, r: 102 },
                    { count: c3, r: 146 }
                ];

                if (viewMode === 'cloud') {
                    const maxR = c3 > 0 ? 150 : (c2 > 0 ? 108 : 65);
                    const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, maxR);
                    grad.addColorStop(0, 'rgba(0,242,254,0.45)');
                    grad.addColorStop(0.55, 'rgba(168,85,247,0.22)');
                    grad.addColorStop(1, 'rgba(0,242,254,0)');
                    ctx.fillStyle = grad;
                    ctx.beginPath(); ctx.arc(cx, cy, maxR, 0, Math.PI * 2); ctx.fill();
                } else {
                    shells.forEach((sh, si) => {
                        if (sh.count === 0) return;
                        ctx.beginPath();
                        ctx.arc(cx, cy, sh.r, 0, Math.PI * 2);
                        ctx.strokeStyle = 'rgba(0,242,254,0.25)';
                        ctx.lineWidth = 1.5;
                        ctx.stroke();

                        for (let i = 0; i < sh.count; i++) {
                            const a = angle * (1.2 - si * 0.25) + (i * Math.PI * 2) / sh.count;
                            const ex = cx + Math.cos(a) * sh.r;
                            const ey = cy + Math.sin(a) * sh.r;
                            ctx.beginPath();
                            ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
                            ctx.fillStyle = '#00f2fe';
                            ctx.fill();
                        }
                    });
                }

                // Núcleo animado (vibra en rojo si es inestable)
                const jitter = estable ? 0.5 : 3.2;
                const nx = cx + (Math.random() - 0.5) * jitter;
                const ny = cy + (Math.random() - 0.5) * jitter;
                const totalNuc = p + n;
                const rNuc = Math.min(30, 12 + Math.sqrt(totalNuc) * 2.6);

                ctx.beginPath();
                ctx.arc(nx, ny, rNuc, 0, Math.PI * 2);
                ctx.fillStyle = estable ? 'rgba(168,85,247,0.35)' : 'rgba(255,59,107,0.45)';
                ctx.fill();
                ctx.strokeStyle = estable ? '#c084fc' : '#ff3b6b';
                ctx.lineWidth = 2.5;
                ctx.stroke();

                ctx.fillStyle = '#fff';
                ctx.font = 'bold 11px Poppins';
                ctx.textAlign = 'center';
                ctx.fillText(`${p}p⁺ ${n}n`, nx, ny + 4);

                angle += 0.015;
                if (document.getElementById('qc-canvas')) requestAnimationFrame(draw);
            }

            function generarMision() {
                const cand = ELEMENTOS_18.slice(2, 18); // He..Cl
                const el = cand[Math.floor(Math.random() * cand.length)];
                const tipos = ['neutro', 'cation', 'anion', 'isotopo'];
                const tipo = tipos[Math.floor(Math.random() * tipos.length)];
                let tp = el.z, tn = el.nEst[0], te = el.z, txt = '';

                if (tipo === 'neutro') {
                    txt = `Construye un átomo <strong>neutro y estable</strong> de <strong>${el.nom} (${el.sim})</strong> con A = ${tp + tn}.`;
                } else if (tipo === 'cation' && el.z >= 3) {
                    const carga = el.grp <= 2 ? el.grp : 1;
                    te = tp - carga;
                    txt = `Construye el catión <strong>${el.sim}<sup>${carga}+</sup></strong> con <strong>${tn} neutrones</strong>.`;
                } else if (tipo === 'anion') {
                    const carga = el.grp === 16 ? 2 : 1;
                    te = tp + carga;
                    txt = `Construye el anión <strong>${el.sim}<sup>${carga}−</sup></strong> con <strong>${tn} neutrones</strong>.`;
                } else {
                    tn = el.nEst[0] + 2;
                    txt = `Construye el isótopo neutro <strong>${el.nom}-${tp + tn}</strong>.`;
                }

                reto = { tp, tn, te, el };
                document.getElementById('qc-mission-text').innerHTML = txt;
                document.getElementById('qc-fb').className = 'ps-feedback-box';
            }

            document.getElementById('qc-p-plus').onclick = () => { if (p < 18) { p++; updateUI(); } };
            document.getElementById('qc-p-minus').onclick = () => { if (p > 1) { p--; updateUI(); } };
            document.getElementById('qc-n-plus').onclick = () => { if (n < 24) { n++; updateUI(); } };
            document.getElementById('qc-n-minus').onclick = () => { if (n > 0) { n--; updateUI(); } };
            document.getElementById('qc-e-plus').onclick = () => { if (e < 18) { e++; updateUI(); } };
            document.getElementById('qc-e-minus').onclick = () => { if (e > 0) { e--; updateUI(); } };

            document.getElementById('qc-view-bohr').onclick = (ev) => {
                viewMode = 'bohr';
                ev.target.classList.add('active');
                document.getElementById('qc-view-cloud').classList.remove('active');
            };
            document.getElementById('qc-view-cloud').onclick = (ev) => {
                viewMode = 'cloud';
                ev.target.classList.add('active');
                document.getElementById('qc-view-bohr').classList.remove('active');
            };

            document.getElementById('qc-check').onclick = () => {
                if (!reto) return;
                const fb = document.getElementById('qc-fb');
                if (p === reto.tp && n === reto.tn && e === reto.te) {
                    racha++;
                    document.getElementById('qc-streak').textContent = `Racha: ${racha}`;
                    fb.className = 'ps-feedback-box show ok';
                    fb.innerHTML = `✔ ¡Exacto! Z=${p}, n=${n} (A=${p + n}), e⁻=${e}.`;
                } else {
                    racha = 0;
                    document.getElementById('qc-streak').textContent = `Racha: 0`;
                    const errores = [];
                    if (p !== reto.tp) errores.push(`Protones deben ser ${reto.tp}`);
                    if (n !== reto.tn) errores.push(`Neutrones deben ser ${reto.tn}`);
                    if (e !== reto.te) errores.push(`Electrones deben ser ${reto.te}`);
                    fb.className = 'ps-feedback-box show err';
                    fb.innerHTML = `✘ Ajusta: ${errores.join(' • ')}.`;
                }
            };
            document.getElementById('qc-next').onclick = generarMision;

            updateUI();
            draw();

            return {
                setMode: (mode) => {
                    document.getElementById('qc-reto-box').style.display = mode === 'reto' ? 'block' : 'none';
                    if (mode === 'reto' && !reto) generarMision();
                }
            };
        }
    };

    // =========================================================================
    // FASE 3: BANCO DE 20 PREGUNTAS PRÁCTICA (2 VARIANTES POR NIVEL 1-10)
    // =========================================================================
    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'Un átomo neutro de Oxígeno tiene Z = 8 y A = 16.', enunciado: '¿Cuántos protones y electrones contiene este átomo neutro?', opciones: ['8 protones y 8 electrones.', '16 protones y 8 electrones.', '8 protones y 16 electrones.', '16 protones y 16 electrones.'], correcta: 'A', explicacion: 'Z indica los protones (8) y, al ser neutro, tiene exactamente la misma cantidad de electrones (8).' },
        { nivel: 1, competencia: 'uso', contexto: 'Observa la ilustración de un átomo con núcleo central y niveles electrónicos:', visualHtml: `<figure class="ps-img-figure" style="margin:0;"><img src="img_ps11_m02_atomo.jpg" alt="Estructura del átomo"></figure>`, enunciado: '¿Qué partículas subatómicas se encuentran concentradas en el núcleo atómico?', opciones: ['Protones (carga +) y neutrones (carga 0).', 'Electrones (carga −) y protones (carga +).', 'Únicamente electrones en movimiento rápido.', 'Únicamente neutrones sin carga.'], correcta: 'A', explicacion: 'El núcleo atómico está formado por protones y neutrones; los electrones giran en los orbitales externos.' },

        { nivel: 2, competencia: 'explicacion', contexto: 'Cuando un átomo neutro de Sodio (Na, Z = 11) reacciona con Cloro, se convierte en el ion Na⁺.', enunciado: '¿Qué ocurrió a nivel subatómico para que el sodio adquiriera carga 1+?', opciones: ['Perdió 1 electrón de su capa más externa, quedando con 11 protones y 10 electrones.', 'Ganó 1 protón en su núcleo, pasando a tener Z = 12.', 'Ganó 1 electrón adicional en su última capa.', 'Perdió 1 neutrón de su núcleo.'], correcta: 'A', explicacion: 'Los cationes se forman por pérdida de electrones (carga negativa), nunca por ganancia de protones.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'El Flúor neutro (Z = 9) tiende a formar el anión fluoruro (F⁻) presente en la crema dental.', enunciado: '¿Por qué el ion F⁻ tiene carga negativa −1?', opciones: ['Porque ganó 1 electrón, teniendo ahora 10 electrones frente a 9 protones.', 'Porque perdió 1 protón de su núcleo.', 'Porque perdió 1 electrón de su nivel interno.', 'Porque ganó 1 neutrón con carga negativa.'], correcta: 'A', explicacion: 'Al ganar 1 electrón (carga −), el balance es 9 p⁺ − 10 e⁻ = −1.' },

        { nivel: 3, competencia: 'uso', contexto: 'La tabla muestra la composición de cuatro especies atómicas:', visualHtml: `<table><thead><tr><th>Especie</th><th>Protones</th><th>Neutrones</th><th>Electrones</th></tr></thead><tbody><tr><td>E1</td><td>6</td><td>6</td><td>6</td></tr><tr><td>E2</td><td>6</td><td>8</td><td>6</td></tr><tr><td>E3</td><td>7</td><td>7</td><td>7</td></tr><tr><td>E4</td><td>7</td><td>7</td><td>10</td></tr></tbody></table>`, enunciado: '¿Qué par de especies son ISÓTOPOS del mismo elemento?', opciones: ['E1 y E2, porque ambos tienen 6 protones pero diferente número de neutrones.', 'E3 y E4, porque tienen distinto número de electrones.', 'E2 y E3, porque suman números másicos cercanos.', 'E1 y E3, porque ambos son átomos neutros.'], correcta: 'A', explicacion: 'Isótopos = igual Z (protones), distinto número de neutrones (A diferente). E1 (C-12) y E2 (C-14) cumplen esto.' },
        { nivel: 3, competencia: 'uso', contexto: 'Con base en la tabla de cuatro átomos neutros:', visualHtml: `<table><thead><tr><th>Átomo</th><th>Z</th><th>A</th></tr></thead><tbody><tr><td>K</td><td>19</td><td>39</td></tr><tr><td>Ca</td><td>20</td><td>40</td></tr><tr><td>Ar</td><td>18</td><td>40</td></tr><tr><td>Cl</td><td>17</td><td>35</td></tr></tbody></table>`, enunciado: '¿Cuántos neutrones tiene el átomo de Potasio (K) y cuál par tiene el mismo número másico A?', opciones: ['K tiene 20 neutrones; Ca y Ar tienen el mismo A = 40.', 'K tiene 39 neutrones; K y Ca tienen el mismo A.', 'K tiene 19 neutrones; Ar y Cl tienen el mismo A.', 'K tiene 58 neutrones; todos tienen distinto A.'], correcta: 'A', explicacion: 'Para K: n = 39 − 19 = 20. Ca y Ar tienen ambos A = 40 (son isóbaros).' },

        { nivel: 4, competencia: 'indagacion', contexto: 'En una prueba de laboratorio, un haz de partículas pasa entre dos placas cargadas eléctricamente (una positiva arriba y una negativa abajo):', visualHtml: `<svg viewBox="0 0 460 140" width="100%" style="max-height:140px; display:block; margin:auto;"><rect x="130" y="15" width="190" height="16" fill="rgba(255,59,107,0.35)" stroke="#ff3b6b"/><text x="225" y="27" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Placa Positiva (+)</text><rect x="130" y="108" width="190" height="16" fill="rgba(56,189,248,0.35)" stroke="#38bdf8"/><text x="225" y="120" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Placa Negativa (−)</text><path d="M 30 70 L 140 70 Q 250 70 390 36" fill="none" stroke="#00f2fe" stroke-width="3"/><text x="405" y="40" fill="#00f2fe" font-size="11" font-weight="700">Haz 1</text><line x1="30" y1="70" x2="390" y2="70" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="5,4"/><text x="405" y="74" fill="#94a3b8" font-size="11" font-weight="700">Haz 2</text><path d="M 30 70 L 140 70 Q 250 70 390 104" fill="none" stroke="#f59e0b" stroke-width="3"/><text x="405" y="108" fill="#f59e0b" font-size="11" font-weight="700">Haz 3</text></svg>`, enunciado: 'Según la desviación observada en el experimento, ¿qué partículas corresponden a los haces 1, 2 y 3 respectivamente?', opciones: ['Haz 1: electrones (−); Haz 2: neutrones (0); Haz 3: protones (+).', 'Haz 1: protones (+); Haz 2: electrones (−); Haz 3: neutrones (0).', 'Haz 1: neutrones (0); Haz 2: protones (+); Haz 3: electrones (−).', 'Haz 1: electrones (−); Haz 2: protones (+); Haz 3: neutrones (0).'], correcta: 'A', explicacion: 'Cargas opuestas se atraen: los electrones (−) se desvían hacia la placa (+), los neutrones (0) siguen rectos y los protones (+) van hacia la placa (−).' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Se presenta la configuración electrónica de cuatro elementos desconocidos:', visualHtml: `<table><thead><tr><th>Elemento</th><th>Configuración electrónica</th></tr></thead><tbody><tr><td>W</td><td>1s² 2s² 2p⁶ 3s²</td></tr><tr><td>X</td><td>1s² 2s² 2p⁴</td></tr><tr><td>Y</td><td>1s² 2s² 2p⁶</td></tr><tr><td>Z</td><td>1s² 2s² 2p⁶ 3s² 3p⁵</td></tr></tbody></table>`, enunciado: '¿Cuál elemento presenta máxima estabilidad química (gas noble) por tener su último nivel completo?', opciones: ['Y (8 electrones de valencia en el nivel 2).', 'W (2 electrones en el nivel 3).', 'X (6 electrones de valencia en el nivel 2).', 'Z (7 electrones de valencia en el nivel 3).'], correcta: 'A', explicacion: 'Y tiene configuración 1s² 2s² 2p⁶ (Z = 10, Neón), con su octeto completo.' },

        { nivel: 5, competencia: 'explicacion', contexto: 'El Litio (Z = 3), el Sodio (Z = 11) y el Potasio (Z = 19) reaccionan violentamente con el agua formando hidróxidos y liberando gas hidrógeno.', visualHtml: `<table><thead><tr><th>Elemento</th><th>Z</th><th>Configuración</th></tr></thead><tbody><tr><td>Li</td><td>3</td><td>1s² 2s¹</td></tr><tr><td>Na</td><td>11</td><td>1s² 2s² 2p⁶ 3s¹</td></tr><tr><td>K</td><td>19</td><td>1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹</td></tr></tbody></table>`, enunciado: '¿Por qué estos tres elementos tienen un comportamiento químico tan similar?', opciones: [
            'Porque todos poseen exactamente 1 electrón de valencia en su último nivel de energía.',
            'Porque todos tienen exactamente el mismo número de neutrones en el núcleo.',
            'Porque los tres tienen el mismo número de capas electrónicas.',
            'Porque ninguno de ellos posee electrones en subniveles p.'
        ], correcta: 'A', explicacion: 'La reactividad química está gobernada por los electrones de valencia; los tres tienen 1 electrón en su última capa (Grupo 1).' },
        { nivel: 5, competencia: 'explicacion', contexto: 'El Carbono-12 y el Carbono-14 reaccionan exactamente igual con el oxígeno para formar dióxido de carbono (CO₂), aunque el Carbono-14 es radiactivo.', enunciado: '¿Por qué dos isótopos con distinta masa nuclear tienen las mismas propiedades químicas?', opciones: [
            'Porque poseen el mismo número de protones y la misma configuración de electrones de valencia.',
            'Porque los neutrones adicionales se convierten en electrones durante la reacción.',
            'Porque el oxígeno solo reacciona con núcleos radiactivos.',
            'Porque ambos tienen exactamente el mismo número másico A.'
        ], correcta: 'A', explicacion: 'Las reacciones químicas involucran los electrones de valencia, y todos los isótopos neutros de un elemento tienen idéntica configuración electrónica.' },

        { nivel: 6, competencia: 'indagacion', contexto: 'Un estudiante analiza el espectro de emisión de un átomo de hidrógeno y observa líneas discretas de color específico en lugar de un arcoíris continuo:', visualHtml: `<svg viewBox="0 0 480 85" width="100%" style="max-height:85px; display:block; margin:auto;"><rect x="20" y="12" width="440" height="45" rx="6" fill="#020617" stroke="#475569"/><line x1="85" y1="12" x2="85" y2="57" stroke="#a855f7" stroke-width="4"/><line x1="145" y1="12" x2="145" y2="57" stroke="#3b82f6" stroke-width="4"/><line x1="230" y1="12" x2="230" y2="57" stroke="#06b6d4" stroke-width="4"/><line x1="390" y1="12" x2="390" y2="57" stroke="#ef4444" stroke-width="4"/><text x="240" y="76" text-anchor="middle" fill="#cbd5e1" font-size="11">Espectro de líneas discretas del Hidrógeno (410 nm, 434 nm, 486 nm, 656 nm)</text></svg>`, enunciado: '¿Qué modelo atómico fue propuesto precisamente para explicar estas líneas discretas de energía?', opciones: [
            'El modelo de Bohr, al plantear que los electrones solo pueden ocupar niveles de energía cuantizados y emiten fotones al descender de nivel.',
            'El modelo de Dalton, al afirmar que los átomos son esferas sólidas de colores.',
            'El modelo de Thomson, al ubicar electrones estáticos dentro de una masa positiva.',
            'La teoría flogisto, al indicar que el fuego libera partículas continuas.'
        ], correcta: 'A', explicacion: 'Bohr explicó las líneas discretas postulando órbitas con energía fija: cada salto de un nivel superior a uno inferior emite un fotón de energía exacta.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se tienen las siguientes especies químicas: Na⁺ (Z=11), Mg²⁺ (Z=12), F⁻ (Z=9) y Ne (Z=10).', visualHtml: `<table><thead><tr><th>Especie</th><th>Protones (Z)</th><th>Carga</th><th>Electrones totales</th></tr></thead><tbody><tr><td>F⁻</td><td>9</td><td>−1</td><td>10</td></tr><tr><td>Ne</td><td>10</td><td>0</td><td>10</td></tr><tr><td>Na⁺</td><td>11</td><td>+1</td><td>10</td></tr><tr><td>Mg²⁺</td><td>12</td><td>+2</td><td>10</td></tr></tbody></table>`, enunciado: 'Con base en la tabla, ¿qué afirmación describe correctamente a este conjunto de especies?', opciones: [
            'Son especies isoelectrónicas (todas tienen 10 electrones), pero pertenecen a cuatro elementos distintos porque difieren en Z.',
            'Son isótopos del Neón porque todas poseen exactamente 10 electrones.',
            'Todas tienen la misma masa nuclear porque poseen la misma configuración electrónica.',
            'Todas tienen carga neutra al completar 10 electrones.'
        ], correcta: 'A', explicacion: 'Tener igual cantidad de electrones las hace isoelectrónicas, pero su identidad depende de Z (9, 10, 11 y 12).' },

        { nivel: 7, competencia: 'uso', contexto: 'Un ion X²⁻ tiene 18 electrones y 16 neutrones.', enunciado: '¿Cuál es el número atómico (Z) y el número másico (A) del elemento X?', opciones: ['Z = 16 y A = 32 (Azufre-32).', 'Z = 18 y A = 34.', 'Z = 20 y A = 36.', 'Z = 16 y A = 34.'], correcta: 'A', explicacion: 'Si ganó 2 electrones (2−) para llegar a 18, inicialmente tenía Z = 18 − 2 = 16 protones. Luego A = 16 + 16 = 32.' },
        { nivel: 7, competencia: 'uso', contexto: 'Un catión M³⁺ tiene configuración electrónica 1s² 2s² 2p⁶ y 14 neutrones en su núcleo.', enunciado: '¿Cuál es el número atómico Z y el número másico A del átomo neutro M?', opciones: ['Z = 13 y A = 27.', 'Z = 10 y A = 24.', 'Z = 7 y A = 21.', 'Z = 13 y A = 24.'], correcta: 'A', explicacion: 'El ion M³⁺ tiene 10 e⁻ porque perdió 3 e⁻; por tanto el neutro tenía Z = 13 protones y A = 13 + 14 = 27 (Aluminio).' },

        { nivel: 8, competencia: 'explicacion', contexto: 'El diagrama muestra la proporción neutrones/protones (n/p) de núcleos estables frente a un núcleo X que tiene 6 protones y 10 neutrones:', visualHtml: `<table><thead><tr><th>Núcleo</th><th>Protones (p⁺)</th><th>Neutrones (n)</th><th>Relación n/p</th><th>Estado</th></tr></thead><tbody><tr><td>C-12</td><td>6</td><td>6</td><td>1,00</td><td>Estable</td></tr><tr><td>C-13</td><td>6</td><td>7</td><td>1,17</td><td>Estable</td></tr><tr><td>X (C-16)</td><td>6</td><td>10</td><td>1,67</td><td>Muy inestable</td></tr></tbody></table>`, enunciado: '¿Por qué el núcleo X es altamente radiactivo en comparación con el C-12?', opciones: [
            'Porque el exceso de neutrones rompe el equilibrio de fuerzas nucleares, haciendo que el núcleo emita radiación para estabilizarse.',
            'Porque los 10 neutrones repelen a los electrones de la capa externa provocando combustión.',
            'Porque al tener 16 nucleones cambia su número atómico Z a 16.',
            'Porque los neutrones tienen carga positiva y se repelen entre sí.'
        ], correcta: 'A', explicacion: 'Para elementos livianos, la estabilidad nuclear ocurre cerca de n/p ≈ 1; un exceso marcado de neutrones provoca decaimiento radiactivo.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'Un estudiante afirma que "al ionizarse el cloro (Cl → Cl⁻), el átomo se transforma en Argón porque ahora tiene 18 electrones igual que el Argón".', enunciado: '¿Por qué es incorrecta la afirmación del estudiante?', opciones: [
            'Porque la identidad de un elemento está determinada exclusivamente por el número de protones (Z = 17), el cual no cambió.',
            'Porque el cloro nunca puede ganar electrones para completar su octeto.',
            'Porque el Argón tiene 17 electrones y 18 protones.',
            'Porque al ganar un electrón también gana un protón automáticamente.'
        ], correcta: 'A', explicacion: 'Cl⁻ y Ar son isoelectrónicos (18 e⁻), pero Cl⁻ conserva Z = 17, por lo que sigue siendo cloro (en forma de ion).' },

        { nivel: 9, competencia: 'indagacion', contexto: 'Un laboratorio recibe una muestra de Boro natural y registra la siguiente gráfica de espectrometría de masas:', visualHtml: `<svg viewBox="0 0 440 160" width="100%" style="max-height:160px; display:block; margin:auto;"><line x1="55" y1="130" x2="400" y2="130" stroke="#64748b" stroke-width="2"/><line x1="55" y1="15" x2="55" y2="130" stroke="#64748b" stroke-width="2"/><rect x="140" y="102" width="45" height="28" fill="#38bdf8"/><text x="162" y="96" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">20%</text><text x="162" y="146" text-anchor="middle" fill="#cbd5e1" font-size="11">B-10 (10 uma)</text><rect x="275" y="28" width="45" height="102" fill="#a855f7"/><text x="297" y="22" text-anchor="middle" fill="#c084fc" font-size="11" font-weight="700">80%</text><text x="297" y="146" text-anchor="middle" fill="#cbd5e1" font-size="11">B-11 (11 uma)</text></svg>`, enunciado: 'Con base en el espectro, ¿cuál es la masa atómica promedio esperada para el Boro?', opciones: ['10,8 uma', '10,5 uma', '10,2 uma', '11,0 uma'], correcta: 'A', explicacion: 'Masa promedio = (10 × 0,20) + (11 × 0,80) = 2,0 + 8,8 = 10,8 uma.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Se mide la energía necesaria para arrancar electrones sucesivos de un átomo neutro X del periodo 3:', visualHtml: `<table><thead><tr><th>Electrón arrancado</th><th>1º</th><th>2º</th><th>3º</th><th>4º</th></tr></thead><tbody><tr><td><strong>Energía (kJ/mol)</strong></td><td>738</td><td>1.451</td><td>7.733</td><td>10.540</td></tr></tbody></table>`, enunciado: 'Observando el salto brusco entre el 2º y el 3º electrón, ¿cuántos electrones de valencia tiene el átomo X?', opciones: [
            '2 electrones de valencia, porque el 3º pertenece a una capa interna mucho más cercana y atraída por el núcleo.',
            '3 electrones de valencia, porque allí ocurre la energía más alta.',
            '4 electrones de valencia, porque se midieron 4 energías.',
            '1 electrón de valencia, porque el 1º tuvo la energía más baja.'
        ], correcta: 'A', explicacion: 'El salto drástico (de 1.451 a 7.733 kJ/mol) indica que ya se agotaron los 2 electrones de valencia y se intenta arrancar un electrón de la capa interna completa (Magnesio).' },

        { nivel: 10, competencia: 'indagacion', contexto: 'Un equipo de arqueología fecha un hueso antiguo usando Carbono-14 (vida media = 5.730 años). La tabla muestra el porcentaje de C-14 remanente:', visualHtml: `<table><thead><tr><th>Tiempo transcurrido (años)</th><th>0</th><th>5.730</th><th>11.460</th><th>17.190</th></tr></thead><tbody><tr><td><strong>% de C-14 remanente</strong></td><td>100%</td><td>50%</td><td>25%</td><td>12,5%</td></tr></tbody></table>`, enunciado: 'Si el hueso analizado conserva exactamente el 25% de su C-14 original, ¿qué edad aproximada tiene y por qué este método NO sirve para datar rocas de 100 millones de años?', opciones: [
            'Tiene ~11.460 años; no sirve para 100 millones de años porque tras tantas vidas medias casi no queda C-14 detectable (además las rocas no contienen carbono orgánico reciente).',
            'Tiene ~5.730 años; no sirve porque el C-14 se convierte en oro en las rocas.',
            'Tiene ~17.190 años; sí sirve para cualquier roca antigua.',
            'Tiene ~22.920 años; el C-14 solo decae en seres vivos.'
        ], correcta: 'A', explicacion: '25% corresponde a 2 vidas medias (2 × 5.730 = 11.460 años). Para millones de años, el C-14 residual es prácticamente cero y se requieren isótopos de vida media mucho mayor (como Uranio-Plomo).' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Al repetir el experimento de Rutherford sustituyendo la lámina de oro (Z = 79) por una lámina igual de delgada de aluminio (Z = 13), un físico compara el ángulo de desviación de las partículas alfa (+2).', enunciado: '¿Qué resultado experimental respaldaría la teoría de repulsión electrostática nuclear?', opciones: [
            'En la lámina de aluminio se observarán significativamente menos rebotes y desviaciones fuertes que en la de oro, porque su núcleo tiene menor carga positiva (Z = 13 vs. 79).',
            'En el aluminio rebotarán más partículas alfa porque tiene menor masa.',
            'El resultado será idéntico en ambos metales porque la carga nuclear no influye.',
            'Las partículas alfa serán absorbidas por el aluminio sin atravesar la lámina.'
        ], correcta: 'A', explicacion: 'La fuerza de repulsión de Coulomb es proporcional a la carga nuclear (Z). Un núcleo con Z = 13 repele mucho menos que uno con Z = 79.' }
    ];

    // =========================================================================
    // FASE 4: BANCO DE 20 PREGUNTAS EVALUACIÓN FORMAL INÉDITAS (2 POR NIVEL)
    // =========================================================================
    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El Carbono neutro posee Z = 6 y A = 12.', enunciado: '¿Cuántos protones, neutrones y electrones tiene un átomo neutro de Carbono-12?', opciones: ['6 protones, 6 neutrones y 6 electrones.', '12 protones, 6 neutrones y 6 electrones.', '6 protones, 12 neutrones y 6 electrones.', '6 protones, 6 neutrones y 12 electrones.'], correcta: 'A', explicacion: 'Z = 6 (protones y electrones en neutro) y n = A − Z = 12 − 6 = 6 neutrones.' },
        { nivel: 1, competencia: 'uso', contexto: 'La tabla resume las cargas relativas de las tres partículas fundamentales del átomo:', visualHtml: `<table><thead><tr><th>Partícula</th><th>Ubicación</th><th>Carga relativa</th></tr></thead><tbody><tr><td>Protón</td><td>Núcleo</td><td>+1</td></tr><tr><td>Neutrón</td><td>Núcleo</td><td>0</td></tr><tr><td>Electrón</td><td>Corteza</td><td>−1</td></tr></tbody></table>`, enunciado: '¿Por qué un átomo en estado fundamental es eléctricamente neutro?', opciones: ['Porque tiene exactamente igual cantidad de protones (+) que de electrones (−).', 'Porque los neutrones cancelan la carga de los protones.', 'Porque los electrones no tienen carga eléctrica.', 'Porque la suma de protones y neutrones siempre es cero.'], correcta: 'A', explicacion: 'Las cargas positivas de los protones se compensan exactamente con las cargas negativas de igual número de electrones.' },

        { nivel: 2, competencia: 'explicacion', contexto: 'El Calcio (Z = 20) forma el ion Ca²⁺ esencial para los huesos y la contracción muscular.', enunciado: '¿Qué diferencia existe entre un átomo neutro de Ca y el catión Ca²⁺?', opciones: ['El Ca²⁺ tiene 2 electrones menos que el átomo neutro, conservando los mismos 20 protones.', 'El Ca²⁺ tiene 2 protones más en su núcleo.', 'El Ca²⁺ tiene 2 electrones más en su última capa.', 'El Ca²⁺ perdió 2 neutrones del núcleo.'], correcta: 'A', explicacion: 'Ca neutro tiene 20 e⁻; Ca²⁺ perdió 2 e⁻ y queda con 18 e⁻ y los mismos 20 p⁺.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'El Nitrógeno (Z = 7) forma el ion nitruro (N³⁻) al combinarse con metales activos.', enunciado: '¿Cuántos electrones posee el anión N³⁻?', opciones: ['10 electrones (ganó 3 electrones).', '4 electrones (perdió 3 electrones).', '7 electrones (no cambia).', '14 electrones (duplicó sus electrones).'], correcta: 'A', explicacion: '7 protones + 3 electrones ganados = 10 electrones.' },

        { nivel: 3, competencia: 'uso', contexto: 'Analiza la notación de cuatro núcleos atómicos:', visualHtml: `<table><thead><tr><th>Núcleo</th><th>Notación</th></tr></thead><tbody><tr><td>1</td><td>¹⁶₈O</td></tr><tr><td>2</td><td>¹⁸₈O</td></tr><tr><td>3</td><td>¹⁸₉F</td></tr><tr><td>4</td><td>¹⁶₇N</td></tr></tbody></table>`, enunciado: '¿Cuál par corresponde a isótopos entre sí?', opciones: ['Núcleos 1 y 2 (ambos Z = 8, distinto A).', 'Núcleos 2 y 3 (ambos A = 18).', 'Núcleos 1 y 4 (ambos A = 16).', 'Núcleos 3 y 4.'], correcta: 'A', explicacion: 'Los isótopos tienen el mismo Z (8, Oxígeno) y diferente número másico (16 y 18).' },
        { nivel: 3, competencia: 'uso', contexto: 'Un elemento presenta la configuración electrónica 1s² 2s² 2p⁶ 3s² 3p⁴.', enunciado: '¿Cuál es su número atómico Z y cuántos electrones de valencia tiene?', opciones: ['Z = 16 y 6 electrones de valencia (3s² 3p⁴).', 'Z = 16 y 4 electrones de valencia.', 'Z = 14 y 6 electrones de valencia.', 'Z = 18 y 8 electrones de valencia.'], correcta: 'A', explicacion: 'Suma total = 2+2+6+2+4 = 16. En el último nivel (n = 3) hay 2 + 4 = 6 electrones de valencia.' },

        { nivel: 4, competencia: 'indagacion', contexto: 'Un estudiante construye en un simulador un átomo con 11 protones, 12 neutrones y 10 electrones.', visualHtml: `<table><thead><tr><th>p⁺</th><th>n⁰</th><th>e⁻</th></tr></thead><tbody><tr><td>11</td><td>12</td><td>10</td></tr></tbody></table>`, enunciado: '¿Cuál es la representación simbólica correcta de la especie construida?', opciones: ['²³₁₁Na⁺', '²³₁₁Na⁻', '²²₁₁Na⁺', '²³₁₀Ne⁺'], correcta: 'A', explicacion: 'Z = 11 (Na), A = 11 + 12 = 23, carga = 11 − 10 = +1 → ²³₁₁Na⁺.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Observa el diagrama de Bohr simplificado de un átomo neutro desconocido:', visualHtml: `<svg viewBox="0 0 260 170" width="100%" style="max-height:170px; display:block; margin:auto;"><g transform="translate(130,85)"><circle r="72" fill="none" stroke="#38bdf8" stroke-dasharray="4,3"/><circle r="44" fill="none" stroke="#38bdf8"/><circle r="18" fill="#581c87" stroke="#c084fc" stroke-width="2"/><text y="4" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">9p⁺ 10n</text><circle cx="44" cy="0" r="4.5" fill="#00f2fe"/><circle cx="-44" cy="0" r="4.5" fill="#00f2fe"/><circle cx="72" cy="0" r="4.5" fill="#00f2fe"/><circle cx="-72" cy="0" r="4.5" fill="#00f2fe"/><circle cx="0" cy="-72" r="4.5" fill="#00f2fe"/><circle cx="0" cy="72" r="4.5" fill="#00f2fe"/><circle cx="51" cy="-51" r="4.5" fill="#00f2fe"/><circle cx="-51" cy="-51" r="4.5" fill="#00f2fe"/><circle cx="51" cy="51" r="4.5" fill="#00f2fe"/></g></svg>`, enunciado: '¿Cuántos electrones le faltan a este átomo en su capa externa para completar el octeto y qué ion tiende a formar?', opciones: ['Le falta 1 electrón; tiende a formar un anión con carga 1−.', 'Le faltan 2 electrones; tiende a formar un catión 2+.', 'Tiene su octeto completo; no forma iones.', 'Debe perder 7 electrones para quedar neutro.'], correcta: 'A', explicacion: 'Tiene 7 electrones en su segunda capa (Flúor, Z=9); al ganar 1 electrón completa 8 y forma F⁻.' },

        { nivel: 5, competencia: 'explicacion', contexto: 'J. J. Thomson descubrió en 1897 que los rayos catódicos siempre tenían la misma relación carga/masa sin importar qué metal usara en el cátodo del tubo de vacío.', enunciado: '¿Qué conclusión fundamental demostró este hallazgo?', opciones: [
            'Que los electrones son partículas subatómicas universales presentes en todos los átomos de cualquier elemento.',
            'Que los átomos son indivisibles y no contienen partículas más pequeñas.',
            'Que solo los metales pesados contienen electrones.',
            'Que los rayos catódicos estaban formados por neutrones sin carga.'
        ], correcta: 'A', explicacion: 'Al obtener idénticas partículas desde cualquier material del cátodo, se demostró que el electrón es un componente universal de la materia.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'Al calentar sales de sodio en la llama de un mechero se observa luz amarilla intensa, mientras que con sales de cobre se observa luz verde.', enunciado: '¿Qué fenómeno atómico produce los colores característicos en la prueba de la llama?', opciones: [
            'Los electrones excitados regresan a niveles de energía inferiores emitiendo fotones cuya longitud de onda depende de los niveles propios de cada elemento.',
            'Los protones del núcleo se queman cambiando de color según la temperatura.',
            'Los neutrones se convierten en luz visible al contacto con el oxígeno.',
            'La masa atómica del metal absorbe toda la luz amarilla del cuarto.'
        ], correcta: 'A', explicacion: 'Cada elemento tiene saltos energéticos cuantizados únicos; al relajarse los electrones excitados, emiten colores característicos.' },

        { nivel: 6, competencia: 'indagacion', contexto: 'Un estudiante compara la masa atómica de tres elementos con sus electrones de valencia:', visualHtml: `<table><thead><tr><th>Elemento</th><th>Z</th><th>Configuración</th><th>Ion más común</th></tr></thead><tbody><tr><td>O</td><td>8</td><td>1s² 2s² 2p⁴</td><td>O²⁻</td></tr><tr><td>S</td><td>16</td><td>[Ne] 3s² 3p⁴</td><td>S²⁻</td></tr><tr><td>Se</td><td>34</td><td>[Ar] 4s² 3d¹⁰ 4p⁴</td><td>?</td></tr></tbody></table>`, enunciado: 'Siguiendo el patrón de la tabla, ¿cuál es el ion más probable que forma el Selenio (Se)?', opciones: ['Se²⁻, porque también posee 6 electrones de valencia (s² p⁴) y necesita ganar 2 para completar el octeto.', 'Se⁴⁺, porque está en el periodo 4.', 'Se⁻, porque solo requiere 1 electrón.', 'Se no forma iones porque tiene orbitales d.'], correcta: 'A', explicacion: 'Todos los elementos de este grupo terminan en ns² np⁴ (6 e⁻ de valencia) y tienden a ganar 2 electrones formando aniones 2−.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'Se tienen dos muestras de agua: agua común (H₂O con ¹H) y agua pesada (D₂O con ²H, deuterio).', visualHtml: `<table><thead><tr><th>Isótopo</th><th>Protones</th><th>Neutrones</th><th>A</th></tr></thead><tbody><tr><td>Protio (¹H)</td><td>1</td><td>0</td><td>1</td></tr><tr><td>Deuterio (²H)</td><td>1</td><td>1</td><td>2</td></tr></tbody></table>`, enunciado: '¿Por qué el agua pesada (D₂O) tiene mayor densidad (1,11 g/mL) que el agua común (1,00 g/mL) a la misma temperatura?', opciones: [
            'Porque cada átomo de deuterio posee un neutrón adicional, aumentando la masa molecular sin alterar el volumen de forma proporcional.',
            'Porque el deuterio tiene 2 protones en su núcleo convirtiéndose en Helio.',
            'Porque el agua pesada contiene átomos de oxígeno con menos electrones.',
            'Porque el deuterio no forma enlaces covalentes con el oxígeno.'
        ], correcta: 'A', explicacion: 'El neutrón extra duplica la masa del hidrógeno (masa molar D₂O = 20 g/mol vs H₂O = 18 g/mol), elevando la densidad.' },

        { nivel: 7, competencia: 'uso', contexto: 'Un anión Y³⁻ posee 18 electrones y 16 neutrones.', enunciado: '¿Cuál es el número atómico Z, el número másico A y el nombre de la especie neutra Y?', opciones: ['Z = 15, A = 31 (Fósforo-31).', 'Z = 18, A = 34 (Argón-34).', 'Z = 21, A = 37 (Escandio-37).', 'Z = 15, A = 34 (Fósforo-34).'], correcta: 'A', explicacion: 'Ganó 3 e⁻ para tener 18 → Z = 18 − 3 = 15 (Fósforo). A = 15 + 16 = 31.' },
        { nivel: 7, competencia: 'uso', contexto: 'La tabla muestra el número de partículas de una especie desconocida Q:', visualHtml: `<table><thead><tr><th>Protones</th><th>Neutrones</th><th>Electrones</th></tr></thead><tbody><tr><td>20</td><td>20</td><td>18</td></tr></tbody></table>`, enunciado: '¿Qué afirmación es verdadera respecto a la especie Q?', opciones: [
            'Es un catión divalente (Ca²⁺) con número másico A = 40.',
            'Es un anión divalente con número másico A = 38.',
            'Es un átomo neutro de Argón (Z = 18).',
            'Es un isótopo neutro del Calcio con A = 38.'
        ], correcta: 'A', explicacion: 'Z = 20 (Calcio), A = 20 + 20 = 40, carga = 20 − 18 = +2 → Ca²⁺.' },

        { nivel: 8, competencia: 'explicacion', contexto: 'Aunque el modelo de Bohr funcionó con precisión para el átomo de hidrógeno (1 electrón), falló al predecir los espectros de átomos con muchos electrones y fue reemplazado por el modelo mecánico-cuántico.', enunciado: '¿Cuál es la diferencia conceptual central entre una órbita de Bohr y un orbital cuántico?', opciones: [
            'La órbita de Bohr es una trayectoria circular exacta, mientras el orbital cuántico es una región tridimensional donde existe alta probabilidad de encontrar al electrón.',
            'El orbital cuántico elimina la existencia del núcleo atómico.',
            'La órbita de Bohr solo contiene protones y el orbital cuántico solo neutrones.',
            'No existe diferencia; ambos términos describen circunferencias planas rígidas.'
        ], correcta: 'A', explicacion: 'Por el principio de incertidumbre de Heisenberg no es posible conocer posición y velocidad exactas; el modelo cuántico usa densidades de probabilidad (orbitales).' },
        { nivel: 8, competencia: 'explicacion', contexto: 'El sodio neutro (Na) tiene radio atómico mayor que el catión Na⁺.', enunciado: '¿Por qué el catión Na⁺ es significativamente más pequeño que el átomo neutro de Na?', opciones: [
            'Porque al perder su único electrón del nivel 3 desaparece la capa externa completa y los 11 protones atraen con más fuerza a los 10 electrones restantes.',
            'Porque el núcleo pierde protones al formarse el catión.',
            'Porque el ion Na⁺ gana una capa adicional que lo comprime.',
            'Porque los neutrones reducen su tamaño al perder carga.'
        ], correcta: 'A', explicacion: 'Na (1s² 2s² 2p⁶ 3s¹) → Na⁺ (1s² 2s² 2p⁶): pierde el nivel 3 completo y aumenta la atracción nuclear efectiva por electrón.' },

        { nivel: 9, competencia: 'indagacion', contexto: 'Un espectrómetro mide dos isótopos de un metal M: M-63 (63,0 uma, 70% de abundancia) y M-65 (65,0 uma, 30% de abundancia).', visualHtml: `<table><thead><tr><th>Isótopo</th><th>Masa (uma)</th><th>Abundancia</th></tr></thead><tbody><tr><td>M-63</td><td>63,0</td><td>70%</td></tr><tr><td>M-65</td><td>65,0</td><td>30%</td></tr></tbody></table>`, enunciado: '¿Cuál es la masa atómica promedio del metal M?', opciones: ['63,6 uma', '64,0 uma', '64,4 uma', '63,2 uma'], correcta: 'A', explicacion: 'Masa promedio = (63 × 0,70) + (65 × 0,30) = 44,1 + 19,5 = 63,6 uma (Cobre).' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un investigador registra la energía de ionización sucesiva de un elemento del periodo 2:', visualHtml: `<table><thead><tr><th>Electrón removido</th><th>1º</th><th>2º</th><th>3º</th><th>4º</th></tr></thead><tbody><tr><td><strong>Energía (kJ/mol)</strong></td><td>520</td><td>7.298</td><td>11.815</td><td>—</td></tr></tbody></table>`, enunciado: '¿A qué grupo pertenece este elemento según la evidencia experimental?', opciones: [
            'Grupo 1 (1 electrón de valencia), evidenciado por el enorme salto energético al intentar remover el 2º electrón.',
            'Grupo 2 (2 electrones de valencia).',
            'Grupo 18 (gas noble).',
            'Grupo 17 (halógeno).'
        ], correcta: 'A', explicacion: 'Solo 1 electrón se remueve fácilmente (520 kJ/mol); el 2º exige 7.298 kJ/mol porque pertenece a la capa interna 1s² (Litio).' },

        { nivel: 10, competencia: 'indagacion', contexto: 'En un acelerador de partículas se produce un isótopo artificial que sufre decaimiento alfa (emite una partícula ⁴₂He con 2 protones y 2 neutrones) a partir de ²³⁸₉₂U.', visualHtml: `<table><thead><tr><th>Núcleo inicial</th><th>Partícula emitida</th><th>Núcleo producto X</th></tr></thead><tbody><tr><td>²³⁸₉₂U</td><td>⁴₂He (alfa)</td><td><sup>A</sup><sub>Z</sub>X</td></tr></tbody></table>`, enunciado: 'Aplicando la conservación de protones y nucleones, ¿cuáles son los valores de Z y A del nuevo núcleo producto X?', opciones: [
            'Z = 90 y A = 234 (Torio-234, un elemento diferente al uranio).',
            'Z = 92 y A = 234 (sigue siendo Uranio).',
            'Z = 94 y A = 242 (aumentan protones y masa).',
            'Z = 90 y A = 238 (la masa no cambia).'
        ], correcta: 'A', explicacion: 'Al perder 2 protones y 4 nucleones: Z = 92 − 2 = 90 y A = 238 − 4 = 234.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'Un estudiante afirma que "dos átomos con el mismo número de neutrones siempre pertenecen al mismo elemento químico".', enunciado: '¿Qué pareja de especies refuta directamente la afirmación del estudiante?', opciones: [
            'Carbono-14 (6p⁺, 8n) y Nitrógeno-15 (7p⁺, 8n), pues ambos tienen 8 neutrones pero distinto Z y son elementos diferentes.',
            'Carbono-12 (6p⁺, 6n) y Carbono-14 (6p⁺, 8n).',
            'Oxígeno-16 neutro (8p⁺, 8n, 8e⁻) y O²⁻ (8p⁺, 8n, 10e⁻).',
            'Cloro-35 (17p⁺, 18n) y Cloro-37 (17p⁺, 20n).'
        ], correcta: 'A', explicacion: 'C-14 y N-15 son isótonos (igual número de neutrones = 8), pero al tener distinto Z (6 vs. 7) pertenecen a elementos completamente distintos.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 2, { fase1, fase2, fase3, fase4 });
    }
})();

