/* ==========================================================================
   PRESABER 11 - BIOLOGÍA: PLAN MAESTRO DE 15 MÓDULOS (ICFES SABER 11°)
   Carga bajo demanda (lazy-load) de cada módulo para máxima velocidad.
   ========================================================================== */

window.PRESABER11_BIOLOGIA_MODULOS = [
    {
        numero: 1,
        titulo: 'La célula, teoría celular y organelos',
        descripcion: 'Teoría celular, procariota vs. eucariota, animal vs. vegetal y relación estructura-función. Simulador: BioCell 3D & Diagnóstico.',
        objetivo: 'Deducir la función de los organelos a partir de disfunciones metabólicas y clasificar células mediante observaciones microscópicas.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m01.js'
    },
    {
        numero: 2,
        titulo: 'Membrana plasmática y transporte celular',
        descripcion: 'Mosaico fluido, difusión, ósmosis, medios hipotónico/isotónico/hipertónico y transporte activo (ATP). Simulador: OsmoLab.',
        objetivo: 'Predecir cambios osmóticos en células animales y vegetales e interpretar experimentos de transporte con y sin inhibidores de ATP.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m02.js'
    },
    {
        numero: 3,
        titulo: 'Metabolismo energético: fotosíntesis y respiración',
        descripcion: 'Cloroplasto, fase lumínica y Ciclo de Calvin, factores limitantes, respiración aerobia vs. fermentación. Simulador: BioEnergía.',
        objetivo: 'Analizar experimentos con Elodea y levaduras e interpretar curvas de tasa fotosintética, consumo de O₂ y producción de ATP.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m03.js'
    },
    {
        numero: 4,
        titulo: 'Ciclo celular, mitosis y meiosis',
        descripcion: 'Interfase (G1, S, G2), Mitosis (2n→2n), Meiosis (2n→n), entrecruzamiento, cáncer y no disyunción. Simulador: DiviCell.',
        objetivo: 'Interpretar gráficas de cantidad de ADN a lo largo del ciclo celular y explicar el origen de la variabilidad genética y trisomías.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m04.js'
    },
    {
        numero: 5,
        titulo: 'Fisiología integrada y homeostasis',
        descripcion: 'Homeostasis e integración de sistemas digestivo, respiratorio, circulatorio y excretor (nefrona). Simulador: HomeoSim.',
        objetivo: 'Explicar respuestas fisiológicas integradas ante el ejercicio intenso, la altitud (hipoxia) y la deshidratación.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m05.js'
    },
    {
        numero: 6,
        titulo: 'Sistemas nervioso, endocrino e inmunológico',
        descripcion: 'Arco reflejo y sinapsis, retroalimentación negativa (insulina/glucagón), anticuerpos, vacunas vs. antibióticos. Simulador: NeuroEndo-Inmune.',
        objetivo: 'Interpretar curvas hormonales e inmunológicas y evaluar evidencia sobre eficacia de vacunas y uso racional de antibióticos.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m06.js'
    },
    {
        numero: 7,
        titulo: 'Genética mendeliana y herencia no mendeliana',
        descripcion: 'Leyes de Mendel, cuadros de Punnett, dominancia incompleta y codominancia (grupos ABO). Simulador: PunnettLab.',
        objetivo: 'Calcular probabilidades genotípicas y fenotípicas y deducir genotipos parentales a partir de proporciones de descendencia.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m07.js'
    },
    {
        numero: 8,
        titulo: 'Genética humana, herencia ligada al sexo y pedigríes',
        descripcion: 'Cromosomas XX/XY, daltonismo, hemofilia, mujeres portadoras y árboles genealógicos. Simulador: PedigríScan.',
        objetivo: 'Interpretar pedigríes de varias generaciones para determinar patrones de herencia autosómica y ligada al cromosoma X.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m08.js'
    },
    {
        numero: 9,
        titulo: 'Genética molecular: ADN, ARN, proteínas y mutaciones',
        descripcion: 'Dogma central (replicación, transcripción, traducción), código genético y tipos de mutaciones. Simulador: RibosomaX.',
        objetivo: 'Traducir secuencias de ADN/ARNm usando la tabla de codones y predecir el impacto funcional de mutaciones puntuales.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m09.js'
    },
    {
        numero: 10,
        titulo: 'Evolución, selección natural y especiación',
        descripcion: 'Lamarck vs. Darwin-Wallace, variabilidad preexistente, deriva génica y aislamiento reproductivo. Simulador: EvoSim.',
        objetivo: 'Explicar adaptaciones y resistencia bacteriana desde la selección natural descartando explicaciones lamarckistas.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m10.js'
    },
    {
        numero: 11,
        titulo: 'Sistemática, taxonomía y cladogramas',
        descripcion: 'Categorías taxonómicas, caracteres homólogos vs. análogos y lectura de árboles filogenéticos. Simulador: CladoTree.',
        objetivo: 'Inferir parentesco evolutivo y ancestros comunes a partir de matrices de caracteres, ADN comparado y cladogramas.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m11.js'
    },
    {
        numero: 12,
        titulo: 'Flujo de energía, redes tróficas y ciclos biogeoquímicos',
        descripcion: 'Niveles tróficos, regla del 10%, efectos cascada y ciclos del carbono, nitrógeno y agua. Simulador: EcoRed.',
        objetivo: 'Predecir efectos cascada en redes tróficas, aplicar la regla del 10% y explicar el papel de bacterias y descomponedores.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m12.js'
    },
    {
        numero: 13,
        titulo: 'Dinámica de poblaciones, relaciones y sucesión',
        descripcion: 'Curva J vs. curva S (capacidad de carga K), ciclos depredador-presa, interacciones y sucesión ecológica. Simulador: PoblaGraph.',
        objetivo: 'Interpretar gráficas demográficas, identificar factores limitantes y diferenciar sucesión primaria de secundaria.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m13.js'
    },
    {
        numero: 14,
        titulo: 'Alteraciones ambientales, biotecnología y CTS',
        descripcion: 'Eutrofización, biomagnificación, cambio climático, control químico vs. biológico y transgénicos. Simulador: EcoImpacto.',
        objetivo: 'Evaluar críticamente problemáticas ambientales, estrategias de control de plagas y dilemas biotecnológicos (CTS).',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m14.js'
    },
    {
        numero: 15,
        titulo: 'Indagación científica integral en Biología',
        descripcion: 'Preguntas investigables, hipótesis, variables (VI, VD, VC), grupo control y validez de conclusiones. Simulador: BioDetective.',
        objetivo: 'Diseñar y criticar experimentos biológicos tipo ICFES evaluando el control de variables y el respaldo empírico de hipótesis.',
        estado: 'activo',
        scriptSrc: 'presaber11_b_m15.js'
    }
];
