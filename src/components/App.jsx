import { useState } from 'react'
import Header from "./Header.jsx"
import Form from "./Form.jsx"
import List from "./List.jsx"
import './App.css'

// input: Holds the current text typed into the input field.

// setInput: Updates the input value.

// lists: Stores all to-do items as an array.

// setLists: Updates the lists array.


function App() {

  const [lists , setLists] = useState([]);


  return (
    <div className='container'>

      <Header />

      <Form lists = {lists} setLists = {setLists}/>

      <List lists = {lists}  setLists = {setLists} />
    </div>
  )
}

export default App

