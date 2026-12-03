import { useState } from 'react'

function App() {

  const [count , setCount] = useState(0);
  const [isLoggedIn , setIsLoggedIn] = useState(false);

  const user = ['Rajesh' , 'Niraj' , 'Ganesh' , 'Kapil' , 'Suraj' , 'Aasif'];

  const Increment = ()=>{
    setCount(prev=>prev+1);
  }
  const Decrement = ()=>{
    setCount(prev=>prev-1);
  }
  const Reset = ()=>{
    setCount(0);
  }

  return (
    <>
      <h1>Counter : {count}</h1>
      <br />
      <button onClick={Increment}>Increment</button>
      <br /><br />
      <button onClick={Decrement}>Decrement</button>
      <br /><br />
      <button onClick={Reset}>Reset</button>


      <br /><br /><br />

      <h1>User Lists </h1>
      <br />
      <ul>
          {user.map((usr , index)=>(
            (<li key = {index}>{usr}</li>)
          ))}
      </ul>



      <br /><br />
      <br />

      <h1>Conditional rendering</h1>
      <br />
      <h3>{isLoggedIn ? "User is Logged In" : "User not Logged in"}</h3>
      <button onClick={()=>{
        setIsLoggedIn(!isLoggedIn);
      }}>{isLoggedIn ? "Logout" : "Login"}</button>

      
    </>
  )
}

export default App
