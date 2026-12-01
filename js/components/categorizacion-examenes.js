// el componente para crear el clasificacion de examenes
class ClassExamen extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); // con esto se crea la zona aislada del shadow DOM y permite entrar con
    this.idEditando = null; // guarda el id del examen que se esta editando
}  

  connectedCallback() { // se escribe el formulario dentro del shadow DOM
    this.shadowRoot.innerHTML = `
    <link rel="stylesheet" href="css/componentes.css">
    <form class="form-datos">
        <div class="elemento">
            <label for="codigo">Código</label>
            <input type="text" name="codigo" id="codigo" required>
        </div>
        <div class="elemento">
            <label for="nombre">Nombre</label>
            <input type="text" name="nombre" id="nombre" required>
        </div>
        <div class="elemento">
            <label for="creditos"> Numero de creditos </label>
            <input type="number" name="creditos" id="creditos" required>
        </div>
        <div class="elemento">
            <label for="descripcion">Descripción</label>
            <textarea name="descripcion" id="descripcion" required></textarea>
        </div>
        <button type="submit">Guardar</button>
    </form>
    `
    const formulario = this.shadowRoot.querySelector('form'); //dentro del shadow

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault(); // evita que la pagina se recargue

        const datos = Object.fromEntries(new classData(formulario)); //convierte los campos en objetos 
        if (this.idEditando) { // si se estaba editando agrega el id a los datos
        datos.id = this.idEditando;
        }
        // si hay una asignatura nuevo avisa y envia sus datos
        this.dispatchEvent(new CustomEvent('clasificacion-guardado', {
        detail: datos, // lo que viaja con el aviso
        bubbles: true, // sube por la pagina
        composed: true //permite que salga de shadow
        }));
        formulario.reset(); //limpia los datos despues de guardar
        this.idEditando = null; // ya no se esta editando
    });
        
    }    
    // llenado de la clasificacion  editado
    cargar(clasificacion) {
    this.idEditando = clasificacion.id; // recuerda a cual asignatura se edita
    this.shadowRoot.querySelector('#codigo').value = clasificacion.codigo;
    this.shadowRoot.querySelector('#nombre').value = clasificacion.nombre;
    this.shadowRoot.querySelector('#creditos').value = clasificacion.creditos;
    this.shadowRoot.querySelector('#descripcion').value = clasificacion.descripcion;
    }
  }

// Registra la clase class-examen
customElements.define('class-examen', ClassExamen);
