// URL de la API pública de publicaciones
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// Referencias a los elementos del DOM
const inputBusqueda = document.getElementById('search-input');
const selectAutor = document.getElementById('author-select');
const btnRecargar = document.getElementById('reload-btn');
const contenedorEstado = document.getElementById('status-container');
const contenedorTarjetas = document.getElementById('posts-container');

// Variables de estado
let publicacionesGuardadas = [];
let controladorPeticion = null;

/**
 * Actualiza el mensaje y el estilo visual del contenedor de estado.
 * @param {string} mensaje - Texto a mostrar al usuario.
 * @param {'info' | 'carga' | 'exito' | 'error'} tipo - Tipo de estado para aplicar estilos.
 */
function utilizarEstado(mensaje, tipo = 'info') {
    if (!contenedorEstado) return;

    const clasesPorTipo = {
        info: 'bg-slate-800/40 border-slate-800 text-slate-300',
        carga: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
        exito: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
        error: 'bg-rose-500/10 border-rose-500/30 text-rose-300',
    };

    contenedorEstado.className = `mb-6 px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${clasesPorTipo[tipo] || clasesPorTipo.info}`;
    contenedorEstado.textContent = mensaje;
}

/**
 * Renderiza la lista de publicaciones en el contenedor de tarjetas.
 * @param {Array} lista - Arreglo de publicaciones filtradas.
 */
function renderizarPublicaciones(lista) {
    contenedorTarjetas.innerHTML = '';

    if (lista.length === 0) {
        const estadoVacio = document.createElement('div');
        estadoVacio.className = 'col-span-full text-center py-12 px-4 rounded-2xl bg-slate-800/30 border border-dashed border-slate-700 text-slate-400';
        estadoVacio.textContent = 'No se encontraron publicaciones con esos criterios de búsqueda.';
        contenedorTarjetas.appendChild(estadoVacio);
        return;
    }

    const fragmento = document.createDocumentFragment();

    lista.forEach((post) => {
        const tarjeta = document.createElement('article');
        tarjeta.className = 'flex flex-col justify-between bg-slate-800/40 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 transition-all duration-200';

        // Encabezado con ID de publicación y badge de autor
        const encabezado = document.createElement('div');
        encabezado.className = 'flex items-center justify-between gap-2 mb-3';

        const badgeAutor = document.createElement('span');
        badgeAutor.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
        badgeAutor.textContent = `Autor #${post.userId}`;

        const idPost = document.createElement('span');
        idPost.className = 'text-xs text-slate-500 font-mono';
        idPost.textContent = `ID: ${post.id}`;

        encabezado.append(badgeAutor, idPost);

        // Título y contenido
        const titulo = document.createElement('h2');
        titulo.className = 'text-lg font-bold text-white mb-2 capitalize leading-snug';
        titulo.textContent = post.title;

        const cuerpo = document.createElement('p');
        cuerpo.className = 'text-sm text-slate-400 leading-relaxed';
        cuerpo.textContent = post.body;

        tarjeta.append(encabezado, titulo, cuerpo);
        fragmento.appendChild(tarjeta);
    });

    contenedorTarjetas.appendChild(fragmento);
}

/**
 * Filtra las publicaciones guardadas por texto (título/cuerpo) y autor seleccionado.
 */
function aplicarFiltros() {
    const termino = inputBusqueda.value.trim().toLowerCase();
    const autorSeleccionado = selectAutor.value;

    const filtradas = publicacionesGuardadas.filter((post) => {
        const coincideAutor =
            autorSeleccionado === 'todos' || String(post.userId) === autorSeleccionado;

        const coincideTexto =
            !termino ||
            post.title.toLowerCase().includes(termino) ||
            post.body.toLowerCase().includes(termino);

        return coincideAutor && coincideTexto;
    });

    renderizarPublicaciones(filtradas);

    if (publicacionesGuardadas.length > 0) {
        utilizarEstado(
            `Mostrando ${filtradas.length} de ${publicacionesGuardadas.length} publicaciones.`,
            filtradas.length > 0 ? 'exito' : 'info'
        );
    }
}

/**
 * Obtiene las publicaciones desde la API usando AbortController para cancelar peticiones previas.
 */
async function cargarPublicaciones() {
    // Si hay una petición en curso, se cancela antes de iniciar una nueva
    if (controladorPeticion) {
        controladorPeticion.abort();
    }

    controladorPeticion = new AbortController();
    utilizarEstado('Cargando publicaciones desde la API...', 'carga');
    btnRecargar.disabled = true;
    btnRecargar.classList.add('opacity-60', 'cursor-not-allowed');

    try {
        const respuesta = await fetch(API_URL, { signal: controladorPeticion.signal });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}: no se pudieron obtener las publicaciones.`);
        }

        const datos = await respuesta.json();
        publicacionesGuardadas = Array.isArray(datos) ? datos : [];

        aplicarFiltros();
    } catch (error) {
        // Ignoramos el error si la petición fue cancelada intencionalmente
        if (error.name === 'AbortError') return;

        console.error('Error al cargar publicaciones:', error);
        publicacionesGuardadas = [];
        contenedorTarjetas.innerHTML = '';
        utilizarEstado(
            `No se pudieron cargar los datos. ${error.message}`,
            'error'
        );
    } finally {
        btnRecargar.disabled = false;
        btnRecargar.classList.remove('opacity-60', 'cursor-not-allowed');
        controladorPeticion = null;
    }
}

// Eventos
inputBusqueda.addEventListener('input', aplicarFiltros);
selectAutor.addEventListener('change', aplicarFiltros);
btnRecargar.addEventListener('click', cargarPublicaciones);

// Carga inicial al abrir la página
document.addEventListener('DOMContentLoaded', cargarPublicaciones);