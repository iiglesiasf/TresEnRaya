import Celda from "./Celda";

function Cuadricula() {

    const rows = [];

    for(let i = 1; i <= 3; i++){
        rows.push(
            <Celda />
        );
    }


    return (
        <table>
            <tbody>
                <tr>
                    {rows}
                </tr>
                <tr>
                    {rows}
                </tr>
                <tr>
                    {rows}
                </tr>
            </tbody>
        </table>
    );
}

export default Cuadricula;