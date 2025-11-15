export class RepositorioProxy{
    constructor(repoReal)  {

        this._repoReal = repoReal;
        this._cacheListar = null;
    }

    guardar_libro(titulo,autor){
        const libro = this._repoReal.guardar_libro(titulo,autor);
        this.cacheListar = null;
        console.log(`[OK] Libro ${libro.id} agregado`);
        return libro;
        
    }

    listar_libros(){
        if (this.cacheListar){
            console.log("[Proxy] devolviendo desde cache");
            return this.cacheListar;
        }
        console.log("[Proxy] leyendo desde repositorio real");
        const libros = this._repoReal.listar_libros();
        this.cacheListar = libros;
        return libros;

    }

    marcar_prestado(id){
        this._repoReal.marcar_prestado(id);
        this.cacheListar = null
    }

    marcar_disponible(id){
        this._repoReal.marcar_disponible(id);
        this.cacheListar = null
    }

    borrar_todo(){
        this._repoReal.borrar_todo();
        this._cacheListar = null;
    }
}