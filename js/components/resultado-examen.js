// muestra el resultado final del estudiante
class ResultadoExamen extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); // zona aislada del componente
  }

  // dibuja la tarjeta con el resultado recibido
  mostrar(r) {
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="css/componentes.css">
      <section class="resultado ${r.aprobado ?'aprobado' : 'no-aprobado'} " aria-live="polite">
        <h2>Resultado: ${r.titulo}</h2>
        <p>${r.nombre} · ${r.identificacion}</p>
        <p>Aciertos: ${r.aciertos} de ${r.total}</p>
        <p class="porcentaje">Porcentaje: ${r.porcentaje}%</p>
        <p>${ r.aprobado ? 'Aprobado por chayanne' : 'Cagaste bien feo manito/a' }</p>
        <button type="button" id="volver">Volver al inicio</button>
      </section>
    `;

    // al pulsar volver recarga la pagina y empieza de nuevo
    this.shadowRoot.querySelector('#volver').addEventListener('click', () => {
      window.location.reload();
    });
  }
}

customElements.define('resultado-examen', ResultadoExamen);
