import { obtener, guardar } from "./servicios/almacenamiento.js";

let examenElegido = null; // aqui se guarda el id del examen que elige el estudiante

const lista = document.querySelector('lista-examenes'); // la lista de examenes
lista.render(obtener('examenes')); // dibuja los examenes guardados

// cuando el estudiante elige un examen de la lista
document.addEventListener('examen-elegido', (e) => {
  examenElegido = e.detail; // guarda el id elegido
  lista.hidden = true; // oculta la lista
  document.getElementById('paso-datos').hidden = false; // muestra el formulario de datos
});

// cuando el estudiante llena sus datos
document.addEventListener('estudiante-confirmado', (e) => {
  const examen = obtener('examenes').find(ex => ex.id === examenElegido); // busca el examen completo

  document.getElementById('paso-datos').hidden = true;   // oculta el formulario
  document.getElementById('paso-examen').hidden = false; // muestra el examen
  document.querySelector('exam-runner').iniciar(examen, e.detail); // arranca el examen con los datos del estudiante
});

// cuando el examen termina (por boton o porque se acabo el tiempo)
document.addEventListener('examen-terminado', (e) => {
  const { examen, estudiante, respuestas } = e.detail; // datos que manda el examen

  let aciertos = 0; // contador de respuestas correctas
  examen.preguntas.forEach(p => {
    const elegida = respuestas[p.id]; // id de la respuesta que marcó el estudiante
    const respuesta = p.respuestas.find(r => r.id === elegida); // busca esa respuesta en la pregunta
    if (respuesta && respuesta.correcta) { // si existe y es la correcta
      aciertos++;
    }
  });

  const total = examen.preguntas.length; // cantidad de preguntas
  const porcentaje = total === 0 ? 0 : Math.round((aciertos / total) * 100); // evita dividir entre 0
  const aprobado = porcentaje >= examen.porcentajeAprobacion; // true si llego al minimo

  // objeto con todo lo que se guarda del intento
  const resultado = {
    id: crypto.randomUUID(),
    identificacion: estudiante.identificacion,
    nombre: estudiante.nombre,
    examenId: examen.id,
    titulo: examen.titulo,
    respuestas,
    aciertos,
    total,
    porcentaje,
    aprobado,
    fecha: new Date().toISOString() // fecha y hora del intento
  };

  const resultados = obtener('resultados'); // lista de resultados anteriores
  resultados.push(resultado); // agrega el nuevo
  guardar('resultados', resultados);


  document.querySelector('#paso-examen').hidden = true; // oculta el examen
  document.querySelector('#paso-resultado').hidden = false; // muestra el resultado
  document.querySelector('resultado-examen').mostrar(resultado); // dibuja el resultado
});
