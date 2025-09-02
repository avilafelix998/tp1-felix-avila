// Clase simple para almacenar el resultado de un partido.
export class Resultado {
  public golesLocal: number;
  public golesVisitante: number;

  constructor(golesLocal: number, golesVisitante: number) {
    this.golesLocal = golesLocal;
    this.golesVisitante = golesVisitante;
  }

  public toString(): string {
    return `${this.golesLocal} - ${this.golesVisitante}`;
  }
}