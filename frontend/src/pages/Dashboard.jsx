import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { Clock, CheckCircle2, Timer, RotateCcw, TrendingUp } from 'lucide-react'
import { DEVELOPERS, CHART_TREND, SEVERITY_DATA, RELEASE_DENSITY } from '../data/mock.js'

const METRICS = [
  { label: 'Avg Time to Pick', value: '4.2 hrs', delta: '-12%', good: true, icon: Clock },
  { label: 'Avg Time to Resolve', value: '31.5 hrs', delta: '-8%', good: true, icon: CheckCircle2 },
  { label: 'Cycle Time', value: '38.7 hrs', delta: '+3%', good: false, icon: Timer },
  { label: 'Reopen Rate', value: '5.4%', delta: '-1.2%', good: true, icon: RotateCcw },
]

function Card({ title, children, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 p-5 ${className}`}>
      <h3 className="text-sm font-semibold text-slate-900 mb-4">{title}</h3>
      {children}
    </div>
  )
}

export default function Dashboard() {
  const [period, setPeriod] = useState('Last 6 weeks')

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">Turnaround metrics and bug analytics across projects</p>
        </div>
        <select value={period} onChange={e => setPeriod(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white">
          <option>Last 6 weeks</option><option>Last quarter</option><option>Last year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {METRICS.map(m => (
          <div key={m.label} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{m.label}</span>
              <m.icon className="w-4 h-4 text-slate-400" />
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-2xl font-bold text-slate-900">{m.value}</span>
              <span className={`text-xs font-medium mb-1 flex items-center gap-0.5 ${m.good ? 'text-emerald-600' : 'text-red-500'}`}>
                <TrendingUp className="w-3 h-3" />{m.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card title="Ticket Trend Over Time" className="xl:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={CHART_TREND}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="raised" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} name="Raised" />
              <Area type="monotone" dataKey="resolved" stroke="#10b981" fill="#10b981" fillOpacity={0.15} name="Resolved" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Severity Distribution">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={SEVERITY_DATA} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {SEVERITY_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip />
              <Legend iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card title="Developer-wise Performance">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 border-b border-slate-200">
                  <th className="pb-2 font-medium">Developer</th>
                  <th className="pb-2 font-medium text-right">Tickets</th>
                  <th className="pb-2 font-medium text-right">Resolved</th>
                  <th className="pb-2 font-medium text-right">Avg Pick (hrs)</th>
                  <th className="pb-2 font-medium text-right">Avg Resolve (hrs)</th>
                  <th className="pb-2 font-medium text-right">Reopen %</th>
                </tr>
              </thead>
              <tbody>
                {DEVELOPERS.map(d => (
                  <tr key={d.name} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                    <td className="py-2.5 font-medium text-slate-900">{d.name}</td>
                    <td className="py-2.5 text-right">{d.tickets}</td>
                    <td className="py-2.5 text-right text-emerald-600 font-medium">{d.resolved}</td>
                    <td className="py-2.5 text-right">{d.avgPickHrs}</td>
                    <td className="py-2.5 text-right">{d.avgResolveHrs}</td>
                    <td className="py-2.5 text-right">{d.reopenRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card title="Release-wise Bug Density">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={RELEASE_DENSITY}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="release" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Bar dataKey="bugs" fill="#818cf8" radius={[6, 6, 0, 0]} name="Bugs reported" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
