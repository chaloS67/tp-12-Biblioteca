export class ServicioBiblioteca {
    constructor (repo , notificador){ 
        this._repo = repo;
        this.notificador = notificador;
        this._observadores = [];
    }

    agregar(titulo, autor){
        const libro = this._repo.guardar_libro(titulo,autor);
        console.log(`ok Libro ${libro.id} agregado`);
        return (libro);
    }

    listar( ){
        const libros = this._repo.listar_libros();
        libros.forEach(l => console.log(l.toString()));
        return (libros);
    }

    prestar(id){
        this._repo.marcar_prestado(id);
       // console.log(`[Consola] Libro ${id} prestado`); 
        this.notificador.enviar(`Libro ${id} prestado`);
        this._notificar("prestar", id);

    }

    devolver(id){
        this._repo.marcar_disponible(id);
        // console.log (`[Consola] libro ${id} devuelto`);
        this.notificador.enviar(`Libro ${id} devuelto`);
        this._notificar("devolver",id);
    
    }

    suscribir (observador){
        this._observadores.push(observador);

       }
    _notificar(evento, idLibro){
        this._observadores.forEach(obs => obs.actualizar(evento,idLibro));
    }
    
}