/* ==========================================================================
   PRESABER 11 - FÍSICA: CATÁLOGO DE 15 MÓDULOS
   ========================================================================== */

window.PRESABER11_FISICA_MODULOS = Array.from({ length: 15 }, (_, i) => {
    const num = i + 1;
    const numStr = String(num).padStart(2, '0');
    return {
        numero: num,
        titulo: `Módulo ${numStr} — Por asignar`,
        descripcion: `Sección ${numStr} de Física PreSaber 11° lista para integrar Teoría Interactiva, Simulador Cyber-Lab, Práctica TRI y Evaluación Formal ICFES.`,
        objetivo: '',
        estado: 'proximamente',
        fase1: null,
        fase2: null,
        fase3: [],
        fase4: []
    };
});

