// Seleccionar el formulario
const formulario = document.getElementById("formulario-cita");

// Establecer la fecha mínima para agendar
const campoFecha = document.getElementById("fecha");

const hoy = new Date();

const anio = hoy.getFullYear();
const mes = String(hoy.getMonth() + 1).padStart(2, "0");
const dia = String(hoy.getDate()).padStart(2, "0");

const fechaActual = `${anio}-${mes}-${dia}`;

campoFecha.min = fechaActual;


// Función para solicitar una cita
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtener los datos del formulario
    let nombre = document.getElementById("nombre").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let servicio = document.getElementById("servicio").value;
    let fecha = document.getElementById("fecha").value;
    let hora = document.getElementById("hora").value;

    // Verificar que la fecha no sea anterior a hoy
    if (fecha < fechaActual) {
        alert("Por favor, selecciona una fecha válida.");
        return;
    }

    // Mostrar confirmación de la solicitud
    alert(
        "¡Solicitud de cita recibida! \n\n" +
        "Nombre: " + nombre + "\n" +
        "Teléfono: " + telefono + "\n" +
        "Correo: " + correo + "\n" +
        "Servicio: " + servicio + "\n" +
        "Fecha: " + fecha + "\n" +
        "Hora: " + hora + "\n\n" +
        "Gracias por elegir nuestro Salón de Belleza."
    );

    // Limpiar el formulario
    formulario.reset();

});
