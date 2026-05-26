import { motion } from 'framer-motion';
import { 
  Sun, 
  Zap, 
  Battery, 
  TrendingUp, 
  DollarSign,
  FolderKanban,
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const statsCards = [
  {
    title: 'Total Projects',
    value: '24',
    change: '+12%',
    trend: 'up',
    icon: FolderKanban,
    color: 'solar',
    gradient: 'from-amber-500 to-orange-500'
  },
  {
    title: 'Total Capacity',
    value: '156 kWp',
    change: '+8%',
    trend: 'up',
    icon: Zap,
    color: 'panel',
    gradient: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'Energy Saved',
    value: '45,230 kWh',
    change: '+23%',
    trend: 'up',
    icon: TrendingUp,
    color: 'eco',
    gradient: 'from-green-500 to-emerald-400'
  },
  {
    title: 'Investment',
    value: '$125,000',
    change: '+15%',
    trend: 'up',
    icon: DollarSign,
    color: 'purple',
    gradient: 'from-purple-500 to-pink-400'
  }
];

const energyData = [
  { month: 'Jan', production: 1200, consumption: 900 },
  { month: 'Feb', production: 1400, consumption: 850 },
  { month: 'Mar', production: 1800, consumption: 1000 },
  { month: 'Apr', production: 2200, consumption: 1100 },
  { month: 'May', production: 2600, consumption: 1200 },
  { month: 'Jun', production: 2900, consumption: 1300 },
];

const recentProjects = [
  { id: 1, name: 'Residencial Smith', panels: 12, status: 'completed', date: '2024-01-15' },
  { id: 2, name: 'Comercial López', panels: 48, status: 'in_progress', date: '2024-01-20' },
  { id: 3, name: 'Industrial García', panels: 96, status: 'pending', date: '2024-01-25' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6 card-hover"
          >
            <div className="flex items-start justify-between">
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${stat.trend === 'up' ? 'text-eco-400' : 'text-red-400'}`}>
                {stat.trend === 'up' ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-panel-400 text-sm">{stat.title}</p>
              <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Energy Production Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Energy Overview</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-solar-500 rounded-full" />
                <span className="text-sm text-panel-300">Production</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-panel-500 rounded-full" />
                <span className="text-sm text-panel-300">Consumption</span>
              </div>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyData}>
                <defs>
                  <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF6B35" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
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
                <Area 
                  type="monotone" 
                  dataKey="production" 
                  stroke="#FF6B35" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorProduction)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="consumption" 
                  stroke="#2196F3" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorConsumption)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-6"
        >
          {/* Efficiency Card */}
          <div className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">System Efficiency</h3>
            <div className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#1E293B"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="url(#efficiencyGradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${78 * 3.52} 352`}
                  />
                  <defs>
                    <linearGradient id="efficiencyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FF6B35" />
                      <stop offset="100%" stopColor="#F7931E" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-white">78%</span>
                  <span className="text-xs text-panel-400">Efficiency</span>
                </div>
              </div>
            </div>
          </div>

          {/* Active Projects */}
          <div className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Projects</h3>
            <div className="space-y-3">
              {recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-panel-700 rounded-lg flex items-center justify-center">
                      <Sun className="w-5 h-5 text-solar-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{project.name}</p>
                      <p className="text-xs text-panel-400">{project.panels} panels</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-lg ${
                    project.status === 'completed' ? 'status-completed' :
                    project.status === 'in_progress' ? 'status-progress' :
                    'status-new'
                  }`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
