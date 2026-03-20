export default class CI_mPersona {
    private _edad: number = 0;
    private _nombre: string = "";  // ← NUEVO
    private _peso: number = 0;

    constructor(edad: number, nombre: string = "", peso: number) {  // ← AHORA RECIBE NOMBRE
        this.edad = edad;
        this._nombre = nombre;
        this._peso = peso;
    }

    set edad(e: number) { this._edad = +e; }
    get edad() { return this._edad; }
    
    set nombre(n: string) { this._nombre = n; }  // ← NUEVO
    get nombre() { return this._nombre; }        // ← NUEVO

    set peso(p: number) { this._peso = p; }  // ← NUEVO
    get peso() { return this._peso; }        // ← NUEVO
}