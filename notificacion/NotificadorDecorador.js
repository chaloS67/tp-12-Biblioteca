import {Notificador}  from "./Notificador.js";

export class NotificadorDecorador extends Notificador {
    constructor(envuelto){
        super();
        this._envuelto = envuelto;
    }

    enviar(mensaje){
        this._envuelto.enviar(mensaje)
    }

}