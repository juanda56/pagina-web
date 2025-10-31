// Simulación de usuarios registrados
const usuarios = [
  { username: "admin", password: "1234" },
  { username: "cocinero", password: "cauca2025" }
];

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-message");

  const encontrado = usuarios.find(u => u.username === user && u.password === pass);

  if (encontrado) {
    localStorage.setItem("usuarioLogueado", user);
    window.location.href = "/crud.html"; // Página principal
  } else {
    errorMsg.textContent = "Usuario o contraseña incorrectos.";
  }
}
