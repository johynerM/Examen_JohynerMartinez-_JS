// el examen en marcha: preguntas, reloj y boton terminar
class ExamRunner extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); // zona aislada del componente
  }

  // arranca el examen con los datos del examen y del estudiante
  iniciar(examen, estudiante) {
    this.terminado = false; // marca para no avisar dos veces
    this.examen = examen;
    this.estudiante = estudiante;

    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="css/componentes.css">  
      <header>
        <div class="barra">
          <div id="progreso">
          </div>
        </div>
        <h2>${examen.titulo}</h2>
        <p>Preguntas: ${examen.preguntas.length} · Para aprobar: ${examen.porcentajeAprobacion}%</p>
        <p>Tiempo restante: <strong id="reloj" role="timer">--:--</strong></p>
        </header>

      <form class="form-examen">
        ${examen.preguntas.map((p, i) => `
          <fieldset>
            <legend>${i + 1}. ${p.enunciado}</legend>
            ${p.respuestas.map(r => `
              <div>
                <input type="radio" id="${p.id}-${r.id}" name="${p.id}" value="${r.id}" required>
                <label for="${p.id}-${r.id}">${r.descripcion}</label>
              </div>
            `).join('')}
          </fieldset>
        `).join('')}
        <button type="submit">Terminar</button>
      </form>
    `;
    clearInterval(this.intervalo); // por si habia un reloj anterior corriendo

    const fin = Date.now() + examen.tiempo * 60000; // momento exacto en que termina (minutos a milisegundos)
    const reloj = this.shadowRoot.querySelector('#reloj');
    const progreso = this.shadowRoot.querySelector('#progreso');
    const total = examen.tiempo * 60000; // duracion total en milisegundos

    // se ejecuta cada segundo y actualiza el reloj
    const actualizar = () => {
      const restante = Math.max(0, fin - Date.now()); // tiempo que falta, nunca menor a 0
      const min = Math.floor(restante / 60000); // minutos completos
      const seg = Math.floor((restante % 60000) / 1000); // segundos que sobran
      reloj.textContent = `${String(min).padStart(2, '0')}:${String(seg).padStart(2, '0')}`; // formato 00:00
      progreso.style.width = (restante / total * 100) + '%'; // la barra baja con el tiempo
      reloj.classList.toggle('urgente', restante <= 60000); // en el ultimo minuto se pone urgente

      if (restante === 0) { // se acabo el tiempo
        this.terminar();
      }

    };

    actualizar(); // dibuja el reloj de inmediato sin esperar el primer segundo
    this.intervalo = setInterval(actualizar, 1000); // repite cada segundo
    // al pulsar Terminar
    this.shadowRoot.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.terminar();
    })
  };
  // cierra el examen y avisa con las respuestas
  terminar() {
    if (this.terminado) return; // si ya termino no avisa otra vez
    this.terminado = true;
    clearInterval(this.intervalo); // detiene el reloj

    const formulario = this.shadowRoot.querySelector('form');
    const respuestas = Object.fromEntries(new FormData(formulario)); // { idPregunta: idRespuesta }

    this.dispatchEvent(new CustomEvent('examen-terminado', {
      detail: { examen: this.examen, estudiante: this.estudiante, respuestas },
      bubbles: true,
      composed: true
    }));
  }
}


customElements.define('exam-runner', ExamRunner);
