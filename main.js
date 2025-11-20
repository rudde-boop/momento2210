const usuarioCorrecto = "ruddexy";
const contrasenaCorrecta = "0505";
let intentos = 0;
let logueado = false
let usuario
let contrasena
validarUsuario()


function validarUsuario() {
    while (intentos != 3 && logueado === false) {
        usuario = prompt("Ingresa tu usuario")
        console.log("Tu usuario " + usuario)
        contrasena = prompt("Ingresa tu contraseña")
        console.log("Tu contraseña " + contrasena)
        if (usuario === usuarioCorrecto
            && contrasena === contrasenaCorrecta) {
            logueado = true
            console.log("INGRESASTE A TU USUARIO CDTM")
        }
        else {
            intentos++;
            console.log("Datos incorrectos intento " + intentos + " de 3");
        }
    }
}

