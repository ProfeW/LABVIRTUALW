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

    // =========================================================================
    // FASE 2: CARBÓN3D PRO — ARQUITECTO MOLECULAR Y MOTOR IUPAC (1 A 15 CARBONOS)
    // - Entrada manual IUPAC -> Dibujo molecular validado (1..15 C, radicales, múltiples enlaces)
    // - Generador Infinito + Banco Precargado Offline de 120 Compuestos Reales con Usos
    // - Subíndices reales en SVG (<tspan>) y en fórmulas HTML (<sub>)
    // - Reto Evaluable con filtro de familia (Libre/Alcano/Alqueno/Alquino/Radicales)
    // =========================================================================
    const RAICES_15 = ['', 'met', 'et', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec', 'undec', 'dodec', 'tridec', 'tetradec', 'pentadec'];
    const MULT_PREF = ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa'];
    const RADICALES_INFO = {
        butil:  { c: 4, color: '#f472b6', html: 'CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>', svgParts: [['CH', 2], ['CH', 2], ['CH', 2], ['CH', 3]] },
        etil:   { c: 2, color: '#2ecc71', html: 'CH<sub>2</sub>CH<sub>3</sub>', svgParts: [['CH', 2], ['CH', 3]] },
        metil:  { c: 1, color: '#00f2fe', html: 'CH<sub>3</sub>', svgParts: [['CH', 3]] },
        propil: { c: 3, color: '#f59e0b', html: 'CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>', svgParts: [['CH', 2], ['CH', 2], ['CH', 3]] }
    };
    const ORDEN_ALFA_RAD = ['butil', 'etil', 'metil', 'propil'];

    const USOS_ESPECIFICOS = {
        'metano': 'Componente principal del gas natural domiciliario y biogás; generación de electricidad y calefacción.',
        'etano': 'Materia prima petroquímica para producir etileno (polietileno y plásticos).',
        'propano': 'Gas licuado de petróleo (GLP) usado en cilindros domésticos, calefacción y montacargas.',
        'butano': 'Combustible en encendedores, estufas portátiles y mezcla de GLP.',
        '2-metilpropano': 'Isobutano: refrigerante ecológico (R-600a) y propelente de aerosoles sin daño al ozono.',
        'pentano': 'Solvente orgánico volátil y agente espumante para poliestireno (icopor).',
        '2,2-dimetilpropano': 'Neopentano: patrón de referencia en espectroscopía y estudios de isomería.',
        'hexano': 'Solvente industrial clave para extracción de aceites vegetales y adhesivos.',
        'heptano': 'Referencia de octanaje 0 en motores de combustión interna y solvente de laboratorio.',
        'octano': 'Componente esencial de la gasolina automotriz.',
        '2,2,4-trimetilpentano': 'Isooctano: estándar de 100 octanos para medir la calidad antidetonante de la gasolina.',
        'nonano': 'Componente del queroseno, combustible de aviación (Jet A-1) y solventes de pintura.',
        'decano': 'Componente de combustibles diésel, queroseno y síntesis orgánica.',
        'undecano': 'Feromona de alarma en hormigas y componente de combustibles destilados.',
        'dodecano': 'Sustituto estándar en pruebas de combustible de aviación y solvente industrial.',
        'tridecano': 'Componente de parafinas líquidas, lubricantes y combustibles pesados.',
        'tetradecano': 'Uso en materiales de cambio de fase (almacenamiento térmico) y síntesis de detergentes.',
        'pentadecano': 'Componente de aceites esenciales vegetales, diésel y ceras parafínicas.',
        'eteno': 'Etileno: hormona vegetal de maduración de frutas y monómero del polietileno (plásticos).',
        'propeno': 'Propileno: monómero industrial para fabricar polipropileno (envases, fibras, autopartes).',
        '1-buteno': 'Comonómero para producir polietileno lineal de baja densidad (bolsas resistentes).',
        '2-buteno': 'Intermediario en la producción de gasolina de alto octanaje y butadieno.',
        '2-metilpropeno': 'Isobutileno: fabricación de caucho butílico (neumáticos) y aditivos de gasolina.',
        '1,3-butadieno': 'Monómero fundamental para fabricar caucho sintético de llantas automotrices.',
        '2-metil-1,3-butadieno': 'Isopreno: unidad estructural básica del caucho natural y de los terpenos vegetales.',
        'etino': 'Acetileno: gas de altísima temperatura de llama usado en sopletes de soldadura y corte de acero.',
        'propino': 'Gas combustible en soldadura especializada (gas MAPP) y síntesis orgánica.',
        '1-butino': 'Intermediario en síntesis farmacéutica y producción de elastómeros.',
        '2-butino': 'Reactivo en química organometálica y síntesis de derivados aromáticos.',
        'ciclopropano': 'Gas cíclico con alta tensión angular; históricamente usado como anestésico y en síntesis orgánica.',
        'ciclobutano': 'Intermediario en síntesis de derivados farmacéuticos y materiales poliméricos.',
        'ciclopentano': 'Agente espumante ecológico usado en aislantes térmicos de refrigeradores (reemplaza a los CFC).',
        'ciclohexano': 'Solvente industrial clave y materia prima principal para fabricar nylon-6 y nylon-6,6.',
        'metilciclohexano': 'Solvente para resinas, cauchos y componente de combustibles de aviación.',
        'ciclohexeno': 'Intermediario industrial para producir ácido adípico, ciclohexanol y aditivos.',
        '1,3-ciclohexadieno': 'Compuesto donador de hidrógeno y reactivo modelo en reacciones de Diels-Alder.',
        'benceno': 'Aromático fundamental (C₆H₆): materia prima para plásticos (poliestireno), resinas, detergentes y fármacos.',
        'metilbenceno': 'Tolueno: solvente industrial de pinturas, tintas, adhesivos y precursor en síntesis orgánica.'
    };

    function obtenerUsoCompuesto(nombreIupac, totalC, tipoFam, numMult, esCiclico) {
        const key = normalizarTexto(nombreIupac);
        if (USOS_ESPECIFICOS[key]) return USOS_ESPECIFICOS[key];
        if (esCiclico) {
            if (tipoFam === 'alqueno' || tipoFam === 'alquino') return 'Hidrocarburo cíclico insaturado usado como intermediario en síntesis orgánica, fragancias, terpenos y polímeros.';
            if (totalC <= 6) return 'Cicloalcano ligero usado como solvente apolar, agente espumante o intermediario petroquímico.';
            return 'Cicloalcano (nafteno) presente en fracciones de petróleo, combustibles de alto octanaje y solventes industriales.';
        }
        if (tipoFam === 'alqueno') {
            if (numMult >= 2) return 'Polieno conjugado/aislado usado como intermediario en síntesis de elastómeros, resinas y aromas orgánicos.';
            if (totalC <= 4) return 'Gas alqueno reactivo usado como monómero en la industria de polímeros y plásticos.';
            if (totalC <= 10) return 'Alqueno líquido empleado en síntesis de detergentes, lubricantes sintéticos y plastificantes.';
            return 'Olefina de cadena larga (C₁₁–C₁₅+) usada en tensoactivos biodegradables y aceites lubricantes.';
        }
        if (tipoFam === 'alquino') {
            if (totalC <= 4) return 'Alquino ligero de alta energía de enlace usado en síntesis orgánica fina y combustión de alta temperatura.';
            return 'Alquino intermediario en síntesis de fármacos, polímeros conductores y química fina de laboratorio.';
        }
        if (totalC <= 4) return 'Hidrocarburo gaseoso combustible (fracción GLP / gas natural).';
        if (totalC <= 10) return 'Hidrocarburo líquido perteneciente a la fracción de gasolinas y solventes apolares.';
        return 'Hidrocarburo de cadena larga (C₁₁–C₁₅+) presente en queroseno, diésel, aceites lubricantes y parafinas.';
    }

    function normalizarTexto(s) {
        return String(s || '').toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, '').replace(/[–—]/g, '-').trim();
    }

    function clonarMolecula(m) {
        return {
            n: m.n,
            cyclic: Boolean(m.cyclic),
            bonds: Object.assign({}, m.bonds || {}),
            radicals: (m.radicals || []).map(r => ({ pos: r.pos, type: r.type }))
        };
    }

    function invertirMolecula(m) {
        const inv = { n: m.n, cyclic: false, bonds: {}, radicals: [] };
        Object.entries(m.bonds || {}).forEach(([k, ord]) => {
            const p = Number(k);
            if (ord > 1) inv.bonds[m.n - p] = ord;
        });
        (m.radicals || []).forEach(r => inv.radicals.push({ pos: m.n + 1 - r.pos, type: r.type }));
        return inv;
    }

    function renumerarAnillo(m, start, dir) {
        const n = m.n;
        const mapV = (oldPos) => dir === 1
            ? (((oldPos - start + n) % n) + 1)
            : (((start - oldPos + n) % n) + 1);
        const nuevo = { n, cyclic: true, bonds: {}, radicals: [] };
        Object.entries(m.bonds || {}).forEach(([k, ord]) => {
            if (ord <= 1) return;
            const e = Number(k);
            const u = mapV(e);
            const v = mapV((e % n) + 1);
            const isWrap = (u === 1 && v === n) || (u === n && v === 1);
            const newE = isWrap ? n : Math.min(u, v);
            nuevo.bonds[newE] = ord;
        });
        (m.radicals || []).forEach(r => {
            nuevo.radicals.push({ pos: mapV(r.pos), type: r.type });
        });
        return nuevo;
    }

    function validarTetravalencia(m) {
        const errores = [];
        const hPorC = [];
        for (let i = 1; i <= m.n; i++) {
            const bIzq = m.cyclic ? (m.bonds[i === 1 ? m.n : i - 1] || 1) : (i > 1 ? (m.bonds[i - 1] || 1) : 0);
            const bDer = m.cyclic ? (m.bonds[i] || 1) : (i < m.n ? (m.bonds[i] || 1) : 0);
            const nRad = (m.radicals || []).filter(r => r.pos === i).length;
            const usados = bIzq + bDer + nRad;
            if (usados > 4) errores.push(`C${i} tiene ${usados} enlaces (máximo 4)`);
            hPorC.push(Math.max(0, 4 - usados));
        }
        return { valido: errores.length === 0, errores, hPorC };
    }

    function compararListasLex(a, b) {
        const len = Math.min(a.length, b.length);
        for (let i = 0; i < len; i++) {
            if (a[i] !== b[i]) return a[i] - b[i];
        }
        return a.length - b.length;
    }

    function compararOrientaciones(a, b) {
        const getMult = (x) => Object.entries(x.bonds).filter(([, v]) => v > 1).map(([k]) => Number(k)).sort((u, v) => u - v);
        const getDob = (x) => Object.entries(x.bonds).filter(([, v]) => v === 2).map(([k]) => Number(k)).sort((u, v) => u - v);
        const getRads = (x) => (x.radicals || []).map(r => r.pos).sort((u, v) => u - v);

        // Prioridad 1: menores localizadores de enlaces múltiples
        const c1 = compararListasLex(getMult(a), getMult(b));
        if (c1 !== 0) return c1;

        // Prioridad 1b: dobles antes que triples en empate
        const c1b = compararListasLex(getDob(a), getDob(b));
        if (c1b !== 0) return c1b;

        // Prioridad 2: menores localizadores de radicales
        const c2 = compararListasLex(getRads(a), getRads(b));
        if (c2 !== 0) return c2;

        // Prioridad 3: menor localizador para el primer radical alfabético
        for (const rType of ORDEN_ALFA_RAD) {
            const pA = (a.radicals || []).filter(r => r.type === rType).map(r => r.pos).sort((u, v) => u - v);
            const pB = (b.radicals || []).filter(r => r.type === rType).map(r => r.pos).sort((u, v) => u - v);
            const c3 = compararListasLex(pA, pB);
            if (c3 !== 0) return c3;
        }
        return 0;
    }

    function canonizarOrientacion(m) {
        if (!m.cyclic) {
            const rev = invertirMolecula(m);
            return compararOrientaciones(m, rev) <= 0 ? m : rev;
        }
        let mejor = null;
        for (let s = 1; s <= m.n; s++) {
            for (const dir of [1, -1]) {
                const cand = renumerarAnillo(m, s, dir);
                if (!mejor || compararOrientaciones(cand, mejor) < 0) {
                    mejor = cand;
                }
            }
        }
        return mejor || m;
    }

    function generarNombreIUPAC(molOriginal) {
        const m = canonizarOrientacion(clonarMolecula(molOriginal));
        const esCiclico = Boolean(m.cyclic);
        const raizBase = RAICES_15[m.n] || `${m.n}c`;
        const raiz = esCiclico ? `ciclo${raizBase}` : raizBase;

        const dobles = Object.entries(m.bonds).filter(([, v]) => v === 2).map(([k]) => Number(k)).sort((a, b) => a - b);
        const triples = Object.entries(m.bonds).filter(([, v]) => v === 3).map(([k]) => Number(k)).sort((a, b) => a - b);

        // Detectar benceno (anillo de 6 con dobles en 1,3,5)
        const esBenceno = esCiclico && m.n === 6 && triples.length === 0 && dobles.length === 3 && dobles[0] === 1 && dobles[1] === 3 && dobles[2] === 5;

        // Radicales en orden alfabético estricto (butil, etil, metil, propil)
        const totalRads = (m.radicals || []).length;
        const partesRad = [];
        ORDEN_ALFA_RAD.forEach(rType => {
            const poss = (m.radicals || []).filter(r => r.type === rType).map(r => r.pos).sort((a, b) => a - b);
            if (!poss.length) return;
            const mult = MULT_PREF[poss.length] || '';
            const omitLoc = (!esCiclico && m.n === 3 && rType === 'metil' && poss.length === 1 && poss[0] === 2 && !dobles.length && !triples.length)
                || (esCiclico && totalRads === 1 && poss[0] === 1 && (!dobles.length && !triples.length || esBenceno));
            partesRad.push(omitLoc ? `${rType}` : `${poss.join(',')}-${mult}${rType}`);
        });

        const prefRad = partesRad.join('-');
        let cuerpo = '';
        let tipoFam = 'alcano';
        let numMult = 0;

        if (esBenceno) {
            tipoFam = 'alqueno';
            numMult = 3;
            cuerpo = 'benceno';
        } else if (dobles.length && triples.length) {
            tipoFam = 'alqueno';
            numMult = dobles.length + triples.length;
            const sufD = dobles.length > 1 ? `${MULT_PREF[dobles.length]}en` : 'en';
            const sufT = triples.length > 1 ? `${MULT_PREF[triples.length]}ino` : 'ino';
            const rBase = dobles.length > 1 ? `${raiz}a` : raiz;
            cuerpo = `${dobles.join(',')}-${rBase}${sufD}-${triples.join(',')}-${sufT}`;
        } else if (dobles.length) {
            tipoFam = 'alqueno';
            numMult = dobles.length;
            if (dobles.length === 1) {
                const necesitaLoc = !esCiclico && m.n >= 4;
                cuerpo = necesitaLoc ? `${dobles[0]}-${raiz}eno` : `${raiz}eno`;
            } else {
                const rBase = raiz.endsWith('a') ? raiz : `${raiz}a`;
                cuerpo = `${dobles.join(',')}-${rBase}${MULT_PREF[dobles.length]}eno`;
            }
        } else if (triples.length) {
            tipoFam = 'alquino';
            numMult = triples.length;
            if (triples.length === 1) {
                const necesitaLoc = !esCiclico && m.n >= 4;
                cuerpo = necesitaLoc ? `${triples[0]}-${raiz}ino` : `${raiz}ino`;
            } else {
                const rBase = raiz.endsWith('a') ? raiz : `${raiz}a`;
                cuerpo = `${triples.join(',')}-${rBase}${MULT_PREF[triples.length]}ino`;
            }
        } else {
            cuerpo = `${raiz}ano`;
        }

        let nombre = '';
        if (prefRad) {
            nombre = /^\d/.test(cuerpo) ? `${prefRad}-${cuerpo}` : `${prefRad}${cuerpo}`;
        } else {
            nombre = cuerpo;
        }

        // Calcular fórmula molecular exacta con subíndices
        const val = validarTetravalencia(m);
        let totalC = m.n;
        let totalH = val.hPorC.reduce((a, b) => a + b, 0);
        (m.radicals || []).forEach(r => {
            const rc = RADICALES_INFO[r.type].c;
            totalC += rc;
            totalH += (2 * rc + 1);
        });

        const formulaHtml = `C<sub>${totalC}</sub>H<sub>${totalH}</sub>`;
        const masaMolar = (totalC * 12.011 + totalH * 1.008).toFixed(1);
        const teEst = Math.round(-162 + totalC * 34 - (m.radicals || []).length * 8 + (triples.length ? 7 : 0) + (esCiclico ? 18 : 0));
        const estadoFis = teEst < 25 ? 'Gas a 25 °C' : (totalC >= 15 ? 'Líquido viscoso / Sólido blando' : 'Líquido a 25 °C');

        // Fórmula semidesarrollada con subíndices HTML reales
        const segs = [];
        for (let i = 1; i <= m.n; i++) {
            const h = val.hPorC[i - 1];
            const ch = h === 0 ? 'C' : (h === 1 ? 'CH' : `CH<sub>${h}</sub>`);
            const radsAqui = (m.radicals || []).filter(r => r.pos === i);
            const radStr = radsAqui.map(r => `(<span style="color:${RADICALES_INFO[r.type].color};">${RADICALES_INFO[r.type].html}</span>)`).join('');
            const bNext = i < m.n ? (m.bonds[i] || 1) : (esCiclico ? (m.bonds[m.n] || 1) : 0);
            const sym = bNext === 3 ? '≡' : (bNext === 2 ? '=' : (bNext === 1 ? '−' : ''));
            segs.push(`${ch}${radStr}${i < m.n ? sym : ''}`);
        }
        const semiHtml = esCiclico
            ? `<span style="color:#f59e0b; font-weight:700;">Ciclo-</span>[ ${segs.join('')} ]`
            : segs.join('');

        return {
            molCanon: m,
            nombre,
            esCiclico,
            tipoFam,
            numMult,
            totalC,
            totalH,
            formulaHtml,
            semidesarrolladaHtml: semiHtml,
            masaMolar,
            teEst,
            estadoFis,
            uso: obtenerUsoCompuesto(nombre, totalC, tipoFam, numMult, esCiclico),
            validacion: val
        };
    }

    // =========================================================================
    // PARSER IUPAC (TEXTO MANUAL -> ESTRUCTURA MOLECULAR 1..15 CARBONOS + CÍCLICOS)
    // =========================================================================
    function parsearNombreIUPAC(textoEntrada) {
        let s = normalizarTexto(textoEntrada);
        if (!s) return { ok: false, error: 'Escribe un nombre IUPAC (ej: 3-etil-2,4-dimetilhexano o 1-etil-3-metilciclohexano).' };

        // Alias comunes
        if (s === 'isooctano') s = '2,2,4-trimetilpentano';
        if (s === 'isobutano') s = '2-metilpropano';
        if (s === 'neopentano') s = '2,2-dimetilpropano';
        if (s === 'etileno') s = 'eteno';
        if (s === 'propileno') s = 'propeno';
        if (s === 'acetileno') s = 'etino';
        if (s === 'isopreno') s = '2-metil-1,3-butadieno';
        if (s === 'tolueno') s = 'metilbenceno';

        // Soporte directo para derivados de benceno (ej: benceno, metilbenceno, 1,2-dimetilbenceno)
        if (s.endsWith('benceno')) {
            const prefB = s.slice(0, -7).replace(/-+$/, '');
            const bonds = { 1: 2, 3: 2, 5: 2 };
            const radicals = [];
            if (prefB) {
                const reRad = /(?:^|-)([0-9,]+)?-?(di|tri|tetra|penta|hexa)?(metil|etil|propil|butil)(?=$|-|[0-9])/g;
                let match;
                while ((match = reRad.exec(prefB)) !== null) {
                    const locs = match[1] ? match[1].split(',').map(Number) : [1];
                    for (const p of locs) {
                        if (p < 1 || p > 6) return { ok: false, error: `Radical ${match[3]} en C${p} fuera del anillo de benceno (1–6).` };
                        radicals.push({ pos: p, type: match[3] });
                    }
                }
                if (!radicals.length) return { ok: false, error: `No se pudo interpretar "${prefB}" antes de benceno.` };
            }
            const mol = { n: 6, cyclic: true, bonds, radicals };
            const val = validarTetravalencia(mol);
            if (!val.valido) return { ok: false, error: `Error de tetravalencia: ${val.errores.join('; ')}.` };
            return { ok: true, mol, info: generarNombreIUPAC(mol) };
        }

        // 1. Buscar la raíz de la cadena principal (con o sin prefijo "ciclo")
        const raicesOrd = [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        let n = 0, cyclic = false, rootIdx = -1, sufijo = '';

        for (const num of raicesOrd) {
            const r = RAICES_15[num];
            const re = new RegExp(`(ciclo)?(${r}a?)(?:(?:-?([0-9,]+)-?)?(di|tri|tetra)?(ano|eno|ino|en-?([0-9,]+)-?(di|tri)?ino))$`);
            const m = s.match(re);
            if (m) {
                n = num;
                cyclic = Boolean(m[1]);
                rootIdx = m.index;
                sufijo = m[0];
                break;
            }
        }

        if (!n) {
            return { ok: false, error: 'No se reconoció la cadena principal (usa raíces de metano a pentadecano o ciclopropano a ciclopentadecano, -eno o -ino).' };
        }
        if (cyclic && n < 3) {
            return { ok: false, error: 'Un hidrocarburo cíclico necesita al menos 3 carbonos (ciclopropano).' };
        }

        const prefijoCompleto = s.slice(0, rootIdx).replace(/-+$/, '');
        const bonds = {};
        const radicals = [];

        // 2. Extraer posiciones de enlaces múltiples en sufijo o justo al final del prefijo
        let locMultMatch = sufijo.match(/-([0-9,]+)-(di|tri|tetra)?(eno|ino)$/);
        let locPrevio = null;
        let prefijoSinLocFinal = prefijoCompleto;

        const mPrev = prefijoCompleto.match(/(?:^|-)([0-9,]+)$/);
        if (mPrev) {
            locPrevio = mPrev[1];
            prefijoSinLocFinal = prefijoCompleto.slice(0, mPrev.index).replace(/-+$/, '');
        }

        const esEno = /eno$/.test(sufijo);
        const esIno = /ino$/.test(sufijo) && !/en.*ino$/.test(sufijo);
        const esEnIno = /en-?[0-9,]+-?(di|tri)?ino$/.test(sufijo);
        const maxBondPos = cyclic ? n : (n - 1);

        if (esEnIno) {
            const mMix = sufijo.match(/([0-9,]+)?-?(di|tri)?en-?([0-9,]+)-?(di|tri)?ino$/);
            const posD = (locPrevio || mMix[1] || '1').split(',').map(Number);
            const posT = (mMix[3] || '1').split(',').map(Number);
            posD.forEach(p => { if (p >= 1 && p <= maxBondPos) bonds[p] = 2; });
            posT.forEach(p => { if (p >= 1 && p <= maxBondPos) bonds[p] = 3; });
        } else if (esEno || esIno) {
            const ord = esEno ? 2 : 3;
            const locStr = locMultMatch ? locMultMatch[1] : (locPrevio || '1');
            const locs = locStr.split(',').map(Number).filter(x => !isNaN(x));
            for (const p of locs) {
                if (p < 1 || p > maxBondPos) return { ok: false, error: `Posición de enlace ${p} fuera de rango para ${cyclic ? 'anillo' : 'cadena'} de ${n} carbonos (válido: 1 a ${maxBondPos}).` };
                bonds[p] = ord;
            }
        }

        // 3. Parsear radicales (ej: "3-etil-2,4-dimetil")
        if (prefijoSinLocFinal) {
            const reRad = /(?:^|-)([0-9,]+)?-?(di|tri|tetra|penta|hexa)?(metil|etil|propil|butil)(?=$|-|[0-9])/g;
            let match;
            while ((match = reRad.exec(prefijoSinLocFinal)) !== null) {
                const locs = match[1] ? match[1].split(',').map(Number) : [cyclic ? 1 : 2];
                const rType = match[3];
                for (const p of locs) {
                    if (p < 1 || p > n) return { ok: false, error: `Radical ${rType} en C${p} está fuera de ${cyclic ? 'el anillo' : 'la cadena'} de ${n} carbonos.` };
                    radicals.push({ pos: p, type: rType });
                }
            }
            if (!radicals.length) {
                return { ok: false, error: `No se pudo interpretar el prefijo "${prefijoSinLocFinal}". Usa radicales metil, etil, propil o butil separados por guiones.` };
            }
        }

        const mol = { n, cyclic, bonds, radicals };
        const val = validarTetravalencia(mol);
        if (!val.valido) {
            return { ok: false, error: `Error de tetravalencia: ${val.errores.join('; ')}.` };
        }

        return { ok: true, mol, info: generarNombreIUPAC(mol) };
    }

    // =========================================================================
    // RENDERIZADOR SVG DE ALTA RESOLUCIÓN CON SUBÍNDICES REALES (<tspan>)
    // =========================================================================
    function svgSubText(x, y, base, sub, fill = '#fff', size = 12) {
        if (!sub || sub === 1) {
            return `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${size}" font-weight="800">${base}</text>`;
        }
        return `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${size}" font-weight="800">${base}<tspan dy="4" font-size="${Math.round(size * 0.72)}">${sub}</tspan><tspan dy="-4"></tspan></text>`;
    }

    function renderMoleculaSVG(mol, opciones = {}) {
        const estilo = opciones.estilo || 'semi'; // 'semi' | 'esqueletica'
        const mostrarNum = opciones.mostrarNum !== false;
        const val = validarTetravalencia(mol);

        if (mol.cyclic) {
            const n = mol.n;
            const R = n === 3 ? 72 : (n === 4 ? 84 : (n <= 6 ? 98 : (n <= 9 ? 116 : (n <= 12 ? 132 : 148))));
            const maxRadC = (mol.radicals || []).reduce((mx, r) => Math.max(mx, RADICALES_INFO[r.type].c), 0);
            const pad = 75 + maxRadC * 36;
            const size = Math.max(420, Math.round((R + pad) * 2));
            const width = Math.max(680, size);
            const height = Math.min(540, size);
            const cx = width / 2;
            const cy = height / 2;

            const coords = [];
            for (let i = 0; i < n; i++) {
                const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
                coords.push({ x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang), ang });
            }

            let lines = '';
            let nodes = '';

            // Enlaces del anillo (i -> (i+1)%n)
            for (let i = 0; i < n; i++) {
                const p1 = coords[i], p2 = coords[(i + 1) % n];
                const ord = mol.bonds[i + 1] || 1;
                const dx = p2.x - p1.x, dy = p2.y - p1.y;
                const len = Math.hypot(dx, dy) || 1;
                // Vector unitario hacia el centro del polígono
                const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
                const toCx = cx - mx, toCy = cy - my;
                const toLen = Math.hypot(toCx, toCy) || 1;
                const inX = toCx / toLen, inY = toCy / toLen;

                if (ord === 1) {
                    lines += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>`;
                } else if (ord === 2) {
                    const shrink = 0.14;
                    const q1x = p1.x + dx * shrink + inX * 7.5, q1y = p1.y + dy * shrink + inY * 7.5;
                    const q2x = p2.x - dx * shrink + inX * 7.5, q2y = p2.y - dy * shrink + inY * 7.5;
                    lines += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#c084fc" stroke-width="3.2" stroke-linecap="round"/>`;
                    lines += `<line x1="${q1x}" y1="${q1y}" x2="${q2x}" y2="${q2y}" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>`;
                } else {
                    const shrink = 0.14;
                    lines += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#ff3b6b" stroke-width="2.6" stroke-linecap="round"/>`;
                    lines += `<line x1="${p1.x + dx * shrink + inX * 7}" y1="${p1.y + dy * shrink + inY * 7}" x2="${p2.x - dx * shrink + inX * 7}" y2="${p2.y - dy * shrink + inY * 7}" stroke="#ff3b6b" stroke-width="2.5" stroke-linecap="round"/>`;
                    lines += `<line x1="${p1.x - inX * 7}" y1="${p1.y - inY * 7}" x2="${p2.x - inX * 7}" y2="${p2.y - inY * 7}" stroke="#ff3b6b" stroke-width="2.5" stroke-linecap="round"/>`;
                }
            }

            // Radicales radiales hacia afuera del anillo
            for (let i = 0; i < n; i++) {
                const rads = (mol.radicals || []).filter(r => r.pos === i + 1);
                rads.forEach((r, ri) => {
                    const info = RADICALES_INFO[r.type];
                    const spread = rads.length > 1 ? (ri === 0 ? -0.34 : 0.34) : 0;
                    const baseAng = coords[i].ang + spread;
                    let px = coords[i].x, py = coords[i].y;

                    info.svgParts.forEach((part, pi) => {
                        const segLen = estilo === 'esqueletica' ? 32 : 40;
                        const zig = pi === 0 ? 0 : (pi % 2 === 1 ? 0.32 : -0.32);
                        const segAng = baseAng + zig;
                        const nx = px + segLen * Math.cos(segAng);
                        const ny = py + segLen * Math.sin(segAng);
                        lines += `<line x1="${px}" y1="${py}" x2="${nx}" y2="${ny}" stroke="${info.color}" stroke-width="2.8" stroke-linecap="round"/>`;
                        if (estilo === 'semi') {
                            nodes += `<rect x="${nx - 17}" y="${ny - 12}" width="34" height="24" rx="7" fill="#0b0f19" stroke="${info.color}" stroke-width="1.8"/>`;
                            nodes += svgSubText(nx, ny + 4, part[0], part[1], info.color, 10.5);
                        }
                        px = nx; py = ny;
                    });
                });
            }

            // Nodos del anillo
            for (let i = 0; i < n; i++) {
                const { x, y, ang } = coords[i];
                const h = val.hPorC[i];
                const bPrev = mol.bonds[i === 0 ? n : i] || 1;
                const bNext = mol.bonds[i + 1] || 1;
                const invalido = bPrev + bNext + (mol.radicals || []).filter(r => r.pos === i + 1).length > 4;

                if (estilo === 'semi') {
                    const baseTxt = h === 0 ? 'C' : 'CH';
                    const rC = n >= 12 ? 17 : 19;
                    nodes += `<circle cx="${x}" cy="${y}" r="${rC}" fill="#0b0f19" stroke="${invalido ? '#ff3b6b' : '#00f2fe'}" stroke-width="2.3"/>`;
                    nodes += svgSubText(x, y + 4, baseTxt, h === 0 ? 0 : h, invalido ? '#ff3b6b' : '#ffffff', n >= 12 ? 10.5 : 11.5);
                } else {
                    nodes += `<circle cx="${x}" cy="${y}" r="4.5" fill="${invalido ? '#ff3b6b' : '#00f2fe'}"/>`;
                }

                if (mostrarNum) {
                    const offsetIn = estilo === 'semi' ? (n <= 4 ? 26 : 30) : 16;
                    const nxNum = x - offsetIn * Math.cos(ang);
                    const nyNum = y - offsetIn * Math.sin(ang) + 4;
                    nodes += `<text x="${nxNum}" y="${nyNum}" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="800">${i + 1}</text>`;
                }
            }

            return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="min-width:${width}px; height:${Math.min(390, height)}px; display:block; margin:auto;">${lines}${nodes}</svg>`;
        }

        const n = mol.n;
        const stepX = n <= 8 ? 78 : (n <= 12 ? 68 : 62);
        const padX = 65;
        const width = Math.max(680, padX * 2 + (n - 1) * stepX);
        const cy = 165;
        const height = 330;

        let lines = '';
        let nodes = '';

        // Coordenadas cadena principal (zig-zag)
        const coords = [];
        for (let i = 0; i < n; i++) {
            const x = padX + i * stepX;
            const y = cy + (i % 2 === 0 ? -18 : 18);
            coords.push({ x, y });
        }

        // Enlaces de la cadena principal
        for (let i = 0; i < n - 1; i++) {
            const p1 = coords[i], p2 = coords[i + 1];
            const ord = mol.bonds[i + 1] || 1;
            const dx = p2.x - p1.x, dy = p2.y - p1.y;
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len, ny = dx / len;

            if (ord === 1) {
                lines += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>`;
            } else if (ord === 2) {
                lines += `<line x1="${p1.x + nx * 4.5}" y1="${p1.y + ny * 4.5}" x2="${p2.x + nx * 4.5}" y2="${p2.y + ny * 4.5}" stroke="#c084fc" stroke-width="3.2" stroke-linecap="round"/>`;
                lines += `<line x1="${p1.x - nx * 4.5}" y1="${p1.y - ny * 4.5}" x2="${p2.x - nx * 4.5}" y2="${p2.y - ny * 4.5}" stroke="#c084fc" stroke-width="3.2" stroke-linecap="round"/>`;
            } else {
                lines += `<line x1="${p1.x + nx * 6.5}" y1="${p1.y + ny * 6.5}" x2="${p2.x + nx * 6.5}" y2="${p2.y + ny * 6.5}" stroke="#ff3b6b" stroke-width="2.6" stroke-linecap="round"/>`;
                lines += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#ff3b6b" stroke-width="2.6" stroke-linecap="round"/>`;
                lines += `<line x1="${p1.x - nx * 6.5}" y1="${p1.y - ny * 6.5}" x2="${p2.x - nx * 6.5}" y2="${p2.y - ny * 6.5}" stroke="#ff3b6b" stroke-width="2.6" stroke-linecap="round"/>`;
            }
        }

        // Radicales (hacia arriba o abajo según zig-zag; si hay 2 en el mismo C, uno arriba y uno abajo)
        for (let i = 0; i < n; i++) {
            const rads = (mol.radicals || []).filter(r => r.pos === i + 1);
            rads.forEach((r, ri) => {
                const info = RADICALES_INFO[r.type];
                const dir = ri === 0 ? (i % 2 === 0 ? -1 : 1) : (i % 2 === 0 ? 1 : -1);
                let px = coords[i].x, py = coords[i].y;

                info.svgParts.forEach((part, pi) => {
                    const segLen = estilo === 'esqueletica' ? 32 : 38;
                    const nx = px + (pi === 0 ? 0 : (pi % 2 === 1 ? 16 : -16));
                    const ny = py + dir * segLen;
                    lines += `<line x1="${px}" y1="${py}" x2="${nx}" y2="${ny}" stroke="${info.color}" stroke-width="2.8" stroke-linecap="round"/>`;
                    if (estilo === 'semi') {
                        nodes += `<rect x="${nx - 17}" y="${ny - 12}" width="34" height="24" rx="7" fill="#0b0f19" stroke="${info.color}" stroke-width="1.8"/>`;
                        nodes += svgSubText(nx, ny + 4, part[0], part[1], info.color, 10.5);
                    }
                    px = nx; py = ny;
                });
            });
        }

        // Nodos de la cadena principal
        for (let i = 0; i < n; i++) {
            const { x, y } = coords[i];
            const h = val.hPorC[i];
            const invalido = (i > 0 ? (mol.bonds[i] || 1) : 0) + (i < n - 1 ? (mol.bonds[i + 1] || 1) : 0) + (mol.radicals || []).filter(r => r.pos === i + 1).length > 4;

            if (estilo === 'semi') {
                const baseTxt = h === 0 ? 'C' : 'CH';
                nodes += `<circle cx="${x}" cy="${y}" r="20" fill="#0b0f19" stroke="${invalido ? '#ff3b6b' : '#00f2fe'}" stroke-width="2.4"/>`;
                nodes += svgSubText(x, y + 4, baseTxt, h === 0 ? 0 : h, invalido ? '#ff3b6b' : '#ffffff', 12);
            } else {
                nodes += `<circle cx="${x}" cy="${y}" r="4.5" fill="${invalido ? '#ff3b6b' : '#00f2fe'}"/>`;
            }

            if (mostrarNum) {
                const nyNum = i % 2 === 0 ? y + 32 : y - 24;
                nodes += `<text x="${x}" y="${nyNum}" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="800">${i + 1}</text>`;
            }
        }

        return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="min-width:${width}px; height:310px; display:block; margin:auto;">${lines}${nodes}</svg>`;
    }

    // =========================================================================
    // BANCO PRECARGADO OFFLINE (120 COMPUESTOS VARIADOS) + GENERADOR INFINITO
    // =========================================================================
    const BANCO_OFFLINE_120 = (function construirBanco120() {
        const lista = [];
        const vistos = new Set();
        function add(mol) {
            if (!validarTetravalencia(mol).valido) return;
            const info = generarNombreIUPAC(mol);
            if (!vistos.has(info.nombre)) {
                vistos.add(info.nombre);
                lista.push({ mol: info.molCanon, nombre: info.nombre, tipo: info.tipoFam, esCiclico: info.esCiclico, hasRad: info.molCanon.radicals.length > 0 });
            }
        }
        // 1. Alcanos lineales C1..C15 (15)
        for (let n = 1; n <= 15; n++) add({ n, bonds: {}, radicals: [] });
        // 2. Alcanos ramificados emblemáticos y variados (35)
        const alcRads = [
            { n: 3, radicals: [{ pos: 2, type: 'metil' }] },
            { n: 3, radicals: [{ pos: 2, type: 'metil' }, { pos: 2, type: 'metil' }] },
            { n: 4, radicals: [{ pos: 2, type: 'metil' }] },
            { n: 4, radicals: [{ pos: 2, type: 'metil' }, { pos: 3, type: 'metil' }] },
            { n: 4, radicals: [{ pos: 2, type: 'metil' }, { pos: 2, type: 'metil' }] },
            { n: 5, radicals: [{ pos: 2, type: 'metil' }] },
            { n: 5, radicals: [{ pos: 3, type: 'metil' }] },
            { n: 5, radicals: [{ pos: 3, type: 'etil' }] },
            { n: 5, radicals: [{ pos: 2, type: 'metil' }, { pos: 4, type: 'metil' }] },
            { n: 5, radicals: [{ pos: 2, type: 'metil' }, { pos: 2, type: 'metil' }, { pos: 4, type: 'metil' }] }, // Isooctano
            { n: 6, radicals: [{ pos: 3, type: 'etil' }, { pos: 2, type: 'metil' }] },
            { n: 6, radicals: [{ pos: 3, type: 'etil' }, { pos: 2, type: 'metil' }, { pos: 4, type: 'metil' }] },
            { n: 6, radicals: [{ pos: 2, type: 'metil' }, { pos: 5, type: 'metil' }] },
            { n: 6, radicals: [{ pos: 3, type: 'metil' }, { pos: 3, type: 'metil' }] },
            { n: 7, radicals: [{ pos: 4, type: 'etil' }, { pos: 2, type: 'metil' }] },
            { n: 7, radicals: [{ pos: 3, type: 'etil' }, { pos: 5, type: 'metil' }] },
            { n: 7, radicals: [{ pos: 4, type: 'propil' }] },
            { n: 7, radicals: [{ pos: 2, type: 'metil' }, { pos: 3, type: 'metil' }, { pos: 5, type: 'metil' }] },
            { n: 8, radicals: [{ pos: 4, type: 'etil' }, { pos: 2, type: 'metil' }, { pos: 6, type: 'metil' }] },
            { n: 8, radicals: [{ pos: 4, type: 'propil' }, { pos: 3, type: 'metil' }] },
            { n: 8, radicals: [{ pos: 3, type: 'etil' }, { pos: 5, type: 'etil' }] },
            { n: 9, radicals: [{ pos: 5, type: 'butil' }] },
            { n: 9, radicals: [{ pos: 4, type: 'etil' }, { pos: 5, type: 'propil' }] },
            { n: 9, radicals: [{ pos: 3, type: 'etil' }, { pos: 2, type: 'metil' }, { pos: 7, type: 'metil' }] },
            { n: 10, radicals: [{ pos: 5, type: 'etil' }, { pos: 3, type: 'metil' }] },
            { n: 10, radicals: [{ pos: 4, type: 'propil' }, { pos: 2, type: 'metil' }] },
            { n: 11, radicals: [{ pos: 4, type: 'etil' }, { pos: 6, type: 'metil' }] },
            { n: 12, radicals: [{ pos: 5, type: 'etil' }, { pos: 3, type: 'metil' }, { pos: 8, type: 'metil' }] },
            { n: 13, radicals: [{ pos: 6, type: 'propil' }, { pos: 4, type: 'metil' }] },
            { n: 14, radicals: [{ pos: 5, type: 'etil' }, { pos: 7, type: 'metil' }] },
            { n: 15, radicals: [{ pos: 6, type: 'etil' }, { pos: 3, type: 'metil' }] }
        ];
        alcRads.forEach(x => add({ n: x.n, bonds: {}, radicals: x.radicals }));

        // 3. Alquenos (monoenos, dienos, trienos, con y sin radicales) (45)
        for (let n = 2; n <= 12; n++) {
            add({ n, bonds: { 1: 2 }, radicals: [] });
            if (n >= 4) add({ n, bonds: { 2: 2 }, radicals: [] });
            if (n >= 6) add({ n, bonds: { 3: 2 }, radicals: [] });
        }
        const alqEspeciales = [
            { n: 4, bonds: { 1: 2, 3: 2 }, radicals: [] }, // 1,3-butadieno
            { n: 4, bonds: { 1: 2, 3: 2 }, radicals: [{ pos: 2, type: 'metil' }] }, // isopreno
            { n: 5, bonds: { 1: 2, 3: 2 }, radicals: [] },
            { n: 5, bonds: { 1: 2, 4: 2 }, radicals: [{ pos: 3, type: 'metil' }] },
            { n: 6, bonds: { 1: 2, 3: 2, 5: 2 }, radicals: [] }, // 1,3,5-hexatrieno
            { n: 6, bonds: { 1: 2, 4: 2 }, radicals: [{ pos: 3, type: 'etil' }] },
            { n: 6, bonds: { 2: 2 }, radicals: [{ pos: 4, type: 'metil' }, { pos: 5, type: 'metil' }] },
            { n: 7, bonds: { 1: 2, 5: 2 }, radicals: [{ pos: 4, type: 'etil' }, { pos: 3, type: 'metil' }] },
            { n: 8, bonds: { 2: 2, 5: 2 }, radicals: [{ pos: 4, type: 'etil' }, { pos: 7, type: 'metil' }] },
            { n: 9, bonds: { 1: 2, 4: 2, 7: 2 }, radicals: [{ pos: 6, type: 'metil' }] },
            { n: 10, bonds: { 2: 2, 6: 2 }, radicals: [{ pos: 4, type: 'etil' }, { pos: 8, type: 'metil' }] },
            { n: 12, bonds: { 3: 2 }, radicals: [{ pos: 5, type: 'etil' }, { pos: 2, type: 'metil' }] },
            { n: 14, bonds: { 2: 2, 8: 2 }, radicals: [{ pos: 5, type: 'metil' }] },
            { n: 15, bonds: { 1: 2 }, radicals: [{ pos: 4, type: 'etil' }] }
        ];
        alqEspeciales.forEach(x => add(x));

        // 4. Alquinos (monoinos y diinos, con y sin radicales) (30+)
        for (let n = 2; n <= 12; n++) {
            add({ n, bonds: { 1: 3 }, radicals: [] });
            if (n >= 4) add({ n, bonds: { 2: 3 }, radicals: [] });
        }
        const alqTriples = [
            { n: 5, bonds: { 1: 3 }, radicals: [{ pos: 3, type: 'metil' }] },
            { n: 6, bonds: { 1: 3, 5: 3 }, radicals: [] },
            { n: 6, bonds: { 2: 3 }, radicals: [{ pos: 4, type: 'metil' }, { pos: 5, type: 'metil' }] },
            { n: 7, bonds: { 1: 3 }, radicals: [{ pos: 4, type: 'etil' }, { pos: 3, type: 'metil' }] },
            { n: 8, bonds: { 2: 3, 6: 3 }, radicals: [{ pos: 4, type: 'metil' }] },
            { n: 9, bonds: { 3: 3 }, radicals: [{ pos: 5, type: 'etil' }, { pos: 2, type: 'metil' }] },
            { n: 10, bonds: { 1: 3, 7: 3 }, radicals: [{ pos: 5, type: 'etil' }] },
            { n: 13, bonds: { 2: 3 }, radicals: [{ pos: 6, type: 'etil' }, { pos: 4, type: 'metil' }] },
            { n: 15, bonds: { 3: 3 }, radicals: [{ pos: 7, type: 'metil' }] }
        ];
        alqTriples.forEach(x => add(x));

        // 5. Hidrocarburos Cíclicos (Cicloalcanos, Cicloalquenos, Ciclodienos, Benceno y con radicales) (26+)
        for (let n = 3; n <= 12; n++) add({ n, cyclic: true, bonds: {}, radicals: [] });
        const ciclicosEsp = [
            { n: 5, cyclic: true, bonds: {}, radicals: [{ pos: 1, type: 'metil' }] },
            { n: 5, cyclic: true, bonds: {}, radicals: [{ pos: 1, type: 'etil' }, { pos: 3, type: 'metil' }] },
            { n: 6, cyclic: true, bonds: {}, radicals: [{ pos: 1, type: 'metil' }] },
            { n: 6, cyclic: true, bonds: {}, radicals: [{ pos: 1, type: 'metil' }, { pos: 2, type: 'metil' }] },
            { n: 6, cyclic: true, bonds: {}, radicals: [{ pos: 1, type: 'etil' }, { pos: 3, type: 'metil' }] },
            { n: 6, cyclic: true, bonds: {}, radicals: [{ pos: 1, type: 'etil' }, { pos: 2, type: 'metil' }, { pos: 4, type: 'metil' }] },
            { n: 6, cyclic: true, bonds: { 1: 2 }, radicals: [] },
            { n: 6, cyclic: true, bonds: { 1: 2 }, radicals: [{ pos: 3, type: 'metil' }] },
            { n: 6, cyclic: true, bonds: { 1: 2, 3: 2 }, radicals: [] },
            { n: 6, cyclic: true, bonds: { 1: 2, 3: 2, 5: 2 }, radicals: [] }, // benceno
            { n: 6, cyclic: true, bonds: { 1: 2, 3: 2, 5: 2 }, radicals: [{ pos: 1, type: 'metil' }] }, // tolueno
            { n: 6, cyclic: true, bonds: { 1: 2, 3: 2, 5: 2 }, radicals: [{ pos: 1, type: 'etil' }, { pos: 3, type: 'metil' }] },
            { n: 7, cyclic: true, bonds: { 1: 2 }, radicals: [{ pos: 4, type: 'etil' }] },
            { n: 8, cyclic: true, bonds: { 1: 2, 5: 2 }, radicals: [{ pos: 3, type: 'metil' }] },
            { n: 8, cyclic: true, bonds: { 1: 3 }, radicals: [] },
            { n: 10, cyclic: true, bonds: {}, radicals: [{ pos: 1, type: 'propil' }, { pos: 4, type: 'metil' }] }
        ];
        ciclicosEsp.forEach(x => add(x));

        return lista;
    })();

    function generarCompuestoInfinito(filtroFamilia) {
        const fam = filtroFamilia === 'libre'
            ? ['alcano', 'alqueno', 'alquino', 'radicales', 'ciclico'][Math.floor(Math.random() * 5)]
            : filtroFamilia;

        if (fam === 'ciclico') {
            const n = 3 + Math.floor(Math.random() * 8); // anillo de 3 a 10 C
            const bonds = {};
            const radicals = [];
            const rTipo = Math.random();
            if (n === 6 && rTipo < 0.16) {
                bonds[1] = 2; bonds[3] = 2; bonds[5] = 2; // benceno
            } else if (n >= 5 && rTipo < 0.55) {
                bonds[1] = 2;
                if (n >= 6 && Math.random() < 0.35) bonds[3] = 2;
            } else if (n >= 8 && rTipo < 0.7) {
                bonds[1] = 3;
            }
            const numRads = 1 + Math.floor(Math.random() * 2);
            for (let r = 0; r < numRads; r++) {
                const pos = 1 + Math.floor(Math.random() * n);
                const rType = ['metil', 'etil', 'propil'][Math.floor(Math.random() * (n >= 6 ? 3 : 2))];
                const prueba = clonarMolecula({ n, cyclic: true, bonds, radicals: [...radicals, { pos, type: rType }] });
                if (validarTetravalencia(prueba).valido) radicals.push({ pos, type: rType });
            }
            return generarNombreIUPAC({ n, cyclic: true, bonds, radicals });
        }

        const n = 4 + Math.floor(Math.random() * 10); // 4 a 13 carbonos (hasta 15 con radicales)
        const bonds = {};
        const radicals = [];

        if (fam === 'alqueno' || (fam === 'radicales' && Math.random() < 0.45)) {
            const cant = n >= 6 && Math.random() < 0.4 ? 2 : 1;
            for (let k = 0; k < cant; k++) {
                const pos = 1 + Math.floor(Math.random() * (n - 1));
                if (!bonds[pos] && !bonds[pos - 1] && !bonds[pos + 1]) bonds[pos] = 2;
            }
        } else if (fam === 'alquino' || (fam === 'radicales' && Math.random() < 0.25)) {
            const pos = 1 + Math.floor(Math.random() * (n - 1));
            bonds[pos] = 3;
        }

        // Agregar 1 a 3 radicales respetando tetravalencia y que no alarguen la cadena principal
        const numRads = fam === 'radicales' ? (2 + Math.floor(Math.random() * 2)) : (1 + Math.floor(Math.random() * 2));
        for (let r = 0; r < numRads; r++) {
            const pos = 2 + Math.floor(Math.random() * Math.max(1, n - 2));
            const maxLenRad = Math.min(pos - 1, n - pos);
            if (maxLenRad < 1) continue;
            const tiposValidos = ['metil'];
            if (maxLenRad >= 2) tiposValidos.push('etil');
            if (maxLenRad >= 3 && Math.random() < 0.35) tiposValidos.push('propil');
            const rType = tiposValidos[Math.floor(Math.random() * tiposValidos.length)];

            const prueba = clonarMolecula({ n, bonds, radicals: [...radicals, { pos, type: rType }] });
            if (validarTetravalencia(prueba).valido) {
                radicals.push({ pos, type: rType });
            }
        }

        return generarNombreIUPAC({ n, bonds, radicals });
    }

    const fase2 = {
        titulo: 'Carbón3D PRO: Arquitecto Molecular & Motor IUPAC (1–15 Carbonos)',
        descripcion: 'Dibuja cualquier hidrocarburo escribiendo su nombre IUPAC, construye cadenas de hasta 15 carbonos con radicales y múltiples enlaces, o entrena en el Reto Evaluable Infinito / Banco Offline (120+ compuestos).',
        render: function (stage) {
            stage.innerHTML = `
                <!-- MODO LABORATORIO LIBRE -->
                <div id="c3-libre-wrap">
                    <!-- Barra superior de entrada IUPAC manual -->
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(0,242,254,0.35); border-radius:14px; padding:16px; margin-bottom:16px;">
                        <div style="font-size:0.82rem; color:#00f2fe; font-weight:800; margin-bottom:8px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                            <span><i class="fa-solid fa-keyboard"></i> GENERADOR DESDE NOMBRE IUPAC (Escribe un compuesto y presiona Dibujar)</span>
                            <span style="color:#94a3b8; font-weight:500;">Soporta 1–15 C, radicales (metil, etil, propil, butil) y dienos/trienos/alquinos</span>
                        </div>
                        <div style="display:flex; gap:10px; flex-wrap:wrap;">
                            <input type="text" id="c3-iupac-in" placeholder="Ej: 3-etil-2,4-dimetilhexano  |  4-etil-2-metil-1,3-hexadieno  |  pentadecano"
                                   style="flex:1; min-width:250px; padding:11px 14px; border-radius:10px; background:#060a14; color:#fff; border:1px solid rgba(0,242,254,0.4); font-size:0.95rem; font-family:'Fira Code',monospace;">
                            <button id="c3-btn-draw" class="ps-btn-primary" style="padding:10px 20px;">
                                <i class="fa-solid fa-wand-magic-sparkles"></i> Dibujar Compuesto
                            </button>
                        </div>
                        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px; align-items:center;">
                            <span style="font-size:0.75rem; color:#94a3b8;">Ejemplos rápidos:</span>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__c3Quick('2,2,4-trimetilpentano')">2,2,4-trimetilpentano</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__c3Quick('3-etil-2,4-dimetilhexano')">3-etil-2,4-dimetilhexano</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__c3Quick('4-etil-2-metil-1,3-hexadieno')">4-etil-2-metil-1,3-hexadieno</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__c3Quick('4-metil-2-heptino')">4-metil-2-heptino</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__c3Quick('1-etil-3-metilciclohexano')">1-etil-3-metilciclohexano</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__c3Quick('1,3-ciclohexadieno')">1,3-ciclohexadieno</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__c3Quick('benceno')">benceno</button>
                            <button class="ps-phase-btn" style="padding:4px 9px; font-size:0.74rem;" onclick="window.__c3Quick('5-etil-3-metilpentadecano')">5-etil-3-metilpentadecano</button>
                        </div>
                        <div id="c3-parse-err" class="ps-feedback-box" style="margin-top:8px; padding:10px; font-size:0.84rem;"></div>
                    </div>

                    <div style="display:grid; grid-template-columns: 310px 1fr; gap:18px; align-items:start;">
                        <!-- Panel Constructor Manual -->
                        <div style="background:rgba(11,15,25,0.88); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
                                <button id="c3-topo-open" class="ps-mode-pill active" style="padding:6px 8px; font-size:0.76rem; justify-content:center;"><i class="fa-solid fa-wave-square"></i> Cadena Abierta</button>
                                <button id="c3-topo-ring" class="ps-mode-pill" style="padding:6px 8px; font-size:0.76rem; justify-content:center;"><i class="fa-solid fa-draw-polygon"></i> Anillo Cíclico</button>
                            </div>
                            <div>
                                <div style="display:flex; justify-content:space-between; font-size:0.82rem;">
                                    <span id="c3-n-lbl">Cadena Principal (1–15 C)</span>
                                    <strong id="c3-n-v" style="color:#00f2fe;">6 C (Hex)</strong>
                                </div>
                                <input type="range" id="c3-n" min="1" max="15" step="1" value="6" style="width:100%; accent-color:#00f2fe;">
                            </div>

                            <!-- Agregar Enlace Doble / Triple en cualquier posición -->
                            <div style="background:rgba(168,85,247,0.08); border:1px solid rgba(168,85,247,0.3); border-radius:10px; padding:10px;">
                                <div style="font-size:0.76rem; color:#c084fc; font-weight:800; margin-bottom:6px;">ENLACES MÚLTIPLES (C<sub>i</sub>−C<sub>i+1</sub>)</div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:6px;">
                                    <select id="c3-bpos" style="padding:6px; border-radius:6px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.8rem;"></select>
                                    <select id="c3-bord" style="padding:6px; border-radius:6px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.8rem;">
                                        <option value="2">Doble (=)</option>
                                        <option value="3">Triple (≡)</option>
                                        <option value="1">Simple (−)</option>
                                    </select>
                                </div>
                                <button id="c3-set-bond" class="ps-btn-print" style="width:100%; justify-content:center; padding:6px; font-size:0.78rem;">Aplicar Enlace</button>
                            </div>

                            <!-- Agregar Radical en cualquier posición -->
                            <div style="background:rgba(0,242,254,0.08); border:1px solid rgba(0,242,254,0.3); border-radius:10px; padding:10px;">
                                <div style="font-size:0.76rem; color:#00f2fe; font-weight:800; margin-bottom:6px;">AGREGAR RADICAL ALQUILO</div>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:6px;">
                                    <select id="c3-rpos" style="padding:6px; border-radius:6px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.8rem;"></select>
                                    <select id="c3-rtype" style="padding:6px; border-radius:6px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.8rem;">
                                        <option value="metil">Metil (−CH₃)</option>
                                        <option value="etil">Etil (−CH₂CH₃)</option>
                                        <option value="propil">Propil (−C₃H₇)</option>
                                        <option value="butil">Butil (−C₄H₉)</option>
                                    </select>
                                </div>
                                <div style="display:flex; gap:6px;">
                                    <button id="c3-add-rad" class="ps-btn-print" style="flex:1; justify-content:center; padding:6px; font-size:0.78rem;">+ Radical</button>
                                    <button id="c3-clear-mol" class="ps-btn-print" style="padding:6px 10px; font-size:0.78rem;" title="Limpiar radicales y enlaces"><i class="fa-solid fa-eraser"></i></button>
                                </div>
                            </div>

                            <!-- Ficha Técnica y Uso Real -->
                            <div style="background:rgba(0,0,0,0.5); border:1px solid rgba(0,242,254,0.25); border-radius:10px; padding:12px; font-size:0.82rem; display:flex; flex-direction:column; gap:6px;">
                                <div>Nombre IUPAC: <strong id="c3-iupac" style="color:#00f2fe; font-size:0.92rem;"></strong></div>
                                <div>Fórmula Molecular: <strong id="c3-form" style="color:#c084fc; font-family:'Fira Code',monospace; font-size:0.98rem;"></strong></div>
                                <div>Masa Molar: <strong id="c3-mm" style="color:#e2e8f0;"></strong></div>
                                <div>P. Ebullición aprox.: <strong id="c3-te" style="color:#f59e0b;"></strong></div>
                                <div style="border-top:1px solid rgba(255,255,255,0.1); padding-top:6px; margin-top:2px;">
                                    <span style="color:#2ecc71; font-weight:700;"><i class="fa-solid fa-industry"></i> Uso / Aplicación:</span>
                                    <div id="c3-uso" style="color:#cbd5e1; font-size:0.78rem; line-height:1.45; margin-top:2px;"></div>
                                </div>
                            </div>
                        </div>

                        <!-- Lienzo Grande + Fórmula Semidesarrollada con Subíndices -->
                        <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.28); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px; min-width:0;">
                            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                                <span style="font-size:0.8rem; color:#94a3b8; font-weight:700;"><i class="fa-solid fa-diagram-project" style="color:#00f2fe;"></i> VISOR MOLECULAR DE ALTA DEFINICIÓN</span>
                                <div style="display:flex; gap:8px; align-items:center;">
                                    <button id="c3-style-semi" class="ps-mode-pill active" style="padding:5px 10px; font-size:0.76rem;">Semidesarrollada</button>
                                    <button id="c3-style-esq" class="ps-mode-pill" style="padding:5px 10px; font-size:0.76rem;">Esquelética</button>
                                    <label style="font-size:0.76rem; color:#cbd5e1; display:inline-flex; align-items:center; gap:5px; cursor:pointer;">
                                        <input type="checkbox" id="c3-show-num" checked style="accent-color:#f59e0b;"> Numerar C
                                    </label>
                                </div>
                            </div>
                            <div id="c3-svg-wrap" style="overflow-x:auto; background:#060a14; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:10px;"></div>
                            <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 14px;">
                                <div style="font-size:0.72rem; color:#94a3b8; text-transform:uppercase; margin-bottom:4px;">Fórmula Semidesarrollada (Subíndices reales)</div>
                                <div id="c3-cond" style="font-family:'Fira Code',monospace; font-size:1.02rem; color:#f8fafc; overflow-x:auto; white-space:nowrap;"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- MODO RETO EVALUABLE (INFINITO + BANCO OFFLINE 120 COMPUESTOS) -->
                <div id="c3-reto-wrap" style="display:none;">
                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(245,158,11,0.35); border-radius:14px; padding:16px; margin-bottom:16px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
                            <div style="font-size:0.9rem; color:#f59e0b; font-weight:800;">
                                <i class="fa-solid fa-trophy"></i> RETO DE NOMENCLATURA IUPAC (Offline: ${BANCO_OFFLINE_120.length} precargados • Online/Local: Infinitos)
                            </div>
                            <div style="display:flex; gap:10px; align-items:center;">
                                <span id="c3r-streak" style="background:rgba(46,204,113,0.16); color:#2ecc71; border:1px solid #2ecc71; padding:4px 12px; border-radius:999px; font-size:0.8rem; font-weight:800;">Racha: 0</span>
                                <span id="c3r-score" style="background:rgba(0,242,254,0.14); color:#00f2fe; border:1px solid #00f2fe; padding:4px 12px; border-radius:999px; font-size:0.8rem; font-weight:800;">Aciertos: 0</span>
                            </div>
                        </div>

                        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                            <select id="c3r-fam" style="padding:8px 12px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.84rem;">
                                <option value="libre">Familia: Libre (Cualquiera)</option>
                                <option value="alcano">Solo Alcanos</option>
                                <option value="alqueno">Solo Alquenos (incl. dienos)</option>
                                <option value="alquino">Solo Alquinos (incl. diinos)</option>
                                <option value="ciclico">Solo Cíclicos (Cicloalcanos / Cicloalquenos / Benceno)</option>
                                <option value="radicales">Con Múltiples Radicales (Jerarquía Alfabética)</option>
                            </select>
                            <select id="c3r-src" style="padding:8px 12px; border-radius:8px; background:#0f172a; color:#fff; border:1px solid rgba(255,255,255,0.2); font-size:0.84rem;">
                                <option value="infinito">Modo: Generador Infinito</option>
                                <option value="banco">Modo: Banco Curado Offline (${BANCO_OFFLINE_120.length} compuestos)</option>
                            </select>
                            <label style="font-size:0.8rem; color:#cbd5e1; display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                                <input type="checkbox" id="c3r-pista-num" style="accent-color:#f59e0b;"> Mostrar numeración (pista)
                            </label>
                            <button id="c3r-new" class="ps-btn-print" style="margin-left:auto;"><i class="fa-solid fa-shuffle"></i> Nuevo Compuesto</button>
                        </div>
                    </div>

                    <div style="background:rgba(11,15,25,0.92); border:1px solid rgba(0,242,254,0.25); border-radius:14px; padding:16px; margin-bottom:16px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
                            <span style="font-size:0.82rem; color:#00f2fe; font-weight:700;">OBSERVA LA ESTRUCTURA Y ESCRIBE SU NOMBRE IUPAC COMPLETO:</span>
                            <span id="c3r-formula-hint" style="font-family:'Fira Code',monospace; color:#c084fc; font-weight:700; font-size:0.9rem;"></span>
                        </div>
                        <div id="c3r-svg-wrap" style="overflow-x:auto; background:#060a14; border-radius:12px; padding:10px; border:1px solid rgba(255,255,255,0.08);"></div>
                    </div>

                    <div style="background:rgba(11,15,25,0.9); border:1px solid rgba(255,255,255,0.12); border-radius:14px; padding:16px;">
                        <div style="display:flex; gap:10px; flex-wrap:wrap;">
                            <input type="text" id="c3r-ans" placeholder="Escribe el nombre IUPAC aquí (ej: 3-etil-2-metil-1-penteno)..."
                                   style="flex:1; min-width:240px; padding:11px 14px; border-radius:10px; background:#060a14; color:#fff; border:1px solid rgba(245,158,11,0.45); font-size:0.95rem; font-family:'Fira Code',monospace;">
                            <button id="c3r-check" class="ps-btn-primary" style="padding:10px 22px;"><i class="fa-solid fa-check-double"></i> Validar Nombre</button>
                        </div>
                        <div id="c3r-fb" class="ps-feedback-box" style="margin-top:12px;"></div>
                    </div>
                </div>
            `;

            // --- ESTADO LABORATORIO LIBRE ---
            let molLibre = { n: 6, cyclic: false, bonds: {}, radicals: [{ pos: 3, type: 'etil' }, { pos: 2, type: 'metil' }] };
            let estiloLibre = 'semi';

            const rngN = document.getElementById('c3-n');
            const lblN = document.getElementById('c3-n-lbl');
            const btnOpen = document.getElementById('c3-topo-open');
            const btnRing = document.getElementById('c3-topo-ring');
            const selBPos = document.getElementById('c3-bpos');
            const selBOrd = document.getElementById('c3-bord');
            const selRPos = document.getElementById('c3-rpos');
            const selRType = document.getElementById('c3-rtype');
            const chkNum = document.getElementById('c3-show-num');
            const inpIupac = document.getElementById('c3-iupac-in');
            const errBox = document.getElementById('c3-parse-err');

            function poblarSelectsPosicion() {
                const n = molLibre.n;
                if (molLibre.cyclic) {
                    const opts = Array.from({ length: n }, (_, i) => {
                        const next = (i + 1) % n + 1;
                        return `<option value="${i + 1}">C${i + 1}–C${next}</option>`;
                    });
                    selBPos.innerHTML = opts.join('');
                } else {
                    selBPos.innerHTML = n > 1
                        ? Array.from({ length: n - 1 }, (_, i) => `<option value="${i + 1}">C${i + 1}–C${i + 2}</option>`).join('')
                        : '<option value="1">—</option>';
                }
                selRPos.innerHTML = Array.from({ length: n }, (_, i) => `<option value="${i + 1}">En C${i + 1}</option>`).join('');
            }

            function renderLibre() {
                const esC = Boolean(molLibre.cyclic);
                btnOpen.classList.toggle('active', !esC);
                btnRing.classList.toggle('active', esC);
                rngN.min = esC ? '3' : '1';
                lblN.textContent = esC ? 'Anillo Cíclico (3–15 C)' : 'Cadena Principal (1–15 C)';
                poblarSelectsPosicion();
                rngN.value = molLibre.n;
                document.getElementById('c3-n-v').textContent = `${molLibre.n} C (${(esC ? 'CICLO' : '') + RAICES_15[molLibre.n].toUpperCase()})`;

                const info = generarNombreIUPAC(molLibre);
                document.getElementById('c3-iupac').textContent = info.nombre;
                document.getElementById('c3-form').innerHTML = info.formulaHtml;
                document.getElementById('c3-mm').textContent = `${info.masaMolar} g/mol`;
                document.getElementById('c3-te').textContent = `${info.teEst} °C (${info.estadoFis})`;
                document.getElementById('c3-uso').textContent = info.uso;
                document.getElementById('c3-cond').innerHTML = info.semidesarrolladaHtml;
                document.getElementById('c3-svg-wrap').innerHTML = renderMoleculaSVG(info.molCanon, { estilo: estiloLibre, mostrarNum: chkNum.checked });
            }

            btnOpen.onclick = () => {
                molLibre.cyclic = false;
                delete molLibre.bonds[molLibre.n];
                errBox.className = 'ps-feedback-box';
                renderLibre();
            };
            btnRing.onclick = () => {
                molLibre.cyclic = true;
                if (molLibre.n < 3) molLibre.n = 6;
                if (!validarTetravalencia(molLibre).valido) {
                    molLibre.bonds = {}; molLibre.radicals = [];
                }
                errBox.className = 'ps-feedback-box';
                renderLibre();
            };

            function dibujarDesdeTexto(txt) {
                const res = parsearNombreIUPAC(txt);
                if (!res.ok) {
                    errBox.className = 'ps-feedback-box show err';
                    errBox.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${res.error}`;
                    return;
                }
                errBox.className = 'ps-feedback-box show ok';
                errBox.innerHTML = `<i class="fa-solid fa-circle-check"></i> Molécula dibujada y validada: <strong>${res.info.nombre}</strong> (${res.info.formulaHtml})`;
                molLibre = res.info.molCanon;
                renderLibre();
            }

            window.__c3Quick = (txt) => { inpIupac.value = txt; dibujarDesdeTexto(txt); };
            document.getElementById('c3-btn-draw').onclick = () => dibujarDesdeTexto(inpIupac.value);
            inpIupac.addEventListener('keydown', (e) => { if (e.key === 'Enter') dibujarDesdeTexto(inpIupac.value); });

            rngN.oninput = () => {
                const nuevoN = Number(rngN.value);
                molLibre.n = nuevoN;
                const maxB = molLibre.cyclic ? nuevoN : (nuevoN - 1);
                Object.keys(molLibre.bonds).forEach(k => { if (Number(k) > maxB) delete molLibre.bonds[k]; });
                molLibre.radicals = molLibre.radicals.filter(r => r.pos <= nuevoN);
                errBox.className = 'ps-feedback-box';
                renderLibre();
            };

            document.getElementById('c3-set-bond').onclick = () => {
                const pos = Number(selBPos.value), ord = Number(selBOrd.value);
                const copia = clonarMolecula(molLibre);
                if (ord === 1) delete copia.bonds[pos];
                else copia.bonds[pos] = ord;
                const val = validarTetravalencia(copia);
                if (!val.valido) {
                    errBox.className = 'ps-feedback-box show err';
                    errBox.innerHTML = `<i class="fa-solid fa-ban"></i> No se puede aplicar ese enlace: ${val.errores.join('; ')}.`;
                    return;
                }
                errBox.className = 'ps-feedback-box';
                molLibre = copia;
                renderLibre();
            };

            document.getElementById('c3-add-rad').onclick = () => {
                const pos = Number(selRPos.value), type = selRType.value;
                const copia = clonarMolecula(molLibre);
                copia.radicals.push({ pos, type });
                const val = validarTetravalencia(copia);
                if (!val.valido) {
                    errBox.className = 'ps-feedback-box show err';
                    errBox.innerHTML = `<i class="fa-solid fa-ban"></i> Tetravalencia excedida: ${val.errores.join('; ')}.`;
                    return;
                }
                errBox.className = 'ps-feedback-box';
                molLibre = copia;
                renderLibre();
            };

            document.getElementById('c3-clear-mol').onclick = () => {
                molLibre.bonds = {}; molLibre.radicals = [];
                errBox.className = 'ps-feedback-box';
                renderLibre();
            };

            document.getElementById('c3-style-semi').onclick = (e) => {
                estiloLibre = 'semi';
                e.target.classList.add('active');
                document.getElementById('c3-style-esq').classList.remove('active');
                renderLibre();
            };
            document.getElementById('c3-style-esq').onclick = (e) => {
                estiloLibre = 'esqueletica';
                e.target.classList.add('active');
                document.getElementById('c3-style-semi').classList.remove('active');
                renderLibre();
            };
            chkNum.onchange = renderLibre;

            // --- ESTADO MODO RETO EVALUABLE ---
            let retoActual = null, racha = 0, aciertos = 0;
            const selFamR = document.getElementById('c3r-fam');
            const selSrcR = document.getElementById('c3r-src');
            const chkPistaR = document.getElementById('c3r-pista-num');
            const inpAnsR = document.getElementById('c3r-ans');
            const fbR = document.getElementById('c3r-fb');

            function generarNuevoReto() {
                const fam = selFamR.value;
                const src = selSrcR.value;

                if (src === 'banco') {
                    let filtrados = BANCO_OFFLINE_120.filter(x => {
                        if (fam === 'libre') return true;
                        if (fam === 'ciclico') return x.esCiclico;
                        if (fam === 'radicales') return x.hasRad;
                        return !x.esCiclico && x.tipo === fam;
                    });
                    if (!filtrados.length) filtrados = BANCO_OFFLINE_120;
                    const eleg = filtrados[Math.floor(Math.random() * filtrados.length)];
                    retoActual = generarNombreIUPAC(eleg.mol);
                } else {
                    retoActual = generarCompuestoInfinito(fam);
                }

                document.getElementById('c3r-formula-hint').innerHTML = `Fórmula: ${retoActual.formulaHtml}`;
                document.getElementById('c3r-svg-wrap').innerHTML = renderMoleculaSVG(retoActual.molCanon, { estilo: 'semi', mostrarNum: chkPistaR.checked });
                inpAnsR.value = '';
                fbR.className = 'ps-feedback-box';
            }

            function validarReto() {
                if (!retoActual) return;
                const userTxt = inpAnsR.value.trim();
                if (!userTxt) {
                    fbR.className = 'ps-feedback-box show err';
                    fbR.textContent = 'Escribe tu respuesta IUPAC antes de validar.';
                    return;
                }

                const normUser = normalizarTexto(userTxt);
                const normCorrect = normalizarTexto(retoActual.nombre);
                let esCorrecto = (normUser === normCorrect);

                // También aceptar equivalencia IUPAC (ej: but-2-eno === 2-buteno) parseando el texto del usuario
                if (!esCorrecto) {
                    const parsedUser = parsearNombreIUPAC(userTxt);
                    if (parsedUser.ok && normalizarTexto(parsedUser.info.nombre) === normCorrect) {
                        esCorrecto = true;
                    }
                }

                if (esCorrecto) {
                    racha++; aciertos++;
                    document.getElementById('c3r-streak').textContent = `Racha: ${racha}`;
                    document.getElementById('c3r-score').textContent = `Aciertos: ${aciertos}`;
                    fbR.className = 'ps-feedback-box show ok';
                    fbR.innerHTML = `
                        <div><strong>✔ ¡EXCELENTE! Respuesta correcta:</strong> <span style="color:#00f2fe;">${retoActual.nombre}</span> (${retoActual.formulaHtml})</div>
                        <div style="margin-top:6px; font-size:0.84rem;"><strong>Uso / Aplicación:</strong> ${retoActual.uso}</div>
                    `;
                } else {
                    racha = 0;
                    document.getElementById('c3r-streak').textContent = `Racha: 0`;
                    fbR.className = 'ps-feedback-box show err';
                    fbR.innerHTML = `
                        <div><strong>✘ Revisa la nomenclatura IUPAC:</strong> El nombre correcto es <strong style="color:#00f2fe;">${retoActual.nombre}</strong> (${retoActual.formulaHtml}).</div>
                        <div style="margin-top:6px; font-size:0.83rem;">
                            <strong>Guía paso a paso:</strong> Cadena principal de <strong>${retoActual.molCanon.n} carbonos (${RAICES_15[retoActual.molCanon.n]}-)</strong>. Recuerda dar el menor número posible a los enlaces dobles/triples y ordenar los radicales alfabéticamente (<em>butil → etil → metil → propil</em>, ignorando <em>di-/tri-</em>).
                        </div>
                        <div style="margin-top:5px; font-size:0.82rem; color:#cbd5e1;"><strong>Uso / Aplicación:</strong> ${retoActual.uso}</div>
                    `;
                    // Revelar numeración al fallar para aprendizaje inmediato
                    document.getElementById('c3r-svg-wrap').innerHTML = renderMoleculaSVG(retoActual.molCanon, { estilo: 'semi', mostrarNum: true });
                }
            }

            document.getElementById('c3r-new').onclick = generarNuevoReto;
            selFamR.onchange = generarNuevoReto;
            selSrcR.onchange = generarNuevoReto;
            chkPistaR.onchange = () => {
                if (retoActual) document.getElementById('c3r-svg-wrap').innerHTML = renderMoleculaSVG(retoActual.molCanon, { estilo: 'semi', mostrarNum: chkPistaR.checked });
            };
            document.getElementById('c3r-check').onclick = validarReto;
            inpAnsR.addEventListener('keydown', (e) => { if (e.key === 'Enter') validarReto(); });

            renderLibre();

            return {
                setMode: (mode) => {
                    document.getElementById('c3-libre-wrap').style.display = mode === 'libre' ? 'block' : 'none';
                    document.getElementById('c3-reto-wrap').style.display = mode === 'reto' ? 'block' : 'none';
                    if (mode === 'reto' && !retoActual) generarNuevoReto();
                }
            };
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

