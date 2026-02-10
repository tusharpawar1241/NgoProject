
import React from 'react';
import { useApp } from '../store';

export const NGOVerification: React.FC = () => {
  const { user } = useApp();

  const steps = [
    { title: 'Email Verified', status: 'completed', desc: 'Confirm your institutional email address.' },
    { title: 'Identity Check', status: user?.isVerified ? 'completed' : 'processing', desc: 'Submission of government-issued IDs of founders.' },
    { title: 'Registration Papers', status: user?.isVerified ? 'completed' : 'pending', desc: 'Official NGO registration and tax exemption certificates.' },
    { title: 'Platform Review', status: user?.isVerified ? 'completed' : 'pending', desc: 'Manual audit by SocialImpact Hub compliance team.' }
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Trust & Verification</h1>
        <p className="text-gray-500">SocialImpact Hub requires all NGOs to be verified to maintain platform integrity.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <i className="fas fa-tasks text-indigo-600"></i> Verification Roadmap
            </h2>
            
            <div className="space-y-8 relative">
              <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gray-100 z-0"></div>
              {steps.map((step, i) => (
                <div key={i} className="relative z-10 flex gap-6">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-sm font-bold text-xs ${
                    step.status === 'completed' ? 'bg-green-500 text-white' : 
                    step.status === 'processing' ? 'bg-amber-500 text-white animate-pulse' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step.status === 'completed' ? <i className="fas fa-check"></i> : i + 1}
                  </div>
                  <div>
                    <h3 className={`font-bold ${step.status === 'pending' ? 'text-gray-400' : 'text-gray-900'}`}>{step.title}</h3>
                    <p className="text-sm text-gray-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-lg shadow-indigo-100">
            <h3 className="text-xl font-bold mb-2">Why get verified?</h3>
            <ul className="space-y-3 opacity-90 text-sm">
              <li className="flex gap-2"><i className="fas fa-check-circle mt-1"></i> Increased visibility in volunteer feeds</li>
              <li className="flex gap-2"><i className="fas fa-check-circle mt-1"></i> Ability to issue blockchain-verified certificates</li>
              <li className="flex gap-2"><i className="fas fa-check-circle mt-1"></i> Priority placement in impact newsletters</li>
              <li className="flex gap-2"><i className="fas fa-check-circle mt-1"></i> Trust badge on organization profile</li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Upload Documents</h3>
            <div className="space-y-4">
              {['NGO Charter', 'Tax Registration', 'Founder ID'].map(doc => (
                <div key={doc} className="group cursor-pointer">
                  <div className="p-4 border-2 border-dashed border-gray-200 rounded-2xl group-hover:border-indigo-400 group-hover:bg-indigo-50/30 transition-all text-center">
                    <i className="fas fa-cloud-upload-alt text-gray-300 group-hover:text-indigo-400 mb-1"></i>
                    <p className="text-xs font-bold text-gray-500 group-hover:text-indigo-700">{doc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-gray-400 mt-4 leading-relaxed text-center">
              Files must be PDF, JPG or PNG. Max size 5MB.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
