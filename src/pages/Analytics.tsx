import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Sun, 
  Zap, 
  DollarSign,
  Calendar,
  Download
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';

const monthlyStats = [
  { month: 'Jan', projects: 4, capacity: 22, savings: 3200 },
  { month: 'Feb', projects: 6, capacity: 35, savings: 4800 },
  { month: 'Mar', projects: 8, capacity: 48, savings: 6500 },
  { month: 'Apr', projects: 5, capacity: 28, savings: 3800 },
  { month: 'May', projects: 7, capacity: 42, savings: 5600 },
  { month: 'Jun', projects: 9, capacity: 55, savings: 7200 },
];

const topClients = [
  { name: 'Industrial García', projects: 3, capacity: 156 },
  { name: 'Comercial López', projects: 2, capacity: 85 },
  { name: 'Hotel Solar', projects: 2, capacity: 72 },
  { name: 'Residencial Smith', projects: 1, capacity: 12 },
  { name: 'Farmacia Verde', projects: 1, capacity: 18 },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Analytics</h1>
          <p className="text-panel-400 text-sm mt-1">Overview of your solar projects performance</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-4 py-2 bg-surface-cardDark/50 border border-white/10 rounded-xl text-panel-300 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export Report
        </motion.button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-solar-gradient rounded-xl flex items-center justify-center">
              <Sun className="w-6 h-6 text-white" />
            </div>
            <span className="flex items-center gap-1 text-eco-400 text-sm">
              <TrendingUp className="w-4 h-4" /> +18%
            </span>
          </div>
          <p className="text-panel-400 text-sm mt-4">Total Projects</p>
          <p className="text-3xl font-bold text-white mt-1">39</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-blue-gradient rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="flex items-center gap-1 text-eco-400 text-sm">
              <TrendingUp className="w-4 h-4" /> +24%
            </span>
          </div>
          <p className="text-panel-400 text-sm mt-4">Total Capacity</p>
          <p className="text-3xl font-bold text-white mt-1">230 <span className="text-sm font-normal">kWp</span></p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-eco-gradient rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <span className="flex items-center gap-1 text-eco-400 text-sm">
              <TrendingUp className="w-4 h-4" /> +32%
            </span>
          </div>
          <p className="text-panel-400 text-sm mt-4">Energy Savings</p>
          <p className="text-3xl font-bold text-white mt-1">$31,100</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-purple-gradient rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <span className="flex items-center gap-1 text-eco-400 text-sm">
              <TrendingUp className="w-4 h-4" /> +15%
            </span>
          </div>
          <p className="text-panel-400 text-sm mt-4">Total Investment</p>
          <p className="text-3xl font-bold text-white mt-1">$245K</p>
        </motion.div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Projects by Month */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Projects by Month</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyStats}>
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1E1E1E', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
                <Bar dataKey="projects" fill="#FF6B35" radius={[4, 4, 0, 0]} name="Projects" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Capacity Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Capacity Trend (kWp)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyStats}>
                <defs>
                  <linearGradient id="colorCap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2196F3" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2196F3" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1E1E1E', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
                <Area type="monotone" dataKey="capacity" stroke="#2196F3" strokeWidth={2} fillOpacity={1} fill="url(#colorCap)" name="Capacity (kWp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Top Clients Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Top Clients</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-panel-400 text-sm font-medium py-3">Client</th>
                <th className="text-left text-panel-400 text-sm font-medium py-3">Projects</th>
                <th className="text-left text-panel-400 text-sm font-medium py-3">Total Capacity</th>
                <th className="text-left text-panel-400 text-sm font-medium py-3">Progress</th>
              </tr>
            </thead>
            <tbody>
              {topClients.map((client, index) => (
                <tr key={index} className="border-b border-white/5">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-panel-700/50 rounded-xl flex items-center justify-center">
                        <Sun className="w-5 h-5 text-solar-400" />
                      </div>
                      <span className="text-white font-medium">{client.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-panel-300">{client.projects}</td>
                  <td className="py-4 text-panel-300">{client.capacity} kWp</td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-panel-700/50 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(client.capacity / 200) * 100}%` }}
                          transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                          className="h-full bg-solar-gradient rounded-full"
                        />
                      </div>
                      <span className="text-sm text-panel-400 w-12">{(client.capacity / 200 * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
