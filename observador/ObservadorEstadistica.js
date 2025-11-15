export class ObservadorEstadistica{
    constructor(){
        this.prestados = 0;
        this.devueltos = 0;
    }

    actualizar(evento,idLibro){

        if (evento === "prestar"){
            this.prestados ++;
        }
        if (evento === "devolver"){
            this.devueltos ++;
        }

        console.log(`[ESTADISTICAS] prestado = ${this.prestados} devueltos = ${this.devueltos}`);

        }
    }