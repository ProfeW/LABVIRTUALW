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

    // =========================================================================
    // FASE 2: ORGÁNICASCA PRO — ARQUITECTO DE GRUPOS FUNCIONALES (1 A 15 C)
    // Soporta: Alcoholes, Aldehídos, Cetonas, Ácidos Carboxílicos, Ésteres,
    // Haluros de Acilo, Éteres, Aminas, Amidas y Nitrilos + Radicales + IUPAC
    // =========================================================================
    const RAICES_15 = ['', 'met', 'et', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec', 'undec', 'dodec', 'tridec', 'tetradec', 'pentadec'];
    const MULT_PREF = ['', '', 'di', 'tri', 'tetra', 'penta'];
    const RADS_F = {
        butil:  { c: 4, color: '#f472b6', html: 'CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>', parts: [['CH', 2], ['CH', 2], ['CH', 2], ['CH', 3]] },
        etil:   { c: 2, color: '#2ecc71', html: 'CH<sub>2</sub>CH<sub>3</sub>', parts: [['CH', 2], ['CH', 3]] },
        metil:  { c: 1, color: '#00f2fe', html: 'CH<sub>3</sub>', parts: [['CH', 3]] },
        propil: { c: 3, color: '#f59e0b', html: 'CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>', parts: [['CH', 2], ['CH', 2], ['CH', 3]] }
    };
    const ORDEN_RAD = ['butil', 'etil', 'metil', 'propil'];

    const FAMILIAS_INFO = {
        alcohol:  { nombre: 'Alcohol',            grupo: '−OH (Hidroxilo)',     color: '#38bdf8', cat: 'alcohol' },
        aldehido: { nombre: 'Aldehído',           grupo: '−CHO (Carbonilo C1)', color: '#00f2fe', cat: 'aldehido' },
        cetona:   { nombre: 'Cetona',             grupo: '−CO− (Carbonilo)',    color: '#c084fc', cat: 'cetona' },
        acido:    { nombre: 'Ácido Carboxílico',  grupo: '−COOH (Carboxilo)',   color: '#ff3b6b', cat: 'acido' },
        ester:    { nombre: 'Éster',              grupo: '−COO−R\' (Derivado)', color: '#f59e0b', cat: 'derivados' },
        haluro:   { nombre: 'Haluro de Acilo',    grupo: '−COCl (Derivado)',    color: '#84cc16', cat: 'derivados' },
        eter:     { nombre: 'Éter',               grupo: '−O− (Puente Oxígeno)',color: '#fb923c', cat: 'derivados' },
        amina:    { nombre: 'Amina Primaria',     grupo: '−NH₂ (Amino)',        color: '#2ecc71', cat: 'nitrogenados' },
        amida:    { nombre: 'Amida Primaria',     grupo: '−CONH₂ (Amida)',      color: '#eab308', cat: 'nitrogenados' },
        nitrilo:  { nombre: 'Nitrilo',            grupo: '−C≡N (Ciano)',        color: '#a78bfa', cat: 'nitrogenados' }
    };

    const USOS_FUNC = {
        'metanol': 'Solvente industrial, anticongelante y materia prima para producir formaldehído y biodiésel.',
        'etanol': 'Antiséptico médico (70%), solvente, bebidas fermentadas y biocombustible renovable.',
        '2-propanol': 'Alcohol isopropílico: desinfectante de piel y limpiador de circuitos electrónicos.',
        'metanal': 'Formaldehído (formol): conservante de tejidos biológicos y resinas termoestables.',
        'etanal': 'Acetaldehído: intermediario industrial en la producción de ácido acético y perfumes.',
        'propanona': 'Acetona: solvente universal de laboratorio, quitaesmalte y limpieza industrial.',
        'butanona': 'Metiletilcetona (MEK): solvente clave en pinturas, tintas y adhesivos.',
        'acido metanoico': 'Ácido fórmico: presente en el veneno de hormigas; usado en curtido textil y conservación agrícola.',
        'acido etanoico': 'Ácido acético (vinagre al 5%): conservante alimentario y síntesis de plásticos y aspirina.',
        'acido propanoico': 'Conservante antifúngico en panadería y alimentos balanceados.',
        'acido butanoico': 'Responsable del aroma característico de la mantequilla rancia; precursor de aromas frutales.',
        'etanoato de etilo': 'Acetato de etilo: solvente en esmaltes, descafeinado de café y aroma artificial a pera.',
        'butanoato de etilo': 'Éster responsable del aroma natural y artificial a piña.',
        'butanoato de metilo': 'Éster aromático con olor característico a manzana.',
        'pentanoato de etilo': 'Aromatizante frutal en confitería e industria alimentaria.',
        'etoxietano': 'Éter dietílico: solvente clásico de extracciones orgánicas y antiguo anestésico histórico.',
        'metanamina': 'Precursor en la síntesis de fármacos, pesticidas y compuestos nitrogenados.',
        'etanamina': 'Intermediario en manufactura de cauchos, colorantes y herbicidas.',
        'etanamida': 'Acetamida: plastificante y solvente industrial con enlace tipo amida.',
        'etanonitrilo': 'Acetonitrilo: solvente polar aprótico indispensable en cromatografía HPLC y baterías.',
        'cloruro de etanoilo': 'Agente acilante muy reactivo en síntesis de aspirina, ésteres y amidas.'
    };

    function normTxt(s) {
        return String(s || '').toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, ' ').replace(/[–—]/g, '-').trim();
    }

    function obtenerUsoFunc(nombre, fam, totalC) {
        const k = normTxt(nombre);
        if (USOS_FUNC[k]) return USOS_FUNC[k];
        const map = {
            alcohol: totalC <= 4 ? 'Solvente polar miscible en agua, antiséptico y reactivo de esterificación.' : 'Alcohol de cadena larga usado en fragancias, lubricantes y tensoactivos.',
            aldehido: 'Compuesto carbonílico empleado en perfumería, resinas y síntesis orgánica (da positivo con reactivo de Tollens).',
            cetona: 'Solvente orgánico polar aprótico usado en barnices, síntesis farmacéutica y perfumería.',
            acido: totalC <= 5 ? 'Ácido orgánico débil usado en conservantes alimentarios, síntesis de ésteres y reguladores de pH.' : 'Ácido graso de cadena larga empleado en jabones (saponificación), cosméticos y lubricantes.',
            ester: 'Aromatizante frutal/floral en alimentos, perfumes, solventes suaves y biocombustibles (biodiésel).',
            haluro: 'Derivado de ácido altamente reactivo usado en laboratorios para sintetizar ésteres y amidas rápidamente.',
            eter: 'Solvente orgánico poco reactivo ideal para extracciones líquido-líquido y reacciones organometálicas.',
            amina: 'Base orgánica débil (carácter alcalino) usada en síntesis de medicamentos, colorantes y polímeros.',
            amida: 'Compuesto polar de alto punto de ebullición relacionado con enlaces peptídicos en proteínas y nailon.',
            nitrilo: 'Intermediario clave en síntesis de polímeros (caucho nitrilo, fibras acrílicas) y fármacos.'
        };
        return map[fam] || 'Compuesto orgánico funcional de interés industrial y de laboratorio.';
    }

    function validarFuncional(m) {
        // m: { fam, n, posFG, nR2, radicals: [{pos, type}] }
        const errores = [];
        const hPorC = [];
        const f = m.fam;

        for (let i = 1; i <= m.n; i++) {
            let usados = (i > 1 ? 1 : 0) + (i < m.n ? 1 : 0);
            const nRad = (m.radicals || []).filter(r => r.pos === i).length;
            usados += nRad;

            if (f === 'alcohol' && m.posFG === i) usados += 1;
            else if (f === 'amina' && m.posFG === i) usados += 1;
            else if (f === 'cetona' && m.posFG === i) usados += 2;
            else if ((f === 'aldehido') && i === 1) usados += 2; // =O (el -H queda en hPorC)
            else if ((f === 'acido' || f === 'amida' || f === 'haluro' || f === 'ester') && i === 1) usados += 3; // =O y -OH/-NH2/-Cl/-OR'
            else if (f === 'nitrilo' && i === 1) usados += 3; // ≡N
            else if (f === 'eter' && i === 1) usados += 1; // -O-R'

            if (usados > 4) errores.push(`C${i} excede tetravalencia (${usados} enlaces)`);
            hPorC.push(Math.max(0, 4 - usados));
        }
        return { valido: errores.length === 0, errores, hPorC };
    }

    function analizarCompuestoFuncional(m) {
        const f = m.fam;
        const n = m.n;
        const nR2 = m.nR2 || 1;
        const posFG = (f === 'alcohol' || f === 'cetona' || f === 'amina') ? m.posFG : 1;
        const val = validarFuncional(m);
        const raiz = RAICES_15[n];

        // Prefijo de radicales en orden alfabético
        const partesRad = [];
        ORDEN_RAD.forEach(rt => {
            const poss = (m.radicals || []).filter(r => r.type === rt).map(r => r.pos).sort((a, b) => a - b);
            if (!poss.length) return;
            partesRad.push(`${poss.join(',')}-${MULT_PREF[poss.length]}${rt}`);
        });
        const prefRad = partesRad.join('-');

        let nombre = '';
        if (f === 'alcohol') {
            const suf = n >= 3 ? `${posFG}-${raiz}anol` : `${raiz}anol`;
            nombre = prefRad ? (/^\d/.test(suf) ? `${prefRad}-${suf}` : `${prefRad}${suf}`) : suf;
        } else if (f === 'aldehido') {
            nombre = prefRad ? `${prefRad}${raiz}anal` : `${raiz}anal`;
        } else if (f === 'cetona') {
            const suf = n >= 5 ? `${posFG}-${raiz}anona` : `${raiz}anona`;
            nombre = prefRad ? (/^\d/.test(suf) ? `${prefRad}-${suf}` : `${prefRad}${suf}`) : suf;
        } else if (f === 'acido') {
            nombre = prefRad ? `ácido ${prefRad}${raiz}anoico` : `ácido ${raiz}anoico`;
        } else if (f === 'ester') {
            const base = prefRad ? `${prefRad}${raiz}anoato` : `${raiz}anoato`;
            nombre = `${base} de ${RAICES_15[nR2]}ilo`;
        } else if (f === 'haluro') {
            const base = prefRad ? `${prefRad}${raiz}anoílo` : `${raiz}anoílo`;
            nombre = `cloruro de ${base}`;
        } else if (f === 'eter') {
            const menor = Math.min(n, nR2), mayor = Math.max(n, nR2);
            nombre = prefRad ? `${prefRad}-${RAICES_15[nR2]}oxi${raiz}ano` : `${RAICES_15[menor]}oxi${RAICES_15[mayor]}ano`;
        } else if (f === 'amina') {
            const suf = n >= 3 ? `${posFG}-${raiz}anamina` : `${raiz}anamina`;
            nombre = prefRad ? (/^\d/.test(suf) ? `${prefRad}-${suf}` : `${prefRad}${suf}`) : suf;
        } else if (f === 'amida') {
            nombre = prefRad ? `${prefRad}${raiz}anamida` : `${raiz}anamida`;
        } else if (f === 'nitrilo') {
            nombre = prefRad ? `${prefRad}${raiz}anonitrilo` : `${raiz}anonitrilo`;
        }

        // Conteo exacto de átomos (C, H, O, N, Cl)
        let cTot = n, hTot = val.hPorC.reduce((a, b) => a + b, 0), oTot = 0, nTot = 0, clTot = 0;
        (m.radicals || []).forEach(r => { cTot += RADS_F[r.type].c; hTot += (2 * RADS_F[r.type].c + 1); });

        if (f === 'alcohol') { oTot = 1; hTot += 1; }
        else if (f === 'aldehido' || f === 'cetona') { oTot = 1; }
        else if (f === 'acido') { oTot = 2; hTot += 1; }
        else if (f === 'ester') { oTot = 2; cTot += nR2; hTot += (2 * nR2 + 1); }
        else if (f === 'haluro') { oTot = 1; clTot = 1; }
        else if (f === 'eter') { oTot = 1; cTot += nR2; hTot += (2 * nR2 + 1); }
        else if (f === 'amina') { nTot = 1; hTot += 2; }
        else if (f === 'amida') { oTot = 1; nTot = 1; hTot += 2; }
        else if (f === 'nitrilo') { nTot = 1; }

        let formulaHtml = `C<sub>${cTot}</sub>H<sub>${hTot}</sub>`;
        if (nTot) formulaHtml += nTot > 1 ? `N<sub>${nTot}</sub>` : 'N';
        if (oTot) formulaHtml += oTot > 1 ? `O<sub>${oTot}</sub>` : 'O';
        if (clTot) formulaHtml += 'Cl';

        const mm = (cTot * 12.011 + hTot * 1.008 + oTot * 15.999 + nTot * 14.007 + clTot * 35.45).toFixed(1);

        // Fórmula semidesarrollada con subíndices HTML reales
        const segs = [];
        for (let i = n; i >= 1; i--) {
            // Orden de lectura natural: C_n ... C_1 (para que -COOH, -CHO, -CONH2, -CN queden a la derecha como en libros!)
            const h = val.hPorC[i - 1];
            let txt = h === 0 ? 'C' : (h === 1 ? 'CH' : `CH<sub>${h}</sub>`);
            const radsAqui = (m.radicals || []).filter(r => r.pos === i);
            const rStr = radsAqui.map(r => `(<span style="color:${RADS_F[r.type].color};">${RADS_F[r.type].html}</span>)`).join('');

            if (i === 1) {
                if (f === 'aldehido') txt = `<span style="color:#00f2fe; font-weight:800;">CHO</span>`;
                else if (f === 'acido') txt = `<span style="color:#ff3b6b; font-weight:800;">COOH</span>`;
                else if (f === 'amida') txt = `<span style="color:#eab308; font-weight:800;">CONH<sub>2</sub></span>`;
                else if (f === 'haluro') txt = `<span style="color:#84cc16; font-weight:800;">COCl</span>`;
                else if (f === 'nitrilo') txt = `<span style="color:#a78bfa; font-weight:800;">C≡N</span>`;
                else if (f === 'ester') {
                    const r2Html = nR2 === 1 ? 'CH<sub>3</sub>' : (nR2 === 2 ? 'CH<sub>2</sub>CH<sub>3</sub>' : `C<sub>${nR2}</sub>H<sub>${2 * nR2 + 1}</sub>`);
                    txt = `<span style="color:#f59e0b; font-weight:800;">COO−${r2Html}</span>`;
                } else if (f === 'eter') {
                    const r2Html = nR2 === 1 ? 'CH<sub>3</sub>' : (nR2 === 2 ? 'CH<sub>2</sub>CH<sub>3</sub>' : `C<sub>${nR2}</sub>H<sub>${2 * nR2 + 1}</sub>`);
                    txt = `${txt}−<span style="color:#fb923c; font-weight:800;">O−${r2Html}</span>`;
                }
            }
            if (f === 'alcohol' && i === posFG) txt += `(<span style="color:#38bdf8; font-weight:800;">OH</span>)`;
            if (f === 'amina' && i === posFG) txt += `(<span style="color:#2ecc71; font-weight:800;">NH<sub>2</sub></span>)`;
            if (f === 'cetona' && i === posFG) txt = `<span style="color:#c084fc; font-weight:800;">CO</span>`;

            segs.push(`${txt}${rStr}`);
        }

        // Propiedades reactivas rápidas
        const pruebas = {
            agua: cTot <= 4 && f !== 'haluro' ? 'Muy soluble en agua (forma puentes de hidrógeno / alta polaridad).' : (f === 'haluro' ? 'Reacciona vigorosamente con agua (hidrólisis formando ácido carboxílico + HCl).' : 'Solubilidad moderada/baja en agua por cadena carbonada larga; soluble en solventes orgánicos.'),
            ph: f === 'acido' ? 'Ácido débil (pH ~2,5–4,5 en agua).' : (f === 'amina' ? 'Base orgánica débil (pH ~10–11,5 en agua).' : 'Neutro en agua (pH ≈ 7).'),
            ox: f === 'alcohol' ? (posFG === 1 ? 'Alcohol primario → se oxida a Aldehído y luego a Ácido Carboxílico.' : 'Alcohol secundario/terciario → los secundarios se oxidan a Cetona.') : (f === 'aldehido' ? 'Positivo con reactivo de Tollens (forma espejo de plata → Ácido Carboxílico).' : 'Resistente a oxidación suave.')
        };

        return {
            mol: { ...m, posFG },
            nombre,
            famInfo: FAMILIAS_INFO[f],
            formulaHtml,
            semidesarrolladaHtml: segs.join('−'),
            masaMolar: mm,
            cTot,
            uso: obtenerUsoFunc(nombre, f, cTot),
            pruebas,
            validacion: val
        };
    }

    // =========================================================================
    // PARSER IUPAC FUNCIONAL (TEXTO -> MOLÉCULA DIBUJADA)
    // =========================================================================
    function parsearIUPACFuncional(texto) {
        let s = normTxt(texto);
        if (!s) return { ok: false, error: 'Escribe un nombre IUPAC funcional (ej: ácido 3-metilbutanoico, 2-pentanona, butanoato de etilo).' };

        // Alias comunes
        const alias = {
            'acetona': 'propanona', 'formol': 'metanal', 'formaldehido': 'metanal',
            'acido acetico': 'acido etanoico', 'acido formico': 'acido metanoico',
            'acetato de etilo': 'etanoato de etilo', 'acetato de metilo': 'etanoato de metilo',
            'alcohol etilico': 'etanol', 'alcohol metilico': 'metanol', 'alcohol isopropilico': '2-propanol',
            'acetonitrilo': 'etanonitrilo', 'acetamida': 'etanamida'
        };
        if (alias[s]) s = alias[s];

        const raicesOrd = [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        function extraerRadicales(pref, nMax) {
            const rads = [];
            const limpio = pref.replace(/-+$/, '').replace(/\s+/g, '');
            if (!limpio) return rads;
            const re = /(?:^|-)([0-9,]+)?-?(di|tri|tetra)?(metil|etil|propil|butil)(?=$|-|[0-9])/g;
            let m;
            while ((m = re.exec(limpio)) !== null) {
                const locs = m[1] ? m[1].split(',').map(Number) : [2];
                for (const p of locs) {
                    if (p >= 1 && p <= nMax) rads.push({ pos: p, type: m[3] });
                }
            }
            return rads;
        }

        // 1. Ésteres: "...anoato de ...ilo"
        let mEst = s.match(/^(.+)anoato de ([a-z]+)ilo$/);
        if (mEst) {
            let n1 = 0, pref = '';
            for (const num of raicesOrd) {
                const r = RAICES_15[num];
                if (mEst[1].endsWith(r)) { n1 = num; pref = mEst[1].slice(0, mEst[1].length - r.length); break; }
            }
            const n2 = raicesOrd.find(num => RAICES_15[num] === mEst[2]) || 0;
            if (n1 && n2) {
                const mol = { fam: 'ester', n: n1, posFG: 1, nR2: n2, radicals: extraerRadicales(pref, n1) };
                const v = validarFuncional(mol);
                return v.valido ? { ok: true, info: analizarCompuestoFuncional(mol) } : { ok: false, error: v.errores.join('; ') };
            }
        }

        // 2. Haluros de acilo: "cloruro de ...anoilo"
        let mHal = s.match(/^cloruro de (.+)anoilo$/);
        if (mHal) {
            let n1 = 0, pref = '';
            for (const num of raicesOrd) {
                const r = RAICES_15[num];
                if (mHal[1].endsWith(r)) { n1 = num; pref = mHal[1].slice(0, mHal[1].length - r.length); break; }
            }
            if (n1) {
                const mol = { fam: 'haluro', n: n1, posFG: 1, radicals: extraerRadicales(pref, n1) };
                const v = validarFuncional(mol);
                return v.valido ? { ok: true, info: analizarCompuestoFuncional(mol) } : { ok: false, error: v.errores.join('; ') };
            }
        }

        // 3. Éteres: "...oxi...ano"
        let mEter = s.match(/^(?:(.+)-)?([a-z]+)oxi([a-z]+)ano$/);
        if (mEter) {
            const n2 = raicesOrd.find(num => RAICES_15[num] === mEter[2]) || 0;
            const n1 = raicesOrd.find(num => RAICES_15[num] === mEter[3]) || 0;
            if (n1 && n2) {
                const mol = { fam: 'eter', n: n1, posFG: 1, nR2: n2, radicals: extraerRadicales(mEter[1] || '', n1) };
                const v = validarFuncional(mol);
                return v.valido ? { ok: true, info: analizarCompuestoFuncional(mol) } : { ok: false, error: v.errores.join('; ') };
            }
        }

        // 4. Ácido carboxílico: "acido ...anoico"
        let mAc = s.match(/^acido (.+)anoico$/);
        if (mAc) {
            const body = mAc[1].replace(/\s+/g, '');
            for (const num of raicesOrd) {
                const r = RAICES_15[num];
                if (body.endsWith(r)) {
                    const pref = body.slice(0, body.length - r.length);
                    const mol = { fam: 'acido', n: num, posFG: 1, radicals: extraerRadicales(pref, num) };
                    const v = validarFuncional(mol);
                    return v.valido ? { ok: true, info: analizarCompuestoFuncional(mol) } : { ok: false, error: v.errores.join('; ') };
                }
            }
        }

        // 5. Resto de sufijos: anol, anal, anona, anamina, anamida, anonitrilo
        const sCompact = s.replace(/\s+/g, '');
        const sufMap = [
            { re: /anonitrilo$/, fam: 'nitrilo' },
            { re: /anamida$/, fam: 'amida' },
            { re: /anamina$/, fam: 'amina' },
            { re: /anona$/, fam: 'cetona' },
            { re: /anol$/, fam: 'alcohol' },
            { re: /anal$/, fam: 'aldehido' }
        ];
        for (const item of sufMap) {
            if (!item.re.test(sCompact)) continue;
            const sinSuf = sCompact.replace(item.re, '');
            for (const num of raicesOrd) {
                const r = RAICES_15[num];
                if (!sinSuf.endsWith(r)) continue;
                let pref = sinSuf.slice(0, sinSuf.length - r.length).replace(/-+$/, '');
                let posFG = item.fam === 'cetona' ? 2 : 1;
                const mLoc = pref.match(/(?:^|-)(\d+)$/);
                if (mLoc) {
                    posFG = Number(mLoc[1]);
                    pref = pref.slice(0, mLoc.index).replace(/-+$/, '');
                }
                if (item.fam === 'cetona' && (posFG <= 1 || posFG >= num)) {
                    return { ok: false, error: `Una cetona debe estar en un carbono interno (C2 a C${num - 1}), no en un extremo.` };
                }
                const mol = { fam: item.fam, n: num, posFG, radicals: extraerRadicales(pref, num) };
                const v = validarFuncional(mol);
                return v.valido ? { ok: true, info: analizarCompuestoFuncional(mol) } : { ok: false, error: v.errores.join('; ') };
            }
        }

        return { ok: false, error: 'Formato no reconocido. Ejemplos: 3-etil-2-pentanol, 4-metil-2-pentanona, ácido 2-metilbutanoico, butanoato de etilo, 2-butanamina, propanamida, butanonitrilo.' };
    }

    // =========================================================================
    // RENDERIZADOR SVG DE ALTA DEFINICIÓN CON GRUPOS FUNCIONALES Y SUBÍNDICES
    // =========================================================================
    function svgTxtSub(x, y, base, sub, fill = '#fff', size = 12) {
        if (!sub || sub === 1) return `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${size}" font-weight="800">${base}</text>`;
        return `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${size}" font-weight="800">${base}<tspan dy="4" font-size="${Math.round(size * 0.72)}">${sub}</tspan><tspan dy="-4"></tspan></text>`;
    }

    function renderFuncionalSVG(m, mostrarNum = true) {
        const val = validarFuncional(m);
        const f = m.fam;
        const n = m.n;
        const extraRight = (f === 'ester' || f === 'eter') ? ((m.nR2 || 1) + 1) : 1;
        const stepX = n <= 8 ? 78 : (n <= 12 ? 68 : 62);
        const padX = 65;
        const width = Math.max(700, padX * 2 + (n - 1 + extraRight) * stepX);
        const cy = 165, height = 330;

        let lines = '', nodes = '';
        // Dibujamos C_n a la izquierda hasta C_1 a la derecha (estándar didáctico para -COOH, -CHO, -CONH2, -CN, -COOR')
        const coords = {};
        for (let idx = 0; idx < n; idx++) {
            const cNum = n - idx;
            coords[cNum] = { x: padX + idx * stepX, y: cy + (idx % 2 === 0 ? -16 : 16) };
        }

        // Enlaces C-C de la cadena principal
        for (let c = n; c > 1; c--) {
            const p1 = coords[c], p2 = coords[c - 1];
            lines += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>`;
        }

        // Radicales alquilo
        for (let c = 1; c <= n; c++) {
            const rads = (m.radicals || []).filter(r => r.pos === c);
            rads.forEach((r, ri) => {
                const info = RADS_F[r.type];
                const dir = ri === 0 ? 1 : -1; // abajo primero para dejar arriba al =O / -OH
                let px = coords[c].x, py = coords[c].y;
                info.parts.forEach((part, pi) => {
                    const nx = px + (pi === 0 ? 0 : (pi % 2 === 1 ? 15 : -15));
                    const ny = py + dir * 40;
                    lines += `<line x1="${px}" y1="${py}" x2="${nx}" y2="${ny}" stroke="${info.color}" stroke-width="2.6"/>`;
                    nodes += `<rect x="${nx - 17}" y="${ny - 12}" width="34" height="24" rx="7" fill="#0b0f19" stroke="${info.color}" stroke-width="1.8"/>`;
                    nodes += svgTxtSub(nx, ny + 4, part[0], part[1], info.color, 10.5);
                    px = nx; py = ny;
                });
            });
        }

        // Dibujo exacto del Grupo Funcional
        const c1 = coords[1];
        const drawDoubleO = (cx, cy0) => {
            lines += `<line x1="${cx - 4}" y1="${cy0}" x2="${cx - 4}" y2="${cy0 - 52}" stroke="#ff3b6b" stroke-width="3"/>`;
            lines += `<line x1="${cx + 4}" y1="${cy0}" x2="${cx + 4}" y2="${cy0 - 52}" stroke="#ff3b6b" stroke-width="3"/>`;
            nodes += `<circle cx="${cx}" cy="${cy0 - 58}" r="16" fill="#0b0f19" stroke="#ff3b6b" stroke-width="2.4"/>`;
            nodes += `<text x="${cx}" y="${cy0 - 53}" text-anchor="middle" fill="#ff3b6b" font-size="13" font-weight="800">O</text>`;
        };

        if (f === 'alcohol') {
            const p = coords[m.posFG];
            lines += `<line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${p.y - 54}" stroke="#38bdf8" stroke-width="3"/>`;
            nodes += `<rect x="${p.x - 19}" y="${p.y - 72}" width="38" height="26" rx="8" fill="#0b0f19" stroke="#38bdf8" stroke-width="2.2"/>`;
            nodes += `<text x="${p.x}" y="${p.y - 55}" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">OH</text>`;
        } else if (f === 'amina') {
            const p = coords[m.posFG];
            lines += `<line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${p.y - 54}" stroke="#2ecc71" stroke-width="3"/>`;
            nodes += `<rect x="${p.x - 21}" y="${p.y - 72}" width="42" height="26" rx="8" fill="#0b0f19" stroke="#2ecc71" stroke-width="2.2"/>`;
            nodes += svgTxtSub(p.x, p.y - 55, 'NH', 2, '#2ecc71', 12);
        } else if (f === 'cetona') {
            const p = coords[m.posFG];
            drawDoubleO(p.x, p.y);
        } else if (f === 'aldehido') {
            drawDoubleO(c1.x, c1.y);
            lines += `<line x1="${c1.x}" y1="${c1.y}" x2="${c1.x + 54}" y2="${c1.y}" stroke="#00f2fe" stroke-width="2.8"/>`;
            nodes += `<circle cx="${c1.x + 58}" cy="${c1.y}" r="14" fill="#0b0f19" stroke="#00f2fe" stroke-width="2"/>`;
            nodes += `<text x="${c1.x + 58}" y="${c1.y + 4}" text-anchor="middle" fill="#00f2fe" font-size="12" font-weight="800">H</text>`;
        } else if (f === 'acido') {
            drawDoubleO(c1.x, c1.y);
            lines += `<line x1="${c1.x}" y1="${c1.y}" x2="${c1.x + 62}" y2="${c1.y}" stroke="#ff3b6b" stroke-width="3"/>`;
            nodes += `<rect x="${c1.x + 44}" y="${c1.y - 14}" width="38" height="28" rx="8" fill="#0b0f19" stroke="#ff3b6b" stroke-width="2.2"/>`;
            nodes += `<text x="${c1.x + 63}" y="${c1.y + 4}" text-anchor="middle" fill="#ff3b6b" font-size="12" font-weight="800">OH</text>`;
        } else if (f === 'amida') {
            drawDoubleO(c1.x, c1.y);
            lines += `<line x1="${c1.x}" y1="${c1.y}" x2="${c1.x + 64}" y2="${c1.y}" stroke="#eab308" stroke-width="3"/>`;
            nodes += `<rect x="${c1.x + 44}" y="${c1.y - 14}" width="44" height="28" rx="8" fill="#0b0f19" stroke="#eab308" stroke-width="2.2"/>`;
            nodes += svgTxtSub(c1.x + 66, c1.y + 4, 'NH', 2, '#eab308', 12);
        } else if (f === 'haluro') {
            drawDoubleO(c1.x, c1.y);
            lines += `<line x1="${c1.x}" y1="${c1.y}" x2="${c1.x + 60}" y2="${c1.y}" stroke="#84cc16" stroke-width="3"/>`;
            nodes += `<circle cx="${c1.x + 62}" cy="${c1.y}" r="16" fill="#0b0f19" stroke="#84cc16" stroke-width="2.2"/>`;
            nodes += `<text x="${c1.x + 62}" y="${c1.y + 4}" text-anchor="middle" fill="#84cc16" font-size="12" font-weight="800">Cl</text>`;
        } else if (f === 'nitrilo') {
            lines += `<line x1="${c1.x}" y1="${c1.y - 5}" x2="${c1.x + 62}" y2="${c1.y - 5}" stroke="#a78bfa" stroke-width="2.5"/>`;
            lines += `<line x1="${c1.x}" y1="${c1.y}" x2="${c1.x + 62}" y2="${c1.y}" stroke="#a78bfa" stroke-width="2.5"/>`;
            lines += `<line x1="${c1.x}" y1="${c1.y + 5}" x2="${c1.x + 62}" y2="${c1.y + 5}" stroke="#a78bfa" stroke-width="2.5"/>`;
            nodes += `<circle cx="${c1.x + 64}" cy="${c1.y}" r="16" fill="#0b0f19" stroke="#a78bfa" stroke-width="2.4"/>`;
            nodes += `<text x="${c1.x + 64}" y="${c1.y + 5}" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="800">N</text>`;
        } else if (f === 'ester' || f === 'eter') {
            if (f === 'ester') drawDoubleO(c1.x, c1.y);
            const ox = c1.x + stepX * 0.85, oy = c1.y;
            lines += `<line x1="${c1.x}" y1="${c1.y}" x2="${ox}" y2="${oy}" stroke="#f59e0b" stroke-width="3"/>`;
            nodes += `<circle cx="${ox}" cy="${oy}" r="16" fill="#0b0f19" stroke="#f59e0b" stroke-width="2.4"/>`;
            nodes += `<text x="${ox}" y="${oy + 5}" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">O</text>`;
            let px = ox, py = oy;
            const n2 = m.nR2 || 1;
            for (let k = 1; k <= n2; k++) {
                const nx = px + stepX * 0.82, ny = cy + (k % 2 === 0 ? -14 : 14);
                lines += `<line x1="${px}" y1="${py}" x2="${nx}" y2="${ny}" stroke="#f59e0b" stroke-width="2.8"/>`;
                const hh = k === n2 ? 3 : 2;
                nodes += `<circle cx="${nx}" cy="${ny}" r="19" fill="#0b0f19" stroke="#f59e0b" stroke-width="2"/>`;
                nodes += svgTxtSub(nx, ny + 4, 'CH', hh, '#fde68a', 11);
                px = nx; py = ny;
            }
        }

        // Nodos de la cadena principal
        for (let c = 1; c <= n; c++) {
            const p = coords[c];
            const h = val.hPorC[c - 1];
            const base = (f === 'aldehido' && c === 1) ? 'C' : (h === 0 ? 'C' : 'CH');
            const sub = (f === 'aldehido' && c === 1) ? 0 : (h === 0 ? 0 : h);
            nodes += `<circle cx="${p.x}" cy="${p.y}" r="20" fill="#0b0f19" stroke="${FAMILIAS_INFO[f].color}" stroke-width="2.4"/>`;
            nodes += svgTxtSub(p.x, p.y + 4, base, sub, '#ffffff', 12);
            if (mostrarNum) {
                nodes += `<text x="${p.x}" y="${p.y + 33}" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="800">${c}</text>`;
            }
        }

        return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="min-width:${width}px; height:310px; display:block; margin:auto;">${lines}${nodes}</svg>`;
    }

    // =========================================================================
    // BANCO OFFLINE PRECARGADO (120+ COMPUESTOS FUNCIONALES) + GENERADOR INFINITO
    // =========================================================================
    const BANCO_FUNC_120 = (function () {
        const list = [];
        const add = (m) => { if (validarFuncional(m).valido) list.push({ mol: m, info: analizarCompuestoFuncional(m) }); };
        // Alcoholes (20)
        for (let n = 1; n <= 10; n++) add({ fam: 'alcohol', n, posFG: 1, radicals: [] });
        for (let n = 3; n <= 8; n++) add({ fam: 'alcohol', n, posFG: 2, radicals: [] });
        add({ fam: 'alcohol', n: 5, posFG: 2, radicals: [{ pos: 3, type: 'metil' }] });
        add({ fam: 'alcohol', n: 6, posFG: 2, radicals: [{ pos: 4, type: 'etil' }] });
        add({ fam: 'alcohol', n: 7, posFG: 3, radicals: [{ pos: 5, type: 'metil' }] });
        add({ fam: 'alcohol', n: 12, posFG: 1, radicals: [] });
        // Aldehídos (14)
        for (let n = 1; n <= 10; n++) add({ fam: 'aldehido', n, posFG: 1, radicals: [] });
        add({ fam: 'aldehido', n: 4, posFG: 1, radicals: [{ pos: 2, type: 'metil' }] });
        add({ fam: 'aldehido', n: 5, posFG: 1, radicals: [{ pos: 3, type: 'etil' }] });
        add({ fam: 'aldehido', n: 6, posFG: 1, radicals: [{ pos: 3, type: 'etil' }, { pos: 2, type: 'metil' }] });
        add({ fam: 'aldehido', n: 12, posFG: 1, radicals: [] });
        // Cetonas (16)
        for (let n = 3; n <= 10; n++) add({ fam: 'cetona', n, posFG: 2, radicals: [] });
        for (let n = 5; n <= 9; n++) add({ fam: 'cetona', n, posFG: 3, radicals: [] });
        add({ fam: 'cetona', n: 5, posFG: 2, radicals: [{ pos: 4, type: 'metil' }] });
        add({ fam: 'cetona', n: 6, posFG: 2, radicals: [{ pos: 4, type: 'etil' }] });
        add({ fam: 'cetona', n: 7, posFG: 3, radicals: [{ pos: 5, type: 'metil' }] });
        // Ácidos carboxílicos (16)
        for (let n = 1; n <= 12; n++) add({ fam: 'acido', n, posFG: 1, radicals: [] });
        add({ fam: 'acido', n: 4, posFG: 1, radicals: [{ pos: 2, type: 'metil' }] });
        add({ fam: 'acido', n: 5, posFG: 1, radicals: [{ pos: 3, type: 'metil' }] });
        add({ fam: 'acido', n: 6, posFG: 1, radicals: [{ pos: 3, type: 'etil' }, { pos: 4, type: 'metil' }] });
        add({ fam: 'acido', n: 15, posFG: 1, radicals: [] });
        // Ésteres (18)
        for (let n1 = 1; n1 <= 6; n1++) for (let n2 = 1; n2 <= 3; n2++) add({ fam: 'ester', n: n1, posFG: 1, nR2: n2, radicals: [] });
        // Haluros y Éteres (14)
        for (let n = 2; n <= 7; n++) add({ fam: 'haluro', n, posFG: 1, radicals: [] });
        for (let n1 = 1; n1 <= 4; n1++) for (let n2 = 1; n2 <= 2; n2++) add({ fam: 'eter', n: n1, posFG: 1, nR2: n2, radicals: [] });
        // Nitrogenados: Aminas, Amidas y Nitrilos (26)
        for (let n = 1; n <= 8; n++) add({ fam: 'amina', n, posFG: 1, radicals: [] });
        add({ fam: 'amina', n: 4, posFG: 2, radicals: [] });
        add({ fam: 'amina', n: 5, posFG: 2, radicals: [{ pos: 4, type: 'metil' }] });
        for (let n = 1; n <= 8; n++) add({ fam: 'amida', n, posFG: 1, radicals: [] });
        add({ fam: 'amida', n: 5, posFG: 1, radicals: [{ pos: 3, type: 'metil' }] });
        for (let n = 2; n <= 8; n++) add({ fam: 'nitrilo', n, posFG: 1, radicals: [] });
        return list;
    })();

    function generarFuncionalInfinito(filtroCat) {
        const todas = Object.keys(FAMILIAS_INFO);
        const candidatas = filtroCat === 'libre' ? todas : todas.filter(k => FAMILIAS_INFO[k].cat === filtroCat);
        const fam = candidatas[Math.floor(Math.random() * candidatas.length)];
        const minN = fam === 'cetona' ? 4 : (fam === 'nitrilo' ? 2 : 2);
        const n = minN + Math.floor(Math.random() * 8); // 2..10C
        const posFG = fam === 'cetona' ? (2 + Math.floor(Math.random() * Math.max(1, n - 2)))
            : ((fam === 'alcohol' || fam === 'amina') ? (1 + Math.floor(Math.random() * Math.min(3, n))) : 1);
        const nR2 = (fam === 'ester' || fam === 'eter') ? (1 + Math.floor(Math.random() * 4)) : 1;
        const radicals = [];
        if (n >= 4 && Math.random() < 0.7) {
            const p = 2 + Math.floor(Math.random() * (n - 2));
            const rType = (n >= 6 && p >= 3 && p <= n - 2 && Math.random() < 0.45) ? 'etil' : 'metil';
            const cand = { fam, n, posFG, nR2, radicals: [{ pos: p, type: rType }] };
            if (validarFuncional(cand).valido) radicals.push({ pos: p, type: rType });
        }
        return analizarCompuestoFuncional({ fam, n, posFG, nR2, radicals });
    }

    const fase2 = {
        titulo: 'OrgánicaScan PRO: Arquitecto de Grupos Funcionales & Motor IUPAC (1–15 C)',
        descripcion: 'Dibuja alcoholes, aldehídos, cetonas, ácidos carboxílicos, ésteres, éteres, haluros de acilo, aminas, amidas y nitrilos escribiendo su nombre IUPAC o construyéndolos en vivo.',
        render: function (stage) {
            stage.innerHTML = `
                <!-- MODO LABORATORIO LIBRE -->
                <div id="os-libre-wrap">
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.35); border-radius:14px; padding:16px; margin-bottom:16px;">
                        <div style="font-size:0.82rem; color:#00f2fe; font-weight:800; margin-bottom:8px;">
                            <i class="fa-solid fa-keyboard"></i> GENERADOR IUPAC DE GRUPOS FUNCIONALES (Escribe el nombre y presiona Dibujar)
                        </div>
                        <div style="display:flex; gap:10px; flex-wrap:wrap;">
                            <input type="text" id="os-iupac-in" placeholder="Ej: ácido 3-metilbutanoico | 4-metil-2-pentanona | butanoato de etilo | 2-butanamina"
                                   style="flex:1; min-width:250px; padding:11px 14px; border-radius:10px; background:#060a14; color:#fff; border:1px solid rgba(0,242,254,0.4); font-size:0.95rem; font-family:'Fira Code',monospace;">
                            <button id="os-btn-draw" class="ps-btn-primary" style="padding:10px 20px;"><i class="fa-solid fa-wand-magic-sparkles"></i> Dibujar</button>
                        </div>
                        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px; align-items:center;">
                            <span style="font-size:0.75rem; color:#94a3b8;">Ejemplos:</span>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__osQuick('3-etil-2-pentanol')">3-etil-2-pentanol</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__osQuick('ácido 3-metilbutanoico')">ácido 3-metilbutanoico</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__osQuick('butanoato de etilo')">butanoato de etilo</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__osQuick('4-metil-2-pentanona')">4-metil-2-pentanona</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__osQuick('3-metilbutanamida')">3-metilbutanamida</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__osQuick('butanonitrilo')">butanonitrilo</button>
                        </div>
                        <div id="os-parse-err" class="ps-feedback-box" style="margin-top:8px; padding:10px; font-size:0.84rem;"></div>
                    </div>

                    <div style="display:grid; grid-template-columns: 315px 1fr; gap:18px; align-items:start;">
                        <!-- Constructor -->
                        <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:11px;">
                            <div>
                                <label style="font-size:0.8rem; color:#94a3b8; font-weight:700;">Grupo Funcional Principal:</label>
                                <select id="os-fam" style="width:100%; padding:8px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(168,85,247,0.4); margin-top:4px; font-size:0.85rem;">
                                    <option value="alcohol">Alcohol (−OH)</option>
                                    <option value="aldehido">Aldehído (−CHO)</option>
                                    <option value="cetona">Cetona (−CO−)</option>
                                    <option value="acido" selected>Ácido Carboxílico (−COOH)</option>
                                    <option value="ester">Éster (−COO−R')</option>
                                    <option value="haluro">Haluro de Acilo (−COCl)</option>
                                    <option value="eter">Éter (−O−R')</option>
                                    <option value="amina">Amina Primaria (−NH₂)</option>
                                    <option value="amida">Amida Primaria (−CONH₂)</option>
                                    <option value="nitrilo">Nitrilo (−C≡N)</option>
                                </select>
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Cadena Principal (1–15 C)</span><strong id="os-n-v" style="color:#00f2fe;">4 C</strong></div>
                                <input type="range" id="os-n" min="1" max="15" step="1" value="4" style="width:100%; accent-color:#00f2fe;">
                            </div>
                            <div id="os-posfg-wrap" style="display:none;">
                                <label style="font-size:0.8rem; color:#94a3b8;">Posición del Grupo Funcional:</label>
                                <select id="os-posfg" style="width:100%; padding:7px; border-radius:7px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); margin-top:4px;"></select>
                            </div>
                            <div id="os-nr2-wrap" style="display:none;">
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;"><span>Cadena Secundaria R' (Éster/Éter)</span><strong id="os-nr2-v" style="color:#f59e0b;">2 C (Etil)</strong></div>
                                <input type="range" id="os-nr2" min="1" max="6" step="1" value="2" style="width:100%; accent-color:#f59e0b;">
                            </div>

                            <!-- Radicales -->
                            <div style="background:rgba(0,242,254,0.07); border:1px solid rgba(0,242,254,0.25); border-radius:10px; padding:10px;">
                                <div style="font-size:0.75rem; color:#00f2fe; font-weight:800; margin-bottom:6px;">AGREGAR RADICAL ALQUILO</div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:6px;">
                                    <select id="os-rpos" style="padding:6px; border-radius:6px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.8rem;"></select>
                                    <select id="os-rtype" style="padding:6px; border-radius:6px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.8rem;">
                                        <option value="metil">Metil (−CH₃)</option>
                                        <option value="etil">Etil (−CH₂CH₃)</option>
                                        <option value="propil">Propil (−C₃H₇)</option>
                                        <option value="butil">Butil (−C₄H₉)</option>
                                    </select>
                                </div>
                                <div style="display:flex; gap:6px;">
                                    <button id="os-add-rad" class="ps-btn-print" style="flex:1; justify-content:center; padding:6px; font-size:0.78rem;">+ Radical</button>
                                    <button id="os-clr-rad" class="ps-btn-print" style="padding:6px 10px; font-size:0.78rem;"><i class="fa-solid fa-eraser"></i></button>
                                </div>
                            </div>

                            <!-- Ficha técnica -->
                            <div style="background:rgba(0,0,0,0.5); border:1px solid rgba(168,85,247,0.3); border-radius:10px; padding:12px; font-size:0.82rem; display:flex; flex-direction:column; gap:5px;">
                                <div>IUPAC: <strong id="os-iupac" style="color:#00f2fe; font-size:0.92rem;"></strong></div>
                                <div>Familia: <strong id="os-fam-lbl" style="color:#c084fc;"></strong></div>
                                <div>Fórmula: <strong id="os-form" style="color:#f59e0b; font-family:'Fira Code',monospace; font-size:0.96rem;"></strong> (<span id="os-mm"></span>)</div>
                                <div style="border-top:1px solid rgba(255,255,255,0.1); padding-top:6px; margin-top:2px;">
                                    <strong style="color:#2ecc71;"><i class="fa-solid fa-industry"></i> Uso / Aplicación:</strong>
                                    <div id="os-uso" style="color:#cbd5e1; font-size:0.78rem; line-height:1.45;"></div>
                                </div>
                            </div>
                        </div>

                        <!-- Visor SVG + Pruebas Reactivas -->
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.28); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px; min-width:0;">
                            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                                <span style="font-size:0.8rem; color:#94a3b8; font-weight:700;"><i class="fa-solid fa-dna" style="color:#c084fc;"></i> VISOR MOLECULAR FUNCIONAL (O rojo • N azul • Cl verde)</span>
                                <label style="font-size:0.76rem; color:#cbd5e1; display:inline-flex; align-items:center; gap:5px; cursor:pointer;">
                                    <input type="checkbox" id="os-show-num" checked style="accent-color:#f59e0b;"> Numerar C
                                </label>
                            </div>
                            <div id="os-svg-wrap" style="overflow-x:auto; background:#060a14; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:10px;"></div>
                            <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 14px;">
                                <div style="font-size:0.72rem; color:#94a3b8; text-transform:uppercase; margin-bottom:4px;">Fórmula Semidesarrollada (Subíndices reales)</div>
                                <div id="os-cond" style="font-family:'Fira Code',monospace; font-size:1.02rem; color:#f8fafc; overflow-x:auto; white-space:nowrap;"></div>
                            </div>
                            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:10px; font-size:0.8rem;">
                                <div style="background:rgba(56,189,248,0.08); border:1px solid rgba(56,189,248,0.3); border-radius:8px; padding:10px;"><strong style="color:#38bdf8;">💧 En Agua:</strong> <span id="os-p-agua" style="color:#cbd5e1;"></span></div>
                                <div style="background:rgba(168,85,247,0.08); border:1px solid rgba(168,85,247,0.3); border-radius:8px; padding:10px;"><strong style="color:#c084fc;">🧪 Carácter pH:</strong> <span id="os-p-ph" style="color:#cbd5e1;"></span></div>
                                <div style="background:rgba(245,158,11,0.08); border:1px solid rgba(245,158,11,0.3); border-radius:8px; padding:10px;"><strong style="color:#f59e0b;">🔥 Oxidación:</strong> <span id="os-p-ox" style="color:#cbd5e1;"></span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- MODO RETO EVALUABLE -->
                <div id="os-reto-wrap" style="display:none;">
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:16px; margin-bottom:16px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
                            <div style="font-size:0.9rem; color:#f59e0b; font-weight:800;"><i class="fa-solid fa-trophy"></i> RETO FUNCIONAL IUPAC (Offline: ${BANCO_FUNC_120.length} precargados • Infinito local)</div>
                            <div style="display:flex; gap:10px;">
                                <span id="osr-streak" style="background:rgba(46,204,113,0.16); color:#2ecc71; border:1px solid #2ecc71; padding:4px 12px; border-radius:999px; font-size:0.8rem; font-weight:800;">Racha: 0</span>
                                <span id="osr-score" style="background:rgba(0,242,254,0.14); color:#00f2fe; border:1px solid #00f2fe; padding:4px 12px; border-radius:999px; font-size:0.8rem; font-weight:800;">Aciertos: 0</span>
                            </div>
                        </div>
                        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                            <select id="osr-cat" style="padding:8px 12px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.84rem;">
                                <option value="libre">Familia: Todas (Libre)</option>
                                <option value="alcohol">Alcoholes (−OH)</option>
                                <option value="aldehido">Aldehídos (−CHO)</option>
                                <option value="cetona">Cetonas (−CO−)</option>
                                <option value="acido">Ácidos Carboxílicos (−COOH)</option>
                                <option value="derivados">Derivados (Ésteres, Éteres, Haluros)</option>
                                <option value="nitrogenados">Nitrogenados (Aminas, Amidas, Nitrilos)</option>
                            </select>
                            <select id="osr-src" style="padding:8px 12px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.84rem;">
                                <option value="infinito">Modo: Generador Infinito</option>
                                <option value="banco">Modo: Banco Curado Offline (${BANCO_FUNC_120.length})</option>
                            </select>
                            <label style="font-size:0.8rem; color:#cbd5e1; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                                <input type="checkbox" id="osr-pista" style="accent-color:#f59e0b;"> Numeración (pista)
                            </label>
                            <button id="osr-new" class="ps-btn-print" style="margin-left:auto;"><i class="fa-solid fa-shuffle"></i> Nuevo Compuesto</button>
                        </div>
                    </div>
                    <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px; margin-bottom:16px;">
                        <div style="display:flex; justify-content:space-between; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
                            <span style="font-size:0.82rem; color:#00f2fe; font-weight:700;">IDENTIFICA EL GRUPO FUNCIONAL Y ESCRIBE EL NOMBRE IUPAC:</span>
                            <span id="osr-fhint" style="font-family:'Fira Code',monospace; color:#c084fc; font-weight:700;"></span>
                        </div>
                        <div id="osr-svg-wrap" style="overflow-x:auto; background:#060a14; border-radius:12px; padding:10px;"></div>
                    </div>
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(255,255,255,0.12); border-radius:14px; padding:16px;">
                        <div style="display:flex; gap:10px; flex-wrap:wrap;">
                            <input type="text" id="osr-ans" placeholder="Escribe el nombre IUPAC aquí (ej: ácido 3-metilbutanoico, butanoato de etilo)..."
                                   style="flex:1; min-width:240px; padding:11px 14px; border-radius:10px; background:#060a14; color:#fff; border:1px solid rgba(245,158,11,0.45); font-size:0.95rem; font-family:'Fira Code',monospace;">
                            <button id="osr-check" class="ps-btn-primary" style="padding:10px 22px;"><i class="fa-solid fa-check-double"></i> Validar</button>
                        </div>
                        <div id="osr-fb" class="ps-feedback-box" style="margin-top:12px;"></div>
                    </div>
                </div>
            `;

            let mol = { fam: 'acido', n: 4, posFG: 1, nR2: 2, radicals: [{ pos: 3, type: 'metil' }] };
            const selFam = document.getElementById('os-fam');
            const rngN = document.getElementById('os-n');
            const selPosFG = document.getElementById('os-posfg');
            const rngNR2 = document.getElementById('os-nr2');
            const selRPos = document.getElementById('os-rpos');
            const selRType = document.getElementById('os-rtype');
            const chkNum = document.getElementById('os-show-num');
            const inpIupac = document.getElementById('os-iupac-in');
            const errBox = document.getElementById('os-parse-err');

            function syncControls() {
                selFam.value = mol.fam;
                const minN = mol.fam === 'cetona' ? 3 : 1;
                rngN.min = minN;
                if (mol.n < minN) mol.n = minN;
                rngN.value = mol.n;
                document.getElementById('os-n-v').textContent = `${mol.n} C (${RAICES_15[mol.n].toUpperCase()})`;

                const usaPos = (mol.fam === 'alcohol' || mol.fam === 'cetona' || mol.fam === 'amina');
                document.getElementById('os-posfg-wrap').style.display = usaPos ? 'block' : 'none';
                if (usaPos) {
                    const ini = mol.fam === 'cetona' ? 2 : 1;
                    const fin = mol.fam === 'cetona' ? mol.n - 1 : mol.n;
                    if (mol.posFG < ini || mol.posFG > fin) mol.posFG = ini;
                    selPosFG.innerHTML = Array.from({ length: Math.max(1, fin - ini + 1) }, (_, i) => `<option value="${ini + i}">En C${ini + i}</option>`).join('');
                    selPosFG.value = mol.posFG;
                }

                const usaR2 = (mol.fam === 'ester' || mol.fam === 'eter');
                document.getElementById('os-nr2-wrap').style.display = usaR2 ? 'block' : 'none';
                if (usaR2) {
                    rngNR2.value = mol.nR2 || 2;
                    document.getElementById('os-nr2-v').textContent = `${mol.nR2} C (${RAICES_15[mol.nR2]}il)`;
                }

                selRPos.innerHTML = Array.from({ length: mol.n }, (_, i) => `<option value="${i + 1}">En C${i + 1}</option>`).join('');
            }

            function renderLibre() {
                syncControls();
                const info = analizarCompuestoFuncional(mol);
                document.getElementById('os-iupac').textContent = info.nombre;
                document.getElementById('os-fam-lbl').textContent = `${info.famInfo.nombre} (${info.famInfo.grupo})`;
                document.getElementById('os-form').innerHTML = info.formulaHtml;
                document.getElementById('os-mm').textContent = `${info.masaMolar} g/mol`;
                document.getElementById('os-uso').textContent = info.uso;
                document.getElementById('os-cond').innerHTML = info.semidesarrolladaHtml;
                document.getElementById('os-p-agua').textContent = info.pruebas.agua;
                document.getElementById('os-p-ph').textContent = info.pruebas.ph;
                document.getElementById('os-p-ox').textContent = info.pruebas.ox;
                document.getElementById('os-svg-wrap').innerHTML = renderFuncionalSVG(info.mol, chkNum.checked);
            }

            function drawFromText(txt) {
                const res = parsearIUPACFuncional(txt);
                if (!res.ok) {
                    errBox.className = 'ps-feedback-box show err';
                    errBox.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${res.error}`;
                    return;
                }
                errBox.className = 'ps-feedback-box show ok';
                errBox.innerHTML = `<i class="fa-solid fa-circle-check"></i> Dibujado: <strong>${res.info.nombre}</strong> (${res.info.famInfo.nombre} • ${res.info.formulaHtml})`;
                mol = res.info.mol;
                renderLibre();
            }

            window.__osQuick = (t) => { inpIupac.value = t; drawFromText(t); };
            document.getElementById('os-btn-draw').onclick = () => drawFromText(inpIupac.value);
            inpIupac.addEventListener('keydown', (e) => { if (e.key === 'Enter') drawFromText(inpIupac.value); });

            selFam.onchange = () => { mol.fam = selFam.value; mol.radicals = []; errBox.className = 'ps-feedback-box'; renderLibre(); };
            rngN.oninput = () => { mol.n = Number(rngN.value); mol.radicals = mol.radicals.filter(r => r.pos <= mol.n); renderLibre(); };
            selPosFG.onchange = () => { mol.posFG = Number(selPosFG.value); mol.radicals = mol.radicals.filter(r => validarFuncional({ ...mol, radicals: [r] }).valido); renderLibre(); };
            rngNR2.oninput = () => { mol.nR2 = Number(rngNR2.value); renderLibre(); };
            chkNum.onchange = renderLibre;

            document.getElementById('os-add-rad').onclick = () => {
                const copia = { ...mol, radicals: [...mol.radicals, { pos: Number(selRPos.value), type: selRType.value }] };
                const v = validarFuncional(copia);
                if (!v.valido) {
                    errBox.className = 'ps-feedback-box show err';
                    errBox.innerHTML = `<i class="fa-solid fa-ban"></i> ${v.errores.join('; ')}.`;
                    return;
                }
                errBox.className = 'ps-feedback-box';
                mol = copia;
                renderLibre();
            };
            document.getElementById('os-clr-rad').onclick = () => { mol.radicals = []; errBox.className = 'ps-feedback-box'; renderLibre(); };

            // --- MODO RETO ---
            let reto = null, racha = 0, aciertos = 0;
            const selCatR = document.getElementById('osr-cat');
            const selSrcR = document.getElementById('osr-src');
            const chkPistaR = document.getElementById('osr-pista');
            const inpAnsR = document.getElementById('osr-ans');
            const fbR = document.getElementById('osr-fb');

            function nuevoReto() {
                const cat = selCatR.value;
                if (selSrcR.value === 'banco') {
                    let filt = BANCO_FUNC_120.filter(x => cat === 'libre' || FAMILIAS_INFO[x.mol.fam].cat === cat);
                    if (!filt.length) filt = BANCO_FUNC_120;
                    reto = filt[Math.floor(Math.random() * filt.length)].info;
                } else {
                    reto = generarFuncionalInfinito(cat);
                }
                document.getElementById('osr-fhint').innerHTML = `Fórmula: ${reto.formulaHtml}`;
                document.getElementById('osr-svg-wrap').innerHTML = renderFuncionalSVG(reto.mol, chkPistaR.checked);
                inpAnsR.value = '';
                fbR.className = 'ps-feedback-box';
            }

            function validarReto() {
                if (!reto) return;
                const u = inpAnsR.value.trim();
                if (!u) { fbR.className = 'ps-feedback-box show err'; fbR.textContent = 'Escribe un nombre IUPAC.'; return; }
                let ok = normTxt(u) === normTxt(reto.nombre);
                if (!ok) {
                    const p = parsearIUPACFuncional(u);
                    if (p.ok && normTxt(p.info.nombre) === normTxt(reto.nombre)) ok = true;
                }
                if (ok) {
                    racha++; aciertos++;
                    document.getElementById('osr-streak').textContent = `Racha: ${racha}`;
                    document.getElementById('osr-score').textContent = `Aciertos: ${aciertos}`;
                    fbR.className = 'ps-feedback-box show ok';
                    fbR.innerHTML = `<strong>✔ ¡Correcto!</strong> ${reto.nombre} (${reto.famInfo.nombre} • ${reto.formulaHtml})<br><span style="font-size:0.83rem;"><strong>Uso:</strong> ${reto.uso}</span>`;
                } else {
                    racha = 0;
                    document.getElementById('osr-streak').textContent = `Racha: 0`;
                    fbR.className = 'ps-feedback-box show err';
                    fbR.innerHTML = `<strong>✘ Respuesta esperada:</strong> <strong style="color:#00f2fe;">${reto.nombre}</strong> (${reto.famInfo.nombre} — ${reto.famInfo.grupo}).<br><span style="font-size:0.82rem;"><strong>Uso:</strong> ${reto.uso}</span>`;
                    document.getElementById('osr-svg-wrap').innerHTML = renderFuncionalSVG(reto.mol, true);
                }
            }

            document.getElementById('osr-new').onclick = nuevoReto;
            selCatR.onchange = nuevoReto; selSrcR.onchange = nuevoReto;
            chkPistaR.onchange = () => { if (reto) document.getElementById('osr-svg-wrap').innerHTML = renderFuncionalSVG(reto.mol, chkPistaR.checked); };
            document.getElementById('osr-check').onclick = validarReto;
            inpAnsR.addEventListener('keydown', (e) => { if (e.key === 'Enter') validarReto(); });

            renderLibre();
            return {
                setMode: (mode) => {
                    document.getElementById('os-libre-wrap').style.display = mode === 'libre' ? 'block' : 'none';
                    document.getElementById('os-reto-wrap').style.display = mode === 'reto' ? 'block' : 'none';
                    if (mode === 'reto' && !reto) nuevoReto();
                }
            };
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

