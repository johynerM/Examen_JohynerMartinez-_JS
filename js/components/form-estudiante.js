// formulario donde el estudiante pone sus datos antes del examen
class FormEstudiante extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); // zona aislada del componente
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
    <link rel="stylesheet" href="css/componentes.css">  
    <form class="form-datos">
        <div>
          <label for="identificacion">Identificación</label>
          <input type="text" id="identificacion" name="identificacion" required>
        </div>
        <div>
          <label for="nombre">Nombre completo</label>
          <input type="text" id="nombre" name="nombre" required>
        </div>
        <button type="submit">Comenzar examen</button>
      </form>
    `;

    // al enviar avisa con los datos del estudiante
    this.shadowRoot.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault(); // evita que la pagina se recargue
      const datos = Object.fromEntries(new FormData(e.target)); // { identificacion, nombre }
      this.dispatchEvent(new CustomEvent('estudiante-confirmado', {
        detail: datos,
        bubbles: true,
        composed: true
      }));
    });
  }
}

customElements.define('form-estudiante', FormEstudiante);
