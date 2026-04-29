import { Link, useNavigate } from 'react-router';
import { Leaf, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Navigation() {
  const navigate = useNavigate();
  const { user, setShowAuthModal } = useAuth();

  const handleProfileClick = () => {
    if (!user) {
      setShowAuthModal(true);
    } else {
      navigate('/profile');
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-green-500 p-2 rounded-lg group-hover:bg-green-600 transition-colors">
              <Leaf className="size-6 text-white" />
            </div>
            <span className="text-2xl font-semibold text-gray-800">
              Swachh<span className="text-green-600">Setu</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => navigate('/get-involved')}
              className="text-gray-700 hover:text-green-600 font-medium transition-colors"
              aria-label="Get Started"
            >
            </button>
            <button
              onClick={() => navigate('/educational-content')}
              className="text-gray-700 hover:text-green-600 font-medium transition-colors"
            >
              Knowledge Hub
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="text-gray-700 hover:text-green-600 font-medium transition-colors"
            >
              Contact
            </button>
            <button
              onClick={() => navigate('/get-involved')}
              className="text-gray-700 hover:text-green-600 font-medium transition-colors"
            >
              Get Involved
            </button>

            {/* User Profile Icon */}
            <div
              onClick={handleProfileClick}
              className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors cursor-pointer"
            >
              <User className="size-5 text-green-700" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}