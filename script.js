let temas = [];
let usuarios = [];
let usuarioActual = null;

// Cargar datos desde localStorage al iniciar
window.onload = function() {
  cargarUsuarios();
  cargarTemas();
};

// Función para crear usuarios
function register() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  
  if (!username || !password) {
    mostrarMensaje("Por favor, completa todos los campos.", "error");
    return;
  }
  
  // Verificar si el usuario ya existe
  if (usuarios.find(u => u.username === username)) {
    mostrarMensaje("El nombre de usuario ya existe.", "error");
    return;
  }
  
  // Crear nuevo usuario
  usuarios.push({
    username: username,
    password: password,
    fechaRegistro: new Date().toISOString()
  });
  
  guardarUsuarios();
  mostrarMensaje("Usuario registrado exitosamente. Ahora puedes iniciar sesión.", "success");
  document.getElementById("password").value = "";
}

// Función para iniciar sesión
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  
  if (!username || !password) {
    mostrarMensaje("Por favor, completa todos los campos.", "error");
    return;
  }
  
  const usuario = usuarios.find(u => u.username === username && u.password === password);
  
  if (usuario) {
    usuarioActual = usuario;
    mostrarMensaje("¡Bienvenido " + username + "!", "success");
    
    // Ocultar sección de login y mostrar sección principal
    document.getElementById("auth-section").style.display = "none";
    document.getElementById("main-section").style.display = "block";
    document.getElementById("current-user").textContent = username;
    
    // Renderizar temas
    renderizarTemas();
  } else {
    mostrarMensaje("Nombre de usuario o contraseña incorrectos.", "error");
  }
}

// Función para cerrar sesión
function logout() {
  usuarioActual = null;
  document.getElementById("auth-section").style.display = "block";
  document.getElementById("main-section").style.display = "none";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  mostrarMensaje("Sesión cerrada correctamente.", "success");
}

// Función para mostrar mensajes
function mostrarMensaje(mensaje, tipo) {
  const messageElement = document.getElementById("auth-message");
  messageElement.textContent = mensaje;
  messageElement.style.color = tipo === "error" ? "red" : "green";
  
  // Limpiar mensaje después de 3 segundos
  setTimeout(() => {
    messageElement.textContent = "";
  }, 3000);
}

// Función para crear temas
function crearTema() {
  if (!usuarioActual) {
    mostrarMensaje("Debes iniciar sesión para crear temas.", "error");
    return;
  }
  
  const titulo = document.getElementById("titulo-tema").value;
  const contenido = document.getElementById("contenido-tema").value;
  
  if (titulo && contenido) {
    temas.push({
      id: Date.now(),
      titulo: titulo,
      contenido: contenido,
      autor: usuarioActual.username,
      fecha: new Date().toISOString(),
      respuestas: []
    });
    
    guardarTemas();
    renderizarTemas();
    document.getElementById("titulo-tema").value = "";
    document.getElementById("contenido-tema").value = "";
  } else {
    mostrarMensaje("Por favor, completa todos los campos.", "error");
  }
}

// Función para crear respuestas (opcional)
function crearRespuesta(temaId, respuestaTexto) {
  if (!usuarioActual) {
    mostrarMensaje("Debes iniciar sesión para responder.", "error");
    return;
  }
  
  const tema = temas.find(t => t.id === temaId);
  if (tema) {
    tema.respuestas.push({
      texto: respuestaTexto,
      autor: usuarioActual.username,
      fecha: new Date().toISOString()
    });
    
    guardarTemas();
    renderizarTemas();
  }
}

// Función para renderizar temas
function renderizarTemas() {
  const foro = document.getElementById("foro");
  foro.innerHTML = "";

  temas.forEach(tema => {
    const divTema = document.createElement("div");
    divTema.className = "tema";

    // Formatear fecha
    const fecha = new Date(tema.fecha).toLocaleDateString('es-ES');
    
    divTema.innerHTML = `
      <h3>${tema.titulo}</h3>
      <p>${tema.contenido}</p>
      <div class="autor">
        <strong>Autor:</strong> ${tema.autor} | 
        <strong>Fecha:</strong> ${fecha}
      </div>
      <div class="respuestas">
        ${tema.respuestas.map(r => `
          <div class="respuesta">
            <p>${r.texto}</p>
            <div class="autor">
              <strong>Respuesta de:</strong> ${r.autor} | 
              <strong>Fecha:</strong> ${new Date(r.fecha).toLocaleDateString('es-ES')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    foro.appendChild(divTema);
  });
}

// Funciones para guardar y cargar datos
function guardarUsuarios() {
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

function cargarUsuarios() {
  const usuariosGuardados = localStorage.getItem('usuarios');
  if (usuariosGuardados) {
    usuarios = JSON.parse(usuariosGuardados);
  }
}

function guardarTemas() {
  localStorage.setItem('temas', JSON.stringify(temas));
}

function cargarTemas() {
  const temasGuardados = localStorage.getItem('temas');
  if (temasGuardados) {
    temas = JSON.parse(temasGuardados);
    renderizarTemas();
  }
}

// Función para probar el sistema (opcional)
function probarSistema() {
  // Crear usuarios de prueba
  if (usuarios.length === 0) {
    usuarios.push({
      username: "admin",
      password: "123456",
      fechaRegistro: new Date().toISOString()
    });
    usuarios.push({
      username: "usuario1",
      password: "123456",
      fechaRegistro: new Date().toISOString()
    });
    guardarUsuarios();
  }
  
  // Crear temas de prueba
  if (temas.length === 0) {
    temas.push({
      id: 1,
      titulo: "Bienvenidos al foro",
      contenido: "Este es el primer tema del foro. ¡Bienvenidos!",
      autor: "admin",
      fecha: new Date().toISOString(),
      respuestas: []
    });
    guardarTemas();
    renderizarTemas();
  }
}