import { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/leads/analytics`);
      setData(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching analytics:", error);
      setLoading(false);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading Analytics...</div>;

  // Safe Math: Prevent division by zero if no leads exist
  const maxSource = data.sourceDistribution.length > 0 
    ? Math.max(...data.sourceDistribution.map(d => d.count)) 
    : 1;
    
  const maxStatus = data.statusDistribution.length > 0
    ? Math.max(...data.statusDistribution.map(d => d.count))
    : 1;

  // Helper to color code pipeline stages
  const getBarColor = (status) => {
    const colors = {
      'New': 'bg-blue-400',
      'Contacted': 'bg-yellow-400',
      'Qualified': 'bg-orange-400',
      'Lost': 'bg-red-400',
      'Closed': 'bg-green-500'
    };
    return colors[status] || 'bg-gray-400';
  };

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Performance Analytics</h1>
        <p className="text-gray-500">Deep dive into your lead sources and conversion rates.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-orange-100 text-brand-orange rounded-full">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Leads</p>
            <p className="text-2xl font-bold text-gray-800">{data.totalLeads}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-full">
            <PieChart size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Conversion Rate</p>
            <p className="text-2xl font-bold text-gray-800">
              {data.totalLeads > 0 
                ? ((data.statusDistribution.find(s => s._id === 'Closed')?.count || 0) / data.totalLeads * 100).toFixed(1)
                : 0}%
            </p>
          </div>
        </div>
      </div>

      {/* Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Source Distribution (Horizontal Bars) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <BarChart3 size={20} className="text-gray-400" /> Lead Sources
          </h3>
          <div className="space-y-4">
            {data.sourceDistribution.map((item) => (
              <div key={item._id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{item._id}</span>
                  <span className="font-medium">{item.count}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div 
                    className="bg-brand-orange h-2.5 rounded-full transition-all duration-500" 
                    style={{ width: `${(item.count / maxSource) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Pipeline (Vertical Bars) - FIXED */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-6">Pipeline Stages</h3>
          {/* Added h-64 explicitly and items-end */}
          <div className="flex items-end justify-between h-64 gap-2 pt-4 border-b border-gray-100">
            {data.statusDistribution.map((item) => (
              <div key={item._id} className="flex flex-col items-center flex-1 group relative h-full justify-end">
                
                {/* Tooltip on Hover */}
                <div className="absolute -top-8 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity mb-2">
                  {item.count} Leads
                </div>

                {/* The Bar */}
                <div 
                  className={`w-full max-w-[40px] rounded-t-md hover:opacity-80 transition-all duration-500 ${getBarColor(item._id)}`}
                  style={{ 
                    height: `${Math.max((item.count / maxStatus) * 100, 2)}%` // Ensure at least 2% height so it's visible
                  }}
                >
                </div>
                
                {/* Label */}
                <div className="text-xs text-gray-500 mt-3 truncate w-full text-center font-medium" title={item._id}>
                  {item._id}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Analytics;