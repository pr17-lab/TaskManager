import { useSelector } from 'react-redux'
import { Link, NavLink } from 'react-router'

function Navbar() {
  const items = useSelector((state) => state.tasks.items)
  const completedCount = items.filter((task) => task.isCompleted).length

  return (
    <header className="bg-indigo-700 shadow-sm">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="text-lg font-bold text-white hover:text-indigo-100">
          Task Manager
        </Link>

        <div className="flex items-center gap-2">
          <NavLink
            to="/"
            end
            className="nav-link rounded-md px-3 py-2 text-sm font-medium text-indigo-100 transition-colors hover:bg-indigo-600 hover:text-white"
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/completed"
            className="nav-link rounded-md px-3 py-2 text-sm font-medium text-indigo-100 transition-colors hover:bg-indigo-600 hover:text-white"
          >
            Completed ({completedCount})
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar