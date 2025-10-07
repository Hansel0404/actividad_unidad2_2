// Capturamos el formulario y el contenedor de resultado
const form = document.getElementById('formulario');
const resultado = document.getElementById('resultado');
const infoTexto = document.getElementById('infoTexto');
const cerrarBtn = document.getElementById('cerrar');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // Evita que recargue la página

  const nombre = document.getElementById('nombre').value.trim();
  const apellidos = document.getElementById('apellidos').value.trim();
  const edad = parseInt(document.getElementById('edad').value.trim());

  // Validaciones
  if (nombre === '' || apellidos === '') {
    alert('Por favor, completa el nombre y los apellidos.');
    return;
  }

  if (isNaN(edad) || edad <= 0) {
    alert('La edad debe ser un número positivo mayor a 0.');
    return;
  }

  // Si todo es correcto, mostramos la caja con la información
  infoTexto.innerHTML = `
    <strong>Nombre:</strong> ${nombre}<br>
    <strong>Apellidos:</strong> ${apellidos}<br>
    <strong>Edad:</strong> ${edad}
  `;

  resultado.style.display = 'block';
});

// Botón de cerrar
cerrarBtn.addEventListener('click', () => {
  resultado.style.display = 'none'; // Oculta la caja
  form.reset(); // Limpia el formulario
  document.getElementById('nombre').focus(); // Pone el enfoque en el primer campo
});
