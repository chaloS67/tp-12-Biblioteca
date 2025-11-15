import {existsSync, mkdir, readFileSync, writeFileSync, mkdirSync} from "fs";
import { Libro } from "../modelo/Libro.js";

export class RepositorioArchivo{
    constructor(){
        this._ruta = "./data/libros.json";
        //crea la carpeta si no existe
        mkdirSync("./data", { recursive:true });
        
        // Si el archivo no existe, lo crea vacio
        if (!existsSync(this._ruta)){
            writeFileSync(this._ruta, JSON.stringify({next_id :1, libros:[]}, null,2)); 
        }
    }

    _leer(){
        return JSON.parse(readFileSync(this._ruta, "utf8"));
    }

    _guardar(data){
        writeFileSync(this._ruta, JSON.stringify(data, null, 2));

    }

    guardar_libro(titulo, autor){
        const data = this._leer();
        const libro = {id: data.next_id++, titulo, autor, estado :"disponible"};
        data.libros.push(libro);
        this._guardar(data)
        return new Libro(libro.id, libro.titulo, libro.autor, libro.estado);
    }

    listar_libros(){
        const data = this._leer(); // data contenido del archivo JSON
        return data.libros.map (l => new Libro(l.id,l.titulo,l.autor,l.estado));
    }


    marcar_prestado(id){
        const data = this._leer();
        const libro = data.libros.find(l => l.id === Number(id));
        if (!libro) throw new Error(`No existe libro con ID ${id}`);
        libro.estado = "prestado";
        this._guardar(data);
        
     }

     marcar_disponible(id){
        const data = this._leer(); // guarda el json en data
        const libro = data.libros.find(l => l.id === Number(id)); // busca el libro id en el archivo json
        if (!libro) throw new Error (`No existe el libro con el ${id}`);
        libro.estado = "disponible"; // cambia el estado de libro
        this._guardar(data); // guarda en archivo
     }
     
    borrar_todo() {
    this._guardar({ next_id: 1, libros: [] });
    }


}