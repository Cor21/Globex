
const contentLink = document.querySelector(".content");
const containerSubMenu = document.querySelector(".container-sub-menu");

contentLink.style.marginLeft = "18px";
contentLink.style.listStyle = "none";
contentLink.style.fontSize = "17px";
contentLink.style.fontFamily = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif";
contentLink.style.cursor = "pointer";


// Agregar un evento click al enlace "content"
contentLink.addEventListener("click", () => {
  // Si el elemento con clase "container-sub-menu" está oculto, mostrarlo
  if (containerSubMenu.style.display === "none") {
    containerSubMenu.style.display = "block";
    contentLink.style.color = "#ff764d";
    contentLink.textContent="Planes -";
  } else {
    // De lo contrario, si está visible, ocultarlo
    containerSubMenu.style.display = "none";
    contentLink.style.color = "#000";
    contentLink.textContent="Planes +";
  }
});
    
    
    const checkLabel = document.getElementById('check');
    const menuDesplegable = document.querySelector('.menu-desplegable');
    const closeBtn = document.querySelector('.close-btn')

    checkLabel.addEventListener('click', function() {
      if (checkLabel.classList.contains('active')) {
        menuDesplegable.style.left = '-100%'; /* Oculta el menú desplegable hacia la izquierda */
        checkLabel.classList.remove('active');
    } else {
        menuDesplegable.style.left = '0'; /* Muestra el menú desplegable */
        checkLabel.classList.add('active');
    }
  });

closeBtn.addEventListener('click', function() {
    menuDesplegable.style.left = '-100%'; /* Oculta el menú desplegable al hacer clic en el botón "X" */
    checkLabel.classList.remove('active');
});


$(document).ready(function() {
  $("#owl-example").owlCarousel({
    items :3,
    navigation: true,
    navigationText:  [
    "<i class='icon-chevron-left icon-white'><</i>",
    "<i class='icon-chevron-right icon-white'>></i>"
    ],
    pagination: true,
    responsive :true,
   autoPlay: true,
  });
});



document.getElementById("contact-form").addEventListener("submit", function(event) {
  var celularInput = document.getElementById("celular");
  var autorizarCheckbox = document.getElementById("autorizar");

  // Validación del número de celular
  if (!/^3\d{9}$/.test(celularInput.value)) {
      celularInput.setCustomValidity("Ingresa un número válido de Colombia (10 dígitos, comenzando con 3).");
      event.preventDefault(); // Evitar envío del formulario
  } else {
      celularInput.setCustomValidity(""); // Limpiar mensaje de validación
  }

  // Validación del checkbox de autorización
  if (!autorizarCheckbox.checked) {
      autorizarCheckbox.setCustomValidity("Es obligatorio autorizar");
      event.preventDefault(); // Evitar envío del formulario
  } else {
      autorizarCheckbox.setCustomValidity(""); // Limpiar mensaje de validación
  }
});


