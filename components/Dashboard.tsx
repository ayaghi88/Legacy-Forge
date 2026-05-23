
import React from 'react';
import { Roadmap, Milestone } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  TrendingUp, CheckCircle, AlertTriangle, Scale, Target, Calendar, Briefcase, Zap
} from 'lucide-react';

interface Props {
  roadmap: Roadmap;
  userName: string;
}

const Dashboard: React.FC<Props> = ({ roadmap, userName }) => {
  const chartData = roadmap.milestones.map(m => ({
    name: `M${m.month}`,
    revenue: m.revenueTarget,
  }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Welcome, <span className="gold-gradient">{userName}</span>
          </h1>
          <p className="text-slate-400">Roadmap to $1M: <span className="text-amber-500 font-semibold">{roadmap.businessName}</span></p>
        </div>
        <div className="flex gap-3">
          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg flex items-center gap-2">
            <Target className="text-amber-500" size={18} />
            <span className="text-sm font-medium">Goal: $1,000,000</span>
          </div>
          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg flex items-center gap-2">
            <Calendar className="text-amber-500" size={18} />
            <span className="text-sm font-medium">Timeline: 12 Months</span>
          </div>
        </div>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Concept Section */}
        <section className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Zap className="text-amber-500" size={24} />
              The Business Concept
            </h2>
            <p className="text-slate-300 leading-relaxed mb-4">{roadmap.concept}</p>
            <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
              <h3 className="text-amber-400 font-bold text-sm uppercase mb-2">Why This Works For You</h3>
              <p className="text-sm text-slate-400">{roadmap.whyThisWorks}</p>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="text-green-500" size={24} />
              Revenue Projection
            </h2>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" />
                  <YAxis stroke="#64748b" tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
                    labelStyle={{ color: '#f59e0b' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#f59e0b" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Sidebar Actions */}
        <section className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CheckCircle className="text-amber-500" size={24} />
              Daily High-Impact Actions
            </h2>
            <div className="space-y-3">
              {roadmap.dailyActionPlan.map((task) => (
                <div key={task.id} className="flex items-start gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
                  <div className="mt-1 h-5 w-5 rounded border border-slate-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{task.task}</p>
                    <span className="text-[10px] uppercase font-bold text-slate-500">{task.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-indigo-950/20 border border-indigo-900/50 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-indigo-400">
              <Scale size={24} />
              Felon-Friendly Strategy
            </h2>
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              {roadmap.felonFriendlyAdvice}
            </p>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-900/30 rounded-lg border border-indigo-500/20 text-xs">
                <span className="font-bold text-indigo-300 block mb-1 underline">Legal Strategy</span>
                {roadmap.legalStrategy}
              </div>
            </div>
          </div>

          <div className="bg-red-950/10 border border-red-900/30 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-400">
              <AlertTriangle size={24} />
              Critical Risks
            </h2>
            <p className="text-sm text-slate-400 italic">
              {roadmap.riskAssessment}
            </p>
          </div>
        </section>

        {/* Full Width Timeline */}
        <section className="lg:col-span-3 bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Calendar className="text-amber-500" size={24} />
            The 12-Month Execution Timeline
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {roadmap.milestones.map((m) => (
              <div key={m.month} className="p-4 bg-slate-800/30 border border-slate-700 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 bg-amber-500/10 text-amber-500 text-[10px] font-black">
                  MONTH {m.month}
                </div>
                <h3 className="font-bold text-lg mb-1">{m.title}</h3>
                <p className="text-green-500 font-bold text-sm mb-3">Revenue Goal: ${m.revenueTarget.toLocaleString()}</p>
                <ul className="text-xs space-y-1 text-slate-400">
                  {m.keyActivities.slice(0, 3).map((act, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-amber-500 rounded-full" />
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-12 text-center text-slate-600 text-xs border-t border-slate-900 pt-8 pb-12">
        <p className="mb-2">LegacyForge © 2024 - Empowering transformation through entrepreneurship.</p>
        <p className="max-w-2xl mx-auto italic">
          Disclaimer: Success is not guaranteed. Results depend on individual effort, market variables, hustle, and the accuracy of input data. 
          This tool is for educational and strategic planning purposes. Always consult with legal and financial professionals.
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
