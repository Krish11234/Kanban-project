import React from 'react'
import { useState } from 'react'

const Popup = ({setShowModal, showModal, addTask, title, setTitle, desc, setDesc, index, setEditId, editId}) => {
    const [errorTitle, setErrorTitle] = useState('')
    // const [desc, setDesc] = useState('')
    // const [title, setTitle] = useState('')
  return (
    <div>
      {showModal && (
        <div
          className="fixed inset-0 backdrop-blur-md bg-black/40 flex items-center justify-center z-50"
          onClick={() => {
            setShowModal(false)
            setErrorTitle('')
            setTitle('')
            setDesc('')
            setEditId('')
          }}
        >
          <div
          className="bg-zinc-900/90 backdrop-blur-lg border border-zinc-700 p-6 rounded-2xl w-[420px] shadow-2xl transition-all duration-300 scale-100"
          onClick={(e) => e.stopPropagation()}
          >
            
            <h2 className='text-xl font-semibold mb-5 tracking-wide'>
              {editId ? "Edit task" : "Add new task"}
            </h2>

            <input
              type="text"
              placeholder="Task title..."
              className={`w-full mb-3 p-3 rounded-lg bg-zinc-800 outline-none border ${
              errorTitle ? "border-red-500" : "border-zinc-700"}`}
              value={title}
              onChange={(e)=>{
                const value= e.target.value
                setTitle(value)
                if(value.trim()!== ''){
                  setErrorTitle('')
                }  
              }}
            />
            {errorTitle && (
              <p className="text-red-500 text-sm mb-3">
                {errorTitle}
              </p>
            )}

            <textarea
              placeholder="Description..."
              className='w-full mb-3 p-3 rounded-lg bg-zinc-800 outline-none border border-zinc-700'
              rows={3}
              value={desc}
              onChange={(e)=>{
                setDesc(e.target.value)
              }}
            />

            <div className="flex gap-3">
              <button
                className="flex-1 bg-blue-500 py-2 rounded-lg hover:bg-blue-600 transition"
                onClick={()=>{
                  if(title.trim()===''){
                    setErrorTitle("Required input field")
                    return;
                  }else{
                    setErrorTitle('')
                  }
                  addTask(title, desc, index)
                  setTitle('')
                  setDesc('')
                }}
              >
                {editId ? "Edit task" : "Add new task"}
              </button>

              <button
                onClick={() => {
                  setShowModal(false)
                  setErrorTitle('')
                  setDesc('')
                  setTitle('')
                  setEditId('')
                }}
                className="flex-1 bg-zinc-700 py-2 rounded-lg hover:bg-zinc-600 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Popup
