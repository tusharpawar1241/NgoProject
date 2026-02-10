
import React from 'react';
import { MOCK_CERTIFICATES } from '../constants';

export const Certificates: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Certificates</h1>
        <p className="text-gray-500">Official recognition for your contributions to society.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_CERTIFICATES.length > 0 ? (
          MOCK_CERTIFICATES.map(cert => (
            <div key={cert.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all border-b-4 border-b-indigo-500">
              <div className="p-6">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
                  <i className="fas fa-certificate text-2xl"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{cert.opportunityTitle}</h3>
                <p className="text-sm text-gray-500 font-medium mb-4">{cert.ngoName}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Issued: {cert.issueDate}</span>
                  <button className="flex items-center gap-2 text-indigo-600 font-bold text-sm hover:underline">
                    <i className="fas fa-download"></i> Download
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
              <i className="fas fa-medal text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">No certificates yet</h3>
            <p className="text-gray-500">Complete your volunteering projects to earn verified certificates.</p>
          </div>
        )}
      </div>
    </div>
  );
};
