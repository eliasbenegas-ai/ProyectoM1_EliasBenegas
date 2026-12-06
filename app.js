// 1. ESTADO INICIAL
let formatoActual = 'hex';
let cantidadColores = 9;
let coloresActuales = []; 

// 2. CAPTURAMOS LOS ELEMENTOS DEL HTML (DOM)
const contenedorPaleta = document.getElementById('contenedor-paleta');
const btnGenerar = document.getElementById('btn-generar');
const selectorCantidad = document.getElementById('selector-cantidad');
const botonesFormato = document.querySelectorAll('.btn-formato');

// 3. FÁBRICAS DE COLORES (Crean un objeto con HEX y HSL exactos)
function crearColorAleatorio() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    // A) Convertir a HEX
    const hex = "#" + [r, g, b].map(x => {
        const h = x.toString(16);
        return h.length === 1 ? "0" + h : h;
    }).join('');

    // B) Convertir a HSL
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

    return { hex, hsl };
}

// 4. FUNCIÓN PARA CREAR UNA NUEVA PALETA ALEATORIA
function generarNuevaPaleta() {
    coloresActuales = [];
    for (let i = 0; i < cantidadColores; i++) {
        coloresActuales.push(crearColorAleatorio()); 
    }
    renderizarPaleta(); 
}

// 5. FUNCIÓN PARA DIBUJAR EN PANTALLA (Usa los colores que ya están guardados)
function renderizarPaleta() {
    contenedorPaleta.innerHTML = '';

    coloresActuales.forEach((colorObj) => {
        const textoAmostrar = formatoActual === 'hex' ? colorObj.hex : colorObj.hsl;

        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta-color');
        tarjeta.style.backgroundColor = colorObj.hex; 
        const textoCodigo = document.createElement('span');
        textoCodigo.classList.add('codigo-color');
        textoCodigo.textContent = textoAmostrar;
        
        tarjeta.appendChild(textoCodigo);
        contenedorPaleta.appendChild(tarjeta);
    });
}

// 6. EVENTOS (ESCUCHANDO AL USUARIO)

// A) Botón "Generar paleta"
btnGenerar.addEventListener('click', () => {
    generarNuevaPaleta();
});

// B) Selector de cantidad
selectorCantidad.addEventListener('change', (evento) => {
    cantidadColores = Number(evento.target.value);
    generarNuevaPaleta();
});

// C) Botones de formato (HEX o HSL)
botonesFormato.forEach((boton) => {
    boton.addEventListener('click', () => {
        botonesFormato.forEach((btn) => btn.classList.remove('activo'));
        boton.classList.add('activo');
        
        formatoActual = boton.dataset.formato;
        
        renderizarPaleta();
    });
});

// 7. DISPARADOR INICIAL AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', () => {
    generarNuevaPaleta();
});