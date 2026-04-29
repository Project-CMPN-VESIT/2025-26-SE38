import { useState } from 'react';
import { User, Calendar, Users, LogOut, X } from 'lucide-react';

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileDropdown({ isOpen, onClose }: ProfileDropdownProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'organized' | 'participation'>('profile');

  // Mock user data
  const userData = {
    name: 'Ocean Warriors NGO',
    role: 'NGO',
    ngoId: 'OW123',
    email: 'contact@oceanwarriors.org',
    phone: '+91 98765 43210',
    address: '123 Marine Drive, Mumbai, India',
    website: 'https://oceanwarriors.org',
  };

  // Mock organized drives
  const organizedDrives = [
    {
      id: '1',
      name: 'Clean Marine Drive Beach',
      date: 'March 5, 2026',
      volunteers: [
        { name: 'Rajesh Kumar', email: 'rajesh@email.com', phone: '+91 98765 11111' },
        { name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 98765 22222' },
        { name: 'Amit Patel', email: 'amit@email.com', phone: '+91 98765 33333' },
      ],
    },
  ];

  // Mock participation drives
  const participationDrives = [
    { id: '2', name: 'Green Park Cleanliness Drive', date: 'March 8, 2026' },
    { id: '3', name: 'Lake Restoration Project', date: 'March 12, 2026' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end pt-16 pr-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      {/* Dropdown Panel */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[85vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
        >
          <X className="size-5" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User className="size-6" />
            </div>
            <div>
              <h3 className="font-semibold">{userData.name}</h3>
              <p className="text-sm text-green-100">{userData.role}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === 'profile'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab('organized')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === 'organized'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            My Drives
          </button>
          <button
            onClick={() => setActiveTab('participation')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === 'participation'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Participation
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-1">NGO ID</h4>
                <p className="text-gray-900">{userData.ngoId}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-1">Email</h4>
                <p className="text-gray-900">{userData.email}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-1">Phone</h4>
                <p className="text-gray-900">{userData.phone}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-1">Address</h4>
                <p className="text-gray-900">{userData.address}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-1">Website</h4>
                <a
                  href={userData.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:underline"
                >
                  {userData.website}
                </a>
              </div>
            </div>
          )}

          {activeTab === 'organized' && (
            <div className="space-y-4">
              {organizedDrives.map((drive) => (
                <div key={drive.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Calendar className="size-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-800">{drive.name}</h4>
                      <p className="text-sm text-gray-600">{drive.date}</p>
                    </div>
                  </div>
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <h5 className="text-sm font-medium text-gray-700 mb-2">
                      Registered Volunteers ({drive.volunteers.length})
                    </h5>
                    <div className="space-y-2">
                      {drive.volunteers.map((volunteer, index) => (
                        <div key={index} className="bg-white rounded p-3 text-sm">
                          <p className="font-medium text-gray-800">{volunteer.name}</p>
                          <p className="text-gray-600 text-xs">{volunteer.email}</p>
                          <p className="text-gray-600 text-xs">{volunteer.phone}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'participation' && (
            <div className="space-y-3">
              {participationDrives.map((drive) => (
                <div key={drive.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Users className="size-5 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-800">{drive.name}</h4>
                      <p className="text-sm text-gray-600">{drive.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Logout Button */}
        <div className="border-t border-gray-200 p-4">
          <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
            <LogOut className="size-5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
