import { supabase, handleSupabaseError } from './supabaseClient'

export const api = {
  // Get all complaints
  getComplaints: async () => {
    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .order('submitted_at', { ascending: false })
    
    if (error) handleSupabaseError(error)
    return data
  },
  
  // Get complaint by ID
  getComplaintById: async (id) => {
    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },
  
  // Submit a new complaint
  submitComplaint: async (complaintData) => {
    const { data, error } = await supabase
      .from('complaints')
      .insert([{
        title: complaintData.title,
        description: complaintData.description,
        category: complaintData.category,
        location: complaintData.location,
        images: complaintData.images || [],
        submitted_by: complaintData.submittedBy,
        status: 'pending',
        submitted_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        ai_analysis: complaintData.aiAnalysis || null,
        risk_level: complaintData.riskLevel || 'low',
        intensity_level: complaintData.intensityLevel || 'low',
        estimated_response_time: complaintData.estimatedResponseTime || '24+ hours'
      }])
      .select()
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },
  
  // Update complaint status
  updateComplaintStatus: async (id, status) => {
    const { data, error } = await supabase
      .from('complaints')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },
  
  // Get complaint categories
  getCategories: async () => {
    return [
      'Roads',
      'Water',
      'Electricity',
      'Sanitation',
      'Public Health',
      'Street Lighting',
      'Parks & Recreation',
      'Public Transport',
      'Other'
    ]
  },
  
  // Track a complaint by ID and email
  trackComplaint: async (id, email) => {
    const { data, error } = await supabase
      .from('complaints')
      .select(`
        *,
        maintenance_tasks (
          status,
          priority,
          notes,
          started_at,
          completed_at,
          staff (
            name,
            department:departments(name)
          )
        )
      `)
      .eq('id', id)
      .eq('submitted_by->email', email)
      .single()
    
    if (error) handleSupabaseError(error)
    return data
  },

  // Upload complaint images
  uploadImage: async (file) => {
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('complaints')
        .upload(filePath, file)

      if (uploadError) handleSupabaseError(uploadError)

      const { data: { publicUrl }, error: urlError } = await supabase.storage
        .from('complaints')
        .getPublicUrl(filePath)

      if (urlError) handleSupabaseError(urlError)
      return publicUrl
    } catch (error) {
      handleSupabaseError(error)
      return null
    }
  }
}