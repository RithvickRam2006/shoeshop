import React, { useEffect, useState } from 'react'

const Component = () => {
    const [count, setCount] = useState(0)
    const [name, setName] = useState()

    useEffect(() => {
        console.log(count)
        console.log(name)
    }, [name, count])
     const textColor = count >= 11 ? "blue" : "red"

    return (
        <div style={{ marginLeft: 600, marginTop: 50, color: textColor }}>
            <button
                onClick={() => setCount(count + 1)}
                disabled={count >= 20}
            >
                click
            </button>
            <div style={{ marginLeft: 40 }}>{count}</div>
            <button onClick={() => setName("alen")}>click here</button><br />
            {name}
        </div>
    )
}

export default Component