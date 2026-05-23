// Base de datos de curiosidades de gatos (15+ datos)
const curiosidadesList = [
    { titulo: "🕰️ Sueño profundo", descripcion: "Los gatos pasan entre el 70% y el 80% de su vida durmiendo. ¡Son los reyes de la siesta!" },
    { titulo: "🗣️ Lenguaje secreto", descripcion: "Los gatos maúllan principalmente para comunicarse con humanos, no entre ellos." },
    { titulo: "💧 Hidratación peculiar", descripcion: "Muchos gatos prefieren el agua corriente; por eso aman las fuentes o grifos abiertos." },
    { titulo: "🐾 Huellas únicas", descripcion: "El diseño de la almohadilla nasal de un gato es tan único como una huella dactilar humana." },
    { titulo: "⚡ Velocidad felina", descripcion: "Un gato doméstico puede correr hasta 48 km/h en distancias cortas, más rápido que Usain Bolt." },
    { titulo: "🎵 Vibraciones curativas", descripcion: "El ronroneo vibra entre 20-150 Hz, frecuencia que ayuda a regenerar huesos y tejidos." },
    { titulo: "👂 Súper oído", descripcion: "Los gatos pueden rotar sus orejas 180 grados y oír frecuencias hasta 64 kHz (los humanos solo 20 kHz)." },
    { titulo: "🌙 Visión nocturna", descripcion: "Necesitan solo 1/6 de la luz que requiere un humano para ver, gracias al tapetum lucidum." },
    { titulo: "💪 Grandes saltadores", descripcion: "Pueden saltar hasta 6 veces su longitud corporal, gracias a sus poderosas patas traseras." },
    { titulo: "🕰️ Historia antigua", descripcion: "Los gatos fueron domesticados hace más de 9,000 años en el Creciente Fértil." },
    { titulo: "🎨 Variedad de colores", descripcion: "Los gatos tricolores (carey) son casi siempre hembras debido a la genética del cromosoma X." },
    { titulo: "📏 Bigotes mágicos", descripcion: "Los bigotes les ayudan a medir espacios y detectar cambios en el aire; no deben cortarse nunca." },
    { titulo: "😻 Gatos y humanos", descripcion: "Un estudio demostró que los gatos reconocen su propio nombre, pero a veces eligen ignorarnos." },
    { titulo: "💞 Amistad canina", descripcion: "Aunque son rivales típicos, muchos gatos y perros pueden llevar una amistad increíble." },
    { titulo: "🐱 Maullidos personalizados", descripcion: "Los gatos desarrollan maullidos específicos para cada miembro de la familia humana." }
];

// Datos para sección aleatoria (frase larga)
const datosAleatoriosLargos = [
    "El cerebro de un gato es biológicamente similar al humano en un 90%. Comparten muchas estructuras cerebrales.",
    "Los gatos pueden hacer más de 100 sonidos diferentes, mientras que los perros solo alrededor de 10.",
    "Un grupo de gatos se llama 'clowder'. Si están salvajes se les llama 'destrucción' (destruction).",
    "El gato más longevo registrado vivió 38 años. ¡Se llamaba Creme Puff!",
    "Los gatos pasan 1/3 de su vida despiertos acicalándose. Son ultra limpios.",
    "La mayoría de los gatos no sienten el sabor dulce porque tienen mutados los receptores del gusto dulce.",
    "Los egipcios antiguos adoraban a los gatos y cuando uno moría, sus dueños se rapaban las cejas como luto."
];

// Función para renderizar las cards dinámicamente
function renderCuriosidadesCards() {
    const container = document.getElementById('cardsContainer');
    if (!container) return;

    let html = '';
    curiosidadesList.forEach((curio, idx) => {
        // íconos alternativos
        const iconoExtra = ['fa-cat', 'fa-paw', 'fa-moon', 'fa-water', 'fa-bolt', 'fa-heartbeat', 'fa-ear-deaf', 'fa-eye', 'fa-up-long', 'fa-clock', 'fa-palette', 'fa-ruler', 'fa-volume-high', 'fa-dog', 'fa-comment-dots'];
        const iconClass = iconoExtra[idx % iconoExtra.length];
        html += `
            <div class="card-curiosidad">
                <div class="icono-card"><i class="fas ${iconClass}"></i></div>
                <h3>${curio.titulo}</h3>
                <p>${curio.descripcion}</p>
            </div>
        `;
    });
    container.innerHTML = html;
}

// --- Dato aleatorio grande (sección ¿Sabías que?) ---
let currentDatoAleatorioIndex = 0;
function actualizarDatoAleatorio() {
    const datoElement = document.getElementById('datoAleatorioTexto');
    if (!datoElement) return;
    const randomIndex = Math.floor(Math.random() * datosAleatoriosLargos.length);
    currentDatoAleatorioIndex = randomIndex;
    datoElement.textContent = datosAleatoriosLargos[randomIndex];
}

// Función para mostrar curiosidad random EN LA SECCIÓN HERO (botón)
function mostrarCuriosidadRandomAlert() {
    const randomCurio = curiosidadesList[Math.floor(Math.random() * curiosidadesList.length)];
    // Sweet effect simple con alert personalizado o un toast interactivo? Usamos un alert bonito con modal de confirmación? pero para no romper usamos un alert elegante con notificación mejor:
    // creamos un mensaje flotante no intrusivo (puede ser un alert pero lo hacemos más lindo usando un div flotante)
    const notificacion = document.createElement('div');
    notificacion.textContent = `🐱✨ ${randomCurio.titulo}: ${randomCurio.descripcion}`;
    notificacion.style.position = 'fixed';
    notificacion.style.bottom = '25px';
    notificacion.style.left = '50%';
    notificacion.style.transform = 'translateX(-50%)';
    notificacion.style.backgroundColor = '#2d3e2a';
    notificacion.style.color = '#fff3e2';
    notificacion.style.padding = '14px 28px';
    notificacion.style.borderRadius = '60px';
    notificacion.style.fontWeight = '500';
    notificacion.style.zIndex = '999';
    notificacion.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
    notificacion.style.backdropFilter = 'blur(8px)';
    notificacion.style.fontFamily = 'Inter, sans-serif';
    notificacion.style.maxWidth = '90%';
    notificacion.style.textAlign = 'center';
    document.body.appendChild(notificacion);
    setTimeout(() => {
        notificacion.style.opacity = '0';
        notificacion.style.transition = 'opacity 0.5s';
        setTimeout(() => notificacion.remove(), 600);
    }, 3500);
}

// --- TRIVIA INTERACTIVA ---
const preguntasTrivia = [
    {
        pregunta: "¿Cuál de estos sentidos es extremadamente débil en los gatos?",
        opciones: ["Olfato", "Gusto para lo dulce", "Audición", "Visión nocturna"],
        respuestaCorrecta: 1,
        explicacion: "¡Correcto! Los gatos no perciben el sabor dulce debido a una mutación genética en los receptores del gusto."
    },
    {
        pregunta: "¿Cuántas horas aproximadamente duerme un gato adulto al día?",
        opciones: ["8-10 horas", "12-14 horas", "16-18 horas", "20 horas"],
        respuestaCorrecta: 2,
        explicacion: "Los gatos duermen entre 16 y 18 horas diarias de promedio. ¡Son expertos en descansar!"
    },
    {
        pregunta: "¿Qué significado tenía el gato en el Antiguo Egipto?",
        opciones: ["Animal de la mala suerte", "Animal sagrado y protector", "Mascota común sin jerarquía", "Símbolo de guerra"],
        respuestaCorrecta: 1,
        explicacion: "Los egipcios adoraban a los gatos, especialmente a la diosa Bastet, diosa del hogar y la fertilidad."
    }
];

let triviaActual = 0;
let bloqueoRespuesta = false;

function cargarPreguntaTrivia() {
    const preguntaElement = document.getElementById('preguntaTrivia');
    const opcionesDiv = document.getElementById('opcionesTrivia');
    const feedbackDiv = document.getElementById('feedbackTrivia');
    if (!preguntaElement) return;
    const preguntaObj = preguntasTrivia[triviaActual];
    preguntaElement.textContent = preguntaObj.pregunta;
    opcionesDiv.innerHTML = '';
    feedbackDiv.innerHTML = '';
    feedbackDiv.className = 'feedback-trivia';
    bloqueoRespuesta = false;
    
    preguntaObj.opciones.forEach((opcion, idx) => {
        const btn = document.createElement('button');
        btn.className = 'opcion-btn';
        btn.innerHTML = `<span>${String.fromCharCode(65+idx)}.</span> ${opcion}`;
        btn.addEventListener('click', () => verificarRespuesta(idx, preguntaObj.respuestaCorrecta, btn));
        opcionesDiv.appendChild(btn);
    });
}

function verificarRespuesta(seleccionada, correcta, btnElement) {
    if (bloqueoRespuesta) return;
    bloqueoRespuesta = true;
    const feedbackDiv = document.getElementById('feedbackTrivia');
    const explicacion = preguntasTrivia[triviaActual].explicacion;
    if (seleccionada === correcta) {
        feedbackDiv.innerHTML = `✅ ¡Excelente! ${explicacion}`;
        feedbackDiv.classList.add('correcto');
        feedbackDiv.classList.remove('incorrecto');
        // resaltar opción correcta visualmente
    } else {
        const opcionCorrectaTexto = preguntasTrivia[triviaActual].opciones[correcta];
        feedbackDiv.innerHTML = `❌ Incorrecto. La respuesta correcta era: ${opcionCorrectaTexto}. ${explicacion}`;
        feedbackDiv.classList.add('incorrecto');
        feedbackDiv.classList.remove('correcto');
    }
    // Deshabilitar todos los botones y después de 2.5s cambiar a siguiente pregunta automática o al inicio
    const allBtns = document.querySelectorAll('.opcion-btn');
    allBtns.forEach(btn => btn.style.opacity = '0.6');
    setTimeout(() => {
        triviaActual = (triviaActual + 1) % preguntasTrivia.length;
        cargarPreguntaTrivia();
    }, 2800);
}

// Event listeners y carga inicial
document.addEventListener('DOMContentLoaded', () => {
    renderCuriosidadesCards();
    actualizarDatoAleatorio(); // Seccion ¿Sabías que?

    // Botones
    const btnRandom = document.getElementById('btnRandomCuriosidad');
    if (btnRandom) btnRandom.addEventListener('click', mostrarCuriosidadRandomAlert);
    
    const refreshDatoBtn = document.getElementById('refreshDatoBtn');
    if (refreshDatoBtn) refreshDatoBtn.addEventListener('click', actualizarDatoAleatorio);
    
    // Inicializar trivia
    cargarPreguntaTrivia();
    
    // pequeña animación suave para enlaces internos
    document.querySelectorAll('.btn-secundario[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
});