// 1. ESTADO INICIAL
let formatoActual = 'hex';
let cantidadColores = 9;
let coloresActuales = [];

// 2. CAPTURAMOS LOS ELEMENTOS DEL DOM
const contenedorPaleta = document.getElementById('contenedor-paleta');
const btnGenerar = document.getElementById('btn-generar');
const selectorCantidad = document.getElementById('selector-cantidad');
const botonesFormato = document.querySelectorAll('.btn-formato');

// 3. FÁBRICA DE UN SOLO COLOR ALEATORIO
function crearColorAleatorio() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    const hex = "#" + [r, g, b].map(x => {
        const h = x.toString(16);
        return h.length === 1 ? "0" + h : h;
    }).join('');

    const rNorm = r / 255, gNorm = g / 255, bNorm = b / 255;
    const max = Math.max(rNorm, gNorm, bNorm), min = Math.min(rNorm, gNorm, bNorm);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
            case gNorm: h = (bNorm - rNorm) / d + 2; break;
            case bNorm: h = (rNorm - gNorm) / d + 4; break;
        }
        h /= 6;
    }
    
    const hsl = `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;

    return { hex, hsl, bloqueado: false };
}

// 4. FUNCIÓN PARA GENERAR NUEVA PALETA (RESPETANDO BLOQUEOS)
function generarNuevaPaleta() {
    if (coloresActuales.length === 0) {
        for (let i = 0; i < cantidadColores; i++) {
            coloresActuales.push(crearColorAleatorio());
        }
    } else {
        for (let i = 0; i < cantidadColores; i++) {
            if (coloresActuales[i] && !coloresActuales[i].bloqueado) {
                coloresActuales[i] = crearColorAleatorio();
            }
        }
    }
    renderizarPaleta();
}

// 5. FUNCIÓN PARA DIBUJAR EN PANTALLA
function renderizarPaleta() {
    contenedorPaleta.innerHTML = '';

    coloresActuales.forEach((colorObj) => {
        const textoAmostrar = formatoActual === 'hex' ? colorObj.hex : colorObj.hsl;

        // Creamos la tarjeta visual
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta-color');
        tarjeta.style.backgroundColor = colorObj.hex;

        // Si el color está bloqueado, agregamos la clase visual
        if (colorObj.bloqueado) {
            tarjeta.classList.add('bloqueado');
        }

        // Creamos el botón de candado
        const botonCandado = document.createElement('button');
        botonCandado.classList.add('btn-candado');
        botonCandado.textContent = colorObj.bloqueado ? '🔒' : '🔓';

        // Evento para bloquear/desbloquear
        botonCandado.addEventListener('click', (evento) => {
            evento.stopPropagation(); 
            colorObj.bloqueado = !colorObj.bloqueado;
            botonCandado.textContent = colorObj.bloqueado ? '🔒' : '🔓';
            tarjeta.classList.toggle('bloqueado');
        });

        // Creamos el texto del código
        const textoCodigo = document.createElement('span');
        textoCodigo.classList.add('codigo-color');
        textoCodigo.textContent = textoAmostrar;
        
        // Ensamblamos la tarjeta
        tarjeta.appendChild(botonCandado);
        tarjeta.appendChild(textoCodigo);

        // Evento para copiar al portapapeles
        tarjeta.addEventListener('click', () => {
            navigator.clipboard.writeText(textoAmostrar).then(() => {
                tarjeta.classList.add('copiado');
                const textoOriginal = textoCodigo.textContent;
                textoCodigo.textContent = "¡Copiado!";
                setTimeout(() => {
                    tarjeta.classList.remove('copiado');
                    textoCodigo.textContent = textoOriginal;
                }, 1200);
            });
        });

        contenedorPaleta.appendChild(tarjeta);
    });
}

// 6. EVENTOS DE LOS CONTROLES
btnGenerar.addEventListener('click', () => {
    generarNuevaPaleta();
});

selectorCantidad.addEventListener('change', (evento) => {
    cantidadColores = Number(evento.target.value);

// 7.BlOQUEO DE COLORES AL CAMBIAR LA CANTIDAD
    
    let nuevaLista = [];

    for (let i = 0; i < cantidadColores; i++) {
        if (coloresActuales[i]) {
            nuevaLista.push(coloresActuales[i]);
        } else {
            nuevaLista.push(crearColorAleatorio());
        }
    }

    const bloqueadosPerdidos = coloresActuales.slice(cantidadColores).filter(c => c.bloqueado);

    bloqueadosPerdidos.forEach(colorBloqueado => {
        const indiceLibre = nuevaLista.findIndex(c => !c.bloqueado);
        if (indiceLibre !== -1) {
            nuevaLista[indiceLibre] = colorBloqueado;
        } else {
            nuevaLista.push(colorBloqueado);
        }
    });

    coloresActuales = nuevaLista.slice(0, cantidadColores);
    renderizarPaleta();
});

botonesFormato.forEach((boton) => {
    boton.addEventListener('click', () => {
        botonesFormato.forEach((btn) => btn.classList.remove('activo'));
        boton.classList.add('activo');
        formatoActual = boton.dataset.formato;
        renderizarPaleta();
    });
});

// 8. DISPARADOR INICIAL AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', () => {
    generarNuevaPaleta();
});

// 1. CLAVE DE ALMACENAMIENTO Y ESTADO
const CLAVE_PALETAS = 'colorfly_paletas_guardadas';
let paletasGuardadas = [];

// 2. CAPTURAMOS LOS NUEVOS ELEMENTOS DEL DOM
const btnGuardarPaleta = document.getElementById('btn-guardar-paleta');
const formularioNombre = document.getElementById('formulario-nombre');
const inputNombrePaleta = document.getElementById('input-nombre-paleta');
const btnConfirmarGuardado = document.getElementById('btn-confirmar-guardado');
const btnCancelarGuardado = document.getElementById('btn-cancelar-guardado');
const contenedorGuardadas = document.getElementById('contenedor-guardadas');
const mensajeGuardado = document.getElementById('mensaje-guardado');

// 3. FUNCIONES DE LOCALSTORAGE
function guardarEnStorage() {
    localStorage.setItem(CLAVE_PALETAS, JSON.stringify(paletasGuardadas));
}

function cargarDesdeStorage() {
    const datosGuardados = localStorage.getItem(CLAVE_PALETAS);
    if (!datosGuardados) return;

    try {
        const parseados = JSON.parse(datosGuardados);
        if (Array.isArray(parseados)) {
            paletasGuardadas = parseados;
        }
    } catch (error) {
        paletasGuardadas = [];
    }
}

// 4. MENSAJE TEMPORAL
function mostrarMensajeGuardado(texto, esAdvertencia = false) {
    mensajeGuardado.textContent = texto;
    mensajeGuardado.classList.toggle('advertencia', esAdvertencia);

    setTimeout(() => {
        mensajeGuardado.textContent = '';
        mensajeGuardado.classList.remove('advertencia');
    }, 2500);
}

// 5. VERIFICAR DUPLICADOS
function esPaletaDuplicada() {
    return paletasGuardadas.some((paletaGuardada) => {
        if (paletaGuardada.colores.length !== coloresActuales.length) return false;
        return paletaGuardada.colores.every(
            (color, indice) => color.hex === coloresActuales[indice].hex
        );
    });
}

// 6. ABRIR EL CUADRO DE NOMBRE
function abrirFormularioNombre() {
    if (coloresActuales.length === 0) return;

    if (esPaletaDuplicada()) {
        mostrarMensajeGuardado('¡Esta paleta ya esta guardada!', true);
        return;
    }

    inputNombrePaleta.value = '';
    formularioNombre.classList.remove('oculto');
    inputNombrePaleta.focus();
}

// 7. CONFIRMAR Y GUARDAR
function confirmarGuardadoPaleta() {
    const nombreFinal =
        inputNombrePaleta.value.trim() || `Paleta #${paletasGuardadas.length + 1}`;

    const nuevaPaleta = {
        nombre: nombreFinal,
        colores: coloresActuales.map((color) => ({
            hex: color.hex,
            hsl: color.hsl,
            bloqueado: color.bloqueado
        }))
    };

    paletasGuardadas.push(nuevaPaleta);
    guardarEnStorage();
    formularioNombre.classList.add('oculto');
    inputNombrePaleta.value = '';

    mostrarMensajeGuardado(`"${nombreFinal}" guardada correctamente.`, false);
    renderizarPaletasGuardadas();
}

// 8. CANCELAR EL CUADRO
function cancelarGuardadoPaleta() {
    formularioNombre.classList.add('oculto');
    inputNombrePaleta.value = '';
}

// 9. DIBUJAR PALETAS GUARDADAS Y RESTAURARLAS
function renderizarPaletasGuardadas() {
    contenedorGuardadas.innerHTML = '';

    paletasGuardadas.forEach((paletaObj, indice ) => {
        const tarjetaGuardada = document.createElement('div');
        tarjetaGuardada.classList.add('paleta-guardada');

        const titulo = document.createElement('span');
        titulo.classList.add('titulo-guardada');
        titulo.textContent = paletaObj.nombre;
        tarjetaGuardada.appendChild(titulo);

        const franjaColores = document.createElement('div');
        franjaColores.classList.add('franja-colores');

        paletaObj.colores.forEach((colorObj) => {
            const muestra = document.createElement('div');
            muestra.classList.add('muestra-color');
            muestra.style.backgroundColor = colorObj.hex;
            franjaColores.appendChild(muestra);
        });

        tarjetaGuardada.appendChild(franjaColores);
        
        const btnEliminar = document.createElement('button');
        btnEliminar.type = 'button';
        btnEliminar.classList.add('btn-eliminar-paleta');
        btnEliminar.textContent = 'X';

        btnEliminar.addEventListener('click', (evento) => {
            evento.stopPropagation();
            paletasGuardadas.splice(indice, 1);
            guardarEnStorage();
            renderizarPaletasGuardadas();
        });

        tarjetaGuardada.appendChild(btnEliminar);

        tarjetaGuardada.addEventListener('click', () => {
            coloresActuales = paletaObj.colores.map((color) => ({
                hex: color.hex,
                hsl: color.hsl,
                bloqueado: color.bloqueado
            }));
            cantidadColores = coloresActuales.length;
            selectorCantidad.value = String(cantidadColores);
            renderizarPaleta();
        });

        contenedorGuardadas.appendChild(tarjetaGuardada);
    });
}

// 10. EVENTOS DEL FORMULARIO DE NOMBRE
btnGuardarPaleta.addEventListener('click', abrirFormularioNombre);
btnConfirmarGuardado.addEventListener('click', confirmarGuardadoPaleta);
btnCancelarGuardado.addEventListener('click', cancelarGuardadoPaleta);

inputNombrePaleta.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        confirmarGuardadoPaleta();
    } else if (evento.key === 'Escape') {
        cancelarGuardadoPaleta();
    }
});

// 11. ARRANQUE INICIAL (RECORDÁ LLAMAR A cargarDesdeStorage() Y renderizarPaletasGuardadas())
document.addEventListener('DOMContentLoaded', () => {
    cargarDesdeStorage();
    renderizarPaletasGuardadas();
    generarNuevaPaleta();
});

