import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { CheckCircle, XCircle, Calendar, MapPin } from 'lucide-react';

export const PendingDrives: React.FC = () => {
  const [drives, setDrives] = useState<any[]>([]);

  const fetchDrives = async () => {
    try {
      const { data } = await axios.get('http://localhost:7000/admin/drives/pending');
      setDrives(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDrives();
  }, []);

  const handleApprove = async (id: number) => {
    try {
      await axios.put(`http://localhost:7000/admin/drives/approve/${id}`);
      fetchDrives();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id: number) => {
    if(!window.confirm('Are you sure you want to reject this drive?')) return;
    try {
      await axios.put(`http://localhost:7000/admin/drives/reject/${id}`);
      fetchDrives();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8 font-sans">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Pending Drives</h1>
      <div className="grid gap-6">
        {drives.length === 0 ? (
          <div className="bg-white p-8 rounded-xl border border-gray-100 text-center text-gray-500">
            No pending drives require validation at this time.
          </div>
        ) : drives.map(drive => (
          <div key={drive.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{drive.title}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                <span className="flex items-center gap-1"><Calendar size={16} /> {new Date(drive.date).toLocaleDateString()}</span>
                <span className="flex items-center gap-1"><MapPin size={16} /> {drive.location}, {drive.city}</span>
              </div>
              <p className="text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full inline-block">
                Organizer: {drive.organizer_name || 'Individual'}
              </p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0">
              <button 
                onClick={() => handleApprove(drive.id)} 
                className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white hover:bg-green-700 rounded-lg font-medium transition-colors shadow-sm"
              >
                <CheckCircle size={18} /> Approve
              </button>
              <button 
                onClick={() => handleReject(drive.id)} 
                className="flex items-center gap-2 px-5 py-2.5 bg-white text-red-600 border border-red-200 hover:bg-red-50 rounded-lg font-medium transition-colors shadow-sm"
              >
                <XCircle size={18} /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
