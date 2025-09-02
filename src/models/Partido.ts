import type { IIdentificable } from "../interfaces/IIdentificable";
import { Deporte } from "./Deporte";
import { Equipo } from "./Equipo";
import { Resultado } from "./Resultado";

// Representa un partido entre dos equipos en un deporte específico.
export class Partido implements IIdentificable {
  public readonly id: string;
  public local: Equipo;
  public visitante: Equipo;
  public deporte: Deporte;

  // El resultado es opcional porque un partido puede no haberse jugado aún.
  private resultado?: Resultado;

  constructor(local: Equipo, visitante: Equipo, deporte: Deporte) {
    // Validación: el equipo local y visitante no pueden ser el mismo.
    if (local.id === visitante.id) {
      throw new Error("Un equipo no puede jugar contra sí mismo.");
    }
    this.id = crypto.randomUUID();
    this.local = local;
    this.visitante = visitante;
    this.deporte = deporte;
  }

 
  public jugar(): void {
    console.log(`\nIntentando jugar partido: ${this.local.nombre} vs ${this.visitante.nombre}...`);
    

    const localValido = this.deporte.validar(this.local);
    const visitanteValido = this.deporte.validar(this.visitante);
    
    if (localValido && visitanteValido) {
      console.log(`¡Ambos equipos son válidos! El partido se está jugando.`);
      const golesLocal = Math.floor(Math.random() * 5);
      const golesVisitante = Math.floor(Math.random() * 5);
      this.resultado = new Resultado(golesLocal, golesVisitante);
    } else {
      console.error("El partido no se puede jugar porque uno o ambos equipos no son válidos.");
    }
  }

  public getResultado(): Resultado | undefined {
    return this.resultado;
  }

  public toString(): string {
    const estado = this.resultado
      ? `Resultado: ${this.resultado.toString()}`
      : "Partido no jugado";
    
    return `Partido [${this.deporte.nombre}]: ${this.local.nombre} vs ${this.visitante.nombre} -> ${estado}`;
  }
}