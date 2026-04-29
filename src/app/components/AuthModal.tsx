import { useState } from 'react';
import { X, UserPlus, LogIn, Building2, User, Users } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

type UserRole = 'individual' | 'ngo' | 'organization';

export function AuthModal() {
  const { login, showAuthModal, setShowAuthModal } = useAuth();
  const [view, setView] = useState<'options' | 'login' | 'register'>('options');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [error, setError] = useState('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [formData, setFormData] = useState({
    role: "individual",
    full_name: "",
    organization_name: "",
    contact_person_name: "",
    email: "",
    password: "",
    confirm_password: "",
    phone_number: "",
    unique_id: "",
    website: "",
    description: ""
  });

  if (!showAuthModal) return null;

  const onClose = () => {
    setShowAuthModal(false);
    setView('options');
    clearForm();
  };

  const clearForm = () => {
    setError('');
    setFormErrors({});
    setEmail('');
    setPassword('');
    setFormData({
      role: "individual",
      full_name: "",
      organization_name: "",
      contact_person_name: "",
      email: "",
      password: "",
      confirm_password: "",
      phone_number: "",
      unique_id: "",
      website: "",
      description: ""
    });
    setSelectedRole(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const errors: { [key: string]: string } = {};
    if (!email) errors.email = 'Email is required';
    if (!password) errors.password = 'Password is required';
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      login(data.token, data);
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const errors: { [key: string]: string } = {};
    if (!formData.full_name && selectedRole === 'individual') errors.full_name = 'Full name is required';
    if (!formData.organization_name && selectedRole !== 'individual') errors.organization_name = 'Organization name is required';
    if (!formData.contact_person_name && selectedRole !== 'individual') errors.contact_person_name = 'Contact person is required';
    if (!formData.unique_id && selectedRole !== 'individual') errors.unique_id = 'NGO ID/Registration Number is required';
    if (!formData.website && selectedRole !== 'individual') errors.website = 'Website is required';
    if (!formData.description && selectedRole !== 'individual') errors.description = 'Description is required';
    if (!formData.phone_number) errors.phone_number = 'Phone number is required';
    if (!email) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errors.email = 'Email format is invalid';
    if (!password) errors.password = 'Password is required';
    else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
    if (password !== formData.confirm_password) errors.confirm_password = 'Passwords do not match';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      const payload = { ...formData, email, password, role: selectedRole };
      const { data } = await axios.post('http://localhost:5000/api/auth/register', payload);
      login(data.token, data);
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: '' });
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (formErrors.password) setFormErrors({ ...formErrors, password: '' });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center font-sans">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10 bg-white rounded-full p-1">
          <X className="size-6" />
        </button>

        <div className="p-8">
          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

          {/* OPTIONS */}
          {view === 'options' && (
            <>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">Welcome to SwachhSetu 🌿</h2>
                <p className="text-gray-600">Join us in making a difference</p>
              </div>

              <div className="space-y-4">
                <button onClick={() => setView('register')} className="w-full bg-green-500 hover:bg-green-600 transition-colors text-white py-4 rounded-xl flex items-center justify-center gap-2">
                  <UserPlus className="size-5" /> Register
                </button>
                <button onClick={() => setView('login')} className="w-full border-2 border-green-500 hover:bg-green-50 transition-colors text-green-600 py-4 rounded-xl flex items-center justify-center gap-2">
                  <LogIn className="size-5" /> Login
                </button>
              </div>
            </>
          )}

          {/* LOGIN */}
          {view === 'login' && (
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">Welcome Back</h2>
                <p className="text-gray-600">Login to your account</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input type="email" value={email} onChange={handleEmailChange} placeholder="Email" className={`w-full p-3 border rounded ${formErrors.email ? 'border-red-500' : 'border-gray-300'}`} />
                  {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                </div>
                <div>
                  <input type="password" value={password} onChange={handlePasswordChange} placeholder="Password" className={`w-full p-3 border rounded ${formErrors.password ? 'border-red-500' : 'border-gray-300'}`} />
                  {formErrors.password && <p className="text-red-500 text-xs mt-1">{formErrors.password}</p>}
                </div>
                <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white p-3 rounded transition-colors font-medium">Login</button>
                
                <div className="text-center mt-4">
                  <p className="text-sm text-gray-600">
                    Don't have an account?{' '}
                    <button type="button" onClick={() => { clearForm(); setView('register'); }} className="text-green-600 hover:underline font-medium">
                      Register here
                    </button>
                  </p>
                </div>
              </form>
            </>
          )}

          {/* REGISTER */}
          {view === 'register' && (
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">Create Account</h2>
                <p className="text-gray-600">Select your role to get started</p>
              </div>
              <form onSubmit={handleRegister} className="space-y-4">

                {/* ROLE */}
                <div className="grid grid-cols-3 gap-3">
                  {['individual', 'ngo', 'organization'].map((r) => (
                    <button key={r} type="button" onClick={() => { setSelectedRole(r as UserRole); setFormErrors({}); }}
                      className={`p-3 border rounded capitalize transition-colors ${selectedRole === r ? 'bg-green-100 border-green-500 text-green-700 font-medium' : 'border-gray-300 hover:border-green-300 text-gray-600'}`}>
                      {r}
                    </button>
                  ))}
                </div>

                {/* FORM */}
                {selectedRole && (
                  <>
                    {/* NAME */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {selectedRole === 'individual' ? 'Full Name *' : 'Organization Name *'}
                      </label>
                      <input
                        type="text"
                        name={selectedRole === 'individual' ? 'full_name' : 'organization_name'}
                        value={selectedRole === 'individual' ? formData.full_name : formData.organization_name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none ${formErrors.full_name || formErrors.organization_name ? 'border-red-500' : 'border-gray-300'}`}
                      />
                      {formErrors.full_name && <p className="text-red-500 text-xs mt-1">{formErrors.full_name}</p>}
                      {formErrors.organization_name && <p className="text-red-500 text-xs mt-1">{formErrors.organization_name}</p>}
                    </div>

                    {/* NGO ONLY */}
                    {(selectedRole === 'ngo' || selectedRole === 'organization') && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Contact Person Name *
                          </label>
                          <input
                            type="text"
                            name="contact_person_name"
                            value={formData.contact_person_name}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border rounded-lg outline-none ${formErrors.contact_person_name ? 'border-red-500' : 'border-gray-300'}`}
                          />
                          {formErrors.contact_person_name && <p className="text-red-500 text-xs mt-1">{formErrors.contact_person_name}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            NGO ID *
                          </label>
                          <input
                            type="text"
                            name="unique_id"
                            value={formData.unique_id}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border rounded-lg outline-none ${formErrors.unique_id ? 'border-red-500' : 'border-gray-300'}`}
                          />
                          {formErrors.unique_id && <p className="text-red-500 text-xs mt-1">{formErrors.unique_id}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Website *
                          </label>
                          <input
                            type="text"
                            name="website"
                            value={formData.website}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border rounded-lg outline-none ${formErrors.website ? 'border-red-500' : 'border-gray-300'}`}
                          />
                          {formErrors.website && <p className="text-red-500 text-xs mt-1">{formErrors.website}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description *
                          </label>
                          <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className={`w-full px-4 py-3 border rounded-lg outline-none ${formErrors.description ? 'border-red-500' : 'border-gray-300'}`}
                          />
                          {formErrors.description && <p className="text-red-500 text-xs mt-1">{formErrors.description}</p>}
                        </div>
                      </div>
                    )}

                    {/* COMMON */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone_number"
                          value={formData.phone_number}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border rounded-lg outline-none ${formErrors.phone_number ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {formErrors.phone_number && <p className="text-red-500 text-xs mt-1">{formErrors.phone_number}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={handleEmailChange}
                          className={`w-full px-4 py-3 border rounded-lg outline-none ${formErrors.email ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Password *
                        </label>
                        <input
                          type="password"
                          value={password}
                          onChange={handlePasswordChange}
                          className={`w-full px-4 py-3 border rounded-lg outline-none ${formErrors.password ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {formErrors.password && <p className="text-red-500 text-xs mt-1">{formErrors.password}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Confirm Password *
                        </label>
                        <input
                          type="password"
                          name="confirm_password"
                          value={formData.confirm_password}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border rounded-lg outline-none ${formErrors.confirm_password ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {formErrors.confirm_password && <p className="text-red-500 text-xs mt-1">{formErrors.confirm_password}</p>}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-green-500 hover:bg-green-600 transition-colors text-white font-medium py-3 rounded-lg mt-4"
                    >
                      Register
                    </button>
                    
                    <div className="text-center mt-2">
                      <p className="text-sm text-gray-600">
                        Already have an account?{' '}
                        <button type="button" onClick={() => { clearForm(); setView('login'); }} className="text-green-600 hover:underline font-medium">
                          Login here
                        </button>
                      </p>
                    </div>
                  </>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}