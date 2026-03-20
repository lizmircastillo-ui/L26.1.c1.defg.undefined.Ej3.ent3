import CI_mPersona from "./CI_mPersona.js";

export default class CI_mPersonas {
    // Propiedades existentes
    private promedioEdad: number = 0;
    private contEdad: number = 0;
    private acumEdad: number = 0.0;
    private contRegistros: number = 0;
    private contMenorEdad: number = 0;
    private contMayorEdad: number = 0;
    // NUEVAS PROPIEDADES para los 3 requerimientos
    private edadMax: number = 0;
    private nombreEdadMax: string = "";
    private edadMin: number = Infinity;
    private nombreEdadMin: string = "";

    //
    private acumPeso: number = 0.0;

    procesarPersona(persona: CI_mPersona): void { 
        // Lógica existente
        this.acumEdad += persona.edad;
        this.contEdad++;
        this.promedioEdad = this.acumEdad / this.contEdad;
        this.acumPeso+= persona.peso;

        if (persona.edad >= 18) {
            this.contMayorEdad++;
        } else {
            this.contMenorEdad++;
        }
        
        if (persona.edad > this.edadMax) {
            this.edadMax = persona.edad;
            this.nombreEdadMax = persona.nombre;
        }
        if (persona.edad < this.edadMin && this.contRegistros >=1) {
            this.edadMin = persona.edad;
            this.nombreEdadMin = persona.nombre;
        }
        this.contRegistros++;
    }

    // Getters existentes
    PromedioEdad(): number { 
        return this.promedioEdad; 
    }

    // NUEVOS GETTERS (CANTIDADES) 
    cantidadMayores(): number {
        return this.contMayorEdad;
    }
    cantidadMenores(): number {
        return this.contMenorEdad;
    }

    //  NUEVOS GETTERS (PORCENTAJES)
    porcentajeMayores(): number {
        if (this.contRegistros === 0) return 0;
        return (this.contMayorEdad / this.contRegistros) * 100;
    }
    
    porcentajeMenores(): number {
        if (this.contRegistros === 0) return 0;
        return (this.contMenorEdad / this.contRegistros) * 100;
    }
    
    // NUEVOS GETTERS (MAYOR/MENOR)
    getNombreEdadMax(): string { 
        return this.nombreEdadMax; 
    }
    getEdadMax(): number { 
        return this.edadMax; 
    }
    getNombreEdadMin(): string { 
        if (this.edadMin === Infinity) return this.nombreEdadMax;
        return this.nombreEdadMin; 
    }
    getEdadMin(): number { 
        if (this.edadMin === Infinity) return this.edadMax;
        return this.edadMin; 
    }
    
    //  NUEVO GETTER (COMPARATIVA)
    tipoMasComun(): string {
        if (this.contMayorEdad > this.contMenorEdad) return "Mayores de edad";
        if (this.contMenorEdad > this.contMayorEdad) return "Menores de edad";
        return `Igual cantidad` ;
    }


    pesoPromedio(): number {
        return (this.acumPeso / this.contRegistros)
    }
}