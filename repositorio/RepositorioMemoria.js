import { Libro } from "../modelo/Libro.js";

export class RepositorioMemoria {
    constructor() {
        this._libros = []
        this._nextId = 1;
    }

    guardar_libro(titulo,autor){
        const libro = new Libro (this._nextId ++ , titulo, autor);
        this._libros.push(libro);
        return libro;
    }

    listar_libros(){

        return[...this._libros];
    }

    _buscar(id){
        const libro = this.listar_libros().find( l => l.id === Number(id));
        if (!libro) throw new error (`No existe llibro con el ${id}`);
        return libro
    }

    marcar_prestado(id){
        const libro = this._buscar;
        libro.estado = "prestado";
    }

}