import { Outlet } from 'react-router';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { AuthProvider } from '../context/AuthContext';
import { AuthModal } from './AuthModal';

export function RootLayout() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Navigation />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <AuthModal />
      </div>
    </AuthProvider>
  );
}
