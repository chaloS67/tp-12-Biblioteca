import { NotificadorDecorador } from "./NotificadorDecorador.js";

export class NotificadorEmail extends NotificadorDecorador{
  enviar(mensaje){
    super.enviar(mensaje);
    console.log (`[EMAIL] ${mensaje}`);
  }

}