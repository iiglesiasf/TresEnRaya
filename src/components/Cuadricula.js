import Celda from "./Celda";
import { useState } from "react";

function Cuadricula() {

    const [celdas, setCeldas] = useState([
        " ", " ", " ",
        " ", " ", " ",
        " ", " ", " "
    ]);

    const [turno, setTurno] = useState("X");
    const [casillas, setCasillas] = useState(0);

    const combinaciones = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6],
        [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
    ];

    const cambiarCelda = (i) => {

        if (celdas[i] !== " ") {
            return;
        }

        const nuevasCeldas = celdas.slice();
        nuevasCeldas[i] = turno;

        setCeldas(nuevasCeldas);
        setCasillas(casillas + 1);

        if(casillas + 1 === 9){
            alert("Empate");
        }

        if (turno === "X") {
            setTurno("O");
        } else {
            setTurno("X");
        }

    };


    return (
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
    );
}

export default Cuadricula;