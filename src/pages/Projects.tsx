import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical,
  Sun,
  Battery,
  Zap,
  Calendar,
  ArrowRight,
  Grid,
  List
} from 'lucide-react';

interface Project {
  id: number;
  name: string;
  client: string;
  panels: number;
  capacity: number;
  status: 'new' | 'in_progress' | 'completed';
  date: string;
  investment: number;
}

const projects: Project[] = [
  { id: 1, name: 'Residencial Smith', client: 'John Smith', panels: 12, capacity: 5.4, status: 'completed', date: '2024-01-15', investment: 8500 },
  { id: 2, name: 'Comercial López', client: 'María López', panels: 48, capacity: 21.6, status: 'in_progress', date: '2024-01-20', investment: 28000 },
  { id: 3, name: 'Industrial García', client: 'Carlos García', panels: 96, capacity: 43.2, status: 'new', date: '2024-01-25', investment: 52000 },
  { id: 4, name: 'Oficinas Martínez', client: 'Ana Martínez', panels: 24, capacity: 10.8, status: 'completed', date: '2024-01-10', investment: 15000 },
  { id: 5, name: 'Hotel Solar', client: 'Pedro Hotel', panels: 72, capacity: 32.4, status: 'in_progress', date: '2024-01-22', investment: 42000 },
  { id: 6, name: 'Farmacia Verde', client: 'Laura Farm', panels: 18, capacity: 8.1, status: 'completed', date: '2024-01-08', investment: 12000 },
];

export default function Projects() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.client.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-panel-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10 w-80"
            />
          </div>

          {/* Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-48"
          >
            <option value="all">All Status</option>
            <option value="new">New</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex items-center bg-surface-cardDark/50 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-solar-gradient text-white' : 'text-panel-400 hover:text-white'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-solar-gradient text-white' : 'text-panel-400 hover:text-white'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>

          {/* New Project Button */}
          <Link to="/projects/new">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              New Project
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Projects Grid/List */}
      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface-cardDark/50 border border-white/5 rounded-2xl overflow-hidden card-hover group"
              >
                {/* Card Header */}
                <div className="p-6 border-b border-white/5">
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 bg-solar-gradient rounded-xl flex items-center justify-center shadow-solar">
                      <Sun className="w-7 h-7 text-white" />
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      project.status === 'completed' ? 'status-completed' :
                      project.status === 'in_progress' ? 'status-progress' :
                      'status-new'
                    }`}>
                      {project.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white group-hover:text-solar-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-panel-400 text-sm mt-1">{project.client}</p>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-panel-700/50 rounded-lg flex items-center justify-center">
                        <Zap className="w-4 h-4 text-solar-400" />
                      </div>
                      <div>
                        <p className="text-xs text-panel-400">Panels</p>
                        <p className="text-sm font-semibold text-white">{project.panels}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-panel-700/50 rounded-lg flex items-center justify-center">
                        <Battery className="w-4 h-4 text-eco-400" />
                      </div>
                      <div>
                        <p className="text-xs text-panel-400">Capacity</p>
                        <p className="text-sm font-semibold text-white">{project.capacity} kWp</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2 text-panel-400 text-sm">
                      <Calendar className="w-4 h-4" />
                      {project.date}
                    </div>
                    <span className="text-solar-400 font-semibold">${project.investment.toLocaleString()}</span>
                  </div>
                </div>

                {/* Card Footer */}
                <Link 
                  to={`/projects/${project.id}`}
                  className="block p-4 border-t border-white/5 bg-white/5 hover:bg-solar-500/10 transition-colors text-center"
                >
                  <span className="text-sm text-white font-medium flex items-center justify-center gap-2">
                    View Details <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6 flex items-center justify-between hover:border-solar-500/30 transition-colors"
              >
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-solar-gradient rounded-xl flex items-center justify-center shadow-solar">
                    <Sun className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                    <p className="text-panel-400 text-sm">{project.client}</p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <p className="text-xs text-panel-400">Panels</p>
                    <p className="text-lg font-semibold text-white">{project.panels}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-panel-400">Capacity</p>
                    <p className="text-lg font-semibold text-white">{project.capacity} kWp</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-panel-400">Investment</p>
                    <p className="text-lg font-semibold text-solar-400">${project.investment.toLocaleString()}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    project.status === 'completed' ? 'status-completed' :
                    project.status === 'in_progress' ? 'status-progress' :
                    'status-new'
                  }`}>
                    {project.status.replace('_', ' ')}
                  </span>
                  <Link 
                    to={`/projects/${project.id}`}
                    className="p-3 bg-panel-700/50 rounded-xl hover:bg-solar-500/20 transition-colors"
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
