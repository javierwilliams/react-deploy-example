import TaskCard from "./TaskCard";
import { useContext } from "react";
import {TaskContext} from '../context/taskContext.jsx'

export default function TaskList({}) {
   
  const {tasks} = useContext(TaskContext); 

  if (tasks.length === 0) {
    return <h1 className="text-center text-4xl font-bold">No hay tareas aun</h1>;
  }

  return (
    <div className="grid grid-cols-4 gap-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
