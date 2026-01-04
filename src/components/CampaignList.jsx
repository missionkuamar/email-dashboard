// src/components/CampaignList.jsx
import React from 'react';

const CampaignList = () => {
  const campaigns = [
    {
      id: 1,
      name: 'Welcome Series - Day 1',
      status: 'active',
      sent: '12,458',
      openRate: '72.3%',
      clickRate: '24.1%',
      date: '2024-01-15'
    },
    {
      id: 2,
      name: 'Product Launch Announcement',
      status: 'completed',
      sent: '45,678',
      openRate: '68.7%',
      clickRate: '22.8%',
      date: '2024-01-12'
    },
    {
      id: 3,
      name: 'Weekly Newsletter #45',
      status: 'completed',
      sent: '38,912',
      openRate: '65.2%',
      clickRate: '19.4%',
      date: '2024-01-08'
    },
    {
      id: 4,
      name: 'Holiday Promotion',
      status: 'draft',
      sent: '-',
      openRate: '-',
      clickRate: '-',
      date: '2024-01-18'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Recent Campaigns</h2>
        <button className="mt-4 md:mt-0 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium">
          View All Campaigns
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Campaign Name</th>
              <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Status</th>
              <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Sent</th>
              <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Open Rate</th>
              <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Click Rate</th>
              <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Date</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => (
              <tr key={campaign.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
                <td className="py-4 px-4">
                  <div className="font-medium text-gray-800">{campaign.name}</div>
                </td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-4 text-gray-600">{campaign.sent}</td>
                <td className="py-4 px-4">
                  <span className="font-medium text-gray-800">{campaign.openRate}</span>
                </td>
                <td className="py-4 px-4">
                  <span className="font-medium text-gray-800">{campaign.clickRate}</span>
                </td>
                <td className="py-4 px-4 text-gray-600">{campaign.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CampaignList;