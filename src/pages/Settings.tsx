import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Database,
  Save,
  Moon,
  Sun,
  Monitor
} from 'lucide-react';

export default function Settings() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('dark');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-white">Settings</h1>
        <p className="text-panel-400 text-sm mt-1">Manage your application preferences</p>
      </div>

      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-panel-700/50 rounded-xl flex items-center justify-center">
            <User className="w-5 h-5 text-panel-300" />
          </div>
          <h2 className="text-lg font-semibold text-white">Profile</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-panel-300 mb-2">Full Name</label>
            <input
              type="text"
              defaultValue="Admin User"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm text-panel-300 mb-2">Email</label>
            <input
              type="email"
              defaultValue="admin@solarkanance.com"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm text-panel-300 mb-2">Company</label>
            <input
              type="text"
              defaultValue="Solar Kanance Inc."
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm text-panel-300 mb-2">Phone</label>
            <input
              type="tel"
              defaultValue="+1 (555) 123-4567"
              className="input-field"
            />
          </div>
        </div>
      </motion.div>

      {/* Appearance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-panel-700/50 rounded-xl flex items-center justify-center">
            <Palette className="w-5 h-5 text-panel-300" />
          </div>
          <h2 className="text-lg font-semibold text-white">Appearance</h2>
        </div>

        <div className="space-y-4">
          <label className="block text-sm text-panel-300 mb-2">Theme</label>
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => setTheme('light')}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                theme === 'light'
                  ? 'border-solar-500 bg-solar-500/10'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <Sun className={`w-5 h-5 ${theme === 'light' ? 'text-solar-400' : 'text-panel-400'}`} />
              <span className={theme === 'light' ? 'text-white' : 'text-panel-300'}>Light</span>
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                theme === 'dark'
                  ? 'border-solar-500 bg-solar-500/10'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <Moon className={`w-5 h-5 ${theme === 'dark' ? 'text-solar-400' : 'text-panel-400'}`} />
              <span className={theme === 'dark' ? 'text-white' : 'text-panel-300'}>Dark</span>
            </button>
            <button
              onClick={() => setTheme('system')}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                theme === 'system'
                  ? 'border-solar-500 bg-solar-500/10'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <Monitor className={`w-5 h-5 ${theme === 'system' ? 'text-solar-400' : 'text-panel-400'}`} />
              <span className={theme === 'system' ? 'text-white' : 'text-panel-300'}>System</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-panel-700/50 rounded-xl flex items-center justify-center">
            <Bell className="w-5 h-5 text-panel-300" />
          </div>
          <h2 className="text-lg font-semibold text-white">Notifications</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <p className="text-white font-medium">Email Notifications</p>
              <p className="text-panel-400 text-sm">Receive email updates about your projects</p>
            </div>
            <button
              onClick={() => setNotifications({ ...notifications, email: !notifications.email })}
              className={`w-12 h-6 rounded-full transition-colors ${
                notifications.email ? 'bg-solar-500' : 'bg-panel-600'
              }`}
            >
              <motion.div
                animate={{ x: notifications.email ? 24 : 0 }}
                className="w-5 h-5 bg-white rounded-full shadow-md"
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <p className="text-white font-medium">Push Notifications</p>
              <p className="text-panel-400 text-sm">Receive push notifications on your device</p>
            </div>
            <button
              onClick={() => setNotifications({ ...notifications, push: !notifications.push })}
              className={`w-12 h-6 rounded-full transition-colors ${
                notifications.push ? 'bg-solar-500' : 'bg-panel-600'
              }`}
            >
              <motion.div
                animate={{ x: notifications.push ? 24 : 0 }}
                className="w-5 h-5 bg-white rounded-full shadow-md"
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
            <div>
              <p className="text-white font-medium">SMS Notifications</p>
              <p className="text-panel-400 text-sm">Receive text messages for important updates</p>
            </div>
            <button
              onClick={() => setNotifications({ ...notifications, sms: !notifications.sms })}
              className={`w-12 h-6 rounded-full transition-colors ${
                notifications.sms ? 'bg-solar-500' : 'bg-panel-600'
              }`}
            >
              <motion.div
                animate={{ x: notifications.sms ? 24 : 0 }}
                className="w-5 h-5 bg-white rounded-full shadow-md"
              />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Data & Storage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-panel-700/50 rounded-xl flex items-center justify-center">
            <Database className="w-5 h-5 text-panel-300" />
          </div>
          <h2 className="text-lg font-semibold text-white">Data & Storage</h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-white/5 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-panel-300">Storage Used</span>
              <span className="text-white font-medium">2.4 GB / 10 GB</span>
            </div>
            <div className="h-2 bg-panel-700/50 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '24%' }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="h-full bg-solar-gradient rounded-full"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-panel-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Database className="w-4 h-4" />
              Export Data
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-colors"
            >
              Clear Cache
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex justify-end"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary flex items-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save Changes
        </motion.button>
      </motion.div>
    </div>
  );
}
