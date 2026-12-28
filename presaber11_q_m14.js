/* ==========================================================================
   PRESABER 11 - QUÍMICA • MÓDULO 14:
   GRUPOS FUNCIONALES Y REACCIONES ORGÁNICAS
   - Simulador Cyber-Lab: "OrgánicaScan: Detector Funcional" (Moléculas reales + Reto Cazador)
   - Fases 3 y 4: 10 Práctica + 10 Formal inéditas (Niveles 1-10)
   ========================================================================== */

(function () {
    const fase1 = {
        mapaSubtemas: ['Alcoholes (−OH) y Fenoles', 'Aldehídos (−CHO) vs. Cetonas (−CO−)', 'Ácidos Carboxílicos (−COOH) y Ésteres (−COO−)', 'Aminas (−NH₂) y Amidas (−CONH₂)', 'Reacciones Orgánicas (Oxidación, Esterificación, Polimerización)'],
        teoriaHtml: `
            <h3 class="ps-section-title"><i class="fa-solid fa-dna"></i> 1. Tabla Visual de Grupos Funcionales ICFES</h3>
            <div class="ps-q-visual">
                <table>
                    <thead><tr><th>Grupo Funcional</th><th>Estructura Clave</th><th>Sufijo</th><th>Ejemplo Cotidiano</th></tr></thead>
                    <tbody>
                        <tr><td><strong style="color:#38bdf8;">Alcohol</strong></td><td>R−OH</td><td>−ol</td><td>Etanol (CH₃CH₂OH)</td></tr>
                        <tr><td><strong style="color:#00f2fe;">Aldehído</strong></td><td>R−CHO (C=O en extremo)</td><td>−al</td><td>Formol / Metanal (HCHO)</td></tr>
                        <tr><td><strong style="color:#a855f7;">Cetona</strong></td><td>R−CO−R' (C=O intermedio)</td><td>−ona</td><td>Acetona (CH₃COCH₃)</td></tr>
                        <tr><td><strong style="color:#ff3b6b;">Ácido Carboxílico</strong></td><td>R−COOH</td><td>ácido −oico</td><td>Vinagre / Ác. acético (CH₃COOH)</td></tr>
                        <tr><td><strong style="color:#f59e0b;">Éster</strong></td><td>R−COO−R'</td><td>−ato de −ilo</td><td>Aromas frutales, Biodiésel</td></tr>
                        <tr><td><strong style="color:#2ecc71;">Amina</strong></td><td>R−NH₂ (sin C=O)</td><td>−amina</td><td>Adrenalina, Aminoácidos</td></tr>
                        <tr><td><strong style="color:#eab308;">Amida</strong></td><td>R−CONH₂ (C=O unido a N)</td><td>−amida</td><td>Enlaces peptídicos (proteínas), Urea</td></tr>
                    </tbody>
                </table>
            </div>
            <div class="ps-concept-grid">
                <div class="ps-concept-card" style="border-top-color:#38bdf8;">
                    <h4><i class="fa-solid fa-arrow-right" style="color:#38bdf8;"></i> Oxidación de Alcoholes</h4>
                    <p><strong>Alcohol primario</strong> → Aldehído → Ácido carboxílico (ej. etanol del vino se oxida a ácido acético formando vinagre).<br><strong>Alcohol secundario</strong> → Cetona.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#f59e0b;">
                    <h4><i class="fa-solid fa-flask" style="color:#f59e0b;"></i> Esterificación</h4>
                    <p><strong>Ácido Carboxílico + Alcohol ⇌ Éster + H₂O</strong>. Es la reacción base para aromas artificiales y síntesis de aspirina.</p>
                </div>
                <div class="ps-concept-card" style="border-top-color:#2ecc71;">
                    <h4><i class="fa-solid fa-link" style="color:#2ecc71;"></i> Polimerización</h4>
                    <p>Unión repetitiva de miles de <strong>monómeros</strong> pequeños (ej. eteno → polietileno; aminoácidos → proteínas).</p>
                </div>
            </div>
        `,
        ejemplos: [
            { titulo: 'Distinguir Aldehído vs. Cetona en un segundo', contenidoHtml: `<p>Mira el grupo carbonilo (<strong>C=O</strong>): si está en un <strong>extremo</strong> unido a un H (−CHO) es <strong>Aldehído</strong>; si está en medio entre dos carbonos (C−CO−C) es <strong>Cetona</strong>.</p>` },
            { titulo: 'Distinguir Amina vs. Amida en fármacos (ej. Acetaminofén)', contenidoHtml: `<p>Si el nitrógeno está unido directamente a un grupo <strong>C=O</strong> (−C(=O)−NH−), es una <strong>Amida</strong>. Si solo está unido a carbonos sin C=O, es una <strong>Amina</strong>.</p>` },
            { titulo: 'Predecir solubilidad en agua según grupos funcionales', contenidoHtml: `<p>La glucosa tiene cinco grupos <strong>−OH</strong> (puentes de hidrógeno) → altísima solubilidad en agua. Un alcano puro como hexano no tiene grupos polares → insoluble en agua.</p>` }
        ],
        preguntasModelo: [
            {
                nivel: 3, competencia: 'uso',
                contexto: 'El ácido acetilsalicílico (Aspirina) posee un anillo bencénico unido a un grupo −COOH y a un grupo −COO−CH₃.',
                enunciado: '¿Qué dos grupos funcionales oxigenados están presentes en la aspirina?',
                opciones: ['Ácido carboxílico (−COOH) y éster (−COO−).', 'Alcohol y amina.', 'Aldehído y cetona.', 'Amida y alquino.'],
                correcta: 'A', explicacion: '−COOH identifica ácido carboxílico y −COO−R identifica éster.',
                distractores: { B: 'No tiene −OH libre ni nitrógeno.', C: 'No tiene −CHO ni C=O entre carbonos.', D: 'No contiene nitrógeno.' }
            },
            {
                nivel: 6, competencia: 'explicacion',
                contexto: 'Si una botella de vino (etanol, CH₃CH₂OH) se deja destapada varios días expuesta al oxígeno del aire, adquiere sabor agrio a vinagre (CH₃COOH).',
                enunciado: '¿Qué reacción orgánica ocurrió en la botella?',
                opciones: ['Oxidación del alcohol primario (etanol) hasta ácido carboxílico (ácido acético).', 'Esterificación del agua.', 'Polimerización del etanol.', 'Reducción del vinagre a metano.'],
                correcta: 'A', explicacion: 'CH₃CH₂OH + O₂ → CH₃COOH + H₂O (oxidación de alcohol primario).',
                distractores: { B: 'No se forma un éster.', C: 'No forma un polímero.', D: 'Es oxidación, no reducción.' }
            },
            {
                nivel: 8, competencia: 'indagacion',
                contexto: 'Un químico hace reaccionar Ácido Butanoico (olor desagradable) con Etanol (alcohol) en presencia de calor y catalizador ácido, obteniendo un líquido con agradable olor a piña y agua.',
                enunciado: '¿Qué tipo de compuesto orgánico produce el aroma a piña?',
                opciones: ['Un éster (butanoato de etilo), producto de la esterificación.', 'Una cetona.', 'Una amina primaria.', 'Un alcano gaseoso.'],
                correcta: 'A', explicacion: 'Ácido carboxílico + Alcohol → Éster + H₂O.' ,
                distractores: { B: 'Las cetonas provienen de oxidar alcoholes secundarios.', C: 'No hay nitrógeno.', D: 'El producto es oxigenado y líquido.' }
            }
        ]
    };

    const MOLECULAS_SCAN = [
        { nom: 'Aspirina (Ác. Acetilsalicílico)', form: 'C₉H₈O₄', grupos: ['Ácido Carboxílico (−COOH)', 'Éster (−COO−)', 'Anillo Aromático'], solAgua: 'Moderada (en agua tibia/básica)', ox: 'No se oxida fácilmente', uso: 'Analgésico y antiinflamatorio.' },
        { nom: 'Etanol', form: 'C₂H₅OH', grupos: ['Alcohol Primario (−OH)'], solAgua: 'Totalmente soluble (puentes de H)', ox: 'Se oxida → Etanal → Ácido acético', uso: 'Antiséptico, solvente y biocombustible.' },
        { nom: 'Glucosa', form: 'C₆H₁₂O₆', grupos: ['Aldehído (−CHO)', '5× Alcohol (−OH)'], solAgua: 'Muy alta (múltiples −OH)', ox: 'Se oxida fácilmente (azúcar reductor)', uso: 'Fuente principal de energía celular.' },
        { nom: 'Ibuprofeno', form: 'C₁₃H₁₈O₂', grupos: ['Ácido Carboxílico (−COOH)', 'Anillo Aromático'], solAgua: 'Baja en agua (gran cadena apolar), alta en alcohol', ox: 'Estable frente a oxidantes suaves', uso: 'Antiinflamatorio no esteroideo.' },
        { nom: 'Cafeína', form: 'C₈H₁₀N₄O₂', grupos: ['Amida cíclica', 'Amina terciaria'], solAgua: 'Soluble en agua caliente', ox: 'Estable', uso: 'Estimulante del sistema nervioso.' },
        { nom: 'Biodiésel (Éster metílico)', form: 'R−COO−CH₃', grupos: ['Éster (−COO−)', 'Cadena hidrocarbonada larga'], solAgua: 'Insoluble en agua (predomina cadena apolar)', ox: 'Combustión → CO₂ + H₂O', uso: 'Biocombustible renovable.' }
    ];

    const fase2 = {
        titulo: 'OrgánicaScan: Detector Funcional de Moléculas Reales',
        descripcion: 'Escanea moléculas farmacéuticas y biológicas para detectar sus grupos funcionales, polaridad, solubilidad y reactividad.',
        render: function (stage) {
            stage.innerHTML = `
                <div style="display:grid; grid-template-columns: 300px 1fr; gap:18px; align-items:start;">
                    <div style="background:rgba(11,15,25,0.85); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                        <label style="font-size:0.82rem; color:#94a3b8; font-weight:700;">Selecciona una molécula real:</label>
                        <select id="os-sel" style="width:100%; padding:9px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(0,242,254,0.35);">
                            ${MOLECULAS_SCAN.map((m, i) => `<option value="${i}">${m.nom}</option>`).join('')}
                        </select>
                        <div style="display:flex; gap:8px;">
                            <button id="os-water" class="ps-btn-print" style="flex:1; justify-content:center; font-size:0.78rem;"><i class="fa-solid fa-droplet" style="color:#38bdf8;"></i> Probar en H₂O</button>
                            <button id="os-ox" class="ps-btn-print" style="flex:1; justify-content:center; font-size:0.78rem;"><i class="fa-solid fa-fire" style="color:#ff3b6b;"></i> Probar Oxidante</button>
                        </div>
                        <div id="os-test-out" class="ps-feedback-box show ok" style="margin:0; font-size:0.82rem;">Selecciona una prueba reactiva arriba.</div>
                    </div>
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(168,85,247,0.3); border-radius:14px; padding:20px; display:flex; flex-direction:column; gap:12px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h3 id="os-title" style="color:#fff; font-size:1.3rem;"></h3>
                            <span id="os-form" style="font-family:'Fira Code',monospace; background:rgba(0,242,254,0.12); color:#00f2fe; border:1px solid #00f2fe; padding:4px 12px; border-radius:8px; font-weight:700;"></span>
                        </div>
                        <p id="os-uso" style="color:#94a3b8; font-size:0.88rem;"></p>
                        <div style="font-size:0.82rem; color:#f59e0b; font-weight:700;"><i class="fa-solid fa-magnifying-glass"></i> GRUPOS FUNCIONALES DETECTADOS:</div>
                        <div id="os-tags" style="display:flex; flex-wrap:wrap; gap:10px;"></div>
                    </div>
                </div>
            `;

            const sel = document.getElementById('os-sel');
            function update() {
                const m = MOLECULAS_SCAN[Number(sel.value)];
                document.getElementById('os-title').textContent = m.nom;
                document.getElementById('os-form').textContent = m.form;
                document.getElementById('os-uso').textContent = m.uso;
                document.getElementById('os-tags').innerHTML = m.grupos.map(g =>
                    `<span style="padding:8px 14px; border-radius:10px; background:rgba(168,85,247,0.18); border:1px solid #a855f7; color:#f3e8ff; font-weight:700; font-size:0.88rem;">${g}</span>`
                ).join('');
                document.getElementById('os-test-out').innerHTML = 'Listo para prueba en agua u oxidante.';
            }
            sel.onchange = update;
            document.getElementById('os-water').onclick = () => {
                const m = MOLECULAS_SCAN[Number(sel.value)];
                document.getElementById('os-test-out').innerHTML = `<strong>Solubilidad en agua:</strong> ${m.solAgua}`;
            };
            document.getElementById('os-ox').onclick = () => {
                const m = MOLECULAS_SCAN[Number(sel.value)];
                document.getElementById('os-test-out').innerHTML = `<strong>Reacción con oxidante:</strong> ${m.ox}`;
            };
            update();
            return { setMode: () => {} };
        }
    };

    const fase3 = [
        { nivel: 1, competencia: 'uso', contexto: 'El compuesto CH₃−CH₂−OH es el componente principal del alcohol antiséptico.', enunciado: '¿Qué grupo funcional lo caracteriza?', opciones: ['Alcohol (−OH).', 'Cetona.', 'Amina.', 'Éster.'], correcta: 'A', explicacion: 'El grupo hidroxilo −OH unido a cadena alifática identifica a un alcohol.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'La acetona (CH₃−CO−CH₃) se usa como quitaesmalte.', enunciado: '¿Por qué la acetona es una cetona y NO un aldehído?', opciones: ['Porque el grupo carbonilo (C=O) está unido a dos carbonos internos y no en un extremo.', 'Porque no tiene átomos de oxígeno.', 'Porque contiene nitrógeno.', 'Porque tiene enlace triple.'], correcta: 'A', explicacion: 'Cetona = R−CO−R\'; Aldehído = R−CHO.' },
        { nivel: 3, competencia: 'uso', contexto: 'Los aminoácidos que forman las proteínas contienen simultáneamente un grupo −NH₂ y un grupo −COOH.', enunciado: '¿Qué dos funciones orgánicas poseen todos los aminoácidos?', opciones: ['Amina y ácido carboxílico.', 'Alcohol y éster.', 'Aldehído y cetona.', 'Alquino y éter.'], correcta: 'A', explicacion: '−NH₂ = amina; −COOH = ácido carboxílico.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Al oxidar un alcohol secundario (2-propanol, CH₃−CH(OH)−CH₃) con permanganato de potasio:', enunciado: '¿Qué grupo funcional se obtiene como producto?', opciones: ['Una cetona (propanona / acetona).', 'Un aldehído.', 'Un alcano.', 'Una amina.'], correcta: 'A', explicacion: 'Alcohol secundario + [O] → Cetona.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'El etanol (C₂H₅OH, Te = 78 °C) y el dimetil éter (CH₃−O−CH₃, Te = −24 °C) son isómeros de función (ambos C₂H₆O).', enunciado: '¿Por qué el etanol tiene un punto de ebullición 102 °C más alto que el éter?', opciones: ['Porque el etanol posee grupo −OH capaz de formar fuertes puentes de hidrógeno entre sus moléculas, mientras el éter no.', 'Porque el etanol tiene mayor masa molar.', 'Porque el éter es iónico.', 'Porque el etanol tiene más carbonos.'], correcta: 'A', explicacion: 'El enlace O−H permite puentes de hidrógeno intermoleculares.' },
        { nivel: 6, competencia: 'indagacion', contexto: 'En una reacción: CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O.', enunciado: '¿Cómo se denomina esta reacción y qué función orgánica es CH₃COOCH₃?', opciones: ['Esterificación; forma un éster (etanoato de metilo).', 'Combustión; forma CO₂.', 'Saponificación; forma un alcohol.', 'Polimerización; forma plástico.'], correcta: 'A', explicacion: 'Ácido + Alcohol → Éster + Agua.' },
        { nivel: 7, competencia: 'uso', contexto: 'Cuando se unen dos aminoácidos en una proteína se libera H₂O y se forma el enlace peptídico −CO−NH−.', enunciado: '¿A qué grupo funcional orgánico corresponde el enlace peptídico?', opciones: ['Amida.', 'Éster.', 'Amina primaria.', 'Aldehído.'], correcta: 'A', explicacion: 'Carbonilo (C=O) unido directamente a N (−CO−NH−) es una amida.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'El metanol (1 C) y el etanol (2 C) son totalmente solubles en agua, pero el 1-octanol (8 C, CH₃(CH₂)₇OH) es casi insoluble en agua.', enunciado: '¿Por qué disminuye la solubilidad en agua al alargar la cadena carbonada del alcohol?', opciones: ['Porque predomina la larga cola hidrocarbonada apolar (hidrofóbica) sobre el pequeño grupo −OH polar.', 'Porque el 1-octanol pierde el grupo −OH.', 'Porque se vuelve gaseoso.', 'Porque reacciona explotando con el agua.'], correcta: 'A', explicacion: 'A mayor cadena apolar, menor afinidad por el agua polar.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'El reactivo de Tollens forma un "espejo de plata" únicamente con aldehídos (que se oxidan a ácidos), pero NO reacciona con cetonas.', enunciado: 'Si un frasco desconocido da espejo de plata positivo con Tollens, ¿qué compuesto puede ser?', opciones: ['Propanal (CH₃CH₂CHO).', 'Propanona (CH₃COCH₃).', 'Propano (C₃H₈).', 'Dimetil éter.'], correcta: 'A', explicacion: 'Propanal es el único aldehído de las opciones.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'La saponificación (fabricación de jabón) hace reaccionar un triglicérido (triéster de grasa vegetal) con NaOH caliente.', enunciado: '¿Qué dos productos se obtienen al saponificar una grasa?', opciones: ['Glicerina (alcohol) y sales sódicas de ácidos grasos (jabón).', 'Gasolina y agua pura.', 'Metano y oxígeno.', 'Ácido sulfúrico y plástico.'], correcta: 'A', explicacion: 'Éster (grasa) + Base fuerte (NaOH) → Jabón (sal orgánica) + Glicerol.' }
    ];

    const fase4 = [
        { nivel: 1, competencia: 'uso', contexto: 'El vinagre contiene ácido acético (CH₃−COOH).', enunciado: '¿Qué grupo funcional identifica a los ácidos carboxílicos?', opciones: ['−COOH (carboxilo).', '−OH.', '−NH₂.', '−CHO.'], correcta: 'A', explicacion: 'El grupo carboxilo −COOH.' },
        { nivel: 2, competencia: 'explicacion', contexto: 'Los polímeros plásticos como el polietileno se obtienen uniendo miles de moléculas de eteno (CH₂=CH₂).', enunciado: '¿Cómo se llama la unidad pequeña que se repite para formar un polímero?', opciones: ['Monómero.', 'Isótopo.', 'Catión.', 'Catalizador.'], correcta: 'A', explicacion: 'Muchos monómeros unidos forman un polímero.' },
        { nivel: 3, competencia: 'uso', contexto: 'La fórmula CH₃−CO−NH₂ corresponde a la etanamida.', enunciado: '¿Qué grupo funcional presenta?', opciones: ['Amida.', 'Amina.', 'Éster.', 'Cetona.'], correcta: 'A', explicacion: '−CO−NH₂ es el grupo funcional amida.' },
        { nivel: 4, competencia: 'indagacion', contexto: 'Al comparar 1-butanol (CH₃CH₂CH₂CH₂OH) y butanal (CH₃CH₂CH₂CHO):', enunciado: '¿Qué reacción transforma el 1-butanol en butanal?', opciones: ['Oxidación suave de alcohol primario.', 'Combustión completa.', 'Neutralización.', 'Decantación.'], correcta: 'A', explicacion: 'Alcohol primario → Aldehído mediante oxidación controlada.' },
        { nivel: 5, competencia: 'explicacion', contexto: 'La molécula de jabón tiene una cabeza iónica polar (−COO⁻ Na⁺) y una larga cola apolar de 16 carbonos.', enunciado: '¿Por qué el jabón logra remover grasa usando agua?', opciones: ['Porque la cola apolar atrapa la grasa formando micelas mientras la cabeza polar interactúa con el agua arrastrándola.', 'Porque el jabón convierte la grasa en sal de cocina.', 'Porque es 100% apolar.', 'Porque hierve el agua fría.'], correcta: 'A', explicacion: 'Carácter anfipático (cabeza hidrofílica + cola hidrofóbica).' },
        { nivel: 6, competencia: 'indagacion', contexto: 'En una etiqueta química aparece la estructura CH₃−CH₂−COO−CH₃.', enunciado: '¿A qué grupo funcional pertenece?', opciones: ['Éster.', 'Ácido carboxílico.', 'Éter.', 'Cetona.'], correcta: 'A', explicacion: 'R−COO−R\' es un éster.' },
        { nivel: 7, competencia: 'uso', contexto: 'La putrescina (NH₂−(CH₂)₄−NH₂) es responsable del olor de materia orgánica en descomposición.', enunciado: '¿Qué grupo funcional contiene en ambos extremos?', opciones: ['Amina (−NH₂).', 'Amida.', 'Alcohol.', 'Aldehído.'], correcta: 'A', explicacion: '−NH₂ sin carbonilo es una amina.' },
        { nivel: 8, competencia: 'explicacion', contexto: 'El paracetamol (acetaminofén) contiene un grupo −OH unido a un anillo bencénico (fenol) y un grupo amida (−NH−CO−CH₃).', enunciado: '¿Qué átomos distintos a C e H están presentes en el paracetamol?', opciones: ['Oxígeno (O) y Nitrógeno (N).', 'Azufre y Cloro.', 'Fósforo y Sodio.', 'Hierro y Magnesio.'], correcta: 'A', explicacion: 'Fenol aporta O; amida aporta O y N.' },
        { nivel: 9, competencia: 'indagacion', contexto: 'Un estudiante mide el pH de tres soluciones acuosas 0,1 M: Etanol (pH 7), Ácido Acético (pH 2,9) y Metilamina (pH 11,8).', enunciado: '¿Qué relación funcional explica estos pH?', opciones: ['El ácido carboxílico cede H⁺ (ácido), la amina acepta H⁺ (básica) y el alcohol es prácticamente neutro en agua.', 'El alcohol es el ácido más fuerte.', 'La amina es un ácido fuerte.', 'Todos tienen pH 7.'], correcta: 'A', explicacion: '−COOH es ácido débil, −NH₂ es base débil, −OH alifático es neutro.' },
        { nivel: 10, competencia: 'indagacion', contexto: 'El biodiésel se produce por transesterificación de aceites vegetales (triglicéridos) con metanol, generando ésteres metílicos y glicerina.', enunciado: '¿Por qué el biodiésel se considera más sostenible que el diésel fósil respecto al ciclo del carbono?', opciones: ['Porque el CO₂ emitido al quemarlo fue previamente capturado de la atmósfera por las plantas oleaginosas durante la fotosíntesis.', 'Porque al quemarlo no emite CO₂.', 'Porque no es un compuesto orgánico.', 'Porque libera oxígeno al quemarse.'], correcta: 'A', explicacion: 'Balance neto de carbono más cerrado (biogénico) frente al carbono fósil subterráneo.' }
    ];

    if (window.PreSaber11Engine) {
        window.PreSaber11Engine.registrarModulo('quimica', 14, { fase1, fase2, fase3, fase4 });
    }
})();

