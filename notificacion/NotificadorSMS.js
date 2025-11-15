import { NotificadorDecorador } from "./NotificadorDecorador.js";

export class NotificadorSMS extends NotificadorDecorador {
  enviar(mensaje) {
    super.enviar(mensaje);           // primero el envuelto (Consola, etc.)
    console.log(`[SMS] ${mensaje}`); // agrega su capa
  }
}