import Counter from './counter'
import Batsman from './batsman'
import './App.css'

function App() {
  function handleClick(){
    alert('I am clicked')
  }

  const handleClick2=()=>{
    alert('click 2')
  }

  const handleAdd5 =(num)=>{
    const newNum=num +5;
    alert(newNum);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click me </button>
      <button onClick={handleClick2}>click me2</button>
      <button onClick={()=> handleAdd5(10)}>Add 5</button>
      
    </>
  )
}

export default App
