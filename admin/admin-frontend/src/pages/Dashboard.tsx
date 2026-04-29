import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users as UsersIcon, Building, AlertCircle, Calendar, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ users: 0, ngos: 0, pendingDrives: 0 });
  const [ongoingDrives, setOngoingDrives] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStatsAndDrives = async () => {
      try {
        const [usersRes, ngosRes, pendingDrivesRes, drivesRes] = await Promise.all([
          axios.get('http://localhost:7000/admin/users').catch(() => ({ data: [] })),
          axios.get('http://localhost:7000/admin/ngos').catch(() => ({ data: [] })),
          axios.get('http://localhost:7000/admin/drives/pending').catch(() => ({ data: [] })),
          axios.get('http://localhost:7000/admin/drives/ongoing').catch(() => ({ data: [] }))
        ]);
        setStats({
          users: usersRes.data.length,
          ngos: ngosRes.data.length,
          pendingDrives: pendingDrivesRes.data.length
        });
        setOngoingDrives(drivesRes.data);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      }
    };
    fetchStatsAndDrives();
  }, []);

  return (
    <div className="p-8 font-sans">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-lg"><UsersIcon size={24} /></div>
          <div><p className="text-sm text-gray-500 font-medium">Total Users</p><p className="text-2xl font-bold text-gray-800">{stats.users}</p></div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-purple-50 text-purple-600 rounded-lg"><Building size={24} /></div>
          <div><p className="text-sm text-gray-500 font-medium">Total NGOs</p><p className="text-2xl font-bold text-gray-800">{stats.ngos}</p></div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-orange-50 text-orange-600 rounded-lg"><AlertCircle size={24} /></div>
          <div><p className="text-sm text-gray-500 font-medium">Pending Drives</p><p className="text-2xl font-bold text-gray-800">{stats.pendingDrives}</p></div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-6">Ongoing Drives</h2>
      <div className="grid gap-6">
        {ongoingDrives.length === 0 ? (
          <div className="bg-white p-8 rounded-xl border border-gray-100 text-center text-gray-500">
            No ongoing drives available.
          </div>
        ) : ongoingDrives.map(drive => (
          <div key={drive.id} onClick={() => navigate(`/drives/${drive.id}`)} className="cursor-pointer bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow">
            <div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">{drive.name}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                <span className="flex items-center gap-1"><Calendar size={16} /> {new Date(drive.date).toLocaleDateString()}</span>
                <span className="flex items-center gap-1"><MapPin size={16} /> {drive.location}</span>
              </div>
              <p className="text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full inline-block">
                Organizer: {drive.organizer || 'Individual'}
              </p>
            </div>
            <div className="flex gap-3 mt-4 md:mt-0 text-gray-600 font-medium">
              <span>{drive.volunteersRegistered} / {drive.volunteersNeeded} Volunteers</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

