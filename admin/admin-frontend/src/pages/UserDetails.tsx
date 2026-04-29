import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { User, Mail, Phone, MapPin, FileText, Calendar, ArrowLeft } from 'lucide-react';
import axios from 'axios';

export const UserDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [drives, setDrives] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [profileRes, drivesRes] = await Promise.all([
          axios.get(`http://localhost:7000/admin/users/${id}`),
          axios.get(`http://localhost:7000/admin/users/${id}/drives`)
        ]);
        setUser(profileRes.data);
        setDrives(drivesRes.data);
      } catch (err) {
        console.error("Error fetching user data", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchUserData();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div></div>;
  if (!user) return <div className="min-h-screen flex items-center justify-center p-12 text-xl text-gray-500">User not found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <button onClick={() => navigate(-1)} className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold transition-colors">
          <ArrowLeft className="size-4 mr-2" />
          Back
        </button>
        {/* User Profile Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-8 text-white">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-inner">
                <User className="size-12" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{user.full_name}</h1>
                <p className="text-blue-100 mt-1 font-medium tracking-wide">
                  {user.role === 'organization' ? 'Organization' : user.role === 'ngo' ? 'NGO' : 'Individual User'} Profile
                </p>
              </div>
            </div>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white">
            <div className="flex items-center gap-4 text-gray-700 bg-blue-50/50 p-4 rounded-xl">
              <div className="bg-blue-100 p-2 rounded-lg"><Mail className="size-5 text-blue-600" /></div>
              <span className="font-medium text-gray-800">{user.email || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-4 text-gray-700 bg-blue-50/50 p-4 rounded-xl">
              <div className="bg-blue-100 p-2 rounded-lg"><Phone className="size-5 text-blue-600" /></div>
              <span className="font-medium text-gray-800">{user.phone_number || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-4 text-gray-700 bg-blue-50/50 p-4 rounded-xl">
              <div className="bg-blue-100 p-2 rounded-lg"><MapPin className="size-5 text-blue-600" /></div>
              <span className="font-medium text-gray-800">{user.address || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-4 text-gray-700 bg-blue-50/50 p-4 rounded-xl">
              <div className="bg-blue-100 p-2 rounded-lg"><Calendar className="size-5 text-blue-600" /></div>
              <span className="font-medium text-gray-800">Joined: {new Date(user.created_at).toLocaleDateString()}</span>
            </div>
            <div className="col-span-1 md:col-span-2 mt-6 space-y-3">
              <div className="flex items-center gap-2 text-gray-800 font-bold text-lg">
                <FileText className="size-6 text-blue-600" />
                <h3>Participated Drives</h3>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                 {drives.length === 0 ? (
                   <p className="text-gray-700 leading-relaxed">User has not participated in any drives yet</p>
                 ) : (
                   <div className="space-y-4">
                     {drives.map((drive) => (
                       <div key={drive.registration_id} className="bg-white p-4 rounded-xl border border-gray-200">
                         <h4 className="font-bold text-gray-800">{drive.name}</h4>
                         <div className="text-sm text-gray-600 flex flex-wrap gap-4 mt-2">
                           <div className="flex items-center gap-2"><Calendar className="size-4" /> {new Date(drive.date).toLocaleDateString()}</div>
                           <div className="flex items-center gap-2"><MapPin className="size-4" /> {drive.city ? `${drive.exact_address}, ${drive.city}` : drive.location || drive.exact_address}</div>
                         </div>
                       </div>
                     ))}
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
