import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Users, Calendar, MapPin, Clock, FileText, User } from 'lucide-react';
import axios from 'axios';

export function NgoDriveDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [drive, setDrive] = useState<any>(null);
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || (user.role !== 'ngo' && user.role !== 'organization')) {
      navigate(-1);
      return;
    }

    const fetchDriveDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        const [driveRes, volunteersRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/drives/${id}`),
          axios.get(`http://localhost:5000/api/drives/${id}/volunteers`, {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);
        setDrive(driveRes.data);
        setVolunteers(volunteersRes.data);
      } catch (err) {
        console.error("Error fetching drive details", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchDriveDetails();
  }, [id, user, navigate]);

  if (loading) return <div className="min-h-screen flex items-center justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div></div>;
  if (!drive) return <div className="min-h-screen flex items-center justify-center p-12 text-xl text-gray-500">Drive not found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <button onClick={() => navigate(-1)} className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold transition-colors">
          <ArrowLeft className="size-4 mr-2" />
          Back to Dashboard
        </button>

        {/* Drive Overview */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-8 text-white flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">{drive?.title || drive?.name || 'Drive Details'}</h1>
              <p className="text-green-100 font-medium">Drive Management Dashboard</p>
            </div>
            <div className="hidden sm:flex bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-inner">
              <Calendar className="size-12" />
            </div>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 text-gray-800 font-bold mb-3">
                  <FileText className="size-5 text-green-600" /> Description
                </div>
                <p className="text-gray-700 leading-relaxed">{drive?.description || 'No description provided.'}</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-4 text-gray-700 bg-green-50/50 p-4 rounded-xl">
                  <div className="bg-green-100 p-2 rounded-lg"><Calendar className="size-5 text-green-600" /></div>
                  <span className="font-medium text-gray-800">{drive?.date ? new Date(drive.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}</span>
                </div>
                <div className="flex items-center gap-4 text-gray-700 bg-green-50/50 p-4 rounded-xl">
                  <div className="bg-green-100 p-2 rounded-lg"><Clock className="size-5 text-green-600" /></div>
                  <span className="font-medium text-gray-800">{drive?.start_time || drive?.time || 'N/A'}{drive?.end_time ? ` - ${drive.end_time}` : ''}</span>
                </div>
                <div className="flex items-center gap-4 text-gray-700 bg-green-50/50 p-4 rounded-xl sm:col-span-2">
                  <div className="bg-green-100 p-2 rounded-lg"><MapPin className="size-5 text-green-600" /></div>
                  <span className="font-medium text-gray-800">{drive?.location || drive?.exact_address || 'Location not specified'}</span>
                </div>
              </div>
            </div>

            {/* Stats Sidebar */}
            <div className="bg-gradient-to-b from-green-50 to-white border-2 border-green-100 p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm">
              <div className="bg-white p-4 rounded-full shadow-md mb-4 border border-green-100">
                <Users className="size-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">Volunteers</h3>
              <p className="text-gray-600 font-medium mb-4">Registered vs Needed</p>
              <div className="text-4xl font-extrabold text-green-600 mb-2">
                {drive?.current_volunteers ?? drive?.volunteersRegistered ?? 0} <span className="text-2xl text-gray-400">/ {drive?.expected_volunteers ?? drive?.volunteersNeeded ?? 0}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-2 shadow-inner">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${Math.min(((drive?.current_volunteers ?? drive?.volunteersRegistered ?? 0) / Math.max(1, drive?.expected_volunteers ?? drive?.volunteersNeeded ?? 1)) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Volunteer List Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <User className="size-6 text-green-600" /> Registered Volunteers
            </h2>
            <span className="bg-green-100 text-green-800 px-4 py-1.5 rounded-full font-bold text-sm">
              Total: {volunteers.length}
            </span>
          </div>
          
          <div className="p-8">
            {volunteers.length === 0 ? (
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-8 text-center text-gray-500 font-medium shadow-inner">
                No volunteers have registered for this drive yet.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-gray-700">
                      <th className="py-4 px-6 font-semibold">Name</th>
                      <th className="py-4 px-6 font-semibold">Email</th>
                      <th className="py-4 px-6 font-semibold">Registration Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {volunteers.map((vol, index) => (
                      <tr key={vol.id} className={`border-b border-gray-100 hover:bg-green-50/50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                        <td className="py-4 px-6 font-medium text-gray-800">{vol.full_name}</td>
                        <td className="py-4 px-6 text-green-600 font-medium">{vol.email}</td>
                        <td className="py-4 px-6 text-gray-600 font-medium">{new Date(vol.created_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
