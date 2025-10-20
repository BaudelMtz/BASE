function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function ejemplo() {
    console.log('Inicio de la función');
    await esperar(2000);
    console.log('2 segundos después');
}

ejemplo();


const user ={
    username: "admin",
    password: "1234",
    active: true,
};

function login(user){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(user.username !== "admin" || user.password !== "1234"){
                reject("Credenciales incorrectas");
                return;
            }

            if(!user.active){
                reject("Usuario inactivo");
                return;
            }

            resolve(`Bienvenido ${user.username}, acceso concedido`);
        }, 2000);
});
}

async function ejecutarLogin(){
    try{
        const mensaje = await login(user);
        console.log(mensaje);
    }catch(error){
        console.error("Error de login:", error);
    }


}

function step (Nombre,tiempo){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${Nombre} completado`);
            resolve();
        }, tiempo);
});
}

async function ejecutarPasos(){
    await step("Paso 1", 1000);
    await step("Paso 2", 2000);
    await step("Paso 3", 1500);
    console.log("Todos los pasos completados");
}   

ejecutarPasos();