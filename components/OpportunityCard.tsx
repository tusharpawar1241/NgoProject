
import React, { useState, useEffect, useRef } from 'react';
import { Opportunity, UserRole } from '../types';
import { useApp } from '../store';
import { getOpportunityMatchScore } from '../services/geminiService';

interface Props {
  opportunity: Opportunity;
}

export const OpportunityCard: React.FC<Props> = ({ opportunity }) => {
  const { user, applications, addApplication } = useApp();
  const [aiScore, setAiScore] = useState<{ score: number; reason: string } | null>(null);
  const [loadingScore, setLoadingScore] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isApplied = applications.some(app => app.opportunityId === opportunity.id && app.volunteerId === user?.id);

  useEffect(() => {
    let isMounted = true;
    if (user?.role === UserRole.VOLUNTEER && !aiScore && !loadingScore) {
      setLoadingScore(true);
      getOpportunityMatchScore(user, opportunity).then(result => {
        if (isMounted) {
          setAiScore(result);
          setLoadingScore(false);
        }
      });
    }
    return () => { isMounted = false; };
  }, [user, opportunity, aiScore, loadingScore]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowShareMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleApply = async () => {
    if (!user) return;
    const newApp = {
      id: `app_${Date.now()}`,
      opportunityId: opportunity.id,
      volunteerId: user.id,
      volunteerName: user.name,
      status: 'PENDING' as const,
      appliedAt: new Date().toISOString().split('T')[0]
    };
    await addApplication(newApp);
  };

  const getShareUrl = () => {
    return `${window.location.origin}/#opportunity/${opportunity.id}`;
  };

  const handleShare = async () => {
    const shareData = {
      title: opportunity.title,
      text: `Check out this volunteer opportunity: ${opportunity.title} at ${opportunity.ngoName}`,
      url: getShareUrl(),
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        setShowShareMenu(!showShareMenu);
      }
    } else {
      setShowShareMenu(!showShareMenu);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getShareUrl());
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setShowShareMenu(false);
    }, 2000);
  };

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Volunteering for ${opportunity.title} at ${opportunity.ngoName}`)}&url=${encodeURIComponent(getShareUrl())}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getShareUrl())}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getShareUrl())}`
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-lg transition-all group relative overflow-hidden">
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-4">
          <img 
            src={opportunity.ngoLogo || `https://ui-avatars.com/api/?name=${encodeURIComponent(opportunity.ngoName)}&background=random`} 
            alt={opportunity.ngoName} 
            className="w-12 h-12 rounded-xl object-cover border border-gray-50"
          />
          <div>
            <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors leading-tight">{opportunity.title}</h3>
            <p className="text-sm text-gray-500 font-medium flex items-center gap-1">
              {opportunity.ngoName}
              <i className="fas fa-check-circle text-blue-500 text-[10px]" title="Verified NGO"></i>
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
            {opportunity.type}
          </span>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
        {opportunity.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {opportunity.skills.map((skill, i) => (
          <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium">
            {skill}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-y-2 border-t border-gray-50 pt-4 mb-4">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <i className="fas fa-map-marker-alt w-4 text-indigo-400"></i>
          {opportunity.location}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <i className="fas fa-calendar-alt w-4 text-indigo-400"></i>
          Deadline: {opportunity.deadline}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <i className="fas fa-clock w-4 text-indigo-400"></i>
          {opportunity.duration}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <i className="fas fa-heart w-4 text-indigo-400"></i>
          {opportunity.cause}
        </div>
      </div>

      {user?.role === UserRole.VOLUNTEER && (
        <div className="mb-4 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100/50">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-indigo-700 flex items-center gap-1">
              <i className="fas fa-bolt"></i> AI Match Score
            </span>
            <span className="text-sm font-black text-indigo-600">
              {loadingScore ? <i className="fas fa-spinner animate-spin"></i> : `${aiScore?.score || '...'}%`}
            </span>
          </div>
          <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-1000" 
              style={{ width: `${aiScore?.score || 0}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-gray-500 mt-2 italic">
            {loadingScore ? "Calculating your impact potential..." : `"${aiScore?.reason || "Fetching insights..."}"`}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between mt-2 pt-2">
        <span className="text-xs font-medium text-gray-400">
          <i className="fas fa-users mr-1"></i> {opportunity.applicantsCount} applicants
        </span>
        
        <div className="flex items-center gap-2 relative">
          <button 
            onClick={handleShare}
            className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all"
            title="Share Opportunity"
          >
            <i className="fas fa-share-nodes"></i>
          </button>

          {showShareMenu && (
            <div 
              ref={menuRef}
              className="absolute bottom-full right-0 mb-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200"
            >
              <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                <i className="fab fa-x-twitter w-5 text-center"></i> Share on X
              </a>
              <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                <i className="fab fa-linkedin w-5 text-center text-[#0077b5]"></i> Share on LinkedIn
              </a>
              <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                <i className="fab fa-facebook w-5 text-center text-[#1877f2]"></i> Share on Facebook
              </a>
              <button 
                onClick={copyToClipboard}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-t border-gray-50 mt-1"
              >
                <i className={`fas ${copied ? 'fa-check text-green-500' : 'fa-link text-gray-400'} w-5 text-center`}></i>
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          )}

          {user?.role === UserRole.VOLUNTEER && (
            <button 
              onClick={handleApply}
              disabled={isApplied}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                isApplied 
                ? 'bg-green-100 text-green-700 cursor-default' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:shadow-indigo-300'
              }`}
            >
              {isApplied ? 'Applied' : 'Apply Now'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
