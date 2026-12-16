import { useState } from "react";

const Celda = (props) => {

    const [text, setText] = useState('""');

    const switchText = () => {
       setText((textoActual) => {
           if (textoActual === '""') {
               return 'X';
           } else if (textoActual === 'X'){
               return 'O';
           }else{
                return '""';
           }
       });
    }

    const alternateClicked = (event) => {
        switchText();
    }

    return <button data-cy="alternatorbutton" onClick={alternateClicked}>{text}</button>

}

export default Celda;