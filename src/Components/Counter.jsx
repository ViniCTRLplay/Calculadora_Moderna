import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0)

    const incrementador = () => {
        setCount(count + 1);
    }

    return (
        <div>
            <h1>Estado: {count}</h1>
            <button onClick={incrementador}>Aumentar contador</button>
        </div>
    );
}

export default Counter