//-------------------------------------------------------------------------------------------------------------//
 document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;

      if (content.classList.contains('open')) {
        content.style.maxHeight = null;
        content.classList.remove('open');
      } else {
        content.style.maxHeight = content.scrollHeight + 'px';
        content.classList.add('open');
      }
    });
  });
//-------------------------------------------------------------------------------------------------------------//
const carrusel6 = document.querySelector('.carrusel6');
const btnPrev6 = document.querySelector('.btn-prev6');
const btnNext6 = document.querySelector('.btn-next6');

btnNext6.addEventListener('click', () => {
  carrusel6.scrollBy({ left: 200, behavior: 'smooth' });
});

btnPrev6.addEventListener('click', () => {
  carrusel6.scrollBy({ left: -200, behavior: 'smooth' });
});
//-------------------------------------------------------------------------------------------------------------//
const carrusel7 = document.querySelector(".cards-contenedor7");
const izq7 = document.querySelector(".izq7");
const der7 = document.querySelector(".der7");

let desplazamiento7 = 0;
const cardAncho7 = 195;
const cantidadVisible7 = 3;

izq7.addEventListener("click", () => {
  desplazamiento7 = Math.max(desplazamiento7 - cardAncho7, 0);
  carrusel7.style.transform = `translateX(-${desplazamiento7}px)`;
});

der7.addEventListener("click", () => {
  const maxDesplazamiento7 = carrusel7.scrollWidth - cardAncho7 * cantidadVisible7;
  desplazamiento7 = Math.min(desplazamiento7 + cardAncho7, maxDesplazamiento7);
  carrusel7.style.transform = `translateX(-${desplazamiento7}px)`;
});
//-------------------------------------------------------------------------------------------------------------//

  const carrito = [];

  function actualizarCarrito() {
    const lista = document.getElementById("carrito-lista");
    const totalSpan = document.getElementById("carrito-total");
    const contador = document.getElementById("contador-carrito");

    lista.innerHTML = "";
    let total = 0;

    carrito.forEach((producto) => {
      const li = document.createElement("li");
      li.textContent = `${producto.nombre} - $${producto.precio}`;
      lista.appendChild(li);
      total += producto.precio;
    });

    totalSpan.textContent = total;
    contador.textContent = carrito.length;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".btn-agregar").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nombre = btn.getAttribute("data-nombre");
        const precio = parseInt(btn.getAttribute("data-precio"));
        carrito.push({ nombre, precio });
        actualizarCarrito();
      });
    });

    document.getElementById("finalizar-compra").addEventListener("click", () => {
      if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
      }
      alert("Compra realizada con éxito. ¡Gracias por tu compra!");
      carrito.length = 0;
      actualizarCarrito();
    });
  });