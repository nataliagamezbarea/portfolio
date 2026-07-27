// Efecto máquina de escribir en el rol
const puestos = ['Desarrolladora Web', 'Full Stack Developer', 'Mobile Developer'];
let indicePuesto = 0;
let indiceLetra = 0;
let borrando = false;
const textoRol = document.getElementById('texto-escrito');

function escribirRol() {
  const palabra = puestos[indicePuesto];

  if (!borrando) {
    textoRol.textContent = palabra.slice(0, ++indiceLetra);
    if (indiceLetra === palabra.length) {
      borrando = true;
      setTimeout(escribirRol, 1800);
      return;
    }
  } else {
    textoRol.textContent = palabra.slice(0, --indiceLetra);
    if (indiceLetra === 0) {
      borrando = false;
      indicePuesto = (indicePuesto + 1) % puestos.length;
    }
  }

  setTimeout(escribirRol, borrando ? 60 : 100);
}
escribirRol();

// Animación de aparición al hacer scroll
const observador = new IntersectionObserver(elementos => {
  elementos.forEach(elemento => {
    if (elemento.isIntersecting) {
      elemento.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.aparece').forEach(elemento => observador.observe(elemento));

// Menú de hamburguesa en móvil
const botonMenu = document.getElementById('botonMenu');
const enlacesNav = document.getElementById('enlacesNav');
const fondoMenu = document.getElementById('fondoMenu');
const iconoMenu = botonMenu.querySelector('i');

function alternarMenu(abrir) {
  const debeAbrir = abrir ?? !enlacesNav.classList.contains('abierto');
  enlacesNav.classList.toggle('abierto', debeAbrir);
  fondoMenu.classList.toggle('abierto', debeAbrir);
  botonMenu.setAttribute('aria-expanded', debeAbrir);
  iconoMenu.className = debeAbrir ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}

botonMenu.addEventListener('click', () => alternarMenu());
fondoMenu.addEventListener('click', () => alternarMenu(false));
enlacesNav.querySelectorAll('a').forEach(enlace => {
  enlace.addEventListener('click', () => alternarMenu(false));
});

// Imagen de proyecto dinámica: al hacer clic abre la demo si existe,
// y si no hay demo (o el enlace es "#"), abre el repositorio de código.
document.querySelectorAll('.tarjeta-proyecto').forEach(tarjeta => {
  const imagen = tarjeta.querySelector('.project-img');
  if (!imagen) return;

  const enlaceDemo = tarjeta.querySelector('.enlace-proyecto.demo');
  const enlaceCodigo = tarjeta.querySelector('.enlace-proyecto.code');

  const demoValido = enlaceDemo && enlaceDemo.getAttribute('href') && enlaceDemo.getAttribute('href') !== '#';
  const destino = demoValido ? enlaceDemo : enlaceCodigo;
  if (!destino) return;

  const url = destino.getAttribute('href');
  const esDemo = demoValido;

  // Envolvemos la imagen para que el overlay ocupe exactamente su tamaño real
  const envoltorio = document.createElement('div');
  envoltorio.className = 'project-img-wrap';
  imagen.parentNode.insertBefore(envoltorio, imagen);
  envoltorio.appendChild(imagen);

  // Overlay visual para indicar la acción al pasar el ratón
  const overlay = document.createElement('div');
  overlay.className = 'overlay-project-img';
  overlay.innerHTML = esDemo
    ? '<i class="fa-solid fa-arrow-up-right-from-square"></i> Ver web'
    : '<i class="fa-brands fa-github"></i> Ver código';
  envoltorio.appendChild(overlay);

  imagen.classList.add('clicable');
  imagen.setAttribute('tabindex', '0');
  imagen.setAttribute('role', 'link');
  imagen.setAttribute('title', esDemo ? 'Ver la web del proyecto' : 'Ver el código en GitHub');

  const abrir = () => window.open(url, '_blank', 'noopener');
  imagen.addEventListener('click', abrir);
  imagen.addEventListener('keydown', evento => {
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault();
      abrir();
    }
  });
});
