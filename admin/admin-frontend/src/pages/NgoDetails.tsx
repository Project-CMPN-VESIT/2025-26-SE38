import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Building2, Mail, Phone, MapPin, Globe, FileText, Calendar, Clock, ArrowLeft } from 'lucide-react';
import axios from 'axios';

export const NgoDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ngo, setNgo] = useState<any>(null);
  const [drives, setDrives] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNgoData = async () => {
      try {
        const [profileRes, drivesRes] = await Promise.all([
          axios.get(`http://localhost:7000/admin/users/${id}`),
          axios.get(`http://localhost:7000/admin/drives/ongoing`)
        ]);
        setNgo(profileRes.data);
        // Extract matching public drives for this NGO
        const matchingDrives = drivesRes.data.filter((d: any) => d.ngoId?.toString() === id?.toString());
        setDrives(matchingDrives);
      } catch (err) {
        console.error("Error fetching NGO data", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchNgoData();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div></div>;
  if (!ngo) return <div className="min-h-screen flex items-center justify-center p-12 text-xl text-gray-500">NGO not found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <button onClick={() => navigate(-1)} className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold transition-colors">
          <ArrowLeft className="size-4 mr-2" />
          Back
        </button>
        {/* NGO Profile Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-8 text-white">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-inner">
                <Building2 className="size-12" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{ngo.organization_name}</h1>
                <p className="text-green-100 mt-1 font-medium tracking-wide">NGO Profile</p>
              </div>
            </div>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white">
            <div className="flex items-center gap-4 text-gray-700 bg-green-50/50 p-4 rounded-xl">
              <div className="bg-green-100 p-2 rounded-lg"><Mail className="size-5 text-green-600" /></div>
              <span className="font-medium text-gray-800">{ngo.email || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-4 text-gray-700 bg-green-50/50 p-4 rounded-xl">
              <div className="bg-green-100 p-2 rounded-lg"><Phone className="size-5 text-green-600" /></div>
              <span className="font-medium text-gray-800">{ngo.phone_number || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-4 text-gray-700 bg-green-50/50 p-4 rounded-xl">
              <div className="bg-green-100 p-2 rounded-lg"><MapPin className="size-5 text-green-600" /></div>
              <span className="font-medium text-gray-800">{ngo.address || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-4 text-gray-700 bg-green-50/50 p-4 rounded-xl">
              <div className="bg-green-100 p-2 rounded-lg"><Globe className="size-5 text-green-600" /></div>
              {ngo.website ? (
                <a href={ngo.website} target="_blank" rel="noopener noreferrer" className="font-medium text-green-600 hover:text-green-700 hover:underline">{ngo.website}</a>
              ) : <span className="font-medium text-gray-800">N/A</span>}
            </div>
            <div className="col-span-1 md:col-span-2 mt-6 space-y-3">
              <div className="flex items-center gap-2 text-gray-800 font-bold text-lg">
                <FileText className="size-6 text-green-600" />
                <h3>About Us</h3>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                 <p className="text-gray-700 leading-relaxed">{ngo.description || 'No description provided.'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* NGO Drives Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <Calendar className="size-7 text-green-600 bg-green-100 p-1.5 rounded-lg" /> Organized Drives
          </h2>
          {drives.length === 0 ? (
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-8 text-center text-gray-500 font-medium shadow-inner">This NGO has not organized any drives yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {drives.map(drive => (
                <div key={drive.id} className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition-all duration-300">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{drive.name}</h3>
                  <div className="space-y-3 text-sm text-gray-600 font-medium">
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-100 p-1.5 rounded-md"><Calendar className="size-4 text-gray-700" /></div>
                      {new Date(drive.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-100 p-1.5 rounded-md"><Clock className="size-4 text-gray-700" /></div>
                      {drive.time}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-100 p-1.5 rounded-md"><MapPin className="size-4 text-gray-700" /></div>
                      {drive.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
