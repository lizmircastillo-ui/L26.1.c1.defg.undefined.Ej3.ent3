export default class CI_vPersonasBootstrap {
    lblPromedio;
    lblEdadesPersonas;
    lblMayorMenor;
    lblComparacion;
    lblPeso;
    btnProcesarPersona;
    constructor() {
        this.btnProcesarPersona = document.getElementById("body_btnProcesarPersona");
        this.lblPromedio = document.getElementById("body_lblPromedio");
        this.lblEdadesPersonas = document.getElementById("body_lblEdadesPersonas");
        this.lblMayorMenor = document.getElementById("body_lblMayorMenor");
        this.lblComparacion = document.getElementById("body_lblComparacion");
        this.lblPeso = document.getElementById("body_lblPeso");
    }
    onProcesarEdad(callback) {
        this.btnProcesarPersona.onclick = callback;
    }
    reportar({ persona, personas }) {
        this.lblPromedio.innerHTML = personas.PromedioEdad().toFixed(2);
        this.lblEdadesPersonas.innerHTML = ` Análisis por categorías (mayores/menores de edad)
                                            <br>
                                            porcentaje de menores: ${personas.porcentajeMenores()}% (${personas.cantidadMenores()} personas)
                                            <br> 
                                            porcentaje de mayores: ${personas.porcentajeMayores()}% (${personas.cantidadMayores()} personas)`;
        this.lblMayorMenor.innerHTML = `Mayor/Menor relativo  <br>
                                        - Persona de MAYOR edad: ${personas.getNombreEdadMax()} (${personas.getEdadMax()} años)
                                        <br>
                                        - Persona de MENOR edad: ${personas.getNombreEdadMin()} (${personas.getEdadMin()} años)`;
        this.lblComparacion.innerHTML = `Comparativa de tipos:
                                        <br>
                                        - Tipo más común: ${personas.tipoMasComun()}`;
        this.lblPeso.innerHTML = `Peso Promedio: ${personas.pesoPromedio()}kg`;
    }
}
//# sourceMappingURL=CI_vPersonasBootstrap.js.map