import { Settings, Database, Shield, Server, Activity } from 'lucide-react';

const SystemSettingsPage = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">System Configurations</h1>
        <button className="btn-primary">Save Configurations</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-2">
          <div className="font-semibold text-gray-900 text-lg">Server Environment</div>
          <p className="text-sm text-gray-500">Manage connection URIs, ports, and global deployment variables.</p>
        </div>
        
        <div className="md:col-span-2 card space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4 text-primary-600">
            <Server size={20} />
            <h3 className="font-bold text-gray-800">Deployment Configs</h3>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">PORT</label>
            <input type="text" className="input-field bg-gray-50 focus:ring-0" defaultValue="5000" disabled />
            <p className="text-xs text-gray-400 mt-1">Cannot be modified via UI while instance is running.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Node Environment</label>
            <select className="input-field">
              <option value="development">Development</option>
              <option value="production">Production</option>
              <option value="test">Testing</option>
            </select>
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-2">
          <div className="font-semibold text-gray-900 text-lg">Database Setup</div>
          <p className="text-sm text-gray-500">Configure MongoDB mapping and fallback environments.</p>
        </div>
        
        <div className="md:col-span-2 card space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4 text-primary-600">
            <Database size={20} />
            <h3 className="font-bold text-gray-800">Connection Details</h3>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">MongoDB URI</label>
            <input type="password" className="input-field font-mono" defaultValue="mongodb://127.0.0.1:27017/portfolio-tracker" />
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-2">
          <div className="font-semibold text-gray-900 text-lg">Authentication</div>
          <p className="text-sm text-gray-500">Manage JSON Web Token encryption keys and expiry bounds.</p>
        </div>
        
        <div className="md:col-span-2 card space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4 text-primary-600">
            <Shield size={20} />
            <h3 className="font-bold text-gray-800">Security Vault</h3>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">JWT Secret</label>
            <div className="flex gap-2">
              <input type="password" className="input-field font-mono bg-gray-50" defaultValue="**************" disabled />
              <button className="px-4 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Rotate</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettingsPage;
