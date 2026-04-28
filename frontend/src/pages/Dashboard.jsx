import { useEffect, useState } from 'react'
import TaskItem from '../components/TaskItem'
import { createTask, deleteTask, getTasks, updateTask } from '../services/api'

const filters = ['all', 'pending', 'completed']

function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [filter, setFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [taskError, setTaskError] = useState('')
  const [formError, setFormError] = useState('')

  const loadTasks = async () => {
    setTaskError('')

    try {
      const data = await getTasks()
      setTasks(Array.isArray(data) ? data : data.tasks || [])
    } catch (error) {
      setTaskError(error.response?.data?.message || 'Unable to load tasks right now.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const filteredTasks = (() => {
    if (filter === 'all') {
      return tasks
    }

    return tasks.filter((task) => task.status === filter)
  })()

  const handleAddTask = async (event) => {
    event.preventDefault()
    setFormError('')

    if (!title.trim()) {
      setFormError('Task title is required.')
      return
    }

    setIsSaving(true)

    try {
      await createTask(title.trim(), description.trim())
      setTitle('')
      setDescription('')
      await loadTasks()
    } catch (error) {
      setFormError(error.response?.data?.message || 'Unable to create task.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleToggleTask = async (task) => {
    try {
      await updateTask(task.id, {
        status: task.status === 'pending' ? 'completed' : 'pending',
      })
      await loadTasks()
    } catch (error) {
      setTaskError(error.response?.data?.message || 'Unable to update task.')
    }
  }

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id)
      await loadTasks()
    } catch (error) {
      setTaskError(error.response?.data?.message || 'Unable to delete task.')
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <section className="rounded-2xl bg-white p-6 shadow-md">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Workspace
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">Your task dashboard</h1>
            <p className="mt-2 text-sm text-slate-500">
              Create, update, and track everything that matters today.
            </p>
          </div>
          <div className="inline-flex w-fit items-center rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
            {tasks.length} tasks
          </div>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleAddTask}>
          <div className="grid gap-4 md:grid-cols-[2fr,1fr]">
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Task title"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            />
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-indigo-300"
            >
              {isSaving ? 'Adding task...' : 'Add Task'}
            </button>
          </div>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Optional description"
            rows="3"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />

          {formError ? <p className="text-sm text-red-600">{formError}</p> : null}
        </form>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-md">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Tasks</h2>
            <p className="text-sm text-slate-500">Filter and manage your current workload.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filterValue) => {
              const isActive = filterValue === filter

              return (
                <button
                  key={filterValue}
                  type="button"
                  onClick={() => setFilter(filterValue)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {filterValue}
                </button>
              )
            })}
          </div>
        </div>

        {taskError ? (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {taskError}
          </div>
        ) : null}

        {isLoading ? (
          <div className="flex min-h-[220px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-center">
            <p className="text-lg font-semibold text-slate-700">
              No tasks yet. Add your first task above!
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Your pending and completed tasks will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Dashboard
