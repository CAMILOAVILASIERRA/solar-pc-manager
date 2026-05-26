import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Sun, 
  Battery, 
  Zap, 
  TrendingUp, 
  DollarSign,
  Calendar,
  Download,
  Share2,
  MoreVertical
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const projectData = {
  id: 1,
  name: 'Residencial Smith',
  client: 'John Smith',
  panels: 12,
  panelPower: 450,
  capacity: 5.4,
  numBatteries: 4,
  batteryCapacity: 100,
  monthlyConsumption: 450,
  dailyConsumption: 15,
  irradiation: 5.5,
  totalInvestment: 12500,
  paybackPeriod: 5.2,
  status: 'completed',
  date: '2024-01-15'
};

const monthlyData = [
  { month: 'Jan', production: 520, consumption: 420 },
  { month: 'Feb', production: 580, consumption: 380 },
  { month: 'Mar', production: 720, consumption: 450 },
  { month: 'Apr', production: 850, consumption: 480 },
  { month: 'May', production: 980, consumption: 520 },
  { month: 'Jun', production: 1050, consumption: 550 },
];

const energyDistribution = [
  { name: 'Solar', value: 78, color: '#FF6B35' },
  { name: 'Grid', value: 22, color: '#2196F3' },
];

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/projects')}
            className="p-2 bg-surface-cardDark/50 rounded-xl hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-display font-bold text-white">{projectData.name}</h1>
              <span className="px-3 py-1 text-xs font-medium rounded-full status-completed">
                {projectData.status}
              </span>
            </div>
            <p className="text-panel-400 text-sm mt-1">Client: {projectData.client} • Created: {projectData.date}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 bg-surface-cardDark/50 border border-white/10 rounded-xl text-panel-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            Share
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 bg-eco-gradient text-white rounded-xl shadow-lg"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </motion.button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <Sun className="w-8 h-8 text-amber-400" />
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-panel-400 text-sm mt-4">Total Panels</p>
          <p className="text-3xl font-bold text-white mt-1">{projectData.panels}</p>
          <p className="text-xs text-panel-500 mt-2">{projectData.panelPower}W each</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-500/20 to-cyan-400/20 border border-blue-500/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <Zap className="w-8 h-8 text-blue-400" />
            <TrendingUp className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-panel-400 text-sm mt-4">System Capacity</p>
          <p className="text-3xl font-bold text-white mt-1">{projectData.capacity} <span className="text-sm font-normal">kWp</span></p>
          <p className="text-xs text-panel-500 mt-2">Peak power output</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-green-500/20 to-emerald-400/20 border border-green-500/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <Battery className="w-8 h-8 text-green-400" />
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-panel-400 text-sm mt-4">Batteries</p>
          <p className="text-3xl font-bold text-white mt-1">{projectData.numBatteries}</p>
          <p className="text-xs text-panel-500 mt-2">{projectData.batteryCapacity}Ah each</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-500/20 to-pink-400/20 border border-purple-500/30 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <DollarSign className="w-8 h-8 text-purple-400" />
            <TrendingUp className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-panel-400 text-sm mt-4">Investment</p>
          <p className="text-3xl font-bold text-white mt-1">${projectData.totalInvestment.toLocaleString()}</p>
          <p className="text-xs text-panel-500 mt-2">{projectData.paybackPeriod} years payback</p>
        </motion.div>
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
          <h3 className="text-lg font-semibold text-white mb-6">Energy Production vs Consumption</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF6B35" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCons" x1="0" y1="0" x2="0" y2="1">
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
                <Area type="monotone" dataKey="production" stroke="#FF6B35" strokeWidth={2} fillOpacity={1} fill="url(#colorProd)" name="Production (kWh)" />
                <Area type="monotone" dataKey="consumption" stroke="#2196F3" strokeWidth={2} fillOpacity={1} fill="url(#colorCons)" name="Consumption (kWh)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Energy Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">Energy Sources</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={energyDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {energyDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1E1E1E', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {energyDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-panel-300">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* System Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">System Configuration</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-panel-400 text-sm">Panel Power</p>
            <p className="text-xl font-semibold text-white mt-1">{projectData.panelPower}W</p>
          </div>
          <div>
            <p className="text-panel-400 text-sm">Monthly Consumption</p>
            <p className="text-xl font-semibold text-white mt-1">{projectData.monthlyConsumption} kWh</p>
          </div>
          <div>
            <p className="text-panel-400 text-sm">Daily Average</p>
            <p className="text-xl font-semibold text-white mt-1">{projectData.dailyConsumption} kWh</p>
          </div>
          <div>
            <p className="text-panel-400 text-sm">Irradiation (HSP)</p>
            <p className="text-xl font-semibold text-white mt-1">{projectData.irradiation}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
