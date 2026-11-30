
import React, { useState } from "react";
import "../styles/App.css";

function App() {
    const [name1, setName1] = useState("");
    const [name2, setName2] = useState("");
    const [result, setResult] = useState("");

    function calculate() {
        // Check for empty inputs
        if (name1.trim() === "" || name2.trim() === "") {
            setResult("Please Enter valid input");
            return;
        }

        // Convert names into character arrays
        const arr1 = name1.split("");
        const arr2 = name2.split("");

        // Remove common characters
        for (let i = arr1.length - 1; i >= 0; i--) {
            const index = arr2.indexOf(arr1[i]);

            if (index !== -1) {
                arr1.splice(i, 1);
                arr2.splice(index, 1);
            }
        }

        // Calculate remaining character count
        const count = arr1.length + arr2.length;

        // FLAMES relationship mapping
        const flames = [
            "Siblings",
            "Friends",
            "Love",
            "Affection",
            "Marriage",
            "Enemy"
        ];

        // Calculate result using modulus
        const remainder = count % 6;

        setResult(flames[remainder]);
    }

    // Clear inputs and result
    function clearForm() {
        setName1("");
        setName2("");
        setResult("");
    }

    return (
        <div id="main">
            {/* Do not remove the main div */}

            <input
                type="text"
                placeholder="Enter name"
                data-testid="input1"
                name="name1"
                value={name1}
                onChange={(e) => setName1(e.target.value)}
            />

            <input
                type="text"
                placeholder="Enter name"
                data-testid="input2"
                name="name2"
                value={name2}
                onChange={(e) => setName2(e.target.value)}
            />

            <br />

            <button
                onClick={calculate}
                data-testid="calculate_relationship"
                name="calculate_relationship"
            >
                Calculate Relationship
            </button>

            <br />

            <button
                onClick={clearForm}
                data-testid="clear"
                name="clear"
            >
                Clear
            </button>

            <h3 data-testid="answer">{result}</h3>
        </div>
    );
}

export default App;
