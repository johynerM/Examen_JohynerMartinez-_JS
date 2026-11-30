// trae la informacion obtenida desde el localstorage con almacenamiento
import { obtener } from './almacenamiento.js';

// validaciones de correo y contraseña
export function iniciarSesion(email, password) {
  const arreglo = obtener('usuarios'); // lista de usuarios
  const usuario = arreglo.find(u => u.email === email && u.password === password); // busca uno que coincida en correo y contraseña

  if (usuario) {
    sessionStorage.setItem('sesion', JSON.stringify(usuario)); // se guarda la sesion en el sesionstorage
    return usuario;
  } 
    return null; // si no coincide nadie devuelve null
  }

// devuelve el usuario con sesion activa o null si no esta
export function obtenerSesion(){
    const texto = sessionStorage.getItem('sesion'); // lee la sesion guardada
    return texto ? JSON.parse(texto) : null; // si hay la convierte a objeto si no devuelve null
};

// se cierra la sesion y borra el dato guardado
export function cerrarSesion(){
    sessionStorage.removeItem('sesion'); // borra la sesion y deja de estar autenticado
}
