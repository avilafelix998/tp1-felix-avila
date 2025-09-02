import { Basquet } from "./models/Basquet";
import { Equipo } from "./models/Equipo";
import { Futbol } from "./models/Futbol";
import { Jugador } from "./models/Jugador";
import { Partido } from "./models/Partido";
import { Torneo } from "./models/Torneo";

console.log("--- Inicio de la Simulación del Torneo ---");

// 1. Crear instancias de los deportes
const futbol = new Futbol();
const basquet = new Basquet();

// 2. Crear jugadores con nombres más locales
console.log("\n--- Creando Jugadores ---");
const jugadoresRiver = [
    new Jugador("Franco Armani", 35, "Arquero"),
    new Jugador("Milton Casco", 34, "Defensor"),
    new Jugador("Enzo Pérez", 36, "Mediocampista"),
    new Jugador("Nacho Fernández", 32, "Mediocampista"),
    new Jugador("Julián Álvarez", 22, "Delantero"), // Lo incluimos por nostalgia
    new Jugador("Miguel Borja", 29, "Delantero"),
    new Jugador("Paulo Díaz", 28, "Defensor"),
    new Jugador("Agustín Palavecino", 25, "Mediocampista"),
    new Jugador("Esequiel Barco", 23, "Delantero"),
    new Jugador("Leandro González Pirez", 30, "Defensor"),
    new Jugador("Rodrigo Aliendro", 31, "Mediocampista")
];

const jugadoresBocaIncompleto = [
    new Jugador("Sergio Romero", 35, "Arquero"),
    new Jugador("Luis Advíncula", 32, "Defensor"),
    new Jugador("Marcos Rojo", 32, "Defensor"),
    new Jugador("Pol Fernández", 30, "Mediocampista"),
    new Jugador("Alan Varela", 21, "Mediocampista"),
    new Jugador("Darío Benedetto", 32, "Delantero"),
    new Jugador("Edinson Cavani", 35, "Delantero")
];


const jugadoresPenarol = [
    new Jugador("Facundo Campazzo", 31, "Base"), // Un grande que pasó por ahí
    new Jugador("Leandro Vildoza", 28, "Base"),
    new Jugador("Carlos Buemo", 26, "Alero"),
    new Jugador("Tomás Monacchi", 25, "Alero"),
    new Jugador("Joaquín Valinotti", 23, "Escolta")
];

// 3. Crear equipos
console.log("\n--- Creando Equipos ---");
const equipoRiver = new Equipo("River Plate");
const equipoBoca = new Equipo("Boca Juniors");
const equipoPenarol = new Equipo("Peñarol de Mar del Plata");
const equipoAtenas = new Equipo("Atenas de Córdoba");


// 4. Agregar jugadores a los equipos
jugadoresRiver.forEach(j => equipoRiver.agregarJugador(j));
jugadoresBocaIncompleto.forEach(j => equipoBoca.agregarJugador(j)); // Equipo incompleto a propósito
jugadoresPenarol.forEach(j => equipoPenarol.agregarJugador(j));

// Equipo de básquet B (con exceso de jugadores a propósito para la validación)
for (let i = 0; i < 6; i++) {
    equipoAtenas.agregarJugador(new Jugador(`Jugador Atenas ${i + 1}`, 21));
}

console.log(equipoRiver.toString());
console.log(equipoPenarol.toString());

// 5. Demostración de Polimorfismo con el método validar()
console.log("\n--- Demostración de Polimorfismo y Validaciones ---");
console.log(`¿El equipo '${equipoRiver.nombre}' es válido para Fútbol?`);
futbol.validar(equipoRiver); // Debería ser válido

console.log(`\n¿El equipo '${equipoBoca.nombre}' es válido para Fútbol?`);
futbol.validar(equipoBoca); // Debería ser inválido (faltan jugadores)

console.log(`\n¿El equipo '${equipoPenarol.nombre}' es válido para Básquet?`);
basquet.validar(equipoPenarol); // Debería ser válido

console.log(`\n¿El equipo '${equipoAtenas.nombre}' es válido para Básquet?`);
basquet.validar(equipoAtenas); // Debería ser inválido (sobran jugadores)

// 6. Crear un torneo y programar partidos
console.log("\n--- Creando Torneo y Partidos ---");
const torneoLigaProfesional = new Torneo("Copa de la Liga TypeScript");

// Partido válido
const equipoIndependiente = new Equipo("Independiente");
for (let i = 0; i < 11; i++) {
    equipoIndependiente.agregarJugador(new Jugador(`Jugador Rojo ${i+1}`, 20));
}
const superclasicoValido = new Partido(equipoRiver, equipoIndependiente, futbol);

// Partido inválido (Boca está incompleto)
const superclasicoInvalido = new Partido(equipoRiver, equipoBoca, futbol);

torneoLigaProfesional.programarPartido(superclasicoValido);
torneoLigaProfesional.programarPartido(superclasicoInvalido);

// 7. Listar partidos antes de jugar
torneoLigaProfesional.listarPartidos();

// 8. Jugar los partidos
console.log("\n--- Jugando Partidos ---");
superclasicoValido.jugar();
superclasicoInvalido.jugar(); // Este fallará la validación y mostrará un error en consola.

// 9. Mostrar resultados finales
console.log("\n--- Resultados Finales ---");
torneoLigaProfesional.listarPartidos();

console.log("\n--- Fin de la Simulación ---");