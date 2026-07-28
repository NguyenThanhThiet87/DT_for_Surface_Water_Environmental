import React from 'react';
import { useWater } from '../../store/waterContext';
import { ControlBar } from '../../components/widgets/ControlBar';
import { HeroWqiCard } from '../../components/widgets/HeroWqiCard';
import { MetricCard } from '../../components/widgets/MetricCard';
import { AIDecisionSection } from '../../components/widgets/AIDecisionSection';
import { TrendChartPanel } from '../../components/charts/TrendChartPanel';
import { RecentAlertsPanel } from '../../components/widgets/RecentAlertsPanel';
import { StationNetworkPanel } from '../../components/widgets/StationNetworkPanel';
import { SecondaryMetricsPanel } from '../../components/widgets/SecondaryMetricsPanel';
import { DataEntryModal } from '../../components/common/DataEntryModal';

export const DashboardPage: React.FC = () => {
  const { metrics } = useWater();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Filter & Controls */}
      <ControlBar />

      {/* Top Grid: Hero WQI + 4 Metric Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* WQI Hero Card */}
        <div className="lg:col-span-4">
          <HeroWqiCard />
        </div>

        {/* 4 Core Parameter Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((item) => (
            <MetricCard key={item.key} item={item} />
          ))}
        </div>
      </div>

      {/* AI Decision Support Module */}
      <AIDecisionSection />

      {/* Monitoring Trend Chart & Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8">
          <TrendChartPanel />
        </div>
        <div className="lg:col-span-4">
          <RecentAlertsPanel />
        </div>
      </div>

      {/* Bottom Grid: Pilot Network & Secondary Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6">
          <StationNetworkPanel />
        </div>
        <div className="lg:col-span-6">
          <SecondaryMetricsPanel />
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
        <div>TwinWater Prototype · Dữ liệu trên dashboard là dữ liệu mô phỏng</div>
        <div className="font-semibold text-slate-500">UDT PoC - Phiên bản 0.1</div>
      </footer>

      {/* Data Entry Modal */}
      <DataEntryModal />
    </div>
  );
};
