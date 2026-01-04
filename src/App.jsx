// src/App.jsx
import React from 'react';
import Header from './components/Header';
import CampaignMetrics from './components/CampaignMetrics';
import CreateCampaign from './components/CreateCampaign';
import SubscriberSegmentation from './components/SubscriberSegmentation';
import CampaignList from './components/CampaignList';
import PerformanceCharts from './components/PerformanceCharts';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Email Campaign Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage and analyze your email marketing campaigns</p>
        </div>

        <CampaignMetrics />
        <CreateCampaign />
        <SubscriberSegmentation />
        <CampaignList />
        <PerformanceCharts />
      </main>
    </div>
  );
}

export default App;