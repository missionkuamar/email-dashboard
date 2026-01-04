// src/components/SubscriberSegmentation.jsx
import React, { useState } from 'react';

const SubscriberSegmentation = () => {
  const [filters, setFilters] = useState({
    status: 'all',
    location: '',
    dateRange: '30days'
  });

  const segments = [
    {
      name: 'Active Subscribers',
      count: '12,458',
      growth: '+15%',
      color: 'bg-green-500'
    },
    {
      name: 'Inactive Subscribers',
      count: '3,245',
      growth: '-2%',
      color: 'bg-red-500'
    },
    {
      name: 'New Subscribers',
      count: '1,234',
      growth: '+25%',
      color: 'bg-blue-500'
    },
    {
      name: 'Premium Users',
      count: '8,765',
      growth: '+18%',
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Subscriber Segmentation</h2>
        
        <div className="flex flex-wrap gap-4 mt-4 md:mt-0">
          <select
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          
          <select
            value={filters.dateRange}
            onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {segments.map((segment, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{segment.name}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{segment.count}</p>
                <p className={`text-sm font-medium ${
                  segment.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {segment.growth}
                </p>
              </div>
              <div className={`w-12 h-12 ${segment.color} rounded-full flex items-center justify-center`}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Advanced Segmentation</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white border border-gray-300 rounded-lg p-4 text-left hover:border-indigo-500 transition-colors duration-200">
            <h4 className="font-medium text-gray-800">Create Custom Segment</h4>
            <p className="text-sm text-gray-600 mt-1">Build audience based on behavior</p>
          </button>
          
          <button className="bg-white border border-gray-300 rounded-lg p-4 text-left hover:border-indigo-500 transition-colors duration-200">
            <h4 className="font-medium text-gray-800">Import Subscribers</h4>
            <p className="text-sm text-gray-600 mt-1">Add new subscribers from CSV</p>
          </button>
          
          <button className="bg-white border border-gray-300 rounded-lg p-4 text-left hover:border-indigo-500 transition-colors duration-200">
            <h4 className="font-medium text-gray-800">Segment Analytics</h4>
            <p className="text-sm text-gray-600 mt-1">View performance by segment</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriberSegmentation;