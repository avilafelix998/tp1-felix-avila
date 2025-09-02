import type { IIdentificable } from "../interfaces/IIdentificable";

// Representa a un jugador individual.
export class Jugador implements IIdentificable {
  public readonly id: string;
  public nombre: string;
  public edad: number;
  public posicion?: string; // La posición es opcional

  constructor(nombre: string, edad: number, posicion?: string) {
    this.id = crypto.randomUUID(); // Genera un ID único automáticamente
    this.nombre = nombre;
    this.edad = edad;
    this.posicion = posicion;
  }

  /**
   * Devuelve una representación en texto del jugador.
   */
  public toString(): string {
    const pos = this.posicion ? `, Posición: ${this.posicion}` : '';
    return `Jugador: ${this.nombre}, Edad: ${this.edad}${pos}`;
  }
}