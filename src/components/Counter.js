import React, { useState } from 'react'

function Counter() {
    const [count,setCount]=useState(0);
    const increment = () => {
      setCount(count+1)
    }
    const decrement = () => {
      if(count>0){
        setCount(count-1)
      }
    }
  return (
    <div className='gradient-bg'>
        <h2>Counter Application</h2>
        <h4> Count: {count} </h4>
        <button onClick={increment}> Increment </button>
        <button onClick={decrement}> Decrement </button>
    </div>
  )
}

export default Counter