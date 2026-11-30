import { cerrarSesion } from '../servicios/autentificaciones.js';

// barra de navegacion de las paginas privadas
class Navbar extends HTMLElement {
  constructor() {
    super(); // obligatorio en los componentes
    this.attachShadow({ mode: 'open' }); // crea la zona aislada (shadow DOM)
  }

  connectedCallback() { // se ejecuta cuando la etiqueta entra a la pagina
    this.shadowRoot.innerHTML = `
    <link rel="stylesheet" href="css/componentes.css">
      <nav aria-label="Principal">
        <a href="usuarios.html">Usuarios</a>
        <a href="examenes.html">Exámenes</a>
        <button type="button" id="salir">Cerrar sesión</button>
      </nav>
    `;

    // al pulsar cerrar sesion borra la sesion y vuelve al login
    this.shadowRoot.querySelector('#salir').addEventListener('click', () => {
      cerrarSesion();
      window.location.href = 'login.html';
    });
  }
}

customElements.define('app-navbar', Navbar); // registra la etiqueta <app-navbar>
