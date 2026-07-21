import './App.css';
import { useEffect, useState } from 'react';




function App() {

  const [todos, gettodos] = useState([]);
  const[error,seterror] = useState("");
  const [task,settask] = useState("");

  useEffect(()=>{
    fetch(`${process.env.REACT_APP_URL}/todos`)
    .then((rdata)=>rdata.json())
    .then((data)=>{
      gettodos(data.data)
    }).catch((err)=>console.log(err));
  },[]);

const addtask = async()=>{
  if(task.trim()===""){
    seterror("please write something")
    return;
  }else{
  const res = await fetch(`${process.env.REACT_APP_URL}/todos`,{
    method:"POST",
    headers:{
      "content-Type":"application/json"
    },
    body: JSON.stringify({task})
  });

  const data = await res.json();
  gettodos((prev)=>[...prev, data.data]);
  seterror("");
  settask("")
  
}

}
  


const deletetodo = async(id)=>{
  try{ await fetch(`${process.env.REACT_APP_URL}/todos/${id}`,{
    method:"DELETE"
  });

  gettodos((prev)=>{
   return prev.filter(todo=>todo._id !== id)
  });
}catch(err){
  console.log(err)
}

}

const togglestatus = async(id,completed)=>{
  await fetch(`${process.env.REACT_APP_URL}/todos/${id}`,{
    method: "PUT",
    headers:{
      "content-type":"application/json"
    },
    body:JSON.stringify({
      completed
    })
  });

  gettodos((prev)=>
    prev.map((todo)=>
      todo._id === id?{...todo,completed}:todo
    )
  )
}


  return (
    <div className="App">
      <div className='row'>
          <div className='col-8 text-center bg-danger-subtle vh-100'>
            <h1>
              All Available ToDo's
            </h1>
            {
              todos.map((item)=>{
                 return <div className='border rounded-5 my-3 bg-info' key={item._id}>
                
                <h4><strong>Task: </strong>{item.task}</h4>
                <p className='d-inline mx-3'><strong>Status: </strong>{item.completed?"completed":"Pending"}</p>
                <input 
                type='checkbox' 
                id='check1' 
                className='form-check-input'
                checked={item.completed}
                onChange={(e)=>togglestatus(item._id,e.target.checked)}
                ></input>
                <span
                title={!item.completed ? "Task is pending. Please complete" : "Delete task"}
                className='mx-3'
                >
                <button 
                onClick={()=>deletetodo(item._id)} 
                className='btn btn-close' 
                disabled={!item.completed}
                ></button>
                </span>
                </div>
                
              })
            }

          </div>
          <div className='col-4 text-center mt-3'>
            <h3><strong>Try To Add ToDos</strong></h3>
            <form>
              <input
              value={task}
              onChange={(e)=>settask(e.target.value)}
              placeholder='Enter Task' className='form-control w-50 mx-auto my-4'></input>
              <button
              onClick={addtask}
              type="button" className='btn btn-primary'>Add Task</button>
            
            </form>

            {error && <div className='text-danger'>{error}</div>}

          </div>
      </div>
    </div>
  );
}

export default App;
