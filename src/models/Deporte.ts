import { Equipo } from "./Equipo";

// Clase abstracta que define la estructura base de cualquier deporte.
export abstract class Deporte {
  public readonly nombre: string;
  public readonly maxPorEquipo: number;

  constructor(nombre: string, maxPorEquipo: number) {
    this.nombre = nombre;
    this.maxPorEquipo = maxPorEquipo;
  }

  /**
   * Método abstracto que las clases hijas deben implementar.
   * Valida si un equipo cumple con las reglas del deporte.
   * @param equipo El equipo a validar.
   */
  public abstract validar(equipo: Equipo): boolean;

  public toString(): string {
    return `Deporte: ${this.nombre}`;
  }
}