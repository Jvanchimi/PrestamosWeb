const USUARIO_CORRECTO = "Admin1";
const CONTRASENA_CORRECTA = "Empresa1";
const URL_VIDEO_CORPORATIVO = "https://www.youtube.com/watch?v=CrlJj6FqWpA";

const nombres = [];
const fechasNacimiento = [];
const profesiones = [];
const salarios = [];

const login = document.getElementById("login");
const aplicacion = document.getElementById("aplicacion");
const formLogin = document.getElementById("form-login");
const usuario = document.getElementById("usuario");
const contrasena = document.getElementById("contrasena");
const errorLogin = document.getElementById("error-login");
const formPrestamo = document.getElementById("form-prestamo");
const errorPrestamo = document.getElementById("error-prestamo");
const listaClientes = document.getElementById("lista-clientes");
const mensajeVacio = document.getElementById("mensaje-vacio");
const vistaQuienes = document.getElementById("vista-quienes");
const vistaSolicitud = document.getElementById("vista-solicitud");
const pestañas = document.querySelectorAll(".pestana");

function abrirAplicacion() {
  login.classList.add("oculto");
  aplicacion.classList.remove("oculto");
  mostrarVista("quienes");
}

function cerrarSesion() {
  aplicacion.classList.add("oculto");
  login.classList.remove("oculto");
  formLogin.reset();
  errorLogin.textContent = "";
  usuario.focus();
}

function mostrarVista(nombreVista) {
  const mostrarQuienes = nombreVista === "quienes";
  vistaQuienes.classList.toggle("oculto", !mostrarQuienes);
  vistaSolicitud.classList.toggle("oculto", mostrarQuienes);

  pestañas.forEach((pestaña) => {
    pestaña.classList.toggle("activa", pestaña.dataset.vista === nombreVista);
  });
}

function validarPrestamo(datos) {
  if (
    datos.nombre.trim() === "" ||
    datos.fechaNacimiento === "" ||
    datos.profesion.trim() === "" ||
    datos.salario1 === "" ||
    datos.salario2 === "" ||
    datos.salario3 === ""
  ) {
    return "Completa todos los campos.";
  }

  const valores = [datos.salario1, datos.salario2, datos.salario3].map(Number);
  if (valores.some((valor) => !Number.isFinite(valor) || valor <= 0)) {
    return "Los salarios deben ser números mayores que 0.";
  }

  return "";
}

function formatearPesos(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(valor);
}

function agregarCliente(nombre, fechaNacimiento, profesion, valoresSalarios) {
  nombres.push(nombre);
  fechasNacimiento.push(fechaNacimiento);
  profesiones.push(profesion);
  salarios.push(valoresSalarios);

  const promedio = valoresSalarios.reduce((total, valor) => total + valor, 0) / 3;
  const aprobado = promedio > 3000000;
  const elemento = document.createElement("li");
  elemento.className = "cliente";

  const informacion = document.createElement("div");
  const titulo = document.createElement("strong");
  titulo.textContent = nombre;
  const detalles = document.createElement("p");
  detalles.className = "cliente-detalles";
  detalles.textContent = `${profesion} · Promedio: ${formatearPesos(promedio)}`;

  const resultado = document.createElement("span");
  resultado.className = `resultado ${aprobado ? "aprobado" : "rechazado"}`;
  resultado.textContent = aprobado ? "Préstamo aprobado" : "Préstamo rechazado";

  informacion.append(titulo, detalles);
  elemento.append(informacion, resultado);
  listaClientes.append(elemento);
  mensajeVacio.classList.add("oculto");
}

formLogin.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (usuario.value === USUARIO_CORRECTO && contrasena.value === CONTRASENA_CORRECTA) {
    errorLogin.textContent = "";
    abrirAplicacion();
    return;
  }

  errorLogin.textContent = "Usuario o contraseña incorrectos";
});

pestañas.forEach((pestaña) => {
  pestaña.addEventListener("click", () => {
    if (pestaña.id === "tab-cerrar") {
      cerrarSesion();
      return;
    }
    mostrarVista(pestaña.dataset.vista);
  });
});

document.getElementById("boton-video").addEventListener("click", () => {
  window.open(URL_VIDEO_CORPORATIVO, "_blank", "noopener,noreferrer");
});

formPrestamo.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const datos = {
    nombre: document.getElementById("nombre").value,
    fechaNacimiento: document.getElementById("fecha-nacimiento").value,
    profesion: document.getElementById("profesion").value,
    salario1: document.getElementById("salario-1").value,
    salario2: document.getElementById("salario-2").value,
    salario3: document.getElementById("salario-3").value
  };

  const error = validarPrestamo(datos);
  if (error !== "") {
    errorPrestamo.textContent = error;
    return;
  }

  const valoresSalarios = [datos.salario1, datos.salario2, datos.salario3].map(Number);
  agregarCliente(
    datos.nombre.trim(),
    datos.fechaNacimiento,
    datos.profesion.trim(),
    valoresSalarios
  );
  errorPrestamo.textContent = "";
  formPrestamo.reset();
});
