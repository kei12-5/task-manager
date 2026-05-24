import { useState,useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })
 
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState('中')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])



  const addTask = () => {
    if (input.trim() === '') return
    setTasks([...tasks, { id: Date.now(), text: input, done: false, priority }])
    setInput('')
    setPriority('中')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask()
  }

  const priorityColor = (priority) => {
    if (priority === '高') return 'bg-red-100 text-red-600'
    if (priority === '中') return 'bg-yellow-100 text-yellow-600'
    return 'bg-green-100 text-green-600'
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">

        {/* タイトル */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          タスク管理アプリ
        </h1>

        {/* 入力エリア */}
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="タスクを入力..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            追加
          </button>
        </div>

        {/* 優先度選択 */}
        <div className="flex gap-2 mb-6">
          {['高', '中', '低'].map((p) => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              className={`flex-1 py-1 rounded-lg text-sm font-medium transition-colors ${
                priority === p
                  ? priorityColor(p) + ' ring-2 ring-offset-1 ring-gray-300'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* タスク一覧 */}
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
            >
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                className="w-4 h-4 accent-blue-500"
              />
              <span className={`flex-1 text-sm ${task.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                {task.text}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColor(task.priority)}`}>
                {task.priority}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-gray-300 hover:text-red-400 text-lg transition-colors"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {/* タスクが0件の時 */}
        {tasks.length === 0 && (
          <p className="text-center text-gray-400 text-sm mt-4">
            タスクがありません
          </p>
        )}

      </div>
    </div>
  )
}

export default App