//import { useState } from 'react'
import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [jokes,setjokes]=useState([])//jokes=[]
  
  useEffect(()=>{
    //axios.get('http://localhost:3000/jokes')
    axios.get('/api/jokes')
    .then((response)=>{
       setjokes(response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  },[])
  
  return (
    <>
      <h1>INDIA</h1>
      <p>JOKES:{jokes.length}</p>


      {
        jokes.map((joke)=>{
          <div key={joke.id}>
            <h3>{joke.title}</h3>
            <p>{joke.content}</p>
          </div>
        })
      }
    </>
  )
}

export default App
