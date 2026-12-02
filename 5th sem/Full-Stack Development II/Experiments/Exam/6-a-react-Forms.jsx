import React, { useState } from 'react';

function App() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        alert("Name: " + name + "\nEmail: " + email);
    }

    return (
        <div>
            <h2>Registration Form</h2>

            <form onSubmit={handleSubmit}>

                <label>Name: </label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <label>Email: </label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Submit</button>

            </form>
        </div>
    );
}

export default App;