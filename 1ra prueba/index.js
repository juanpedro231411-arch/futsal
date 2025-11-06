// script.js

document.addEventListener('DOMContentLoaded', function() {
    const registroForm = document.getElementById('registroForm');

    // ⚽ Manejar el envío del formulario de registro de jugadores
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir el envío tradicional del formulario

            // Capturar los valores del formulario
            const nombre = document.getElementById('nombre').value;
            const apellido = document.getElementById('apellido').value;
            const club = document.getElementById('club').value;
            const categoria = document.getElementById('categoria').value;

            // Crear un objeto para el nuevo jugador
            const nuevoJugador = {
                nombre: nombre,
                apellido: apellido,
                club: club,
                categoria: categoria
            };

            // **Requerimiento cumplido:** Mostrar los datos registrados por consola en formato de tabla
            console.log('--- Nuevo Jugador Registrado ---');
            console.table([nuevoJugador]);
            console.log('---------------------------------');

            // Opcional: Mostrar una alerta para confirmar el registro
            alert(`Jugador ${nombre} ${apellido} registrado con éxito. Revise la consola (F12) para ver los datos en tabla.`);

            // Limpiar el formulario
            registroForm.reset();
        });
    }

    // 💡 Puedes añadir aquí otras funcionalidades JS según se requiera más adelante.
    // Por ejemplo, lógica para la validación de Modales, o manejo de eventos del Carrusel.
});