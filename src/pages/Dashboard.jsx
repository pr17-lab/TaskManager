import { useDispatch, useSelector } from 'react-redux'
import { setSearchQuery, setSelectedPriority } from '../store/tasksSlice'
import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'

function DashboardPage() {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.tasks.items)
  const searchQuery = useSelector((state) => state.tasks.searchQuery)
  const selectedPriority = useSelector((state) => state.tasks.selectedPriority)

  const totalCount = items.length
  const completedCount = items.filter((task) => task.isCompleted).length
  const activeTasks = items.filter((task) => task.isCompleted === false)
  const activeCount = activeTasks.length

  const highCount = items.filter((task) => task.priority === 'High').length
  const mediumCount = items.filter((task) => task.priority === 'Medium').length
  const lowCount = items.filter((task) => task.priority === 'Low').length

  let completionPercent = 0
  let highPercent = 0
  let mediumPercent = 0
  let lowPercent = 0

  if (totalCount > 0) {
    completionPercent = Math.round((completedCount / totalCount) * 100)
    highPercent = Math.round((highCount / totalCount) * 100)
    mediumPercent = Math.round((mediumCount / totalCount) * 100)
    lowPercent = Math.round((lowCount / totalCount) * 100)
  }

  const filteredTasks = activeTasks.filter((task) => {
    const query = searchQuery.trim().toLowerCase()
    const matchesTitle = task.title.toLowerCase().includes(query)
    const matchesDescription = task.description.toLowerCase().includes(query)
    const matchesSearch = matchesTitle || matchesDescription

    const matchesPriority =
      selectedPriority === 'All' || task.priority === selectedPriority

    return matchesSearch && matchesPriority
  })

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-sm font-medium text-slate-500">Total Tasks</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalCount}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-sm font-medium text-slate-500">Active Tasks</p>
          <p className="mt-2 text-3xl font-bold text-indigo-700">{activeCount}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-sm font-medium text-slate-500">Completed Tasks</p>
          <p className="mt-2 text-3xl font-bold text-emerald-700">
            {completedCount}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900">
              Completion Progress
            </h2>
            <span className="text-sm font-semibold text-indigo-700">
              {completionPercent}%
            </span>
          </div>

          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${completionPercent}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-slate-500">
            {completedCount} of {totalCount} tasks completed
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-semibold text-slate-900">
            Tasks by Priority (All Tasks)
          </h2>

          <div className="mt-4 space-y-3">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-red-700">High</span>
                <span className="text-slate-600">{highCount}</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-red-500 transition-all"
                  style={{ width: `${highPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-amber-800">Medium</span>
                <span className="text-slate-600">{mediumCount}</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all"
                  style={{ width: `${mediumPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-emerald-700">Low</span>
                <span className="text-slate-600">{lowCount}</span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${lowPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <TaskForm />

      <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label
            htmlFor="search-tasks" className="mb-1 block text-sm font-medium text-slate-700">
            Search
          </label>
          <input
            id="search-tasks"
            type="text"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search active tasks..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div>
          <label
            htmlFor="filter-priority"  className="mb-1 block text-sm font-medium text-slate-700" >
            Filter by Priority
          </label>
          <select
            id="filter-priority"
            value={selectedPriority}
            onChange={(e) => dispatch(setSelectedPriority(e.target.value))}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="All">All</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">Active Tasks</h2>
        <p className="text-sm font-medium text-slate-600">
          Showing {filteredTasks.length} of {activeTasks.length} active tasks
        </p>

        {activeTasks.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No active tasks right now. Add a new task using the form above.
          </div>
        )}

        {activeTasks.length > 0 && filteredTasks.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No active tasks match your search or priority filter.
          </div>
        )}

        {filteredTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </section>
  )
}

export default DashboardPage