import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface TestimonialFormProps {
  onSubmitSuccess?: () => void;
}

const TestimonialForm = ({ onSubmitSuccess }: TestimonialFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    content: '',
    rating: 5
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.role || !formData.company || !formData.content) {
      toast.error('Please fill in all fields');
      return;
    }

    setSubmitting(true);

    try {
      console.log('Submitting testimonial:', formData);
      const { data, error } = await supabase
        .from('testimonials')
        .insert([{
          name: formData.name,
          role: formData.role,
          company: formData.company,
          content: formData.content,
          rating: formData.rating,
          approved: false
        }])
        .select();

      console.log('Insert response - Data:', data, 'Error:', error);

      if (error) {
        console.error('Supabase insert error:', error);
        throw error;
      }

      toast.success('Thank you! Your testimonial has been submitted for review.');
      setFormData({
        name: '',
        role: '',
        company: '',
        content: '',
        rating: 5
      });
      
      // Trigger callback to refresh parent component
      onSubmitSuccess?.();
    } catch (error) {
      console.error('Error submitting testimonial:', error);
      toast.error('Failed to submit testimonial. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass p-8 rounded-3xl glass-hover-subtle"
    >
      <h3 className="text-2xl font-bold mb-6 gradient-text">Share Your Feedback</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="glass-hover-subtle"
          />
          <Input
            placeholder="Your Role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="glass-hover-subtle"
          />
        </div>
        
        <Input
          placeholder="Company/Organization"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          className="glass-hover-subtle"
        />
        
        <Textarea
          placeholder="Your testimonial..."
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          className="min-h-[120px] glass-hover-subtle"
        />
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Rating:</span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setFormData({ ...formData, rating: star })}
              className="transition-transform hover:scale-125"
            >
              <Star
                className={`w-6 h-6 ${
                  star <= formData.rating
                    ? 'fill-primary text-primary'
                    : 'text-muted'
                }`}
              />
            </button>
          ))}
        </div>
        
        <Button
          type="submit"
          disabled={submitting}
          className="w-full glass-hover"
        >
          <Send className="w-4 h-4 mr-2" />
          {submitting ? 'Submitting...' : 'Submit Testimonial'}
        </Button>
      </form>
    </motion.div>
  );
};

export default TestimonialForm;
