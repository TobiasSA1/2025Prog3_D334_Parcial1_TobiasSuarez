/* =========================================================
   PARCIAL – TIENDA DE FRUTAS (HTML/CSS/JS)
   ========================================================= */

/* ---------------------------
   Array de 13 frutas con rutas locales
   --------------------------- */
const frutas = [
  { id: 1,  nombre: "arandano",        precio: 5000, ruta_img: "./img/arandano.jpg" },
  { id: 2,  nombre: "banana",          precio: 1000, ruta_img: "./img/banana.jpg" },
  { id: 3,  nombre: "frambuesa",       precio: 4000, ruta_img: "./img/frambuesa.png" },
  { id: 4,  nombre: "frutilla",        precio: 3000, ruta_img: "./img/frutilla.jpg" },
  { id: 5,  nombre: "kiwi",            precio: 2000, ruta_img: "./img/kiwi.jpg" },
  { id: 6,  nombre: "mandarina",       precio: 800,  ruta_img: "./img/mandarina.jpg" },
  { id: 7,  nombre: "manzana",         precio: 1500, ruta_img: "./img/manzana.jpg" },
  { id: 8,  nombre: "naranja",         precio: 900,  ruta_img: "./img/naranja.jpg" },
  { id: 9,  nombre: "pera",            precio: 2500, ruta_img: "./img/pera.jpg" },
  { id:10,  nombre: "anana",           precio: 3000, ruta_img: "./img/anana.jpg" },
  { id:11,  nombre: "pomelo-amarillo", precio: 2000, ruta_img: "./img/pomelo-amarillo.jpg" },
  { id:12,  nombre: "pomelo-rojo",     precio: 2000, ruta_img: "./img/pomelo-rojo.jpg" },
  { id:13,  nombre: "sandia",          precio: 3500, ruta_img: "./img/sandia.jpg" }
];

/* ---------------------------
   Estado & referencias DOM
   --------------------------- */
let carrito = []; // {id, nombre, precio, qty}
const $ = (sel) => document.querySelector(sel);

const barraBusqueda = $("#barra-busqueda");
const contenedorProductos = $("#contenedor-productos");
const contenedorCarrito   = $("#contenedor-carrito");
const navAlumno          = $("#nav-alumno");
const cartCount          = $("#cart-count");
const cartTotal          = $("#cart-total");
const btnOrdenNombre     = $("#btn-orden-nombre");
const btnOrdenPrecio     = $("#btn-orden-precio");
const btnVaciar          = $("#vaciar-carrito");

/* ---------------------------
   Utilidades
   --------------------------- */
const formatear = (n) => `$${n.toLocaleString("es-AR")}`;

/* ---------------------------
   imprimirDatosAlumno()
   --------------------------- */
function imprimirDatosAlumno(){
  const alumno = { dni: "42.820.100", nombre: "Tobias Adriel", apellido: "Suárez" };
  navAlumno.textContent = `${alumno.nombre} ${alumno.apellido}`;
  console.log(`Alumno: ${alumno.nombre} ${alumno.apellido} – DNI: ${alumno.dni}`);
}

/* ---------------------------
   Render de productos
   --------------------------- */
function renderProductos(lista){
  const html = lista.map(p => `
    <article class="card-producto">
      <img src="${p.ruta_img}" alt="${p.nombre}">
      <h3 class="card-title">${p.nombre}</h3>
      <p class="card-price">${formatear(p.precio)}</p>
      <div class="card-actions">
        <button class="btn" data-add="${p.id}">Agregar a carrito</button>
      </div>
    </article>
  `).join("");
  contenedorProductos.innerHTML = html;
}

/* ---------------------------
   Carrito y total
   --------------------------- */
function agregarACarrito(id){
  const prod = frutas.find(f => f.id === id);
  const found = carrito.find(i => i.id === id);
  if(found){ found.qty += 1; } else { carrito.push({ ...prod, qty: 1 }); }
  persistir();
  renderCarrito();
}

function eliminarUnidad(id){
  const idx = carrito.findIndex(i => i.id === id);
  if(idx > -1){
    carrito[idx].qty -= 1;
    if(carrito[idx].qty <= 0){ carrito.splice(idx,1); }
    persistir();
    renderCarrito();
  }
}

function eliminarProducto(id){
  carrito = carrito.filter(i => i.id !== id);
  persistir();
  renderCarrito();
}

function totalCarrito(){
  return carrito.reduce((acc, i) => acc + i.precio * i.qty, 0);
}

function cantidadCarrito(){
  return carrito.reduce((acc, i) => acc + i.qty, 0);
}

function renderCarrito(){
  if(carrito.length === 0){
    contenedorCarrito.innerHTML = `<p>No hay productos en el carrito.</p>`;
  } else {
    const html = `
      <ul>
        ${carrito.map(i => `
          <li class="bloque-item">
            <p class="nombre-item">${i.nombre} – ${formatear(i.precio)}</p>
            <div class="qty">
              <button data-dec="${i.id}">−</button>
              <span>${i.qty}</span>
              <button data-inc="${i.id}">+</button>
            </div>
            <button class="boton-eliminar" data-del="${i.id}">Eliminar</button>
          </li>
        `).join("")}
      </ul>
    `;
    contenedorCarrito.innerHTML = html;
  }

  cartCount.textContent = String(cantidadCarrito());
  cartTotal.textContent = formatear(totalCarrito());
}

/* ---------------------------
   localStorage
   --------------------------- */
const LS_KEY = "carrito_frutas";
function persistir(){ localStorage.setItem(LS_KEY, JSON.stringify(carrito)); }
function hidratar(){
  const data = localStorage.getItem(LS_KEY);
  carrito = data ? JSON.parse(data) : [];
}

/* ---------------------------
   Filtro por input
   --------------------------- */
function filtrar(){
  const q = barraBusqueda.value.trim().toLowerCase();
  const lista = frutas.filter(f => f.nombre.toLowerCase().includes(q));
  renderProductos(lista);
}

/* ---------------------------
   Ordenar
   --------------------------- */
function ordenarPorNombre(){
  const lista = [...frutas].sort((a,b) => a.nombre.localeCompare(b.nombre, "es"));
  renderProductos(lista);
}
function ordenarPorPrecio(){
  const lista = [...frutas].sort((a,b) => a.precio - b.precio);
  renderProductos(lista);
}

/* ---------------------------
   Vaciar carrito
   --------------------------- */
function vaciarCarrito(){
  carrito = [];
  persistir();
  renderCarrito();
}

/* ---------------------------
   Eventos
   --------------------------- */
function wireEvents(){
  barraBusqueda.addEventListener("input", filtrar);
  btnOrdenNombre.addEventListener("click", ordenarPorNombre);
  btnOrdenPrecio.addEventListener("click", ordenarPorPrecio);
  btnVaciar.addEventListener("click", vaciarCarrito);

  contenedorProductos.addEventListener("click", (e)=>{
    const id = e.target.dataset.add;
    if(id) agregarACarrito(Number(id));
  });

  contenedorCarrito.addEventListener("click", (e)=>{
    const inc = e.target.dataset.inc;
    const dec = e.target.dataset.dec;
    const del = e.target.dataset.del;
    if(inc) agregarACarrito(Number(inc));
    if(dec) eliminarUnidad(Number(dec));
    if(del) eliminarProducto(Number(del));
  });
}

/* ---------------------------
   init
   --------------------------- */
function init(){
  imprimirDatosAlumno();
  hidratar();
  renderProductos(frutas);
  renderCarrito();
  wireEvents();
}
init();
