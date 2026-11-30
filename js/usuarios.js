// lee las funciones de obtener y guardar
import { obtener, guardar } from './servicios/almacenamiento.js';
import { obtenerSesion } from './servicios/autentificaciones.js';

const tabla = document.querySelector('tabla-usuarios'); // la tabla de la pagina

// dibuja los usuarios guardados al cargar la pagina
tabla.render(obtener('usuarios'))

// cuando el formulario avisa que hay un usuario nuevo
document.addEventListener('usuario-guardado', (e) => {
    const datos = e.detail; // los datos que mando el formulario
    const usuarios = obtener('usuarios'); // lista actual guardada
    
    // revisa si ya alguien tiene ese correo o identificacion
    const existe = usuarios.some(u => u.id !== datos.id && (u.email === datos.email || u.identificacion === datos.identificacion));
    if (existe) {
         alert('Ya existe un usuario con ese ID'); // avisa del duplicado
        return; // no guarda nada
    }
    // reemplaza por los usuarios editados 
    if (datos.id) { // si trae id es porque se esta editando
    const actualizados = usuarios.map(u => u.id === datos.id ? { ...u, ...datos } : u); // cambia solo el usuario editado
    guardar('usuarios', actualizados);
    tabla.render(actualizados); // vuelve a dibujar la tabla
    return;
    }
    // genera los usuarios nuevos 
    const nuevo = { id: crypto.randomUUID(), ...datos }; // crea el usuario con un id unico
    usuarios.push(nuevo);//agrega el usuario a la lista 
    guardar('usuarios', usuarios); // actualiza la lista
    tabla.render(usuarios);
    
})

// eliminar usuario
document.addEventListener('usuario-eliminar', (e) => {
    const sesion = obtenerSesion(); // usuario que inicio sesion

    // bloquea eliminar el usuario activo en el momento
    if (sesion.id === e.detail) { // e.detail es el id a eliminar
        alert('No puedes eliminar el usuario con el que iniciaste sesión');
        return;
    } // pregunta antes de eliminar para confirmar la accion
    if (!confirm('¿Eliminar este usuario?')) {
        return; // si cancela no hace nada
    }
    // actualiza la tabla
    const usuarios = obtener('usuarios');
    const filtrados = usuarios.filter(u => u.id !== e.detail); // deja a todos menos el eliminado
    guardar('usuarios', filtrados);
    tabla.render(filtrados);
    
});

// avisa que se quiere editar un usuario
document.addEventListener('usuario-editar', (e) => {
    const usuario = obtener('usuarios').find(u => u.id === e.detail); //encuentra al usuario
    document.querySelector('form-usuario').cargar(usuario); // carga el usuario
});
