

// Ejercicio 1 - Funciones Flecha


// 1) Función flecha saludar
const saludar = () => console.log("Hola estudiantes");

saludar();

// 2) Función flecha multiplicar
const multiplicar = (numero1, numero2) => numero1 * numero2;

console.log("Resultado de la multiplicación:", multiplicar(4, 5));

// 3) Función flecha simplificada obtenerNombreCompleto
const obtenerNombreCompleto = (nombre, apellido) => `${nombre} ${apellido}`;

console.log("Nombre completo:", obtenerNombreCompleto("Juan", "Pérez"));


// Ejercicio 2 - Callback

// 1) Función mostrarResultado
function mostrarResultado(resultado) {
  console.log("El resultado es:", resultado);
}

// 2) Función calcular con callback
function calcular(numero1, numero2, callback) {
  const suma = numero1 + numero2;
  callback(suma);
}

calcular(10, 5, mostrarResultado);


// Ejercicio 3 - setTimeout


console.log("Inicio del programa");

setTimeout(() => {
  console.log("Han pasado 5 segundos");
}, 5000);

console.log("Fin del programa");


// Ejercicio 4 - setInterval

let numero = 1;

const contador = () => {
  const intervalo = setInterval(() => {
    console.log("Contador:", numero);
    numero++;
    if (numero > 10) {
      clearInterval(intervalo);
    }
  }, 1000);
};

contador();


// Ejercicio 5 - Promesas

const usuarioLogueado = true;

const promesa = new Promise((resolve, reject) => {
  if (usuarioLogueado) {
    resolve("Inicio de sesión exitoso");
  } else {
    reject("Error: el usuario no está logueado");
  }
});

promesa
  .then((mensaje) => console.log(mensaje))
  .catch((error) => console.log(error));


// Ejercicio 6 - Async y Await

async function mensajeAsync() {
  const resultado = await new Promise((resolve) => {
    setTimeout(() => {
      resolve("Proceso finalizado");
    }, 3000);
  });

  console.log(resultado);
}

mensajeAsync();