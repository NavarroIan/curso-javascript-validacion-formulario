//FUNCIÓN PARA ENVIO DE FORMULARIO

const submitFunction = (event) => {
    /*event.preventDefault() //Esto va a hacer que se prevenga la actualizacion de la pagina EJ (ESTA SEGURO QUE DESEA SALIR?)
    const valido = validarFormulario()*/ //ESTO SERÁ TRUE O FALSE SEGUN SEA VALIDO O NO EL FORMULARIO
    /*ERROR A CORREGIR NO ME VALIDO BIEN EL FORMULARIO, NO ME APARECEN LOS ALERTAS DE ERROR, no esta funcionando la validación*/

    if(!validarFormulario()){
        event.preventDefault();
    }else{
        event.preventDefault();

        alert(
            'Los datos enviados fueron: \n' +
            'Nombre: ' + document.getElementById('nombre').value + '\n'+ /*\n es para que haga un enter como si fuese un <BR> UN SALTO DELINEA  */
            'Apellido: ' + document.getElementById('apellido').value + '\n'+
            'Documento: ' + document.getElementById('documento').value + '\n'+
            'Email: ' + document.getElementById('email').value + '\n'+
            'Edad: ' + document.getElementById('edad').value + '\n'+
            'Actividad: ' + document.getElementById('actividad').value + '\n'+
            'Nivel de Estudio: ' + document.getElementById('nivelEstudio').value + '\n'
        )
    }
}
//------------------------------------------------------------------------------------------------------------------------

//FUNCIÓN PARA CAPTURAR Y VALIDAR FORMULARIO o campos de texto

document.getElementById('formulario').addEventListener('submit',  submitFunction) //ESTO ESCUCHA O RECIBE EL ENVIO EL FORMULARIO

function validarFormulario(){
    const camposTexto = document.querySelectorAll('input[type="text"]'); //querySelectorAll LO QUE VA A HACER ES DEVOLVERNOS O RECOPILAR TODO LO QUE COINCIDA CON TYPE=TEXT
    let validacionCorrecta = true;
//SELECCIONAMOS LA VARIABLE LET PORQUE ES LA QUE SE PUEDE MODIFICAR
    camposTexto.forEach(campo => {                                              //MAYUSCULA         
        let errorCampo = document.getElementById('error' + campo.id.charAt(0).toUpperCase() + campo.id.slice(1)) // ERROR + ID con la primera mayúscula 
        if(campo.value.length == ''){ //si value. lentght(CUANTAS LETRAS TIENE) ES ==IGUAL A '' (VACIO)
            mostrarError(errorCampo, '¡Este campo es requerido!')
            validacionCorrecta = false 
        }else if(campo.value.length > 0 && campo.value.length < 3 ){
            mostrarError(errorCampo, '¡Este campo debe tener al menos 3 caracteres!')
            validacionCorrecta = false 
        }else{
            ocultarError(errorCampo)
        }
    })
// ESTO VALIDA EL CAMPO EMAIL
    const email = document.getElementById('email');
    let errorEmail = document.getElementById('errorEmail')

    if(/^[\w.-]+@[\w.-]+\.\w{2,4}$/.test(email.value)) {//"ESTE regex VALIDA QUE EL FORMATO DEL EMAIL SEA VALIDO" ((/^[\w.-]+@[\w.-]+\.\w{2,4}$/)), es una secuencia de caracteres que define un patrón de búsqueda. Este patrón se utiliza para encontrar coincidencias dentro de cadenas
    ocultarError(errorEmail)
    }else{
        mostrarError(errorEmail, 'Ingrese un correo electronico valido!')
    }



//(VAIDACIÓN DE EDAD)
const edad = document.getElementById('edad');
const errorEdad = document.getElementById('errorEdad')

if(edad.value < 18) { 
    mostrarError(errorEdad, 'Debes ser mayor de 18 años para registrarte')
validacionCorrecta = false
}else{
    ocultarError(errorEdad)
}

//validacion de la ACTIVIDAD

const actividad = document.getElementById('actividad')
const errorActividad = document.getElementById('errorActividad')

if(actividad.value == ''){
    mostrarError(ErrorActividad, 'Por favor selecciona una actividad')
    validacionCorrecta = false;
}else{
    ocultarError(ErrorActividad)
}


//VALIDACIÓN NIVEL DE ESTUDIO

const nivelEstudio = document.getElementById('nivelEstudio')
const errorNivelEstudio = document.getElementById('errorNivelEstudio')

if(nivelEstudio.value == ''){
    mostrarError(errorNivelEstudio, 'Por favor seleccione un nivel de estudio')
    validacionCorrecta = false;
}else{
    ocultarError(errorNivelEstudio)
}

//VALIDACION E TERMINOS Y CONDICIONES

const aceptoTerminos = document.getElementById('aceptoTerminos')
const errorAceptoTerminos = document.getElementById('errorAceptoTerminos')

if(!aceptoTerminos.checked){
    mostrarError(errorAceptoTerminos, '¡Debes aceptar los terminos y condiciones!')
    validacionCorrecta = false
}else{
    ocultarError(errorAceptoTerminos)
}

return validacionCorrecta //ESTO DIRÁ SI EL FORMULARIO COMPLETO ES O NO VALIDO






}
//-----------------------------------------------------------------------------

//FUNCIÓN PARA MOSTRAR Y OCULTAR LOS ERRORES 



const mostrarError = (elemento, mensaje ) => {
    elemento.textContent = mensaje; //ENVIAMOS EL MENSAJE 'TEXTOS', DE CADA ELEMENTO 
    elemento.style.display = "block";

}

const ocultarError = (elemento) => {
    elemento.textContent = '';  
    elemento.style.display = "none";

}