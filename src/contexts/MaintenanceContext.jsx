import PropTypes from 'prop-types'
import { createContext, useContext, useState, useEffect } from 'react'
import { maintenanceApi } from '../api/maintenanceApi'
import { useAuth } from './AuthContext'
import { toast } from 'react-toastify'

const MaintenanceContext = createContext(null)

export function MaintenanceProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [departments, setDepartments] = useState([])
  const [staff, setStaff] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  // Load initial data
  useEffect(() => {
    if (isAuthenticated) {
      loadMaintenanceData()
    }
  }, [isAuthenticated])

  const loadMaintenanceData = async () => {
    try {
      setLoading(true)
      const [deptData, staffData, taskData] = await Promise.all([
        maintenanceApi.getDepartments(),
        maintenanceApi.getStaffMembers(),
        maintenanceApi.getMaintenanceTasks()
      ])
      
      setDepartments(deptData)
      setStaff(staffData)
      setTasks(taskData)
    } catch (error) {
      toast.error('Failed to load maintenance data')
      console.error('Error loading maintenance data:', error)
    } finally {
      setLoading(false)
    }
  }

  const createTask = async (taskData) => {
    try {
      const newTask = await maintenanceApi.createMaintenanceTask(taskData)
      setTasks(prev => [newTask, ...prev])
      toast.success('Task created successfully')
      return newTask
    } catch (error) {
      toast.error('Failed to create task')
      throw error
    }
  }

  const updateTask = async (id, updates) => {
    try {
      const updatedTask = await maintenanceApi.updateMaintenanceTask(id, updates)
      setTasks(prev => prev.map(task => 
        task.id === id ? updatedTask : task
      ))
      toast.success('Task updated successfully')
      return updatedTask
    } catch (error) {
      toast.error('Failed to update task')
      throw error
    }
  }

  const value = {
    departments,
    staff,
    tasks,
    loading,
    createTask,
    updateTask,
    refreshData: loadMaintenanceData
  }

  return (
    <MaintenanceContext.Provider value={value}>
      {children}
    </MaintenanceContext.Provider>
  )
}

MaintenanceProvider.propTypes = {
  children: PropTypes.node.isRequired
}

export function useMaintenance() {
  return useContext(MaintenanceContext)
}