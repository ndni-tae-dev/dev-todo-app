import { useEffect, useMemo, useState } from 'react'
import { Check, Trash2, Moon, Sun, Pencil } from 'lucide-react'

export default function DevTodoApp() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('dev-todo-tasks')
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: 'Build authentication API',
            category: 'Backend',
            file: 'src/api/auth.js',
            priority: 'High',
            deadline: '2026-05-20',
            done: false,
          },
          {
            id: 2,
            title: 'Fix navbar responsive bug',
            category: 'Frontend',
            file: 'components/Navbar.jsx',
            priority: 'Medium',
            deadline: '2026-05-22',
            done: false,
          },
        ]
  })

  const [darkMode, setDarkMode] = useState(true)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Frontend')
  const [file, setFile] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [deadline, setDeadline] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem('dev-todo-tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (!title.trim()) return

    if (editingId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? {
                ...task,
                title,
                category,
                file,
                priority,
                deadline,
              }
            : task
        )
      )
      setEditingId(null)
    } else {
      setTasks((prev) => [
        {
          id: Date.now(),
          title,
          category,
          file,
          priority,
          deadline,
          done: false,
        },
        ...prev,
      ])
    }

    setTitle('')
    setCategory('Frontend')
    setFile('')
    setPriority('Medium')
    setDeadline('')
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const editTask = (task) => {
    setEditingId(task.id)
    setTitle(task.title)
    setCategory(task.category)
    setFile(task.file)
    setPriority(task.priority)
    setDeadline(task.deadline)
  }

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      return (
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.category.toLowerCase().includes(search.toLowerCase()) ||
        task.file.toLowerCase().includes(search.toLowerCase())
      )
    })
  }, [tasks, search])

  const todoTasks = filteredTasks.filter((task) => !task.done)
  const doneTasks = filteredTasks.filter((task) => task.done)

  const isUrgent = (date) => {
    if (!date) return false
    const today = new Date()
    const due = new Date(date)
    const diff = (due - today) / (1000 * 60 * 60 * 24)
    return diff <= 2
  }

  return (
    <div
      className={`min-h-screen transition-all duration-300 p-4 md:p-8 ${
        darkMode
          ? 'bg-zinc-950 text-white'
          : 'bg-zinc-100 text-zinc-900'
      }`}
    >
      <div
        className={`max-w-6xl mx-auto rounded-3xl border shadow-2xl p-6 md:p-8 ${
          darkMode
            ? 'bg-zinc-900 border-zinc-800'
            : 'bg-white border-zinc-200'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold">Dev Todo</h1>
            <p className="mt-2 text-zinc-400">
              Organize frontend, backend, bugs, and project tasks.
            </p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition ${
              darkMode
                ? 'bg-zinc-800 hover:bg-zinc-700'
                : 'bg-zinc-200 hover:bg-zinc-300'
            }`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3 mb-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            className={`rounded-2xl px-4 py-3 outline-none border ${
              darkMode
                ? 'bg-zinc-800 border-zinc-700'
                : 'bg-zinc-100 border-zinc-300'
            }`}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`rounded-2xl px-4 py-3 outline-none border ${
              darkMode
                ? 'bg-zinc-800 border-zinc-700'
                : 'bg-zinc-100 border-zinc-300'
            }`}
          >
            <option>Frontend</option>
            <option>Backend</option>
            <option>Database</option>
            <option>API</option>
            <option>Bug</option>
            <option>Design</option>
          </select>

          <input
            value={file}
            onChange={(e) => setFile(e.target.value)}
            placeholder="File / Page"
            className={`rounded-2xl px-4 py-3 outline-none border ${
              darkMode
                ? 'bg-zinc-800 border-zinc-700'
                : 'bg-zinc-100 border-zinc-300'
            }`}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className={`rounded-2xl px-4 py-3 outline-none border ${
              darkMode
                ? 'bg-zinc-800 border-zinc-700'
                : 'bg-zinc-100 border-zinc-300'
            }`}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className={`rounded-2xl px-4 py-3 outline-none border ${
              darkMode
                ? 'bg-zinc-800 border-zinc-700'
                : 'bg-zinc-100 border-zinc-300'
            }`}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <button
            onClick={addTask}
            className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:opacity-90 transition"
          >
            {editingId ? 'Update Task' : 'Add Task'}
          </button>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks, categories, or files..."
            className={`flex-1 rounded-2xl px-4 py-3 outline-none border ${
              darkMode
                ? 'bg-zinc-800 border-zinc-700'
                : 'bg-zinc-100 border-zinc-300'
            }`}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">TODO</h2>

            <div className="space-y-4">
              {todoTasks.map((task) => (
                <div
                  key={task.id}
                  className={`rounded-3xl p-5 border transition hover:scale-[1.01] ${
                    darkMode
                      ? 'bg-zinc-800 border-zinc-700'
                      : 'bg-zinc-50 border-zinc-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-4 flex-1">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className="mt-1"
                      >
                        <div className="w-6 h-6 rounded-full border-2 border-green-400 flex items-center justify-center">
                          <Check size={14} />
                        </div>
                      </button>

                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{task.title}</h3>

                        <div className="flex flex-wrap gap-2 mt-3 text-sm">
                          <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300">
                            {task.category}
                          </span>

                          <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300">
                            {task.priority}
                          </span>

                          {task.deadline && (
                            <span
                              className={`px-3 py-1 rounded-full ${
                                isUrgent(task.deadline)
                                  ? 'bg-red-500/20 text-red-300'
                                  : 'bg-emerald-500/20 text-emerald-300'
                              }`}
                            >
                              {task.deadline}
                            </span>
                          )}
                        </div>

                        {task.file && (
                          <p className="text-sm text-zinc-400 mt-3">
                            File: {task.file}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => editTask(task)}
                        className="text-yellow-400 hover:opacity-80"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-400 hover:opacity-80"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">DONE</h2>

            <div className="space-y-4">
              {doneTasks.map((task) => (
                <div
                  key={task.id}
                  className={`rounded-3xl p-5 border opacity-70 ${
                    darkMode
                      ? 'bg-zinc-800 border-zinc-700'
                      : 'bg-zinc-50 border-zinc-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg line-through font-semibold">
                        {task.title}
                      </h3>

                      <p className="text-sm text-zinc-400 mt-2">
                        {task.category}
                      </p>
                    </div>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-400 hover:opacity-80"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`mt-8 pt-6 border-t flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm ${
            darkMode ? 'border-zinc-800 text-zinc-400' : 'border-zinc-200 text-zinc-500'
          }`}
        >
          <span>Total Tasks: {tasks.length}</span>
          <span>Completed: {doneTasks.length}</span>
          <span>Built with React + Tailwind + localStorage</span>
        </div>
      </div>
    </div>
  )
}
