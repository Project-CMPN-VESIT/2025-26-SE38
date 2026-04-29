import { X, Building2, MapPin, Globe, FileText } from 'lucide-react';

interface NgoDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  ngoName: string;
  organizerType?: 'NGO' | 'Organization' | 'Individual';
  ngoDetails?: {
    ngoId: string;
    address: string;
    website?: string;
    description: string;
  };
}

export function NgoDetailsModal({ isOpen, onClose, ngoName, organizerType, ngoDetails }: NgoDetailsModalProps) {
  if (!isOpen || !ngoDetails) return null;

  const typeLabel = organizerType === 'NGO' ? 'NGO' : 'Organization';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 p-8 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="size-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="bg-green-100 w-16 h-16 rounded-xl flex items-center justify-center mb-4">
            <Building2 className="size-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {ngoName}
          </h2>
          <p className="text-gray-600">{typeLabel} Details</p>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <FileText className="size-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">{typeLabel} ID</h3>
                <p className="text-gray-600">{ngoDetails.ngoId}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <MapPin className="size-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Address</h3>
                <p className="text-gray-600">{ngoDetails.address}</p>
              </div>
            </div>
          </div>

          {ngoDetails.website && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Globe className="size-5 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Website</h3>
                  <a
                    href={ngoDetails.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 hover:underline"
                  >
                    {ngoDetails.website}
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Building2 className="size-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Description</h3>
                <p className="text-gray-600">{ngoDetails.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="mt-8">
          <button
            onClick={onClose}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}