import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Mail, Phone, Calendar, Globe, User } from 'lucide-react';

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLead = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/leads/${id}`);
        setLead(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching lead details:", error);
        setLoading(false);
      }
    };
    fetchLead();
  }, [id]);

  if (loading) return <div className="p-10 text-center">Loading Profile...</div>;
  if (!lead) return <div className="p-10 text-center">Lead not found</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* 1. Back Button */}
      <button 
        onClick={() => navigate('/leads')}
        className="flex items-center text-gray-500 hover:text-orange-500 transition-colors cursor-pointer"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back to Leads
      </button>

      {/* 2. Profile Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Gradient Top Banner */}
        <div className="h-32 brand-gradient"></div>
        
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            {/* Avatar / Initials */}
            <div className="h-24 w-24 rounded-full bg-white p-1 shadow-md">
              <div className="h-full w-full bg-gray-100 rounded-full flex items-center justify-center text-2xl font-bold text-gray-400">
                {lead.name.charAt(0)}
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-3">
              <a 
                href={`mailto:${lead.email}`}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 font-medium transition flex items-center gap-2"
              >
                <Mail size={18} /> Email
              </a>
              <button className="px-4 py-2 bg-brand-orange text-white rounded-lg font-medium hover:opacity-90 transition shadow-sm">
                Edit Profile
              </button>
            </div>
          </div>

          {/* Name & Headline */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{lead.name}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700`}>
                {lead.status}
              </span>
              <span className="text-gray-500">ID: {lead._id}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Contact Info */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 border-b border-gray-100 pb-2">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gray-600">
              <Mail className="text-gray-400" size={20} />
              <span>{lead.email}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Phone className="text-gray-400" size={20} />
              <span>{lead.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Globe className="text-gray-400" size={20} />
              <span>Source: <span className="font-medium text-gray-800">{lead.source}</span></span>
            </div>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4 border-b border-gray-100 pb-2">System Metadata</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gray-600">
              <Calendar className="text-gray-400" size={20} />
              <span>Created: {new Date(lead.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <User className="text-gray-400" size={20} />
              <span>Assigned To: Admin</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LeadDetails;