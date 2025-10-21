let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const navButtons = document.querySelectorAll('.report-nav .nav-button');

// Nota: El contador de diapositivas (currentSlide y totalSlides) ya no existe en el HTML
// al haber eliminado el div 'nav-container', por lo que estas líneas ya no son necesarias.
// Si deseas mantener el contador en el script por si lo agregas de nuevo, puedes hacerlo,
// pero el código a continuación asume que no existen en el DOM.

/**
 * Muestra la diapositiva en el índice especificado y actualiza la navegación.
 * @param {number} index - El índice de la diapositiva a mostrar (0-basado).
 */
function goToSlide(index) {
    if (index < 0 || index >= totalSlides) {
        return; // Sale si el índice está fuera de rango
    }

    // 1. Oculta todas las diapositivas y muestra la actual
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    
    // 2. Actualiza el estado del botón de navegación activo
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    // Busca el botón que coincide con el índice de la diapositiva
    const activeNavButton = document.querySelector(`.nav-button[data-slide="${index}"]`);
    if (activeNavButton) {
        activeNavButton.classList.add('active');
    }

    // 3. Actualiza el contador de slide si los elementos existieran (opcional, por si los reincorporas)
    const currentSlideEl = document.getElementById('currentSlide');
    if (currentSlideEl) {
        currentSlideEl.textContent = index + 1;
    }
    
    currentSlide = index;
}

/**
 * Función de inicialización para establecer los event listeners de los botones de la barra.
 */
function initPresentation() {
    
    // 1. Asigna el total de slides al contador (Si existe el elemento)
    const totalSlidesEl = document.getElementById('totalSlides');
    if (totalSlidesEl) {
        totalSlidesEl.textContent = totalSlides;
    }
    
    // 2. Establece los Event Listeners para los botones de la barra de navegación
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault(); 
            const targetSlideIndex = parseInt(this.getAttribute('data-slide'));
            goToSlide(targetSlideIndex); 
        });
    });

    // 3. Inicializa la presentación: Muestra el slide que tiene la clase 'active' en el HTML.
    // Si ningún slide tiene 'active', se muestra el primero (índice 0).
    let initialIndex = 0;
    slides.forEach((slide, i) => {
        if (slide.classList.contains('active')) {
            initialIndex = i;
        }
    });
    
    // Esto asegura que el botón de navegación visualmente activo coincida con el slide visible al cargar.
    goToSlide(initialIndex);
}


// Ejecuta la inicialización cuando el script se carga
initPresentation();

// Nota: He ELIMINADO las funciones nextSlide(), previousSlide() y el listener de teclado,
// ya que has solicitado eliminar la navegación basada en flechas.