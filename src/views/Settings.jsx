import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Bell, User, Monitor, Shield, Zap, Sun, Moon, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

export function Settings() {
  const { theme, setTheme, settings, updateSettings } = useDashboard();
  const [activeSettingsTab, setActiveSettingsTab] = React.useState('Appearance');
  const [isSaving, setIsSaving] = React.useState(false);
  const [saveStatus, setSaveStatus] = React.useState(null);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    }, 1000);
  };

  const themes = [
    { id: 'light', name: 'Light Mode', icon: Sun, color: 'bg-white border-slate-200 text-slate-900' },
    { id: 'navy', name: 'Midnight Navy', icon: Moon, color: 'bg-[#1C2E5A] border-white/20 text-white' },
    { id: 'black', name: 'OLED Black', icon: Palette, color: 'bg-black border-white/30 text-white' },
  ];

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8 max-w-4xl mx-auto py-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-medium tracking-tight">Settings</h2>
          <p className="text-textSecondary">Manage your dashboard preferences and account security.</p>
        </div>
        
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className={cn(
            "px-6 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center gap-2",
            isSaving ? "bg-accent/50 cursor-not-allowed" : "bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20 active:scale-95"
          )}
        >
          {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <AnimatePresence>
        {saveStatus === 'success' && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 bg-success/10 border border-success/20 rounded-xl text-success text-sm font-medium flex items-center gap-3"
          >
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            Your settings have been updated successfully.
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <nav className="flex flex-col gap-1 p-1 bg-surface rounded-2xl border border-border">
            {['Profile', 'Appearance', 'Notifications', 'Security'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveSettingsTab(tab)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  activeSettingsTab === tab 
                    ? "bg-accent text-white shadow-md shadow-accent/20" 
                    : "text-textSecondary hover:bg-surface hover:text-textPrimary"
                )}
              >
                {tab === 'Profile' && <User className="w-4 h-4" />}
                {tab === 'Appearance' && <Palette className="w-4 h-4" />}
                {tab === 'Notifications' && <Bell className="w-4 h-4" />}
                {tab === 'Security' && <Shield className="w-4 h-4" />}
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="md:col-span-2">
          {activeSettingsTab === 'Appearance' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-accent" />
                    Appearance Customization
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Visual Theme</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {themes.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setTheme(t.id)}
                          className={cn(
                            "flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300",
                            t.color,
                            theme === t.id ? "border-accent shadow-xl shadow-accent/10" : "border-transparent opacity-60 hover:opacity-100"
                          )}
                        >
                          <t.icon className="w-6 h-6" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{t.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-t border-border">
                    <div className="space-y-0.5">
                      <div className="text-sm font-medium">Compact Interface</div>
                      <div className="text-xs text-textSecondary">Maximizes visible data area.</div>
                    </div>
                    <button 
                      onClick={() => updateSettings({ compactMode: !settings.compactMode })}
                      className={cn(
                        "w-12 h-6 rounded-full transition-all duration-300 relative",
                        settings.compactMode ? "bg-accent" : "bg-textSecondary/20"
                      )}
                    >
                      <motion.div 
                        animate={{ x: settings.compactMode ? 24 : 4 }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                      />
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeSettingsTab === 'Profile' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-accent" />
                    Account Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-6 pb-6 border-b border-border">
                    <div className="w-20 h-20 rounded-full bg-accent/10 border-2 border-accent/20 flex items-center justify-center text-accent text-2xl font-black">
                      JD
                    </div>
                    <div className="space-y-1">
                      <button className="text-sm font-bold text-accent hover:underline">Change Avatar</button>
                      <p className="text-xs text-textSecondary">JPG, PNG or SVG. Max 2MB.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name</label>
                      <input 
                        type="text" 
                        value={settings.userName}
                        onChange={(e) => updateSettings({ userName: e.target.value })}
                        className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-accent outline-none transition-all text-textPrimary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Work Email</label>
                      <input 
                        type="email" 
                        value={settings.email}
                        onChange={(e) => updateSettings({ email: e.target.value })}
                        className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-accent outline-none transition-all text-textPrimary"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeSettingsTab === 'Notifications' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-accent" />
                    Notification Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { id: 'email', label: 'Email Notifications', desc: 'Receive daily summary of analytics.' },
                    { id: 'browser', label: 'Browser Alerts', desc: 'Real-time alerts for critical events.' },
                    { id: 'mobile', label: 'Mobile Push', desc: 'Stay updated on the go.' },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium">{item.label}</div>
                        <div className="text-xs text-textSecondary">{item.desc}</div>
                      </div>
                      <button className="w-12 h-6 rounded-full bg-accent relative">
                        <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeSettingsTab === 'Security' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-accent" />
                    Security Controls
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <button className="w-full py-3 px-4 bg-accent/10 text-accent rounded-xl text-sm font-bold hover:bg-accent/20 transition-colors">
                      Enable Two-Factor Authentication (2FA)
                    </button>
                    <button className="w-full py-3 px-4 border border-border text-textPrimary rounded-xl text-sm font-bold hover:bg-surface transition-colors">
                      Reset Password
                    </button>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-textSecondary text-center">
                      PulseIQ uses military-grade encryption for all your data.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
