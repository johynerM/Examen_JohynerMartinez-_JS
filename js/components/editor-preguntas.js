// muestra las preguntas de un examen y deja crear, editar y eliminar
class EditorPreguntas extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' }); // zona aislada del componente
        this.preguntaEditandoId = null; // id de la pregunta que se edita (null si es nueva)
        this.examenActual = null; // examen que se esta mostrando
    }
    connectedCallback() {
        // un solo listener para todos los botones del editor
        this.shadowRoot.addEventListener('click', (e) => {
            if (e.target.dataset.accion === 'eliminar-pregunta') {
                // avisa que se quiere eliminar esa pregunta
                this.dispatchEvent(new CustomEvent('pregunta-eliminar', {
                    detail: { examenId: this.examenActual.id, preguntaId: e.target.dataset.id },
                    bubbles: true,
                    composed: true
                }));
                if (e.target.dataset.accion === 'editar-pregunta') {
                    const p = this.examenActual.preguntas.find(x => x.id === e.target.dataset.id); // busca la pregunta
                    this.cargarPregunta(p); // la pasa al formulario
                }
                if (e.target.id === 'cancelar-edicion') {
                    this.mostrar(this.examenActual); // redibuja limpio
                }
            }
        });
        // cuando se envia el formulario de la pregunta
        this.shadowRoot.addEventListener('submit', (evento) => {
            evento.preventDefault();
            const datos = Object.fromEntries(new FormData(evento.target)); // campos del formulario en un objeto
            const respuestas = []; // aqui se arman las respuestas
            for (let i = 0; i < 4; i++) { // el formulario tiene 4 campos de respuesta
                const texto = datos['respuesta' + i];
                if (texto.trim() !== '') { // solo guarda las que tienen texto
                    respuestas.push({
                        id: crypto.randomUUID(),
                        descripcion: texto,
                        correcta: String(i) === datos.correcta // true si es la que se marco como correcta
                    });
                }
            }
            // no permite respuestas repetidas
            const textos = respuestas.map(r => r.descripcion.trim().toLowerCase());
            if (new Set(textos).size !== textos.length) { // un Set quita repetidos, si queda mas corto hay repetidas
                alert('No puede haber respuestas repetidas en una pregunta');
                return;
            }
            // exige que la correcta tenga texto
            if (!respuestas.some(r => r.correcta)) {
                alert('Marca como correcta una respuesta que tenga texto');
                return;
            }

            // arma la pregunta completa
            const pregunta = {
                id: this.preguntaEditandoId ?? crypto.randomUUID(), // si se edita conserva el id, si no crea uno
                enunciado: datos.enunciado,
                respuestas: respuestas
            };
            // avisa que hay una pregunta nueva o editada
            this.dispatchEvent(new CustomEvent('pregunta-guardada', {
                detail: { examenId: this.examenActual.id, pregunta: pregunta },
                bubbles: true,
                composed: true
            }));
            evento.target.reset(); // limpia el formulario
        });
    }
    // vacia el editor cuando se elimina el examen que mostraba
    limpiar() {
        this.examenActual = null;
        this.shadowRoot.innerHTML = '';
    }
    // pasa una pregunta existente al formulario
    cargarPregunta(p) {
        this.preguntaEditandoId = p.id; // recuerda cual se edita
        const f = this.shadowRoot.querySelector('form');
        f.elements['enunciado'].value = p.enunciado;
        f.querySelectorAll('input[name^="respuesta"]').forEach(i => (i.value = '')); // vacia los 4 campos
        p.respuestas.forEach((r, i) => {
            if (i > 3) return; // el formulario solo tiene 4 campos
            f.elements['respuesta' + i].value = r.descripcion;
            if (r.correcta) f.querySelector(`input[name="correcta"][value="${i}"]`).checked = true; // marca el radio de la correcta
        });
        this.shadowRoot.querySelector('#titulo-form').textContent = 'Editar pregunta'; // cambia los textos al modo edicion
        this.shadowRoot.querySelector('#guardar-pregunta').textContent = 'Guardar cambios';
        this.shadowRoot.querySelector('#cancelar-edicion').hidden = false; // muestra el boton cancelar
        f.scrollIntoView({ behavior: 'smooth' }); // baja suave hasta el formulario
    }
    // dibuja las preguntas del examen y el formulario
    mostrar(examen) {
        this.preguntaEditandoId = null; // al redibujar se sale del modo edicion
        this.examenActual = examen;
        this.shadowRoot.innerHTML = `
    <link rel="stylesheet" href="css/componentes.css">
    <section>
      <h3>${examen.titulo}</h3>

      ${examen.preguntas.length === 0
                ? `<p>Este examen todavía no tiene preguntas</p>`
                : `<ul class="lista-preguntas">
            ${examen.preguntas.map(p => `
              <li>
                ${p.enunciado}
                <button class="btn-eliminar" type="button" data-id="${p.id}" data-accion="eliminar-pregunta">Eliminar</button>
                <button type="button" data-id="${p.id}" data-accion="editar-pregunta">Editar</button>
                <ul class="lista-respuestas">
                  ${p.respuestas.map(r => `
                    <li class="${r.correcta ? 'correcta' : ''}">${r.descripcion} ${r.correcta ? '✔' : ''}</li>
                  `).join('')}
                </ul>
              </li>
            `).join('')}
          </ul>`
            }
      <form class="form-datos">
        <h4 id="titulo-form">Agregar pregunta</h4>

        <label for="enunciado">Pregunta</label>
        <input type="text" name="enunciado" id="enunciado" required>

        <fieldset>
            <legend>Respuestas (marca la correcta)</legend>

            <div>
            <input type="radio" name="correcta" value="0" required>
            <input type="text" name="respuesta0" placeholder="Respuesta 1" required>
            </div>
            <div>
            <input type="radio" name="correcta" value="1">
            <input type="text" name="respuesta1" placeholder="Respuesta 2" required>
            </div>
            <div>
            <input type="radio" name="correcta" value="2">
            <input type="text" name="respuesta2" placeholder="Respuesta 3 (opcional)">
            </div>
            <div>
            <input type="radio" name="correcta" value="3">
            <input type="text" name="respuesta3" placeholder="Respuesta 4 (opcional)">
            </div>
        </fieldset>

        <button type="submit" id="guardar-pregunta">Agregar pregunta</button>
        <button type="button" id="cancelar-edicion" class="btn-secundario" hidden>Cancelar edición</button>
        </form>
    </section>
    `;
    }
};

customElements.define('editor-preguntas', EditorPreguntas);
