# TP 12 - Biblioteca CLI - Autor : Sampini, Gonzalo Agustin.

## 1 - Descripcón del problema

La aplicación permite gestionar una biblioteca desde consola con las siguientes acciones:

- Agregar libros
- Listarlos
- Prestarlos
- Devolverlos

Los datos permiten dos alternativas de guardado:

- En memoria
- En archivo (formato JSON)

## 2 - Patrones utilizados 

# Factori Method

**Problema:** elección del tipo de alacenamiento que usara nuestro repositorio

**Solucion:** Se utiliza 'FabricaRepositorio' para crear el repositorio.

**Consecuencias:** Desacopla la creacion. Permite modificacion minima de configuracion para cambiar el tipo de almacenamiento a utilizar.

### 2.2 Proxy

**Problema:** lectura del archivo en cada listado

**Solucion:** Se lee una vez desde el archivo y luego 'RepositorioProxy' guarda una en cache

**Consecuencias:** Mejora rendimiento

### 2.3 Observer

**Problema:** Ejecutar acciones de confirmacion y estaditicas cuando se presta y devuelve un libro 

**Solucion:** Se crean 'ObservadoreEstadistica' y 'ObservadorRegistro'

**Consecuencias:** Notificadores automaticas

### 2.4 Decorator

**Problema:** Multiples canale de comunicacion

**Solucion:** 'Notificador' + 'NotificadorSMS' + 'NotificadorEmail'

**Consecuencias:** Extensible sin modificar codigo

## 3 - Como Seleccionar repositorio

Se debe cambiar el archivo confg.js
``` bash
export const MODO_REPO = "ARCHIVO"; 
export const MODO_REPO = "MEMORIA"; 
```

### Ejemplo de ejecucion

``` bash
$ node cli.js guardar_libro "Cien años de soledad" "G.G. Márquez"
[OK] Libro 1 agregado

$ node cli.js guardar_libro "Cien años de soledad" "G.G. Márquez"
[OK] Libro 2 agregado

$ node cli.js listar 
[Proxy] leyendo desde repositorio real
1 [disponible] Cien años de soledad - G.G. Márquez
2 [disponible] El principito - A. de Saint-Exupéry

$ node cli.js listar 
[Proxy] devolviendo desde cache
1 [disponible] Cien años de soledad - G.G. Márquez
2 [disponible] El principito - A. de Saint-Exupéry

$ node cli.js prestar 1 
[Consola] Libro 1 prestado
[SMS] Libro 1 prestado
[EMAIL] Libro 1 prestado
[ESTADISTICAS] prestado = 1 devueltos = 0
[Registro] Libro 1 -> PRESTAMO

$ node cli.js devolver 1 
[Consola] Libro 1 devuelto
[SMS] Libro 1 devuelto
[EMAIL] Libro 1 devuelto
[ESTADISTICAS] prestado = 1 devueltos = 1
[Registro] Libro 1 -> DEVOLUCION


