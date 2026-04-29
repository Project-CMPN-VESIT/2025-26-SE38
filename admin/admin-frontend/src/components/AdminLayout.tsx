import React from 'react';
import { NavLink, Outlet, Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, Building, ClipboardList, LogOut, Mail } from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { token, logout } = useAuth();

  

  const navLinks = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/pending-drives', icon: <ClipboardList size={20} />, label: 'Pending Drives' },
    { to: '/users', icon: <Users size={20} />, label: 'Users' },
    { to: '/ngos', icon: <Building size={20} />, label: 'NGOs' },
    { to: '/messages', icon: <Mail size={20} />, label: 'Messages' },
  ];

  return (
    <div className="flex bg-gray-50 h-screen font-sans">
      <div className="w-64 bg-green-800 text-white shadow-lg">
        <div className="p-6">
          <h2 className="text-2xl font-bold tracking-tight">SwachhSetu Admin</h2>
        </div>
        <nav className="mt-6 flex flex-col gap-2 px-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-green-700 font-medium' : 'hover:bg-green-700/50'
                }`
              }
            >
              {link.icon}
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600/80 transition-colors mt-8 text-left"
          >
            <LogOut size={20} />
            Logout
          </button>
        </nav>
      </div>
      <div className="flex-1 overflow-auto bg-white/50">
        <Outlet />
      </div>
    </div>
  );
};
