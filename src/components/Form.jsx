import React , {useState} from 'react'

const Form = (props) => {
    
  const [input , setInput] = useState("");

  function handleChange(e){
    setInput(e.target.value);
  }
    
    const {lists , setLists} = props


    function handleClick(e){
        setLists((prevVal) => {
        return [...prevVal , {text : input , isDone : false}] //spread operator
        }) 
        setInput(""); //clear input
        e.preventDefault();  // to avoid refreshing
    }

  return (
    <form action="" className='form'>
        <input onChange={handleChange} value={input} type="text" name='inputList' />
        <button onClick={handleClick}>
          <span>
            Add
          </span>
        </button>
      </form>
  )
}

export default Form
