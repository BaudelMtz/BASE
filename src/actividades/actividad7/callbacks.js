// Fase 1: Ejemplo básico de un callback
function greet(name, callback) {
  console.log("Procesando...");
  setTimeout(() => {
    callback(`Hola, ${name}! Bienvenido a Node.js`);
  }, 2000); // Reduce el tiempo de espera para mejor experiencia
}

function showMessage(message) {
  console.log(message);
}

greet("David", showMessage);

// Fase 2: Simulación de un login utilizando callbacks
const user = {
  username: "admin",
  password: "1234",
};

function login(user, callback) {
  setTimeout(() => {
    if (user.username === "admin" && user.password === "1234") {
      callback(null, "¡Login exitoso!", user);
    } else {
      callback("Error en el login: Credenciales incorrectas", null);
    }
  }, 1500); // Reduce el tiempo de espera
}

login(user, (error, message, userData) => {
  if (error) {
    console.log(error);
  } else {
    console.log(message);
    console.log("Usuario:", userData.username);
  }
});

// Fase 4: Callback Hell
function step1(next) {
  setTimeout(() => {
    console.log("Paso 1 completado");
    next();
  }, 1000);
}

function step2(next) {
  setTimeout(() => {
    console.log("Paso 2 completado");
    next();
  }, 1000);
}

function step3() {
  setTimeout(() => {
    console.log("Paso 3 completado");
  }, 1000);
}

step1(() => {
  step2(() => {
    step3();
  });
});