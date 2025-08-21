let miPromesa = new Promise(( resolve, reject) => {
    setTimeout(() => {
        const exito = true; // cambiar
        if (exito) {
            resolve("Reparación exitosa!");
        } else {
            reject("Fallo en la reparación!")
        }
    }, 6000);
});

// miPromesa.then(valor => console.log(valor), error => console.log(error));

miPromesa
    .then(resultado => {
        console.log(resultado);
    })
    .catch(error => {
        console.error(error);
    });

let promesa = new Promise((resolve) => {
    console.log("Iniciando la revisión");
    setTimeout(() => {
        resolve("falta una pieza!");
    }, 3000);
})

promesa.then((mensaje) => {
    console.log(mensaje)
}  )

// async/await 

async function reparacionAsyncAwait() {
    let miPromesaAsync = new Promise ((resolve) => {
        console.log("Iniciando la reparación Await");
        setTimeout(() => {
            resolve("Reparacion con await");
        }, 2000);
    });

    console.log(await miPromesaAsync);
    console.log("Reperacion con await terminada con la espera")
    
}

reparacionAsyncAwait();

//-------------------------------//

//Caso real donde no está todo en la misma función y async await en otra función donde la consumimos y manejamos errores
//función

function repararCoche() {
    return new Promise((resolve, reject) => {
        console.log("Iniciando la reparacion del coche...");

        setTimeout(() => {
            const exito = Math.random() > 0.3; // exito en un 70%
            if (exito) {
                resolve("Reparacion del coche conseguida")
            } else {
                reject("Error en la reparación del coche, la pieza no se consigue");
            }
        },3000);
    });
}

// consumimos la promesa anterior

async function nuevaRepararAsyncAwait() {
    try {
        const resultado = await repararCoche(); // espero el resultado de la función
        console.log(resultado);
    }
    catch (error) {
        console.error(error); // capturamos el error
    } finally {
        console.log("Proceso finalizado!!")
    }
}

nuevaRepararAsyncAwait();

