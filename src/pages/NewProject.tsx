import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Save, 
  Sun, 
  Home, 
  Zap, 
  MapPin, 
  Settings, 
  Battery, 
  DollarSign,
  CheckCircle,
  ChevronRight
} from 'lucide-react';

interface FormData {
  projectName: string;
  clientName: string;
  monthlyConsumption: string;
  irradiation: string;
  panelPower: string;
  performanceRatio: string;
  batteryCapacity: string;
  batteryVoltage: string;
  autonomyDays: string;
  dod: string;
  energyTariff: string;
}

const sections = [
  { id: 'info', title: 'Project Info', icon: Home },
  { id: 'consumption', title: 'Consumption', icon: Zap },
  { id: 'location', title: 'Location', icon: MapPin },
  { id: 'system', title: 'System', icon: Settings },
  { id: 'battery', title: 'Battery', icon: Battery },
  { id: 'economics', title: 'Economics', icon: DollarSign },
];

export default function NewProject() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    projectName: '',
    clientName: '',
    monthlyConsumption: '',
    irradiation: '5.5',
    panelPower: '450',
    performanceRatio: '0.85',
    batteryCapacity: '100',
    batteryVoltage: '12',
    autonomyDays: '1',
    dod: '0.5',
    energyTariff: '0.15',
  });

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateProgress = () => {
    const filled = Object.values(formData).filter(v => v !== '').length;
    return Math.round((filled / Object.values(formData).length) * 100);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.projectName && formData.clientName;
      case 1:
        return formData.monthlyConsumption;
      case 2:
        return formData.irradiation;
      case 3:
        return formData.panelPower && formData.performanceRatio;
      case 4:
        return formData.batteryCapacity && formData.batteryVoltage;
      case 5:
        return formData.energyTariff;
      default:
        return true;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/projects')}
          className="p-2 bg-surface-cardDark/50 rounded-xl hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-2xl font-display font-bold text-white">New Solar Project</h1>
          <p className="text-panel-400">Configure your solar panel system</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-panel-400">Progress</span>
          <span className="text-sm text-solar-400 font-medium">{calculateProgress()}%</span>
        </div>
        <div className="progress-bar">
          <motion.div 
            className="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${calculateProgress()}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Steps Sidebar */}
        <div className="col-span-1 space-y-2">
          {sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => setCurrentStep(index)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                currentStep === index 
                  ? 'bg-solar-gradient text-white shadow-solar' 
                  : 'bg-surface-cardDark/50 text-panel-300 hover:bg-white/5'
              }`}
            >
              <section.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{section.title}</span>
            </button>
          ))}
        </div>

        {/* Form Content */}
        <div className="col-span-4">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface-cardDark/50 border border-white/5 rounded-2xl p-8"
          >
            {/* Step Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-solar-gradient rounded-xl flex items-center justify-center">
                {currentStep === 0 && <Home className="w-6 h-6 text-white" />}
                {currentStep === 1 && <Zap className="w-6 h-6 text-white" />}
                {currentStep === 2 && <MapPin className="w-6 h-6 text-white" />}
                {currentStep === 3 && <Settings className="w-6 h-6 text-white" />}
                {currentStep === 4 && <Battery className="w-6 h-6 text-white" />}
                {currentStep === 5 && <DollarSign className="w-6 h-6 text-white" />}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">{sections[currentStep].title}</h2>
                <p className="text-sm text-panel-400">Step {currentStep + 1} of {sections.length}</p>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              {currentStep === 0 && (
                <>
                  <div>
                    <label className="block text-sm text-panel-300 mb-2">Project Name</label>
                    <input
                      type="text"
                      value={formData.projectName}
                      onChange={(e) => updateField('projectName', e.target.value)}
                      placeholder="e.g., Residential Solar System"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-panel-300 mb-2">Client Name</label>
                    <input
                      type="text"
                      value={formData.clientName}
                      onChange={(e) => updateField('clientName', e.target.value)}
                      placeholder="e.g., John Smith"
                      className="input-field"
                    />
                  </div>
                </>
              )}

              {currentStep === 1 && (
                <div>
                  <label className="block text-sm text-panel-300 mb-2">Monthly Consumption (kWh)</label>
                  <input
                    type="number"
                    value={formData.monthlyConsumption}
                    onChange={(e) => updateField('monthlyConsumption', e.target.value)}
                    placeholder="e.g., 500"
                    className="input-field"
                  />
                  <p className="text-xs text-panel-500 mt-2">Average monthly electricity consumption</p>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <label className="block text-sm text-panel-300 mb-2">Solar Irradiation (HSP)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.irradiation}
                    onChange={(e) => updateField('irradiation', e.target.value)}
                    placeholder="e.g., 5.5"
                    className="input-field"
                  />
                  <p className="text-xs text-panel-500 mt-2">Peak Sun Hours at your location</p>
                </div>
              )}

              {currentStep === 3 && (
                <>
                  <div>
                    <label className="block text-sm text-panel-300 mb-2">Panel Power (W)</label>
                    <input
                      type="number"
                      value={formData.panelPower}
                      onChange={(e) => updateField('panelPower', e.target.value)}
                      placeholder="e.g., 450"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-panel-300 mb-2">Performance Ratio (0-1)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.performanceRatio}
                      onChange={(e) => updateField('performanceRatio', e.target.value)}
                      placeholder="e.g., 0.85"
                      className="input-field"
                    />
                  </div>
                </>
              )}

              {currentStep === 4 && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-panel-300 mb-2">Battery Capacity (Ah)</label>
                      <input
                        type="number"
                        value={formData.batteryCapacity}
                        onChange={(e) => updateField('batteryCapacity', e.target.value)}
                        placeholder="e.g., 100"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-panel-300 mb-2">Battery Voltage (V)</label>
                      <input
                        type="number"
                        value={formData.batteryVoltage}
                        onChange={(e) => updateField('batteryVoltage', e.target.value)}
                        placeholder="e.g., 12"
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-panel-300 mb-2">Autonomy Days</label>
                      <input
                        type="number"
                        value={formData.autonomyDays}
                        onChange={(e) => updateField('autonomyDays', e.target.value)}
                        placeholder="e.g., 3"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-panel-300 mb-2">Depth of Discharge</label>
                      <input
                        type="number"
                        step="0.1"
                        value={formData.dod}
                        onChange={(e) => updateField('dod', e.target.value)}
                        placeholder="e.g., 0.8"
                        className="input-field"
                      />
                    </div>
                  </div>
                </>
              )}

              {currentStep === 5 && (
                <div>
                  <label className="block text-sm text-panel-300 mb-2">Energy Tariff ($/kWh)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.energyTariff}
                    onChange={(e) => updateField('energyTariff', e.target.value)}
                    placeholder="e.g., 0.15"
                    className="input-field"
                  />
                  <p className="text-xs text-panel-500 mt-2">Current electricity cost per kilowatt-hour</p>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
              <button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className={`px-6 py-3 rounded-xl font-medium transition-colors ${
                  currentStep === 0 
                    ? 'text-panel-500 cursor-not-allowed' 
                    : 'text-panel-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Previous
              </button>

              {currentStep < sections.length - 1 ? (
                <button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  disabled={!isStepValid()}
                  className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/projects')}
                  className="btn-primary flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Save Project
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
