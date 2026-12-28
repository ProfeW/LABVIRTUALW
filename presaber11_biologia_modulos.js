/* ==========================================================================
   PRESABER 11 - BIOLOGÍA: CATÁLOGO DE 15 MÓDULOS
   ========================================================================== */

window.PRESABER11_BIOLOGIA_MODULOS = Array.from({ length: 15 }, (_, i) => {
    const num = i + 1;
    const numStr = String(num).padStart(2, '0');
    return {
        numero: num,
        titulo: `Módulo ${numStr} — Por asignar`,
        descripcion: `Sección ${numStr} de Biología PreSaber 11° lista para integrar Teoría Interactiva, Simulador Cyber-Lab, Práctica TRI y Evaluación Formal ICFES.`,
        objetivo: '',
        estado: 'proximamente',
        fase1: null,
        fase2: null,
        fase3: [],
        fase4: []
    };
});

