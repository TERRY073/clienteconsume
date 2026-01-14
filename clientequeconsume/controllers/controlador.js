//el objetivo es controlar la GUI

//1. capturar datos de un formulario
//2. detectar eventos
//3. modificar el contenido de una etiqueta
//4. aplicar traversing

//5. pasos para capturar y procesar la informacion de un formulario
let botonFormulario = document.getElementById("boton");

botonFormulario.addEventListener("click", function (evento) {
  evento.preventDefault();
  
  // Capturar datos del formulario
  let nombre = document.getElementById("nombre").value;
  let correo = document.getElementById("correo").value;
  let contrasena = document.getElementById("contrasena").value;
  
  // Validación básica
  if (nombre === "" || correo === "" || contrasena === "") {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Revisa los datos ingresados, todos los campos son requeridos",
      footer: "Completa el formulario correctamente",
    });
    return;
  }
  
  // Validar formato de correo
  let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexCorreo.test(correo)) {
    Swal.fire({
      icon: "error",
      title: "Correo inválido",
      text: "Ingresa un correo electrónico válido",
    });
    return;
  }
  
  // Si todo es válido
  Swal.fire({
    title: "¡Buen trabajo!",
    text: "Registro completado exitosamente",
    icon: "success",
  });
  
  // Limpiar formulario
  document.getElementById("formulario").reset();
});
