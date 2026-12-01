// creacion de la clase tabla-clasi
class TablaClasi extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); 
  }
    connectedCallback() {
      this.render([]); 
      
      this.shadowRoot.addEventListener('click', (e) => {
        const id = e.target.dataset.id; pulsado
        const accion = e.target.dataset.accion; 
        if (accion === 'actualizar') {
          this.dispatchEvent(new CustomEvent('clasi-editar', { detail: id, bubbles: true, composed: true }));
        }
        if (accion === 'eliminar') {
          this.dispatchEvent(new CustomEvent('clasi-eliminar', { detail: id, bubbles: true, composed: true }));
        }
        if (accion === 'preguntas') {
          this.dispatchEvent(new CustomEvent('clasi-preguntas', { detail: id, bubbles: true, composed: true }));
        }
      });
    }
    render(clasi) {
      this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="css/componentes.css">
      <div class="tabla-scroll">
      <table class="tabla">
        <thead>
          <tr>
            <th>Codigo</th>
            <th>Nombre</th>
            <th>Creditos</th>
            <th>Descripcion</th>
            <th>acciones</th>
          </tr>
        </thead>
        <tbody>
          ${clasi.map(clasi => `
  <tr>
    <td>${clasi.codigo}</td>
    <td>${clasi.nombre}</td>
    <td>${clasi.creditos} min</td>
    <td>${clasi.Descripcion}%</td>
    <td>
      <button class="btn-editar" data-id="${clasi.id}" data-accion="actualizar">Actualizar</button>
      <button class="btn-eliminar" data-id="${clasi.id}" data-accion="eliminar">Eliminar</button>
      <button data-id="${clasi.id}" data-accion="preguntas"> Preguntas </button>
    </td>
  </tr>
`).join('')}
        </tbody>
      </table>
    </div>
    `;
    }
  }

customElements.define('tabla-clasi', TablaClasi);