let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
let alumnos = JSON.parse(localStorage.getItem("alumnos")) || [];
let calificaciones = JSON.parse(localStorage.getItem("calificaciones")) || [];

function guardarTodo() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("alumnos", JSON.stringify(alumnos));
  localStorage.setItem("calificaciones", JSON.stringify(calificaciones));
}

function registrarUsuario() {
  const nombre = document.getElementById("usuarioRegistro").value;
  const pass = document.getElementById("passwordRegistro").value;
  const rol = document.getElementById("rol").value;

  if (!nombre || !pass) return alert("Llena todo");

  usuarios.push({ nombre, pass, rol, aprobado: rol === "maestro" ? false : true });
  guardarTodo();

  alert("Registrado ✔");
}

function login() {
  const nombre = document.getElementById("usuario").value;
  const pass = document.getElementById("password").value;

  const user = usuarios.find(u => u.nombre === nombre && u.pass === pass);

  if (!user) return alert("Datos incorrectos");

  if (user.rol === "maestro" && !user.aprobado) {
    return alert("Maestro no aprobado");
  }

  localStorage.setItem("usuarioActivo", JSON.stringify(user));

  if (user.rol === "alumno") window.location.href = "alumno.html";
  else if (user.rol === "maestro") window.location.href = "maestro.html";
  else window.location.href = "admin.html";
}

function registrarAlumno(nombre) {
  if (!nombre) return alert("Escribe nombre");

  alumnos.push(nombre);
  guardarTodo();

  document.getElementById("msg").innerText = "Alumno registrado ✔";
}

function aprobarMaestro() {
  const nombre = document.getElementById("maestro").value;

  const maestro = usuarios.find(u => u.nombre === nombre && u.rol === "maestro");

  if (!maestro) return alert("No existe");

  maestro.aprobado = true;
  guardarTodo();

  document.getElementById("msg2").innerText = "Maestro aprobado ✔";
}

function guardarCalificacion(alumno, materia, calificacion) {
  if (!alumno || !materia || !calificacion) return alert("Llena todo");

  calificaciones.push({ alumno, materia, calificacion });
  guardarTodo();

  document.getElementById("mensaje").innerText = "Guardado ✔";

  document.getElementById("alumno").value = "";
  document.getElementById("materia").value = "";
  document.getElementById("calificacion").value = "";
}

function obtenerCalificaciones(nombre) {
  return calificaciones.filter(c => c.alumno === nombre);
}