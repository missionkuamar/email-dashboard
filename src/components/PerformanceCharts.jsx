// src/components/PerformanceCharts.jsx
import React from 'react';

const PerformanceCharts = () => {
  const chartData = [
    { day: 'Mon', opens: 65, clicks: 22 },
    { day: 'Tue', opens: 72, clicks: 25 },
    { day: 'Wed', opens: 68, clicks: 20 },
    { day: 'Thu', opens: 75, clicks: 28 },
    { day: 'Fri', opens: 70, clicks: 24 },
    { day: 'Sat', opens: 58, clicks: 18 },
    { day: 'Sun', opens: 62, clicks: 21 }
  ];

  const maxValue = Math.max(...chartData.map(d => Math.max(d.opens, d.clicks)));

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Performance Overview</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Open vs Click Rate Chart */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Open Rate vs Click Rate</h3>
          <div className="space-y-2">
            {chartData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-16 text-sm text-gray-600">{data.day}</div>
                <div className="flex-1 flex space-x-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-l-lg h-8 flex items-center justify-end pr-2 text-white text-xs font-medium transition-all duration-300 hover:from-blue-600 hover:to-blue-700"
                    style={{ width: `${(data.opens / maxValue) * 100}%` }}
                  >
                    {data.opens}%
                  </div>
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-600 rounded-r-lg h-8 flex items-center pl-2 text-white text-xs font-medium transition-all duration-300 hover:from-green-600 hover:to-green-700"
                    style={{ width: `${(data.clicks / maxValue) * 100}%` }}
                  >
                    {data.clicks}%
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center space-x-4 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-sm text-gray-600">Open Rate</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm text-gray-600">Click Rate</span>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Campaign Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-100">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Open Rate</p>
                <p className="text-2xl font-bold text-indigo-600">68.2%</p>
              </div>
              <div className="text-green-500 font-medium">+12.5%</div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Click Rate</p>
                <p className="text-2xl font-bold text-green-600">23.7%</p>
              </div>
              <div className="text-green-500 font-medium">+8.3%</div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-100">
              <div>
                <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                <p className="text-2xl font-bold text-blue-600">15.8%</p>
              </div>
              <div className="text-green-500 font-medium">+5.7%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-200">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800">98.2%</div>
          <div className="text-sm text-gray-600">Delivery Rate</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800">2.1%</div>
          <div className="text-sm text-gray-600">Bounce Rate</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800">0.8%</div>
          <div className="text-sm text-gray-600">Unsubscribe Rate</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800">45.6k</div>
          <div className="text-sm text-gray-600">Total Subscribers</div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;