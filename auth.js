const URL_REGISTRO = 'https://script.google.com/macros/s/AKfycbzZdZ51NTI0qpwXEYiMU-z_hhVXKXYQf84Kf-nmSH3AdgVu9H30SxI5wuqrTBFblhNt/exec';
const URL_INGRESOS = 'https://script.google.com/macros/s/AKfycbz5j7-rl4bRJ5m4jJQEUyGvn-fC_eH74biYcIZZ-zIvp3SybPZwbMkOo8ohRh-N6jXdcw/exec';

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('usuario_labvirtual'));
    const isAuth = !!user;

    // Usuarios autorizados con rol especial para gestión del Catálogo de Aves
    const GESTORES_AVES = ['1115949464', '1083903981', '1081413587', '1081412687'];
    const esAdminGeneral = isAuth && user.usuario === 'profew';
    const esGestorAves = isAuth && (esAdminGeneral || GESTORES_AVES.includes(String(user.usuario).trim()));

    // Extraer el nombre del archivo de la página actual de forma robusta
    let pathname = window.location.pathname || '';
    let currentPage = pathname.split('/').pop().split('?')[0].split('#')[0].toLowerCase();
    if (!currentPage) currentPage = 'index.html';

    const isAvesPage = currentPage.includes('aves');

    // Páginas que requieren autenticación (las aves son de libre consulta para todos)
    const isProtected = !isAvesPage && currentPage !== 'autoevaluacion.html' && (currentPage.includes('practica') || currentPage.includes('evaluacion') || currentPage.includes('juego') || currentPage.includes('presaber11'));
    // Páginas exclusivas para invitados (login, registro)
    const isAuthPage = currentPage === 'login.html' || currentPage === 'registro.html' || currentPage === 'recuperar.html';

    const isAdminPage = currentPage === 'admin.html' || currentPage === 'resultados_autoevaluacion.html';

    // 1. Proteger las rutas directamente
    if (isProtected && !isAuth) {
        window.location.href = 'login.html';
        return;
    }

    if (isAdminPage && (!isAuth || !esAdminGeneral)) {
        window.location.href = 'index.html';
        return;
    }

    if (isAuthPage && isAuth) {
        window.location.href = 'index.html';
        return;
    }

    // 2. Modificar la Barra de Navegación
    const menu = document.querySelector('.menu');
    if (menu) {
        // Asegurar estilos de submenú desplegable en cualquier subpágina
        if (!document.getElementById('presaber11-nav-style')) {
            const st = document.createElement('style');
            st.id = 'presaber11-nav-style';
            st.textContent = `
                .menu li { position: relative; }
                .menu li > .submenu {
                    z-index: 1100; display: none; position: absolute; top: 100%; left: 0;
                    background: rgba(15, 23, 42, 0.96); backdrop-filter: blur(15px);
                    min-width: 195px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12);
                    box-shadow: 0 10px 30px rgba(0,0,0,0.55); list-style: none; padding: 6px 0;
                }
                .menu li:hover > .submenu { display: block; }
                .menu li > .submenu a { padding: 10px 18px; font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 8px; color: #fff; text-decoration: none; }
                .menu li > .submenu a:hover { background: rgba(255,255,255,0.1); padding-left: 22px; }
            `;
            document.head.appendChild(st);
        }

        // Inyectar guía PRESABER 11 si la página aún no la tiene en su HTML
        if (!menu.querySelector('[data-presaber11-menu]')) {
            const liPre = document.createElement('li');
            liPre.setAttribute('data-presaber11-menu', 'true');
            liPre.innerHTML = `
                <a href="#" style="color: #00f2fe; border: 1px solid rgba(0, 242, 254, 0.35); background: rgba(0, 242, 254, 0.08);">
                    <i class="fa-solid fa-graduation-cap"></i> PRESABER 11 <i class="fa-solid fa-chevron-down" style="font-size: 10px;"></i>
                </a>
                <ul class="submenu">
                    <li><a href="presaber11_fisica.html"><i class="fa-solid fa-atom" style="color: #38bdf8;"></i> Física</a></li>
                    <li><a href="presaber11_quimica.html"><i class="fa-solid fa-flask" style="color: #a855f7;"></i> Química</a></li>
                    <li><a href="presaber11_biologia.html"><i class="fa-solid fa-leaf" style="color: #10b981;"></i> Biología</a></li>
                </ul>
            `;
            menu.appendChild(liPre);
        }

        if (isAuth) {
            const li = document.createElement('li');
            const rolBadge = esAdminGeneral 
                ? ' <span style="font-size: 10px; background: #f1c40f; color: #000; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 4px;">ADMIN</span>' 
                : (esGestorAves ? ' <span style="font-size: 10px; background: #2ecc71; color: #000; padding: 2px 6px; border-radius: 4px; font-weight: 700; margin-left: 4px;">ADMIN-AVES</span>' : '');

            li.innerHTML = `
                <a href="#" style="background: rgba(46, 204, 113, 0.2); color: #2ecc71; border: 1px solid #2ecc71;">
                    <i class="fa-solid fa-user"></i> Hola, ${user.nombre.split(' ')[0]}${rolBadge} <i class="fa-solid fa-chevron-down" style="font-size: 10px;"></i>
                </a>
                <ul class="submenu">
                    ${esAdminGeneral ? '<li><a href="admin.html" style="color: #f1c40f;"><i class="fa-solid fa-gear"></i> Panel Admin</a></li>' : ''}
                    ${esAdminGeneral ? '<li><a href="resultados_autoevaluacion.html" style="color: #f39c12;"><i class="fa-solid fa-clipboard-check"></i> Autoevaluaciones</a></li>' : ''}
                    ${esGestorAves ? '<li><a href="catalogo_aves.html" style="color: #2ecc71;"><i class="fa-solid fa-feather"></i> Catálogo Aves</a></li>' : ''}
                    <li><a href="#" id="btn-logout"><i class="fa-solid fa-right-from-bracket"></i> Cerrar Sesión</a></li>
                </ul>
            `;
            menu.appendChild(li);

            document.getElementById('btn-logout').addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('usuario_labvirtual');
                window.location.href = 'index.html';
            });
        } else {
            const li = document.createElement('li');
            li.innerHTML = `
                <a href="login.html" style="background: #3498db; color: #fff;">
                    <i class="fa-solid fa-right-to-bracket"></i> Ingresar
                </a>
            `;
            menu.appendChild(li);
        }
    }

    // 3. Deshabilitar los botones hacia páginas protegidas si no hay sesión (excepto aves)
    if (!isAuth) {
        // Busca enlaces que vayan a _practica, _evaluacion, _juego
        const allLinks = document.querySelectorAll('a');
        allLinks.forEach(link => {
            const href = (link.getAttribute('href') || '').toLowerCase();
            if (href.includes('aves')) {
                return; // Permitir cualquier enlace relacionado con aves (catalogo_aves, practica_aves, etc.)
            }
            if (href && (href.includes('practica') || href.includes('evaluacion') || href.includes('juego') || href.includes('presaber11'))) {
                // Cambiar el estilo para que parezca deshabilitado
                link.style.background = '#555';
                link.style.color = '#999';
                link.style.borderColor = '#444';
                link.style.boxShadow = 'none';
                
                // Sobrescribir el clic
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    alert('Debes iniciar sesión para acceder a las prácticas y evaluaciones.');
                    window.location.href = 'login.html';
                });
            }
        });
    }
});

// Funciones globales para las llamadas a la base de datos
window.LabAuth = {
    registrar: async function(datos) {
        datos.action = 'register';
        const req = await fetch(URL_REGISTRO, {
            redirect: 'follow',
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(datos)
        });
        return await req.json();
    },
    
    login: async function(usuario, contrasena) {
        const req = await fetch(URL_REGISTRO, {
            redirect: 'follow',
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ action: 'login', usuario, contrasena })
        });
        const res = await req.json();
        
        if (res.success) {
            // Guardar en localstorage
            localStorage.setItem('usuario_labvirtual', JSON.stringify({
                usuario: usuario,
                nombre: res.nombre
            }));
            
            // Registrar el ingreso (log de sesión)
            const dateObj = new Date();
            const fecha = dateObj.toLocaleDateString('es-CO');
            const hora = dateObj.toLocaleTimeString('es-CO');
            
            // Enviamos al script de ingresos, pero no bloqueamos el flujo
            fetch(URL_INGRESOS, {
                redirect: 'follow',
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    action: 'log_login',
                    usuario: usuario,
                    nombre_completo: res.nombre,
                    fecha: fecha,
                    hora: hora
                })
            }).catch(console.error); // Ignoramos errores de log
        }
        return res;
    },
    
    recuperar: async function(usuario_o_correo) {
        const req = await fetch(URL_REGISTRO, {
            redirect: 'follow',
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ action: 'recover', usuario: usuario_o_correo })
        });
        return await req.json();
    },

    getUsers: async function() {
        const req = await fetch(URL_REGISTRO, {
            redirect: 'follow',
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ action: 'get_users' })
        });
        return await req.json();
    },

    updateUser: async function(datos) {
        datos.action = 'update_user';
        const req = await fetch(URL_REGISTRO, {
            redirect: 'follow',
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(datos)
        });
        return await req.json();
    },

    deleteUser: async function(usuarioId) {
        const req = await fetch(URL_REGISTRO, {
            redirect: 'follow',
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ action: 'delete_user', usuario: usuarioId })
        });
        return await req.json();
    },

    getLogs: async function() {
        const req = await fetch(URL_INGRESOS, {
            redirect: 'follow',
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ action: 'get_logs' })
        });
        return await req.json();
    },

    canManageAves: function() {
        const user = JSON.parse(localStorage.getItem('usuario_labvirtual'));
        if (!user) return false;
        if (user.usuario === 'profew') return true;
        const gestores = ['1115949464', '1083903981', '1081413587', '1081412687'];
        return gestores.includes(String(user.usuario).trim());
    }
};

// ==========================================
// INTEGRACIÓN AUTOMÁTICA CON FIRESTORE PARA TODAS LAS EVALUACIONES
// ==========================================
(function() {
    let currentPage = window.location.pathname.split('/').pop();
    // Solo inyectar en evaluaciones o practicas (autoevaluación y presaber11 se gestionan de forma aislada)
    if((!currentPage.includes('evaluacion') && !currentPage.includes('practica')) || currentPage.includes('autoevaluacion') || currentPage.includes('presaber11')) return;

    // Si ya existe firebase, solo inicializamos el listener
    if(typeof firebase !== 'undefined') {
        initFirebaseEvaluacion();
        return;
    }
    
    // Cargar Firebase App v8
    let scriptApp = document.createElement('script');
    scriptApp.src = "https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js";
    document.head.appendChild(scriptApp);

    scriptApp.onload = function() {
        let scriptFS = document.createElement('script');
        scriptFS.src = "https://www.gstatic.com/firebasejs/8.10.1/firebase-firestore.js";
        document.head.appendChild(scriptFS);
        
        scriptFS.onload = function() {
            // Inicializar Firestore
            const firebaseConfig = {
                apiKey: "AIzaSyBNjJw7xUyNplALmQBQCapzNzr1C79vTDc",
                authDomain: "labvirtual-profew.firebaseapp.com",
                projectId: "labvirtual-profew",
                storageBucket: "labvirtual-profew.firebasestorage.app",
                messagingSenderId: "981474222295",
                appId: "1:981474222295:web:5f413bb53231afc4bb1092"
            };
            if (!firebase.apps.length) {
                firebase.initializeApp(firebaseConfig);
            }
            initFirebaseEvaluacion();
        }
    }
})();

function initFirebaseEvaluacion() {
    document.body.addEventListener('click', (e) => {
        let btn = e.target.closest('button') || e.target.closest('input') || e.target.closest('.btn') || e.target.closest('.btn-enviar') || e.target;
        
        let text = (btn.innerText || btn.value || "").toLowerCase();
        let onclickAttr = (btn.getAttribute('onclick') || "").toLowerCase();
        
        if (btn.tagName === 'BUTTON' || btn.tagName === 'INPUT' || btn.classList?.contains('btn') || btn.classList?.contains('btn-enviar')) {
            if (text.includes('calificar') || text.includes('evaluar') || text.includes('enviar') || text.includes('terminar') || onclickAttr.includes('calificar')) {
                setTimeout(guardarResultadosDesdeDOM, 1500);
            }
        }
    });
}

function guardarResultadosDesdeDOM() {
    // Si la página tiene su propia función de guardar en Firestore (ej: Dinámica 10), no hacemos nada para evitar duplicados
    if (typeof window.calificarYGuardar === 'function') {
        return;
    }

    if (window.yaGuardadoFirebase) return;
    window.yaGuardadoFirebase = true;

    let pageTitle = document.title || "";
    let title = pageTitle.replace(/ - LabVirtual.*/i, '').replace(/Evaluación de /i, '').replace(/Evaluación /i, '').trim();
    if(!title) title = window.location.pathname.split('/').pop().replace('.html','');
    
    let notaCalculada = 0;
    let userStr = localStorage.getItem('usuario_labvirtual');
    if(!userStr) return; // Si no hay sesión, no guarda
    let userObj = JSON.parse(userStr);

    let scoreText = "";
    let notaEl = document.getElementById('nota-final') || document.getElementById('nota-numero') || document.querySelector('.nota-final') || document.querySelector('.res-aprobado') || document.querySelector('.res-reprobado');
    let resFinal = document.getElementById('resultado-final') || document.getElementById('resultado') || document.getElementById('pantalla-resultados');

    if(notaEl) scoreText = notaEl.innerText;
    else if(resFinal) scoreText = resFinal.innerText;
    else scoreText = document.body.innerText;

    // Convertimos cualquier nota a escala 5.0
    let matchPct = scoreText.match(/(\d{1,3})\s*%/);
    if(matchPct) {
        notaCalculada = parseFloat(matchPct[1]) / 20; // 100% -> 5.0
    } else {
        let matchFrac = scoreText.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
        if(matchFrac) {
            let pts = parseFloat(matchFrac[1]);
            let total = parseFloat(matchFrac[2]);
            if(total > 0) notaCalculada = (pts / total) * 5.0;
        } else {
            let matchDe = scoreText.match(/(\d+(?:\.\d+)?)\s*de\s*(\d+(?:\.\d+)?)/i);
            if(matchDe) {
                let pts = parseFloat(matchDe[1]);
                let total = parseFloat(matchDe[2]);
                if(total > 0) notaCalculada = (pts / total) * 5.0;
            } else {
                if(typeof window.nota !== 'undefined') {
                    if (window.nota > 5.0) notaCalculada = window.nota / 20;
                    else notaCalculada = window.nota;
                }
                else if(typeof window.puntaje !== 'undefined') {
                    if (window.puntaje > 5.0) notaCalculada = window.puntaje / 2;
                    else notaCalculada = window.puntaje;
                }
            }
        }
    }

    if(notaCalculada > 5.0) notaCalculada = 5.0;
    if(isNaN(notaCalculada) || notaCalculada < 0) notaCalculada = 0;

    const db = firebase.firestore();
    db.collection('evaluaciones').add({
        usuario: userObj.usuario,
        nombre: userObj.nombre,
        tema: title,
        puntaje: notaCalculada,
        fecha: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
        mostrarToastFirebase();
    }).catch(e => console.error("Error guardando autoevaluación: ", e));
}

function mostrarToastFirebase() {
    if(document.getElementById('firebase-toast')) return;
    let t = document.createElement('div');
    t.id = 'firebase-toast';
    t.innerHTML = "<i class='fa-solid fa-cloud-arrow-up'></i> Resultado guardado en Firestore";
    t.style = "position:fixed; bottom:20px; right:20px; background:#2ecc71; color:white; padding:12px 20px; border-radius:8px; z-index:9999; box-shadow:0 4px 10px rgba(0,0,0,0.2); font-family:sans-serif; font-size:14px; animation: fadein 0.5s;";
    document.body.appendChild(t);
    setTimeout(() => {
        t.style.opacity = "0";
        t.style.transition = "opacity 0.5s";
        setTimeout(() => t.remove(), 500);
    }, 4000);
}
