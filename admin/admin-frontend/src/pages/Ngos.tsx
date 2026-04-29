import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';

export const Ngos: React.FC = () => {
  const [ngos, setNgos] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNgos = async () => {
      try {
        const { data } = await axios.get('http://localhost:7000/admin/ngos');
        setNgos(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchNgos();
  }, []);

  const handleNgoClick = async (ngoId: number) => {
    try {
      // Use existing route and UI logic moved inside Admin App
      navigate(`/ngos/${ngoId}`);
    } catch (err) {
      console.error('Error handling NGO click:', err);
    }
  };

  return (
    <div className="p-8 font-sans">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Registered Organizations</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">ID</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Organization Name</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Type</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {ngos.map(ngo => (
              <tr 
                key={ngo.id} 
                onClick={() => handleNgoClick(ngo.id)}
                className="hover:bg-gray-50/50 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4 text-sm text-gray-800">#{ngo.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-800">{ngo.organization_name}</td>
                <td className="px-6 py-4 text-sm text-gray-600 uppercase">{ngo.role}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{ngo.email}</td>
              </tr>
            ))}
            {ngos.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No organizations found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
