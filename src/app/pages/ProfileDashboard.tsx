import { useState, useEffect } from 'react';
import { User, Building2, Mail, Phone, MapPin, Globe, FileText, Calendar, Users, AlertCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';

export function ProfileDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<any>(null);
  const [organizedDrives, setOrganizedDrives] = useState<any[]>([]);
  const [participations, setParticipations] = useState<any[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = { "Authorization": `Bearer ${token}` };
        
        if (user?.role === 'ngo' || user?.role === 'organization') {
          const profileRes = await fetch("http://localhost:5000/api/ngo/profile", { headers });
          if(profileRes.ok) {
            const profileData = await profileRes.json();
            setProfile(profileData);
          }
          
          const drivesRes = await fetch(`http://localhost:5000/api/ngo/${user.id}/drives`, { headers });
          if(drivesRes.ok) {
            const drivesData = await drivesRes.json();
            setOrganizedDrives(drivesData);
          }
        } else if (user) {
          const profileRes = await fetch("http://localhost:5000/api/user/profile", { headers });
          if(profileRes.ok) {
            const profileData = await profileRes.json();
            setProfile(profileData);
          }

          const partsRes = await fetch(`http://localhost:5000/api/user/${user.id}/registrations`, { headers });
          if(partsRes.ok) {
            const partsData = await partsRes.json();
            setParticipations(partsData);
          }
        }
      } catch (error) {
        console.error("Dashboard data fetch error:", error);
      }
    };

    if (user) fetchDashboardData();
  }, [user]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isNgo = user.role === 'ngo' || user.role === 'organization';

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* NGO/Organization Dashboard */}
        {isNgo && (
          <div className="space-y-8">

            {/* Organization Profile Section */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-inner">
                    <Building2 className="size-10" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                      {profile?.full_name || profile?.organization_name || user.full_name || user.organization_name}
                    </h2>
                    <p className="text-green-100 font-medium">Organization Profile</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2 text-sm"
                >
                  <LogOut className="size-4" />
                  Logout
                </button>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50">
                    <div className="bg-green-100 p-2 rounded-lg"><FileText className="size-5 text-green-600"/></div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">NGO ID</h3>
                      <p className="text-gray-900 font-semibold">{profile?.unique_id || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50">
                    <div className="bg-green-100 p-2 rounded-lg"><Mail className="size-5 text-green-600"/></div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Email</h3>
                      <p className="text-gray-900 font-semibold">{profile?.email || user.email}</p>
                    </div>
                  </div>

                  <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50">
                    <div className="bg-green-100 p-2 rounded-lg"><Phone className="size-5 text-green-600"/></div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Phone</h3>
                      <p className="text-gray-900 font-semibold">{profile?.phone || 'N/A'}</p>
                    </div>
                  </div>

                  {/* <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50">
                    <div className="bg-green-100 p-2 rounded-lg"><MapPin className="size-5 text-green-600"/></div>
                    {/* <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Address</h3>
                      <p className="text-gray-900 font-semibold">{profile?.address || 'N/A'}</p>
                    </div> */}
                  {/* </div> */} 

                  <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50 md:col-span-2">
                    <div className="bg-green-100 p-2 rounded-lg"><Globe className="size-5 text-green-600"/></div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Website</h3>
                      <a href={profile?.website || '#'} target="_blank" rel="noopener noreferrer" className="text-green-600 font-semibold hover:underline">
                        {profile?.website || 'N/A'}
                      </a>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 md:col-span-2 border border-gray-100 mt-2">
                    <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
                      <FileText className="size-4 text-green-600"/> Description
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{profile?.description || 'N/A'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* My Organized Drives Section */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-3 rounded-xl shadow-inner">
                    <Calendar className="size-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">My Organized Drives</h2>
                    <p className="text-blue-100 font-medium">Manage drives you have created</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gray-50/30">
                {organizedDrives.length === 0 ? (
                  <div className="bg-white border border-blue-100 shadow-sm rounded-xl p-8 text-center">
                    <AlertCircle className="size-12 text-blue-400 mx-auto mb-3" />
                    <p className="text-gray-600 font-medium">You have not organized any drives yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {organizedDrives.map((drive: any) => (
                      <div 
                        key={drive.id} 
                        onClick={() => navigate(`/ngo/drive/${drive.id}`)}
                        className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-blue-400 hover:shadow-xl transition-all cursor-pointer shadow-sm group duration-300"
                      >
                        <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors">{drive.title}</h3>
                        <div className="space-y-3 text-sm text-gray-600 font-medium">
                          <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-lg border border-gray-100"><Calendar className="size-4 text-blue-500" /> {new Date(drive.date).toLocaleDateString()}</div>
                          <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-lg border border-gray-100"><MapPin className="size-4 text-blue-500" /> {drive.city}</div>
                          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 text-gray-700">
                            <Users className="size-5 text-blue-500" />
                            <div><span className="text-blue-600 font-bold text-lg">{drive.current_volunteers}</span> / {drive.expected_volunteers} vols</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* Individual User Dashboard */}
        {!isNgo && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-inner">
                    <User className="size-10" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">{profile?.full_name || user.full_name || 'Volunteer Dashboard'}</h2>
                    <p className="text-green-100 font-medium">Individual Profile</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2 text-sm"
                >
                  <LogOut className="size-4" />
                  Logout
                </button>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50">
                    <div className="bg-green-100 p-2 rounded-lg"><User className="size-5 text-green-600"/></div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Full Name</h3>
                      <p className="text-gray-900 font-semibold">{profile?.full_name || user.full_name || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50">
                    <div className="bg-green-100 p-2 rounded-lg"><Mail className="size-5 text-green-600"/></div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Email</h3>
                      <p className="text-gray-900 font-semibold">{profile?.email || user.email}</p>
                    </div>
                  </div>

                  <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50">
                    <div className="bg-green-100 p-2 rounded-lg"><Phone className="size-5 text-green-600"/></div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Phone</h3>
                      <p className="text-gray-900 font-semibold">{profile?.phone || 'N/A'}</p>
                    </div>
                  </div>
                  
                  {/* <div className="bg-green-50/50 rounded-xl p-4 flex gap-3 items-center border border-green-50">
                    <div className="bg-green-100 p-2 rounded-lg"><MapPin className="size-5 text-green-600"/></div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">Address</h3>
                      <p className="text-gray-900 font-semibold">{profile?.address || 'N/A'}</p>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>

            {/* My Participation Section */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white flex items-center gap-3">
                <div className="bg-white/20 p-3 rounded-xl shadow-inner">
                  <Users className="size-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">My Participation</h2>
                  <p className="text-purple-100 font-medium">Drives you have registered for</p>
                </div>
              </div>

              <div className="p-8 bg-gray-50/30">
                {participations.length === 0 ? (
                  <div className="bg-white border border-purple-100 shadow-sm rounded-xl p-8 text-center">
                    <AlertCircle className="size-12 text-purple-400 mx-auto mb-3" />
                    <p className="text-gray-600 font-medium">You haven't registered for any drives yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {participations.map((part: any) => {
                      const isCompleted = new Date(part.date) < new Date();
                      return (
                        <div key={part.registration_id} className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
                          <div className="flex justify-between items-start mb-5">
                            <h3 className="text-lg font-bold text-gray-800 pr-2 leading-tight">{part.title}</h3>
                            <span className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${isCompleted ? 'bg-gray-100 text-gray-600 border border-gray-200' : 'bg-green-100 text-green-700 border border-green-200'}`}>
                              {isCompleted ? 'Completed' : 'Registered'}
                            </span>
                          </div>
                          <div className="space-y-3 text-sm text-gray-600 font-medium">
                            <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-lg border border-gray-100"><Calendar className="size-4 text-purple-500" /> {new Date(part.date).toLocaleDateString()}</div>
                            <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-lg border border-gray-100"><Building2 className="size-4 text-purple-500" /> {part.ngo_name || 'N/A'}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}