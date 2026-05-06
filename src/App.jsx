import React from "react";
import Column from "./components/Column";
import TaskCard from "./components/TaskCard";
import { useState } from "react";
import Navbar from "./components/Navbar";
import { useEffect } from "react";
import Popup from "./components/Popup";
import { DndContext } from '@dnd-kit/core';

const App = () => {

  // use state snippet
  const [showModal, setShowModal] = useState(false)
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [errorTitle, setErrorTitle] = useState('')
  const [editId, setEditId] = useState('')
  const columns = [
    { id: "todo", title: "To Do", index: 0 },
    { id: "inprogress", title: "In Progress", index: 1  },
    { id: "done", title: "Done", index: 2  }
  ];
  
  //sample tasks present
  const sampleTask= [
    {
    id: 1,
    title: "Design Kanban UI",
    desc: "Create responsive layout for task board",
    index: 0
    },
    {
    id: 2,
    title: "Build Task Card Component",
    desc: "Reusable card with title and description",
    index: 0
    },
    {
    id: 3,
    title: "Implement Drag and Drop",
    desc: "Use dnd-kit for smooth interactions",
    index: 1
    },
    {
    id: 4,
    title: "Add Local Storage",
    desc: "Persist tasks even after refresh",
    index: 1
    },
    {
    id: 5,
    title: "Polish UI Design",
    desc: "Improve spacing, colors, and shadows",
    index: 2
    },
    {
    id: 6,
    title: "figure out this project",
    desc: "Improve spacing, colors, and shadows",
    index: 0
    }
  ]

  //fetching data from the localstorage
  const [tasks, setTasks] = useState(()=>{
    const saved= localStorage.getItem("tasks")
    return saved ? JSON.parse(saved) : sampleTask
  });

  //setting local storage for each render
  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  // delete task function
  function delTask(id){
    setTasks((prev)=> {
      return prev.filter(task=> task.id!== id)
    }) //take the list of tasks, filter the one with matching id and update the state of the remaining tasks
  }
//prev is the current list
//task is each element of tasks when iteration runs for filtering

  //editing the task
  function editTask(desc, title, id){
    setShowModal(true)
    setTitle(title)
    setDesc(desc)
    setEditId(id)
    
  }


  // moving task operation
  function moveTask(id, direction){
    setTasks(function(prev){
      return prev.map(function(task){
        if(task.id=== id){
          var newIndex= task.index

          if(direction=== "left" && newIndex> 0){
            newIndex= task.index- 1
          }else if(direction=== "right" && newIndex< 2){
            newIndex= task.index+ 1
          }
          return {...task, index: newIndex}
        }
        return task
      })
    })
    
  }

  //adding new task
  function addTask(title, desc, id){
    if(editId){
      setTasks(prev=> {
        return prev.map(function(task){
          if(task.id=== editId){
            return {...task, title: title, desc: desc}
          }
          return task
        })
      })
      setEditId('')
      setShowModal(false)

    }else{
      setShowModal(false)
      setTitle('')
      setDesc('')
      
      var newTask= {
      id: Date.now(),
      title: title,
      desc: desc,
      index: 0
      }
      setTasks((prev)=>{
        return [...prev, newTask]
      })
      
    }

  }

  //drag end function (dont kn0w)
  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;
    const taskId = active.id;
    const newColumnIndex = columns.find(col => col.id === over.id)?.index;
    if (newColumnIndex === undefined) return;

    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, index: newColumnIndex }
          : task
      )
    );
  }

  //drag over (for virtual simulation of drag and drop)
  function handleDragOver(event) {
    const { active, over } = event;
    if (!over) return;
    const taskId = active.id;
    const newColumnIndex = columns.find(col => col.id === over.id)?.index;
    if (newColumnIndex === undefined) return;

    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, index: newColumnIndex }
          : task
      )
    );
  }


  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      {/* Header */}
      <Navbar setShowModal={setShowModal} />

      {/* Columns */}
      <DndContext
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      >
      
      <div className="grid grid-cols-3 gap-6">
        {columns.map(function(col){

        const filteredTask= tasks.filter(function(task){
          return task.index=== col.index
        })
        var count= filteredTask.length
        return(
          <Column key={col.id} title={col.title} count={count} col={col}>
      
            {filteredTask.map(function(task) {
              return (
                <TaskCard
                key={task.id}
                id={task.id}
                title={task.title}
                desc={task.desc}
                delTask={delTask} 
                moveTask={moveTask}
                index={task.index} 
                editTask={editTask}            
                /> 
              )
            })}

          </Column>
        )
        })}
      </div>
      </DndContext>
      

      {/* ShowModal setup */}
      <Popup
      setShowModal={setShowModal}
      showModal={showModal}
      addTask={addTask}
      title={title}
      setTitle={setTitle}
      desc={desc}
      setDesc={setDesc}
      editId={editId}
      setEditId={setEditId}  />
      
    </div>
  );
};

export default App


{/* 
  usestate:
  direct value - runs everytime
  function - runs only once
  so if some heavy calculation or re render, pass it as a function  

  usestate mentality:
  simply if an action changes the ui, use usestate, simple!

  title is a state
  setTitle is a function used in updating states and all
  useState is a hook used to keep the state 

  and most importantly, states are updated asynchronously
*/}