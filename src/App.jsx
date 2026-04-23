
import './App.css'
import { create } from 'zustand'

const useCounter = create((set)=>({
    count:0,
    increment:()=>set(state => ({count:state.count + 1})),
    decrement:()=>set(state=> ({count:state.count > 0 ? state.count - 1 : 0})),
    incrementByValue:(value = 2)=>set(state =>({count:state.count + value})),
    reset:()=>set({count:0})
  }))

function App() {

  const {count , increment , decrement,incrementByValue,reset} = useCounter()
  

  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>increment()}>increment+</button>
    <button disabled={count === 0} onClick={()=>decrement()}>decrement-</button>
    <button onClick={()=>incrementByValue(5)}>incrementByValue+</button>
    <button onClick={()=>reset()}>reset</button>
    </>
  )
}

export default App
