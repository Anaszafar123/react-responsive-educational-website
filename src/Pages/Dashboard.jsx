import { useState } from 'react';
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react';

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Complete React Router setup assignment", completed: true },
    { id: 2, text: "Review Variable Length Subnet Masking (VLSM) tasks", completed: false }
  ]);
  const [newTask, setNewTask] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white">
          <h2 className="text-2xl font-bold">Student Dashboard</h2>
          <p className="text-purple-100 text-sm mt-1">Manage assignments and track your routine milestones using React State.</p>
        </div>

        <div className="p-6">
          {/* Add Task Input Form */}
          <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
            <input 
              type="text" 
              className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none" 
              placeholder="Add a new learning task..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
            <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 flex items-center gap-1 transition-colors font-medium">
              <Plus className="w-5 h-5" /> Add
            </button>
          </form>

          {/* Rendered Tasks List */}
          <div className="space-y-3">
            {tasks.length === 0 ? (
              <p className="text-gray-400 text-center py-6">No tasks available. Add some goals to get started!</p>
            ) : (
              tasks.map(task => (
                <div key={task.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${task.completed ? 'bg-emerald-50 border-emerald-200 text-emerald-800line-through' : 'bg-white border-gray-200 text-gray-700'}`}>
                  <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => handleToggleComplete(task.id)}>
                    {task.completed ? <CheckCircle className="text-emerald-500 w-5 h-5 flex-shrink-0" /> : <Circle className="text-gray-400 w-5 h-5 flex-shrink-0" />}
                    <span className={`text-sm font-medium ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.text}</span>
                  </div>
                  <button onClick={() => handleDeleteTask(task.id)} className="text-gray-400 hover:text-rose-600 p-1 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}