document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('mainForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Formulario enviado con éxito!');
        });
    }
});