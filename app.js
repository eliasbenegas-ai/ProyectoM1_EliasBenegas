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

    // 🧠 NUEVO: Cada color nace con la propiedad 'bloqueado' en falso
    return { hex, hsl, bloqueado: false };
}

// 4. FUNCIÓN PARA GENERAR O ACTUALIZAR LA PALETA (RESPETANDO LOS BLOQUEOS)
function generarNuevaPaleta() {
    // Si la lista está totalmente vacía (al arrancar la página), la llenamos de cero
    if (coloresActuales.length === 0) {
        for (let i = 0; i < cantidadColores; i++) {
            coloresActuales.push(crearColorAleatorio());
        }
    } else {
        // Si ya hay colores, recorrimos la lista uno por uno
        for (let i = 0; i < cantidadColores; i++) {

            if (!coloresActuales[i].bloqueado) {
                coloresActuales[i] = crearColorAleatorio();
            }
        }
    }
    renderizarPaleta();
}

// 5. FUNCIÓN PARA DIBUJAR EN PANTALLA
function renderizarPaleta() {
    contenedorPaleta.innerHTML = '';

    coloresActuales.forEach((colorObj, indice) => {
        const textoAmostrar = formatoActual === 'hex' ? colorObj.hex : colorObj.hsl;

        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta-color');
        tarjeta.style.backgroundColor = colorObj.hex;

        if (colorObj.bloqueado) {
            tarjeta.classList.add('bloqueado');
        }

        const botonCandado = document.createElement('button');
        botonCandado.classList.add('btn-candado');
        botonCandado.textContent = colorObj.bloqueado ? '🔒' : '🔓';

        botonCandado.addEventListener('click', (evento) => {
            evento.stopPropagation(); 

            colorObj.bloqueado = !colorObj.bloqueado;

            botonCandado.textContent = colorObj.bloqueado ? '🔒' : '🔓';

            tarjeta.classList.toggle('bloqueado');
        });

        const textoCodigo = document.createElement('span');
        textoCodigo.classList.add('codigo-color');
        textoCodigo.textContent = textoAmostrar;

        tarjeta.appendChild(botonCandado);
        tarjeta.appendChild(textoCodigo);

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
    coloresActuales = coloresActuales.slice(0, cantidadColores);
    while (coloresActuales.length < cantidadColores) {
        coloresActuales.push(crearColorAleatorio());
    }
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

// 7. DISPARADOR INICIAL
document.addEventListener('DOMContentLoaded', () => {
    generarNuevaPaleta();
});