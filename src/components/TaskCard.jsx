import { useDispatch } from 'react-redux'
import { deleteTask, toggleComplete } from '../store/tasksSlice'

function TaskCard({ task }) {
  const dispatch = useDispatch()

  function handleToggle() {
    dispatch(toggleComplete(task.id))
  }

  function handleDelete() {
    dispatch(deleteTask(task.id))
  }

  return (
    <article className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {task.isCompleted ? (
            <h3 className="text-base font-semibold text-slate-400 line-through">
              {task.title}
            </h3>
          ) : (
            <h3 className="text-base font-semibold text-slate-900">
              {task.title}
            </h3>
          )}

          {task.priority === 'High' && (
            <span className="shrink-0 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
              High
            </span>
          )}
          {task.priority === 'Medium' && (
            <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
              Medium
            </span>
          )}
          {task.priority === 'Low' && (
            <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              Low
            </span>
          )}
        </div>

        {task.description && (
          task.isCompleted ? (
            <p className="mt-1 text-sm text-slate-400 line-through">
              {task.description}
            </p>
          ) : (
            <p className="mt-1 text-sm text-slate-600">
              {task.description}
            </p>
          )
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {task.isCompleted ? (
          <button
            type="button"
            onClick={handleToggle}
            className="cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            Undo
          </button>
        ) : (
          <button
            type="button"
            onClick={handleToggle}
            className="cursor-pointer rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
          >
            Complete
          </button>
        )}

        <button
          type="button"
          onClick={handleDelete}
          className="cursor-pointer rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </article>
  )
}

export default TaskCard