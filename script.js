
// === SESION 2: ANIMACIÓN AL HACER SCROLL PARA IMAGEN ===
// === ANIMACIÓN FADE-IN AL SCROLL PARA IMAGEN ===
document.addEventListener('DOMContentLoaded', () => {
    const imagen = document.querySelector('.sobre-mi-imagen img');
    
    if (imagen) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    imagen.classList.add('visible');
                    observer.unobserve(imagen);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(imagen);
    }
});




// === ANIMACIONES AL SCROLL ===
document.addEventListener('DOMContentLoaded', () => {
    // Animación para la imagen
    const imagen = document.querySelector('.sobre-mi-imagen img');
    
    if (imagen) {
        const observerImagen = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    imagen.classList.add('visible');
                    observerImagen.unobserve(imagen);
                }
            });
        }, { threshold: 0.3 });
        
        observerImagen.observe(imagen);
    }
    
    // Animación para párrafos, saludo, cierre y datos
    const elementosTexto = document.querySelectorAll('.sobre-mi-contenido p, .sobre-mi-saludo, .sobre-mi-cierre, .dato-item');
    
    if (elementosTexto.length > 0) {
        const observerTexto = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observerTexto.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        elementosTexto.forEach(elemento => {
            observerTexto.observe(elemento);
        });
    }
});


// === HEADER FIJO TRANSPARENTE AL SCROLL ===
document.addEventListener('DOMContentLoaded', () => {
    const headerTransparente = document.getElementById('headerTransparente');
    
    if (headerTransparente) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 200) {
                headerTransparente.classList.add('show');
            } else {
                headerTransparente.classList.remove('show');
            }
        });
    }
});





// === ANIMACIONES SESION 3: MI ENFOQUE ===
document.addEventListener('DOMContentLoaded', () => {
    const titulo = document.querySelector('.enfoque-titulo');
    const textoParrafos = document.querySelectorAll('.enfoque-texto p');
    const pilares = document.querySelectorAll('.pilar');
    
    if (titulo) {
        const observerTitulo = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    titulo.classList.add('visible');
                    observerTitulo.unobserve(titulo);
                }
            });
        }, { threshold: 0.3 });
        observerTitulo.observe(titulo);
    }
    
    if (textoParrafos.length > 0) {
        const observerTexto = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observerTexto.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        textoParrafos.forEach(p => observerTexto.observe(p));
    }
    
    if (pilares.length > 0) {
        const observerPilares = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observerPilares.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        pilares.forEach(pilar => observerPilares.observe(pilar));
    }
});



// === ANIMACIÓN SEPARADOR ===
document.addEventListener('DOMContentLoaded', () => {
    const separador = document.querySelector('.separador');
    
    if (separador) {
        const observerSeparador = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    separador.classList.add('visible');
                    observerSeparador.unobserve(separador);
                }
            });
        }, { threshold: 0.3 });
        
        observerSeparador.observe(separador);
    }
});


// === ANIMACIÓN TARJETAS DE SERVICIOS AL SCROLL ===
document.addEventListener('DOMContentLoaded', () => {
    const servicioCards = document.querySelectorAll('.servicio-card');
    
    if (servicioCards.length > 0) {
        const observerCards = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(20px)';
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 50);
                    
                    observerCards.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        servicioCards.forEach(card => observerCards.observe(card));
    }
});



// === CONTADOR ANIMADO ===
document.addEventListener('DOMContentLoaded', () => {
    const contadorSection = document.querySelector('.contador-container');
    const numeros = document.querySelectorAll('.contador-numero');
    let contado = false;
    
    if (contadorSection) {
        const observerContador = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !contado) {
                    contado = true;
                    numeros.forEach(numero => {
                        const target = parseInt(numero.getAttribute('data-target'));
                        let count = 0;
                        const incremento = target / 80;
                        
                        const actualizarContador = () => {
                            count += incremento;
                            if (count < target) {
                                numero.innerText = Math.floor(count);
                                requestAnimationFrame(actualizarContador);
                            } else {
                                numero.innerText = target;
                            }
                        };
                        
                        actualizarContador();
                    });
                    observerContador.unobserve(contadorSection);
                }
            });
        }, { threshold: 0.5 });
        
        observerContador.observe(contadorSection);
    }
});




// === CARRUSEL DE IMÁGENES (cambio cada 2 segundos) ===
document.addEventListener('DOMContentLoaded', () => {
    const imagenes = document.querySelectorAll('.carrusel-img');
    let index = 0;
    
    if (imagenes.length > 1) {
        setInterval(() => {
            imagenes[index].classList.remove('active');
            index = (index + 1) % imagenes.length;
            imagenes[index].classList.add('active');
        }, 2000);
    }
});



const menuToggle = document.getElementById('menuToggle');
const menuMobile = document.getElementById('menuMobile');

if (menuToggle && menuMobile) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        menuMobile.classList.toggle('active');
    });

    document.querySelectorAll('.nav-list-mobile a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            menuMobile.classList.remove('active');
        });
    });
}