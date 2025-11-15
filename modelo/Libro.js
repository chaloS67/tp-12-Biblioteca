export  class Libro {
    constructor (id, titulo, autor, estado  = "disponible"){
        this.id = id; this.titulo = titulo; this.autor = autor; this.estado = estado;
    }

  toString() { return `${this.id} [${this.estado}] ${this.titulo} - ${this.autor}`; }
}
