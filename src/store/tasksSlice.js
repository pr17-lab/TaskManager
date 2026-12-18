import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  searchQuery: '',
  selectedPriority: 'All',
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description,
        priority: action.payload.priority,
        isCompleted: false,
      }
      state.items.push(newTask)
    },
    deleteTask: (state, action) => {
      state.items = state.items.filter((task) => task.id !== action.payload)
    },
    toggleComplete: (state, action) => {
      const task = state.items.find((item) => item.id === action.payload)
      if (task) {
        task.isCompleted = !task.isCompleted
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setSelectedPriority: (state, action) => {
      state.selectedPriority = action.payload
    },
  },
})

export const {addTask,deleteTask,toggleComplete,setSearchQuery,setSelectedPriority,} = tasksSlice.actions

export default tasksSlice.reducer