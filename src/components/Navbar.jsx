import React from 'react'

const Navbar = ({setShowModal}) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">TaskFlow</h1>
        <button
          onClick={()=>{
            setShowModal(true)
          }}
          className="bg-gray-800 px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-gray-900 hover:shadow-lg active:scale-95">
          Add new task
        </button>
      </div>
    </div>
  )
}

export default Navbar
