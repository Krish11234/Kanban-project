import React from "react";
import { useDraggable } from "@dnd-kit/core";

const TaskCard = ({id, title, desc, delTask, moveTask, index, editTask}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    zIndex: transform ? 1000 : "auto",
    opacity: transform ? 0.8 : 1,
  };

  return (
    <div
      className="bg-zinc-800 p-4 rounded-xl shadow-md transition-transform duration-200 hover:shadow-xl"
      ref={setNodeRef}
      style={style}
      {...attributes}
    >
      
      {/* Drag Handle */}
      <div
        {...listeners}
        className="cursor-grab text-gray-400 text-sm mb-2"
      >
        ⋮⋮
      </div>

      {/* Title */}
      <h3 className="font-semibold text-lg">{title}</h3>

      {/* Description */}
      <p className="text-gray-400 text-sm mt-1">
        {desc}
      </p>

      {/* Actions */}
      <div className="flex justify-between mt-4">
        <button
          onClick={()=>{
            delTask(id)
          }}
          className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600"
        >
          Delete
        </button>

        <button
          onClick={()=>{
            editTask(title, desc, id)
          }}
          className="bg-zinc-500 text-white px-3 py-1 rounded-md text-sm hover:bg-zinc-600"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default TaskCard;