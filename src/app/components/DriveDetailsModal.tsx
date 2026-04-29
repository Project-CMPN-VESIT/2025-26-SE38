import { X, MapPin, Calendar, Clock, User, FileText, AlertCircle } from 'lucide-react';
import { Drive } from '../data/mockDrives';

interface DriveDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  drive: Drive | null;
  onRegister: () => void;
}

export function DriveDetailsModal({ isOpen, onClose, drive, onRegister }: DriveDetailsModalProps) {
  if (!isOpen || !drive) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4 p-8 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="size-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-3xl font-bold text-gray-800 pr-8">
              {drive.name}
            </h2>
            <span className="bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full flex-shrink-0">
              {drive.organizerType}
            </span>
          </div>
        </div>

        {/* Drive Details */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Location</h3>
                  <p className="text-gray-600">{drive.location}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Calendar className="size-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Date</h3>
                  <p className="text-gray-600">{drive.date ? new Date(drive.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Clock className="size-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Time</h3>
                  <p className="text-gray-600">{drive.time}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <User className="size-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Organizer</h3>
                  <p className="text-gray-600">{drive.organizer}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          {drive.description && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <FileText className="size-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Description</h3>
                  <p className="text-gray-600">{drive.description}</p>
                </div>
              </div>
            </div>
          )}

          {/* Special Instructions */}
          {drive.specialInstructions && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="size-5 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Special Instructions</h3>
                  <p className="text-gray-600">{drive.specialInstructions}</p>
                </div>
              </div>
            </div>
          )}

          {/* Volunteers Progress */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span className="font-semibold">Volunteers</span>
              <span>
                {drive.volunteersRegistered} / {drive.volunteersNeeded}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all"
                style={{
                  width: `${
                    (drive.volunteersRegistered / drive.volunteersNeeded) * 100
                  }%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Register Button */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={() => {
              onRegister();
              onClose();
            }}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-lg font-semibold transition-colors"
          >
            Register as Volunteer
          </button>
        </div>
      </div>
    </div>
  );
}
