// muestra las tarjetas de los examenes disponibles
class ListaExamenes extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); // zona aislada del componente
  }

  connectedCallback() {
    this.render([]); // al inicio dibuja la lista vacia

    // un solo listener para todos los botones Presentar
    this.shadowRoot.addEventListener('click', (e) => {
      const boton = e.target.closest('button'); // sube hasta el boton por si se pulso algo dentro de el
      if (!boton) return; // si no fue un boton no hace nada

      // avisa cual examen se eligio
      this.dispatchEvent(new CustomEvent('examen-elegido', {
        detail: boton.dataset.id,
        bubbles: true,
        composed: true
      }));
    });
  }

  // dibuja una tarjeta por cada examen recibido
  // dibuja una tarjeta por cada examen recibido
  render(examenes) {
    this.shadowRoot.innerHTML = `
    <link rel="stylesheet" href="css/componentes.css" >
    <ul class="lista">
        ${examenes.map(ex => `
          <li class="tarjeta">
            <h2>${ex.titulo}</h2>
            <p>${ex.tiempo} min · Aprobación: ${ex.porcentajeAprobacion}%</p>
            <button type="button" data-id="${ex.id}" ${ex.preguntas.length === 0 ? 'disabled' : ''}>Presentar</button>
          </li>
        `).join('')}
      </ul>
    `;
  }
}

customElements.define('lista-examenes', ListaExamenes);
