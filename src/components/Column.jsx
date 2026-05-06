import React from "react";
import { useDroppable } from "@dnd-kit/core";


const Column = (props) => {
  const { setNodeRef } = useDroppable({
    id: props.col.id   // VERY IMPORTANT: must match column id
  });

  return (
    <div
    className="bg-zinc-900/60 backdrop-blur-md p-4 rounded-2xl shadow-lg transition-all duration-200 hover:bg-zinc-900/80 hover:scale-[1.02]"
    ref={setNodeRef}>
      
      {/* Column Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">{props.title}</h2>
        <span className="text-sm text-gray-400">{props.count}</span>
      </div>

      {/* Tasks */}
      <div className="space-y-4">
        {props.children}
      </div>
    </div>
  );
};

export default Column;
