// src/components/CampaignMetrics.jsx
import React from 'react';

const CampaignMetrics = () => {
  const metrics = [
    {
      title: 'Open Rate',
      value: '68.2%',
      change: '+12.5%',
      trend: 'up',
      color: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Click Rate',
      value: '23.7%',
      change: '+8.3%',
      trend: 'up',
      color: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Bounce Rate',
      value: '2.1%',
      change: '-1.2%',
      trend: 'down',
      color: 'bg-red-50',
      textColor: 'text-red-600'
    },
    {
      title: 'Conversion Rate',
      value: '15.8%',
      change: '+5.7%',
      trend: 'up',
      color: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((metric, index) => (
        <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{metric.title}</p>
              <p className={`text-2xl font-bold ${metric.textColor} mt-2`}>
                {metric.value}
              </p>
            </div>
            <div className={`${metric.color} p-3 rounded-full`}>
              {metric.trend === 'up' ? (
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                </svg>
              )}
            </div>
          </div>
          <div className={`text-xs font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'} mt-2`}>
            {metric.change} from last month
          </div>
        </div>
      ))}
    </div>
  );
};

export default CampaignMetrics;