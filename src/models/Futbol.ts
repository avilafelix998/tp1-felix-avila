import { Deporte } from "./Deporte";
import { Equipo } from "./Equipo";

// Especialización de Deporte para Fútbol.
export class Futbol extends Deporte {
  constructor() {
    super("Fútbol", 11); // Llama al constructor de la clase padre
  }


  public validar(equipo: Equipo): boolean {
    const esValido = equipo.cantidad === this.maxPorEquipo;
    if (!esValido) {
      console.log(`El equipo ${equipo.nombre} no cumple las reglas de ${this.nombre} (requiere ${this.maxPorEquipo} jugadores y tiene ${equipo.cantidad}).`);
    }
    return esValido;
  }
}