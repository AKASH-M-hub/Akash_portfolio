import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Trash2, Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  approved: boolean;
  created_at: string;
}

const AdminTestimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('pending');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

  useEffect(() => {
    if (isAuthenticated) {
      setLoading(true);
      fetchTestimonials();
    }
  }, [isAuthenticated, filter]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Admin password entered:', password);
    console.log('Expected password:', ADMIN_PASSWORD);
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPassword('');
      toast.success('Logged in successfully');
      console.log('Login successful');
    } else {
      toast.error('Invalid password');
      console.log('Login failed - wrong password');
    }
  };

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      let query = supabase.from('testimonials').select('*').order('created_at', { ascending: false });

      if (filter === 'pending') {
        query = query.eq('approved', false);
      } else if (filter === 'approved') {
        query = query.eq('approved', true);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }
      console.log('Fetched testimonials:', data);
      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      toast.error('Failed to fetch testimonials');
    } finally {
      setLoading(false);
    }
  };

  const approveTestimonial = async (id: string) => {
    try {
      const { error } = await supabase
        .from('testimonials')
        .update({ approved: true })
        .eq('id', id);

      if (error) throw error;

      toast.success('Testimonial approved');
      fetchTestimonials();
    } catch (error) {
      console.error('Error approving testimonial:', error);
      toast.error('Failed to approve testimonial');
    }
  };

  const rejectTestimonial = async (id: string) => {
    try {
      const { error } = await supabase
        .from('testimonials')
        .update({ approved: false })
        .eq('id', id);

      if (error) throw error;

      toast.success('Testimonial rejected');
      fetchTestimonials();
    } catch (error) {
      console.error('Error rejecting testimonial:', error);
      toast.error('Failed to reject testimonial');
    }
  };

  const deleteTestimonial = async (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      try {
        const { error } = await supabase
          .from('testimonials')
          .delete()
          .eq('id', id);

        if (error) throw error;

        toast.success('Testimonial deleted');
        fetchTestimonials();
      } catch (error) {
        console.error('Error deleting testimonial:', error);
        toast.error('Failed to delete testimonial');
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-8 rounded-3xl w-full max-w-md"
        >
          <h1 className="text-3xl font-bold gradient-text mb-2">Admin Panel</h1>
          <p className="text-muted-foreground mb-6">Testimonials Management</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Button type="submit" className="w-full glass-hover">
              Login
            </Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold gradient-text">Testimonials Admin</h1>
            <p className="text-muted-foreground mt-2">Manage and approve testimonials</p>
          </motion.div>

          <Button
            onClick={() => setIsAuthenticated(false)}
            variant="outline"
            className="glass"
          >
            Logout
          </Button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-4 mb-8">
          {(['all', 'pending', 'approved'] as const).map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilter(f);
                setLoading(true);
              }}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === f
                  ? 'bg-primary text-white'
                  : 'glass hover:bg-slate-700'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center text-muted-foreground py-12">
            Loading testimonials...
          </div>
        ) : testimonials.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-12 rounded-3xl text-center"
          >
            <p className="text-muted-foreground text-lg">
              No {filter !== 'all' ? filter : ''} testimonials yet.
            </p>
          </motion.div>
        ) : (
          <div className="grid gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass p-6 rounded-3xl glass-hover-subtle"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{testimonial.name}</h3>
                      {testimonial.approved && (
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                          Approved
                        </span>
                      )}
                      {!testimonial.approved && (
                        <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                          Pending
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(testimonial.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    {!testimonial.approved && (
                      <Button
                        size="sm"
                        onClick={() => approveTestimonial(testimonial.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check size={16} className="mr-1" />
                        Approve
                      </Button>
                    )}
                    {testimonial.approved && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => rejectTestimonial(testimonial.id)}
                        className="glass"
                      >
                        <X size={16} className="mr-1" />
                        Reject
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteTestimonial(testimonial.id)}
                      className="glass hover:bg-red-500/20 hover:text-red-400 border-red-500/30"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  "{testimonial.content}"
                </p>

                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTestimonials;
