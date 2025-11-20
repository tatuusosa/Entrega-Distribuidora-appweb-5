// Este script maneja el formulario de login y la verificación del usuario
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formLogin");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const user = usuarios.find(u => u.email === email && u.password === password);

    if (!user) {
      alert("❌ Correo o contraseña incorrectos");
      return;
    }

    // ✅ Guardamos al usuario logueado en sessionStorage
    sessionStorage.setItem("usuario", JSON.stringify(user));

    // ✅ Importante: limpiamos cualquier carrito anterior
    localStorage.removeItem("carrito");

    alert(`🎉 ¡Bienvenida ${user.nombre}!`);

    // ✅ Redirigimos al inicio
    window.location.href = "../index.html";
  });
});
