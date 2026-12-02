import React from 'react';

function App() {

    function handleClick() {
        alert("Button clicked successfully!");
    }

    return (
        <div>
            <h2>React Button Click Event</h2>

            <button onClick={handleClick}>
                Click Me
            </button>
        </div>
    );
}

export default App;