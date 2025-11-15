export class ObservadorRegistro {
    actualizar (evento,idLibro){
        const accion = evento === "prestar" ? "PRESTAMO" : "DEVOLUCION";
        console.log(`[Registro] Libro ${idLibro} -> ${accion}`);
     }
}