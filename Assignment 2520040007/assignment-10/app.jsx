import { useState } from "react";
import "./App.css";

function App() {

    const [number, setNumber] = useState("");
    const [string, setString] = useState("");

    const [reverseNumber, setReverseNumber] = useState("");
    const [reverseString, setReverseString] = useState("");

    const calculateReverse = () => {

        const revNum = number.split("").reverse().join("");

        const revStr = string.split("").reverse().join("");

        setReverseNumber(revNum);

        setReverseString(revStr);
    };

    return (
        <div className="container">

            <h2>Reverse Number and String</h2>

            <label>Enter Number:</label><br />

            <input
                type="text"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
            />

            <br /><br />

            <label>Enter String:</label><br />

            <input
                type="text"
                value={string}
                onChange={(e) => setString(e.target.value)}
            />

            <br /><br />

            <button onClick={calculateReverse}>
                Reverse
            </button>

            <h3>Reversed Number: {reverseNumber}</h3>

            <h3>Reversed String: {reverseString}</h3>

        </div>
    );
}

export default App;