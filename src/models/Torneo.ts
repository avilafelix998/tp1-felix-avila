import type { IIdentificable } from "../interfaces/IIdentificable";
import { Partido } from "./Partido";

// Organiza y gestiona una serie de partidos.
export class Torneo implements IIdentificable {
  public readonly id: string;
  public nombre: string;

  // Encapsulamiento: la lista de partidos es privada.
  private partidos: Partido[] = [];

  constructor(nombre: string) {
    this.id = crypto.randomUUID();
    this.nombre = nombre;
  }

  /**
   * Agrega un nuevo partido a la lista del torneo.
   * @param partido El partido a programar.
   */
  public programarPartido(partido: Partido): void {
    this.partidos.push(partido);
    console.log(`Partido programado en ${this.nombre}: ${partido.local.nombre} vs ${partido.visitante.nombre}`);
  }

  /**
   * Muestra por consola todos los partidos del torneo.
   */
  public listarPartidos(): void {
    console.log(`\n--- Partidos del Torneo: ${this.nombre} ---`);
    if (this.partidos.length === 0) {
      console.log("No hay partidos programados.");
      return;
    }
    this.partidos.forEach(p => console.log(p.toString()));
    console.log(`-------------------------------------------`);
  }

  /**
   * Busca un partido por su ID.
   * @param id El ID del partido a buscar.
   * @returns El partido encontrado o undefined.
   */
  public buscarPartido(id: string): Partido | undefined {
    return this.partidos.find(p => p.id === id);
  }
}