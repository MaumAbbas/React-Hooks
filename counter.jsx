import { useState } from 'react'
import './App.css'

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    if (count === 20) {
      setCount(20)
    } else {
      setCount(count + 1);
    }

  }
  const decrease = () => {
    if(count===0){
      setCount(0)
    }
    else{
       setCount(count - 1);
    }
   
  }

  const reset = () => {
    setCount(0);
  }


  return (
    <>
      <h1>Counter={count}</h1>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>
      <button onClick={increase}>Increase</button>
    </>
  )
}

export default Counter