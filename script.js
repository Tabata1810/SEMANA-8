document.getElementById("btnInfo").addEventListener("click", function () {
  alert("¡Aprovecha nuestras promociones exclusivas por tiempo limitado!");
});

document.getElementById("contactoForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let nombre = nombreCliente.value.trim();
  let correo = correoCliente.value.trim();
  let mensaje = mensajeCliente.value.trim();

  errNombre.textContent = "";
  errCorreo.textContent = "";
  errMensaje.textContent = "";

  let valido = true;

  if (nombre.length < 3) {
    errNombre.textContent = "Ingrese un nombre válido";
    valido = false;
  }

  if (!correo.includes("@")) {
    errCorreo.textContent = "Ingrese un correo electrónico válido";
    valido = false;
  }

  if (mensaje.length < 5) {
    errMensaje.textContent = "El mensaje debe tener al menos 5 caracteres";
    valido = false;
  }

  if (valido) {
    alert("Gracias por contactarnos. Pronto nos comunicaremos contigo.");
    this.reset();
  }
});