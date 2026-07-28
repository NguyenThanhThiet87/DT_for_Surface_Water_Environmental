import React from 'react';
import { WaterProvider, useWater } from './store/waterContext';
import { Header } from './components/common/Header';
import { EmergencyAlertBanner } from './components/common/EmergencyAlertBanner';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { DigitalTwin3DView } from './features/digital_twin_3d/DigitalTwin3DView';

const MainContent: React.FC = () => {
  const { activeView } = useWater();
  return (
    <main className="flex-1">
      {activeView === 'digital_twin_3d' ? <DigitalTwin3DView /> : <DashboardPage />}
    </main>
  );
};

export const App: React.FC = () => {
  return (
    <WaterProvider>
      <div className="min-h-screen bg-[#F2F6F5] text-slate-800 flex flex-col font-sans">
        <Header />
        <EmergencyAlertBanner />
        <MainContent />
      </div>
    </WaterProvider>
  );
};

export default App;
