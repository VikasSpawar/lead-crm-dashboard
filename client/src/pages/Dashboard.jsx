import { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, TrendingUp, PieChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/leads/analytics`);
      setStats(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching stats:", error);
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-500">Loading Dashboard...</div>;

  return (
    <div className="space-y-8">
      {/* 1. Header Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back, here's what's happening today.</p>
      </div>

      {/* 2. The "Hero" Card (Student Khabri Theme) */}
      <div className="brand-gradient rounded-2xl p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
        {/* Decorative Circle for visual flair */}
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>

        <div className="z-10">
          <h2 className="text-lg font-medium opacity-90 mb-1">Total Leads Generated</h2>
          <div className="text-5xl font-bold">{stats?.totalLeads || 0}</div>
          <button
          onClick={() => navigate(`/leads`)} 
          className="mt-6 bg-white text-orange-500 px-6 py-2 rounded-full font-semibold text-sm hover:bg-gray-50 transition shadow-md cursor-pointer">
            View All Leads
          </button>
        </div>
        
        <div className="hidden md:block z-10">
           <TrendingUp size={100} className="opacity-20" />
        </div>
      </div>

      {/* 3. Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card: Lead Sources */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
              <PieChart size={20} />
            </div>
            <h3 className="font-semibold text-gray-700">Lead Sources</h3>
          </div>
          <div className="space-y-3">
            {stats?.sourceDistribution.map((source) => (
              <div key={source._id} className="flex justify-between items-center text-sm">
                <span className="text-gray-500">{source._id}</span>
                <span className="font-medium text-gray-800">{source.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card: Lead Status */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
              <Users size={20} />
            </div>
            <h3 className="font-semibold text-gray-700">Lead Status Breakdown</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats?.statusDistribution.map((status) => (
              <div key={status._id} className="p-4 bg-gray-50 rounded-lg text-center border border-gray-100">
                <div className="text-2xl font-bold text-gray-800">{status.count}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">{status._id}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;