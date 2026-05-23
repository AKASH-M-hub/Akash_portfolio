import { supabase } from '@/integrations/supabase/client';

export const submitTestimonial = async (testimonialData: {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}) => {
  try {
    console.log('Attempting to submit testimonial:', testimonialData);
    
    // Try the direct insert method first
    const { data, error } = await supabase
      .from('testimonials')
      .insert([{
        ...testimonialData,
        approved: false
      }])
      .select();

    if (error) {
      console.error('Insert error:', error);
      
      // If it's an RLS error, log it
      if (error.message?.includes('row level security') || error.code === 'PGRST110') {
        console.log('RLS error detected. Please ensure RLS policies allow public inserts or create an add_testimonial function.');
      }
      
      throw error;
    }

    console.log('Insert successful:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Full error object:', error);
    throw error;
  }
};
