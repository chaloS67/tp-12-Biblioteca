import { MODO_REPO } from "../config.js";
import { RepositorioMemoria } from "./RepositorioMemoria.js";
import { RepositorioArchivo }  from "./RepositorioArchivo.js";
import { RepositorioProxy } from "./RepositorioProxy.js";

export class FabricaRepositorio{
    static crear(){

        let repoBase = (MODO_REPO === "ARCHIVO")
            ? new RepositorioArchivo()
            : new RepositorioMemoria()
        return new RepositorioProxy(repoBase); 
    }
}
