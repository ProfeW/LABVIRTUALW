/* ==========================================================================
   PRESABER 11 - QUÍMICA: PLAN MAESTRO DE 15 MÓDULOS (ICFES SABER 11°)
   Carga bajo demanda (lazy-load) de cada módulo para máxima velocidad.
   ========================================================================== */

window.PRESABER11_QUIMICA_MODULOS = [
    {
        numero: 1,
        titulo: 'Propiedades de la materia y cambios de estado',
        descripcion: 'Propiedades físicas/químicas, intensivas/extensivas, densidad, calor latente y curvas de calentamiento. Simulador: TermoLab 3D.',
        objetivo: 'Analizar propiedades intensivas y extensivas, interpretar curvas de calentamiento/enfriamiento y controlar variables en experimentos térmicos.',
        estado: 'activo',
        scriptSrc: 'presaber11_q_m01.js'
    },
    {
        numero: 2,
        titulo: 'Estructura atómica y configuración electrónica',
        descripcion: 'Modelos atómicos, número atómico (Z), número másico (A), isótopos, cationes/aniones y electrones de valencia. Simulador: Constructor Cuántico.',
        objetivo: 'Deducir partículas subatómicas en átomos neutros, iones e isótopos, y relacionar electrones de valencia con reactividad química.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m02.js'
    },
    {
        numero: 3,
        titulo: 'Tabla periódica y enlaces químicos',
        descripcion: 'Propiedades periódicas (radio, electronegatividad, energía de ionización) y enlaces iónico, covalente polar/apolar y metálico. Simulador: ElectroBond.',
        objetivo: 'Predecir propiedades macroscópicas y tipo de enlace a partir de la ubicación en la tabla periódica y la diferencia de electronegatividad.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m03.js'
    },
    {
        numero: 4,
        titulo: 'Sustancias puras, mezclas y métodos de separación',
        descripcion: 'Elementos, compuestos, mezclas homogéneas/heterogéneas y técnicas de filtración, decantación, destilación y cromatografía. Simulador: SeparaTech.',
        objetivo: 'Diseñar y evaluar procedimientos experimentales de separación de mezclas usando tablas de solubilidad, densidad y puntos de ebullición.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m04.js'
    },
    {
        numero: 5,
        titulo: 'Solubilidad y curvas de solubilidad',
        descripcion: 'Soluciones insaturadas, saturadas y sobresaturadas; efecto de la temperatura en sólidos vs. gases. Simulador: SoluGraph.',
        objetivo: 'Interpretar curvas de solubilidad para calcular masas precipitadas y explicar el impacto térmico sobre gases disueltos.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m05.js'
    },
    {
        numero: 6,
        titulo: 'Concentración de soluciones y diluciones',
        descripcion: '%m/m, %v/v, %m/v, Molaridad (M) y diluciones (C₁V₁ = C₂V₂) con espectrofotometría visual. Simulador: MolarMix.',
        objetivo: 'Aplicar razonamiento proporcional en diluciones y evaporaciones e interpretar unidades físicas y químicas de concentración.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m06.js'
    },
    {
        numero: 7,
        titulo: 'Funciones químicas inorgánicas y nomenclatura',
        descripcion: 'Estados de oxidación, óxidos básicos y ácidos, hidróxidos, hidrácidos, oxácidos y sales. Simulador: Alquimia Inorgánica.',
        objetivo: 'Identificar funciones químicas inorgánicas a partir de sus fórmulas, estados de oxidación y reacciones de formación.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m07.js'
    },
    {
        numero: 8,
        titulo: 'Reacciones químicas y balanceo de ecuaciones',
        descripcion: 'Ley de conservación de la masa, tipos de reacciones, balanceo por tanteo y diagramas endotérmicos/exotérmicos. Simulador: ReactoBalance.',
        objetivo: 'Aplicar la conservación de la masa en sistemas abiertos y cerrados, balancear ecuaciones e interpretar perfiles energéticos.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m08.js'
    },
    {
        numero: 9,
        titulo: 'Estequiometría, reactivo límite y rendimiento',
        descripcion: 'Mol, masa molar, relaciones estequiométricas, reactivo límite, exceso y rendimiento porcentual. Simulador: EstequioFactory.',
        objetivo: 'Identificar el reactivo límite, calcular masa de producto y sobrante, y evaluar el rendimiento en experimentos químicos.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m09.js'
    },
    {
        numero: 10,
        titulo: 'Estado gaseoso y leyes de los gases',
        descripcion: 'Teoría cinético-molecular, escala Kelvin, leyes de Boyle, Charles, Gay-Lussac y gas ideal (PV = nRT). Simulador: GasesLab.',
        objetivo: 'Interpretar gráficas isotermas e isobaras y explicar fenómenos cotidianos mediante la teoría cinético-molecular.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m10.js'
    },
    {
        numero: 11,
        titulo: 'Velocidad de reacción y equilibrio químico',
        descripcion: 'Factores cinéticos, catalizadores, energía de activación, reversibilidad y Principio de Le Châtelier. Simulador: CineQuilibra.',
        objetivo: 'Diseñar experimentos de cinética química, explicar la acción de un catalizador y predecir desplazamientos de equilibrio.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m11.js'
    },
    {
        numero: 12,
        titulo: 'Ácidos, bases, escala de pH y neutralización',
        descripcion: 'Escala logarítmica de pH/pOH, ácidos y bases fuertes/débiles, indicadores visuales y titulaciones. Simulador: pH-Master.',
        objetivo: 'Interpretar tablas de viraje de indicadores, analizar diluciones de pH y explicar reacciones de neutralización cotidiana.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m12.js'
    },
    {
        numero: 13,
        titulo: 'Química del carbono e hidrocarburos',
        descripcion: 'Tetravalencia del carbono, alcanos, alquenos, alquinos, aromáticos, isomería y destilación del petróleo. Simulador: Carbón3D.',
        objetivo: 'Reconocer isómeros estructurales, leer fórmulas esqueléticas y relacionar longitud de cadena con el punto de ebullición.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m13.js'
    },
    {
        numero: 14,
        titulo: 'Grupos funcionales y reacciones orgánicas',
        descripcion: 'Alcoholes, aldehídos, cetonas, ácidos carboxílicos, ésteres, aminas, amidas y reacciones orgánicas. Simulador: OrgánicaScan.',
        objetivo: 'Identificar grupos funcionales en moléculas reales y predecir solubilidad y productos de reacciones orgánicas básicas.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m14.js'
    },
    {
        numero: 15,
        titulo: 'Química, Tecnología y Sociedad (CTS) e Indagación',
        descripcion: 'Lluvia ácida, efecto invernadero, tratamiento de aguas, biocombustibles y metodología científica ICFES. Simulador: EcoQuímica.',
        objetivo: 'Evaluar impactos ambientales desde la química y analizar el control de variables y validez de conclusiones científicas.',
        estado: 'proximamente',
        scriptSrc: 'presaber11_q_m15.js'
    }
];
