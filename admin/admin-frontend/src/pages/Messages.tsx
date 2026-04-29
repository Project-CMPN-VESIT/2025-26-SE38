import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Mail } from 'lucide-react';

export const Messages: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const { data } = await axios.get('http://localhost:7000/admin/messages');
        setMessages(data);
      } catch (err) {
        console.error("Error fetching messages:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  if (loading) return <div className="p-12 flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div></div>;

  return (
    <div className="p-8 font-sans">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-green-100 p-2 rounded-lg">
          <Mail className="size-6 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Contact Messages</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Date</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Name</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Email</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Message</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {messages.map(msg => (
              <tr key={msg.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{new Date(msg.created_at).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-800">{msg.name}</td>
                <td className="px-6 py-4 text-sm text-green-600">{msg.email}</td>
                <td className="px-6 py-4 text-sm text-gray-700 max-w-md truncate" title={msg.message}>{msg.message}</td>
              </tr>
            ))}
            {messages.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No messages received yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
