import type { ICompetidor } from "../interfaces/ICompetidor";
import type { IIdentificable } from "../interfaces/IIdentificable";
import { Jugador } from "./Jugador";

// Representa a un equipo que está compuesto por jugadores.
export class Equipo implements IIdentificable, ICompetidor {
  public readonly id: string;
  public nombre: string;

  // Encapsulamiento: la lista de jugadores es privada y no se puede modificar desde fuera.
  private jugadores: Jugador[] = [];

  constructor(nombre: string) {
    this.id = crypto.randomUUID();
    this.nombre = nombre;
  }

  
  public get cantidad(): number {
    return this.jugadores.length;
  }

  /**
   
   * @param jugador 
   * @returns 
   */
  public agregarJugador(jugador: Jugador): boolean {
    // Validación: no permitir jugadores repetidos por ID.
    if (this.jugadores.some(j => j.id === jugador.id)) {
      console.error(`Error: El jugador ${jugador.nombre} ya está en el equipo ${this.nombre}.`);
      return false;
    }
    this.jugadores.push(jugador);
    return true;
  }


  public listarIntegrantes(): string[] {
    return this.jugadores.map(j => j.nombre);
  }


  public toString(): string {
    const nombresJugadores = this.listarIntegrantes().join(', ');
    return `Equipo: ${this.nombre} (${this.cantidad} jugadores) - Integrantes: [${nombresJugadores}]`;
  }
}