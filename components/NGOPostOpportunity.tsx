
import React, { useState } from 'react';
import { useApp } from '../store';
import { OpportunityType, CauseArea } from '../types';

interface Props {
  onSuccess: () => void;
}

export const NGOPostOpportunity: React.FC<Props> = ({ onSuccess }) => {
  const { user, addOpportunity } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const newOpp = {
        id: `op_${Date.now()}`,
        ngoId: user!.id,
        ngoName: user!.name,
        ngoLogo: user!.avatar,
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        type: formData.get('type') as OpportunityType,
        cause: formData.get('cause') as CauseArea,
        skills: (formData.get('skills') as string).split(',').map(s => s.trim()).filter(s => s !== ""),
        location: formData.get('location') as string,
        isRemote: formData.get('location')?.toString().toLowerCase() === 'remote',
        duration: formData.get('duration') as string,
        deadline: formData.get('deadline') as string,
        createdAt: new Date().toISOString().split('T')[0],
        applicantsCount: 0
      };
      
      await addOpportunity(newOpp);
      
      // Artificial delay for visual feedback if in demo mode
      setTimeout(() => {
        setIsSubmitting(false);
        onSuccess();
      }, 800);
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Create Opportunity</h1>
        <p className="text-gray-500">Launch a new project and find the right volunteers for your cause.</p>
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
        <form onSubmit={handleCreate} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Opportunity Title</label>
              <input name="title" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none" placeholder="e.g. Lead Developer for Youth Program" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Opportunity Type</label>
              <select name="type" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none">
                {Object.values(OpportunityType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Primary Cause Area</label>
              <select name="cause" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none">
                {Object.values(CauseArea).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Location</label>
              <input name="location" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="City, Country or 'Remote'" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Application Deadline</label>
              <input name="deadline" type="date" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Detailed Description</label>
              <textarea name="description" required rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Describe the responsibilities, expectations, and impact..."></textarea>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Estimated Duration</label>
              <input name="duration" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. 3 months, 10 hrs/week" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Required Skills (comma separated)</label>
              <input name="skills" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="React, Node.js, Communication" />
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <button type="button" onClick={() => onSuccess()} className="px-8 py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-colors">
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? (
                <>
                  <i className="fas fa-circle-notch animate-spin"></i>
                  Publishing...
                </>
              ) : 'Publish Opportunity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
