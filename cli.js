
    import  {ServicioBiblioteca } from "./servicio/ServicioBiblioteca.js";
    import { FabricaRepositorio } from "./repositorio/FabricaRepositorio.js";
    import { Notificador } from "./notificacion/Notificador.js";
    import {NotificadorSMS} from "./notificacion/NotificadorSMS.js";
    import {NotificadorEmail} from "./notificacion/NotificadorEmail.js";
    import { ObservadorEstadistica } from "./observador/ObservadorEstadistica.js";
    import { ObservadorRegistro } from "./observador/ObservadorRegistro.js";

    const repo = FabricaRepositorio.crear();

    const notificador = new NotificadorEmail(
                new NotificadorSMS(
                    new Notificador()
                )
            );
    const svc = new ServicioBiblioteca(repo , notificador);


    svc.suscribir(new ObservadorEstadistica());
    svc.suscribir(new ObservadorRegistro());
    
    repo.guardar_libro("Cien años de soledad", "G.G. Márquez");
    repo.guardar_libro("El principito","A. de Saint-Exupéry");
    svc.listar();
    svc.listar();
    svc.prestar(1);
    svc.devolver(1);
    svc.listar();
    repo.borrar_todo();

