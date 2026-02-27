import { useState } from 'react'
import { Save, Globe, Mail, Phone, MapPin, Share2, Shield } from 'lucide-react'
import { Button } from '../../components/ui/Button'

export default function AdminSettings() {
    const [loading, setLoading] = useState(false)
    const [settings, setSettings] = useState({
        siteName: 'Cure Bridge',
        siteEmail: 'Info@curebridgercm.com',
        sitePhone: '(738) 201-1202',
        address: '1209 MOUNTAIN ROAD PL NE STE R, ALBUQUERQUE, NM 87110',
        facebook: 'https://facebook.com/curebridge',
        twitter: 'https://twitter.com/curebridge',
        linkedin: 'https://linkedin.com/company/curebridge',
        maintenanceMode: false
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            alert('Settings saved successfully!')
        }, 800)
    }

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Site Settings</h2>
                <p className="text-sm text-gray-500">Global configuration for the Cure Bridge platform</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* General Settings */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
                        <Globe size={18} className="text-[#1e40af]" />
                        <h3 className="font-bold text-gray-900">General Information</h3>
                    </div>
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Company Name</label>
                            <input
                                type="text"
                                value={settings.siteName}
                                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Primary Contact Email</label>
                            <input
                                type="email"
                                value={settings.siteEmail}
                                onChange={(e) => setSettings({ ...settings, siteEmail: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Display Phone Number</label>
                            <input
                                type="text"
                                value={settings.sitePhone}
                                onChange={(e) => setSettings({ ...settings, sitePhone: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Office Address</label>
                            <input
                                type="text"
                                value={settings.address}
                                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Social Media */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
                        <Share2 size={18} className="text-[#1e40af]" />
                        <h3 className="font-bold text-gray-900">Social Presence</h3>
                    </div>
                    <div className="p-8 space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="w-24 text-sm font-bold text-gray-500">Facebook</span>
                            <input
                                type="url"
                                value={settings.facebook}
                                onChange={(e) => setSettings({ ...settings, facebook: e.target.value })}
                                className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] outline-none text-sm"
                            />
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="w-24 text-sm font-bold text-gray-500">Twitter</span>
                            <input
                                type="url"
                                value={settings.twitter}
                                onChange={(e) => setSettings({ ...settings, twitter: e.target.value })}
                                className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] outline-none text-sm"
                            />
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="w-24 text-sm font-bold text-gray-500">LinkedIn</span>
                            <input
                                type="url"
                                value={settings.linkedin}
                                onChange={(e) => setSettings({ ...settings, linkedin: e.target.value })}
                                className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] outline-none text-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* Security */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
                        <Shield size={18} className="text-[#1e40af]" />
                        <h3 className="font-bold text-gray-900">Site Status</h3>
                    </div>
                    <div className="p-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-bold text-gray-900">Maintenance Mode</p>
                                <p className="text-sm text-gray-500">Enable this to show a maintenance page to all users</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
                                className={`w-14 h-7 rounded-full transition-colors relative ${settings.maintenanceMode ? 'bg-red-500' : 'bg-gray-200'}`}
                            >
                                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${settings.maintenanceMode ? 'left-8' : 'left-1'}`} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <Button type="submit" variant="accent" size="lg" disabled={loading} className="gap-2">
                        <Save size={20} />
                        {loading ? 'Saving Changes...' : 'Save All Settings'}
                    </Button>
                </div>
            </form>
        </div>
    )
}
