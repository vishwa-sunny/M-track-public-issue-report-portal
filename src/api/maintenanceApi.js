import { supabase, handleSupabaseError } from './supabaseClient'

export const maintenanceApi = {
  // Department operations
  getDepartments: async () => {
    const { data, error } = await supabase
      .from('departments')
      .select('*')
      .order('name')
    
    if (error) handleSupabaseError(error)
    return data
  },

  createDepartment: async (departmentData) => {
    const { data, error } = await supabase
      .from('departments')
      .insert([departmentData])
      .select()
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  // Staff operations
  getStaffMembers: async () => {
    const { data, error } = await supabase
      .from('staff')
      .select(`
        *,
        departments (
          name
        )
      `)
      .order('name')
    
    if (error) handleSupabaseError(error)
    return data
  },

  getStaffMember: async (id) => {
    const { data, error } = await supabase
      .from('staff')
      .select(`
        *,
        departments (
          name
        )
      `)
      .eq('id', id)
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  createStaffMember: async (staffData) => {
    const { data, error } = await supabase
      .from('staff')
      .insert([staffData])
      .select()
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  updateStaffMember: async (id, updates) => {
    const { data, error } = await supabase
      .from('staff')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  // Maintenance task operations
  createMaintenanceTask: async (taskData) => {
    const { data, error } = await supabase
      .from('maintenance_tasks')
      .insert([{
        ...taskData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  updateMaintenanceTask: async (id, updates) => {
    const { data, error } = await supabase
      .from('maintenance_tasks')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  getMaintenanceTasks: async (filters = {}) => {
    let query = supabase
      .from('maintenance_tasks')
      .select(`
        *,
        complaints (
          title,
          category,
          location,
          description,
          images,
          submitted_by
        ),
        staff (
          name,
          email,
          departments (
            name
          )
        )
      `)
    
    // Apply filters
    if (filters.status) {
      query = query.eq('status', filters.status)
    }
    if (filters.priority) {
      query = query.eq('priority', filters.priority)
    }
    if (filters.assignedTo) {
      query = query.eq('assigned_to', filters.assignedTo)
    }
    if (filters.departmentId) {
      query = query.eq('staff.department_id', filters.departmentId)
    }
    
    const { data, error } = await query.order('created_at', { ascending: false })
    
    if (error) handleSupabaseError(error)
    return data
  },

  getMaintenanceTask: async (id) => {
    const { data, error } = await supabase
      .from('maintenance_tasks')
      .select(`
        *,
        complaints (
          title,
          category,
          location,
          description,
          images,
          submitted_by
        ),
        staff (
          name,
          email,
          departments (
            name
          )
        )
      `)
      .eq('id', id)
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  // Task notes operations
  addTaskNote: async (taskId, note) => {
    const { data, error } = await supabase
      .from('maintenance_task_notes')
      .insert([{
        task_id: taskId,
        note,
        created_at: new Date().toISOString()
      }])
      .select()
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  getTaskNotes: async (taskId) => {
    const { data, error } = await supabase
      .from('maintenance_task_notes')
      .select('*')
      .eq('task_id', taskId)
      .order('created_at', { ascending: false })
    
    if (error) handleSupabaseError(error)
    return data
  }
}