export default class CI_mPersona {
    _edad = 0;
    _nombre = ""; // ← NUEVO
    _peso = 0;
    constructor(edad, nombre = "", peso) {
        this.edad = edad;
        this._nombre = nombre;
        this._peso = peso;
    }
    set edad(e) { this._edad = +e; }
    get edad() { return this._edad; }
    set nombre(n) { this._nombre = n; } // ← NUEVO
    get nombre() { return this._nombre; } // ← NUEVO
    set peso(p) { this._peso = p; } // ← NUEVO
    get peso() { return this._peso; } // ← NUEVO
}
//# sourceMappingURL=CI_mPersona.js.map