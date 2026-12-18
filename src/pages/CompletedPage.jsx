import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import TaskCard from '../components/TaskCard'

function CompletedPage() {
  const items = useSelector((state) => state.tasks.items)
  const completedTasks = items.filter((task) => task.isCompleted === true)

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Completed Tasks ({completedTasks.length})
        </h1>
      </div>

      {completedTasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm text-slate-500">
            You have not completed any tasks yet.
          </p>
          <Link
            to="/"
            className="mt-3 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            Go back to Dashboard
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {completedTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </section>
  )
}

export default CompletedPage