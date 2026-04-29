import { useNavigate } from 'react-router';
import { MapPin, Calendar, Clock, User, Users, Plus } from 'lucide-react';
import { Drive } from '../data/mockDrives';
import { useState, useEffect } from 'react';
import { NgoDetailsModal } from '../components/NgoDetailsModal';
import { DriveDetailsModal } from '../components/DriveDetailsModal';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

export function GetInvolvedPage() {
  const navigate = useNavigate();
  const { user, setShowAuthModal } = useAuth();
  const [drives, setDrives] = useState<Drive[]>([]);
  const [selectedNgo, setSelectedNgo] = useState<Drive | null>(null);
  const [selectedDrive, setSelectedDrive] = useState<Drive | null>(null);
  const [showNgoModal, setShowNgoModal] = useState(false);
  const [showDriveModal, setShowDriveModal] = useState(false);

  useEffect(() => {
    const fetchDrives = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/drives');
        setDrives(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchDrives();
  }, []);

  const handleNgoClick = (drive: any) => {
    if (drive.ngoId) {
      navigate(`/ngo/${drive.ngoId}`);
    } else {
      console.warn("No NGO ID available for this drive.");
    }
  };

  const handleLearnMore = (drive: Drive) => {
    setSelectedDrive(drive);
    setShowDriveModal(true);
  };

  const handleRegister = async () => {
    if (!selectedDrive) return;
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/drives/register', { driveId: selectedDrive.id });
      alert("Registration Successful! You've joined the cleanliness drive.");
      setShowDriveModal(false);
      // Fetch updated drives
      const { data } = await axios.get('http://localhost:5000/api/drives');
      setDrives(data);
    } catch (err) {
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Get Involved
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join ongoing drives or start your own to make a difference in your
            community
          </p>
        </div>

        {/* Start a Drive Highlight Card */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl shadow-xl p-8 mb-12 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-3">
                Organize a Cleanliness Drive
              </h2>
              <p className="text-green-50 text-lg mb-6 max-w-2xl">
                Lead the change in your community. We'll guide you through every
                step of organizing a successful cleanliness drive.
              </p>
              <button
                onClick={() => navigate('/start-drive-guidance')}
                className="bg-white text-green-600 hover:bg-green-50 px-8 py-4 rounded-xl font-semibold transition-colors inline-flex items-center gap-2"
              >
                <Plus className="size-5" />
                Start a Drive
              </button>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-8">
                <Users className="size-24 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Ongoing Drives Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Ongoing Drives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {drives.map((drive) => (
              <div
                key={drive.id}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-green-500 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {drive.name}
                  </h3>
                  <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                    {drive.organizerType}
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="size-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">{drive.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="size-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">{drive.date ? new Date(drive.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="size-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">{drive.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="size-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">
                      Organized by:{' '}
                      <button
                        onClick={() => handleNgoClick(drive)}
                        className="text-green-600 hover:text-green-700 hover:underline font-medium"
                      >
                        {drive.organizer}
                      </button>
                    </span>
                  </div>
                </div>

                {/* Volunteers Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span>Volunteers</span>
                    <span>
                      {drive.volunteersRegistered} / {drive.volunteersNeeded}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${
                          (drive.volunteersRegistered /
                            drive.volunteersNeeded) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                {/* Learn More Button */}
                <button
                  onClick={() => handleLearnMore(drive)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NGO Details Modal */}
      <NgoDetailsModal
        isOpen={showNgoModal}
        onClose={() => setShowNgoModal(false)}
        ngoName={selectedNgo?.organizer || ''}
        organizerType={selectedNgo?.organizerType}
        ngoDetails={selectedNgo?.ngoDetails}
      />

      {/* Drive Details Modal */}
      <DriveDetailsModal
        isOpen={showDriveModal}
        onClose={() => setShowDriveModal(false)}
        drive={selectedDrive}
        onRegister={handleRegister}
      />
    </div>
  );
}