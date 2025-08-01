import React , {useState} from 'react'

const List = (props) => {

    const {lists , setLists} = props;

    function handleDelete(indexToDelete){
        setLists((prevVal) => {
            return prevVal.filter((list , idx)=>{
                return idx != indexToDelete
            })
        })
    }

    function handleToggle(id){
        setLists((prevVal) =>{
            return prevVal.map((list , mapIdx) => {
                if(id === mapIdx){
                    // Copies everything from the original list item.
                    // Changes only the isDone value by toggling it.
                    return {...list , isDone : !list.isDone};
                }
                return list;
            })
        });
    }

  function handleList(list,index){
    const {text , isDone} = list;

    return (  //note key prop
        <li key={index} id={index}>
            <span style={{textDecoration : isDone ? "line-through" : "none" , marginRight: '10px'}}>
                {text}
            </span>
            <input type="checkbox" checked={isDone} onChange={()=>{ handleToggle(index)}}/> 
            <button onClick={()=>{ handleDelete(index) }}>       
                🗑
            </button>
        </li> 
    )
  }

    return (
        <div>
            <ol>
            {lists.map(handleList)}
            </ol>
        </div>
    )
}

export default List
