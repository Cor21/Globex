// Obtener el enlace con clase "content" y el elemento con clase "container-sub-menu"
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

  // parte del section del video
var delayInShortMilliseconds = 350;
var delayInMilliseconds = 500;

$(document).ready(function() {
$(".button-down").click(function() {
     $('html, body').animate({
         scrollTop: $(".scroll1").offset().top + (0)
     }, 750);
 });
});

$('.play-but').click(function(){
  
  $('.video-modal-wrapper').css("display", "flex");
  $(".video-modal-wrapper").css("animation", "fadein .3s ease-in-out forwards");
  $(".video-modal").css("animation", "fade .3s ease-in-out forwards");
  
  setTimeout(function() {
      $(".video-modal-wrapper").css("", "");
    }, delayInMilliseconds);
});

$('.video-modal-wrapper').click(function(){
  $('.video-modal-wrapper').css("animation", "fadeout .3s ease-in-out forwards");
  $('.video-modal').css("animation", "fade2 .3s ease-in-out forwards");
  
  setTimeout(function() {
      $('.video-modal-wrapper').css("display", "none");
    }, delayInMilliseconds);
});


const buttonDown = document.querySelector('.button-down');
const sectionRowTitle = document.querySelector('.section-row-title');

buttonDown.addEventListener('mouseover', () => {
  sectionRowTitle.style.color = '#ff764d';
});

buttonDown.addEventListener('mouseout', () => {
  sectionRowTitle.style.color = 'var(--white)';
});

// menu desplegable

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


function validarFormulario() {
  var nombre = document.getElementById("nombre");
  var celular = document.getElementById("celular");

  if (nombre.validity.valueMissing || celular.validity.valueMissing) {
      nombre.setCustomValidity("Este campo es requerido.");
      celular.setCustomValidity("Este campo es requerido.");
      return false;
  } else {
      nombre.setCustomValidity("");
      celular.setCustomValidity("");
      return true;
  }
}

