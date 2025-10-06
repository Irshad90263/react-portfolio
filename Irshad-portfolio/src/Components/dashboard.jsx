/*
  DashboardComponent.jsx
  Single-file React component implementing the dashboard UI you provided.

  Notes / Setup
  1) This component uses Tailwind CSS for styling. Make sure Tailwind is configured in your React project.
     (https://tailwindcss.com/docs/guides/create-react-app or Vite guide)

  2) Chart integration:
     npm install chart.js react-chartjs-2

  3) Place this file in `src/components/DashboardComponent.jsx` and import into your App: `import Dashboard from './components/DashboardComponent'`

  4) I used Unsplash placeholder images for avatar and random imagery.

*/

import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function DashboardComponent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const barData = {
    labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG'],
    datasets: [
      {
        label: 'CHN',
        data: [30, 20, 35, 45, 30, 60, 40, 50],
        backgroundColor: '#9b5cf7',
        borderRadius: 6,
        barPercentage: 0.6
      },
      {
        label: 'USA',
        data: [45, 30, 20, 55, 40, 50, 30, 45],
        backgroundColor: '#ff7b92',
        borderRadius: 6,
        barPercentage: 0.6
      },
      {
        label: 'UK',
        data: [20, 50, 25, 40, 60, 30, 55, 35],
        backgroundColor: '#60f0d8',
        borderRadius: 6,
        barPercentage: 0.6
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', align: 'end', labels: { boxWidth: 12 } },
      title: { display: false }
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { beginAtZero: true } }
    }
  };

  const doughnutData = {
    labels: ['Search Engines', 'Direct Click', 'Bookmarks Click'],
    datasets: [
      {
        label: 'Traffic',
        data: [40, 35, 25],
        backgroundColor: ['#60a5fa', '#5eead4', '#c084fc'],
        hoverOffset: 8
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    }
  };

  const navItems = [
    { label: 'Dashboard', active: true, icon: 'M3 12h18M3 6h18M3 18h18' },
    { label: 'Basic UI Elements', icon: 'M4 6h16M4 12h16M4 18h16' },
    { label: 'Form Elements', icon: 'M4 7h16M4 12h16M4 17h16' },
    { label: 'Tables', icon: 'M3 7h18M3 12h18M3 17h18' },
    { label: 'Icons', icon: 'M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z' },
    { label: 'Charts', icon: 'M3 3v18h18V3H3z' },
    { label: 'User Pages', icon: 'M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5z' },
    { label: 'Error Pages', icon: 'M12 2l2 7h7l-5.5 4L19 20 12 16 5 20l1.5-7L1 9h7l2-7z' },
    { label: 'General Pages', icon: 'M4 4h16v16H4z' },
    { label: 'Documentation', icon: 'M12 2l7 4v12l-7 4-7-4V6l7-4z' }
  ];

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800">
      {/* Mobile sidebar (overlay) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-xl overflow-y-auto">
            <div className="flex items-center gap-3 p-5 border-b">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80&auto=format&fit=crop" alt="avatar" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-semibold">Irshad</div>
                <div className="text-xs text-gray-500">Project Manager</div>
              </div>
            </div>
            <nav className="p-4">
              <ul className="space-y-2">
                {navItems.map((n) => (
                  <li key={n.label} className={`flex items-center gap-3 p-2 rounded-lg ${n.active ? 'bg-purple-50 text-purple-600 font-medium' : 'hover:bg-gray-100'}`}>
                    <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d={n.icon} /></svg>
                    <span className="text-sm">{n.label}</span>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col w-72 bg-white border-r">
        <div className="flex items-center gap-3 p-5 border-b">
          <img src="" alt="avatar" className="w-12 h-12 rounded-full object-cover" />
          <div>
            <div className="font-semibold">Irshad</div>
            <div className="text-xs text-gray-500">Project Manager</div>
          </div>
        </div>
        <nav className="p-4 flex-1 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((n) => (
              <li key={n.label} className={`flex items-center gap-3 p-2 rounded-lg ${n.active ? 'bg-purple-50 text-purple-600 font-medium' : 'hover:bg-gray-100'}`}>
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d={n.icon} /></svg>
                <span className="text-sm">{n.label}</span>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t text-xs text-gray-500">© 2025 Company</div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button aria-label="Open menu" onClick={() => setSidebarOpen(true)} className="md:hidden p-2 rounded-md border hover:bg-gray-100">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-2xl font-semibold">Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-sm text-gray-500 hidden sm:inline">Overview</button>
            <div className="flex items-center gap-3">
              <img src="" className="w-8 h-8 rounded-full object-cover" alt="user" />
            </div>
          </div>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="rounded-lg p-6 bg-gradient-to-br from-[#ff9a9e] to-[#fecfef] text-white shadow">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm opacity-90">Weekly Sales</div>
                <div className="text-2xl font-bold mt-1">$ 15,000</div>
                <div className="text-xs opacity-80 mt-1">Increased by 60%</div>
              </div>
              <div className="text-2xl opacity-60">📈</div>
            </div>
          </div>

          <div className="rounded-lg p-6 bg-gradient-to-br from-[#60a5fa] to-[#3b82f6] text-white shadow">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm opacity-90">Weekly Orders</div>
                <div className="text-2xl font-bold mt-1">45,633</div>
                <div className="text-xs opacity-80 mt-1">Decreased by 10%</div>
              </div>
              <div className="text-2xl opacity-60">🧾</div>
            </div>
          </div>

          <div className="rounded-lg p-6 bg-gradient-to-br from-[#56d8c8] to-[#4ade80] text-white shadow">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm opacity-90">Visitors Online</div>
                <div className="text-2xl font-bold mt-1">95,574</div>
                <div className="text-xs opacity-80 mt-1">Increased by 5%</div>
              </div>
              <div className="text-2xl opacity-60">👥</div>
            </div>
          </div>
        </div>

        {/* Charts area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Bar chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Visit And Sales Statistics</h3>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="inline-block w-3 h-3 rounded-full bg-[#9b5cf7]" /> <span>CHN</span>
                <span className="inline-block w-3 h-3 rounded-full bg-[#ff7b92] ml-3" /> <span>USA</span>
                <span className="inline-block w-3 h-3 rounded-full bg-[#60f0d8] ml-3" /> <span>UK</span>
              </div>
            </div>

            <div className="h-72">
              <div className="chart-placeholder">
                            <div className="chart-bars">
                                <div className="bar" style={{ height: '60%' }}></div>
                                <div className="bar" style={{ height: '45%' }}></div>
                                <div className="bar" style={{ height: '75%' }}></div>
                                <div className="bar" style={{ height: '50%' }}></div>
                                <div className="bar" style={{ height: '65%' }}></div>
                                <div className="bar" style={{ height: '80%' }}></div>
                                <div className="bar" style={{ height: '70%' }}></div>
                            </div>
                        </div>
            </div>
          </div>

          {/* Right: Donut + legend */}
          <div className="bg-white rounded-lg shadow p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Traffic Sources</h3>
              <div className="text-xs text-gray-400">Last 30 days</div>
            </div>

            <div className="flex-1 flex items-center gap-6">
              <div className="w-2/3 h-64">
                <Doughnut data={doughnutData} options={doughnutOptions} />
              </div>

              <div className="w-1/3">
                <ul className="space-y-4">
                  <li className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-block w-4 h-4 rounded-full bg-[#60a5fa]" />
                      <div>
                        <div className="text-sm">Search Engines</div>
                        <div className="text-xs text-gray-400">30%</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">30%</div>
                  </li>

                  <li className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-block w-4 h-4 rounded-full bg-[#5eead4]" />
                      <div>
                        <div className="text-sm">Direct Click</div>
                        <div className="text-xs text-gray-400">35%</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">35%</div>
                  </li>

                  <li className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-block w-4 h-4 rounded-full bg-[#c084fc]" />
                      <div>
                        <div className="text-sm">Bookmarks Click</div>
                        <div className="text-xs text-gray-400">25%</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">25%</div>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}
