import { Deporte } from "./Deporte";
import { Equipo } from "./Equipo";

// Especialización de Deporte para Básquetbol.
export class Basquet extends Deporte {
  constructor() {
    super("Básquet", 5); // Llama al constructor de la clase padre
  }

  public validar(equipo: Equipo): boolean {
    const esValido = equipo.cantidad === this.maxPorEquipo;
    if (!esValido) {
      console.log(`El equipo ${equipo.nombre} no cumple las reglas de ${this.nombre} (requiere ${this.maxPorEquipo} jugadores y tiene ${equipo.cantidad}).`);
    }
    return esValido;
  }
}