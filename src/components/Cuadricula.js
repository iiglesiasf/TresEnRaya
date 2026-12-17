import Celda from "./Celda";
import { useState } from "react";

function Cuadricula() {

    const [celdas, setCeldas] = useState([ // Seteamos el tablero
        " ", " ", " ",
        " ", " ", " ",
        " ", " ", " "
    ]);

    const [turno, setTurno] = useState("X"); // Creamos los turnos (empieza en X)
    const [casillas, setCasillas] = useState(0); // variable que cuenta el numero de casillas ocupadas

    const combinaciones = [ // Posibles combinaciones de victoria
        [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6],
        [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
    ];

    const [ganador, setGanador] = useState(null); // Variable que guarda al ganador
    const [finPartida, setFin] = useState(""); // Variable con la que mostramos si hay empate o quien ha ganado

    /* Funcion que recibe el ID de una casilla y...
    - Comprueba que no este ocupada ya
    - Si no lo esta, la ocupamos
    - Comprueba si hay un ganador o empate
    - Cambia de turno*/
    const cambiarCelda = (i) => {

        if (celdas[i] !== " " || ganador !== null) {
            return;
        }

        const nuevasCeldas = celdas.slice(); // Gestionamos la nueva casilla con otro array
        nuevasCeldas[i] = turno;

        setCeldas(nuevasCeldas); // Llenamos el array original con la nueva casilla
        setCasillas(casillas + 1); // Aumentamos la variable de casillas ocupadas

        const resultado = comprobarGanador(nuevasCeldas); // Comprobamos si alguien ha ganado

        if(casillas + 1 === 9){ // Si todas las casillas estan llenas, empate
            setFin("Empate");
        }

        if (resultado !== null) { // Si hay un ganador, lo guardamos en una variable y lo mostramos abajo
            if(resultado === "X"){
                setFin("¡Ha ganado el jugador 1 (X)!");
            }else{
                setFin("¡Ha ganado el jugador 2 (O)!");
            }
            
        } 

        if (turno === "X") { // Cambio de turno
            setTurno("O");
        } else {
            setTurno("X");
        }

    };

    /*Funcion que comprueba si hay 3 casillas seguidas iguales*/
    const comprobarGanador = (tablero) => {

        for (let combinacion of combinaciones) { // Recorremos el array de combinaciones ganadoras

            const [a, b, c] = combinacion; // Guardamos en a, b y c los 3 valores de cada combinacion

            if (tablero[a] !== " " && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
                return tablero[a]; // Si todas las casillas tienen el mismo simbolo, devolvemos al ganador
            }
        }

        return null;
    };


    return ( // Tablero visual
        <div>
            <h1>{finPartida}</h1>
            <table>
                <tbody>
                    <tr>
                        <td><Celda valor={celdas[0]} onClick={() => cambiarCelda(0)} /></td>
                        <td><Celda valor={celdas[1]} onClick={() => cambiarCelda(1)}/></td>
                        <td><Celda valor={celdas[2]} onClick={() => cambiarCelda(2)}/></td>
                    </tr>

                    <tr>
                        <td><Celda valor={celdas[3]} onClick={() => cambiarCelda(3)}/></td>
                        <td><Celda valor={celdas[4]} onClick={() => cambiarCelda(4)}/></td>
                        <td><Celda valor={celdas[5]} onClick={() => cambiarCelda(5)}/></td>
                    </tr>

                    <tr>
                        <td><Celda valor={celdas[6]} onClick={() => cambiarCelda(6)}/></td>
                        <td><Celda valor={celdas[7]} onClick={() => cambiarCelda(7)}/></td>
                        <td><Celda valor={celdas[8]} onClick={() => cambiarCelda(8)}/></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default Cuadricula;