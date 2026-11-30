// lee las funciones de obtener y guardar
import { obtener, guardar } from './servicios/almacenamiento.js';

const tabla = document.querySelector('tabla-examenes'); // la tabla de la pagina

// dibuja los examenes guardados al cargar la pagina
tabla.render(obtener('examenes'))

// cuando el formulario avisa que hay un examen nuevo
document.addEventListener('examen-guardado', (e) => {
    const datos = e.detail; // los datos que mando el formulario
    datos.tiempo = Number(datos.tiempo); // el formulario los da como texto, se pasan a numero
    datos.porcentajeAprobacion = Number(datos.porcentajeAprobacion);
    const examenes = obtener('examenes'); // lista actual guardada

    // revisa si ya existe un examen con ese código
    const existe = examenes.some(ex => ex.id !== datos.id && ex.codigo === datos.codigo);
    if (existe) {
        alert('Ya existe un examen con ese código'); // avisa del duplicado
        return; // no guarda nada
    }
    // reemplaza por los examenes editados 
    if (datos.id) { // si trae id es porque se esta editando
        const actualizados = examenes.map(ex => ex.id === datos.id ? { ...ex, ...datos } : ex); // cambia solo el examen editado
        guardar('examenes', actualizados);
        tabla.render(actualizados);
        const editor = document.querySelector('editor-preguntas');
        if (editor.examenActual && editor.examenActual.id === datos.id) { // si el editor muestra ese examen
            editor.mostrar(actualizados.find(ex => ex.id === datos.id)); // lo refresca con los datos nuevos
        }
        return;
    }
    // genera los examenes nuevos 
    const nuevo = { id: crypto.randomUUID(), ...datos, preguntas: [] }; // examen nuevo sin preguntas

    examenes.push(nuevo);//agrega el examen a la lista 
    guardar('examenes', examenes); // actualiza la lista
    tabla.render(examenes);

})

// eliminar examen
document.addEventListener('examen-eliminar', (e) => {

    // pregunta antes de eliminar para confirmar la accion
    if (!confirm('¿Eliminar este examen?')) {
        return; // si cancela no hace nada
    }
    // actualiza la tabla
    const examenes = obtener('examenes');
    const filtrados = examenes.filter(ex => ex.id !== e.detail); // deja a todos menos el eliminado
    guardar('examenes', filtrados);
    tabla.render(filtrados);
    const editor = document.querySelector('editor-preguntas');
    if (editor.examenActual && editor.examenActual.id === e.detail) { // si el editor mostraba ese examen
        editor.limpiar(); // lo vacia
    }
});

// avisa que se quiere editar un examen
document.addEventListener('examen-editar', (e) => {
    const examen = obtener('examenes').find(ex => ex.id === e.detail); //encuentra al examen
    document.querySelector('form-examen').cargar(examen); // carga el examen
});

// avisa que se quieren ver las preguntas de un examen
document.addEventListener('examen-preguntas', (e) => {
    const examen = obtener('examenes').find(ex => ex.id === e.detail); // encuentra el examen
    document.querySelector('editor-preguntas').mostrar(examen); // lo muestra en el editor
});

// cuando el editor avisa que hay una pregunta nueva o editada
document.addEventListener('pregunta-guardada', (e) => {
    const { examenId, pregunta } = e.detail; // examen al que pertenece y la pregunta
    const examenes = obtener('examenes');

    const actualizados = examenes.map(ex => {
    if (ex.id !== examenId) return ex; // los otros examenes quedan igual
    const existe = ex.preguntas.some(p => p.id === pregunta.id); // revisa si la pregunta ya existia
    const preguntas = existe
        ? ex.preguntas.map(p => (p.id === pregunta.id ? pregunta : p)) // si existia la reemplaza
        : [...ex.preguntas, pregunta]; // si no la agrega al final
    return { ...ex, preguntas };
});

    guardar('examenes', actualizados);

    const examen = actualizados.find(ex => ex.id === examenId);
    document.querySelector('editor-preguntas').mostrar(examen); // vuelve a dibujar el editor
});

// cuando el editor avisa que se quiere borrar una pregunta
document.addEventListener('pregunta-eliminar', (e) => {
    const { examenId, preguntaId } = e.detail;

    if (!confirm('¿Eliminar esta pregunta?')) {
        return; // si cancela no hace nada
    }

    const examenes = obtener('examenes');
    const actualizados = examenes.map(ex =>
        ex.id === examenId
            ? { ...ex, preguntas: ex.preguntas.filter(p => p.id !== preguntaId) } // quita solo esa pregunta
            : ex
    );

    guardar('examenes', actualizados);

    const examen = actualizados.find(ex => ex.id === examenId);
    document.querySelector('editor-preguntas').mostrar(examen); // vuelve a dibujar el editor
});
