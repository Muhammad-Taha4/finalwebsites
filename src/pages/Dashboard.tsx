import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogOut, User, Mail, Phone, Building, Calendar, Activity } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
    const { user, signOut } = useAuth()
    const [profile, setProfile] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        if (!user) {
            navigate('/login')
            return
        }

        const fetchProfile = async () => {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single()

            if (data) setProfile(data)
            setLoading(false)
        }

        fetchProfile()
    }, [user, navigate])

    const handleSignOut = async () => {
        await signOut()
        navigate('/')
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1e40af] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                            <img
                                src="/logo.png"
                                alt="Cure Bridge RCM"
                                className="h-10 w-auto"
                            />
                        </Link>
                        <button
                            onClick={handleSignOut}
                            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        >
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    {/* Welcome Card */}
                    <div className="bg-gradient-to-r from-[#1e40af] to-[#1d4ed8] rounded-2xl p-8 text-white">
                        <h2 className="text-3xl font-bold mb-2">
                            Welcome back, {profile?.full_name || user?.email?.split('@')[0] || 'User'}!
                        </h2>
                        <p className="text-blue-100">
                            Manage your practice billing and revenue cycle from your dashboard
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">Total Collections</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        ${profile?.monthly_collections?.toLocaleString() || '0'}
                                    </p>
                                </div>
                                <Activity className="text-green-500" size={32} />
                            </div>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">Providers</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {profile?.number_of_providers || 1}
                                    </p>
                                </div>
                                <User className="text-blue-500" size={32} />
                            </div>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">Account Status</p>
                                    <p className="text-2xl font-bold text-green-600 capitalize">
                                        {profile?.status || 'Active'}
                                    </p>
                                </div>
                                <Calendar className="text-purple-500" size={32} />
                            </div>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">Specialty</p>
                                    <p className="text-lg font-bold text-gray-900">
                                        {profile?.specialty || 'N/A'}
                                    </p>
                                </div>
                                <Building className="text-orange-500" size={32} />
                            </div>
                        </div>
                    </div>

                    {/* Profile Information */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex items-start gap-3">
                                <User className="text-gray-400 mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-500">Full Name</p>
                                    <p className="font-semibold text-gray-900">{profile?.full_name || 'Not provided'}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail className="text-gray-400 mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-500">Email</p>
                                    <p className="font-semibold text-gray-900">{profile?.email || user?.email}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="text-gray-400 mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-500">Phone</p>
                                    <p className="font-semibold text-gray-900">{profile?.phone || 'Not provided'}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Building className="text-gray-400 mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-500">Practice Name</p>
                                    <p className="font-semibold text-gray-900">{profile?.practice_name || 'Not provided'}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <p className="text-sm text-gray-500">
                                Account created: {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 'N/A'}
                            </p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button className="px-6 py-4 bg-[#1e40af] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors font-semibold">
                                Schedule Consultation
                            </button>
                            <button className="px-6 py-4 border-2 border-[#1e40af] text-[#1e40af] rounded-lg hover:bg-blue-50 transition-colors font-semibold">
                                View Reports
                            </button>
                            <button className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold">
                                Contact Support
                            </button>
                        </div>
                    </div>
                </motion.div>
            </main>
        </div>
    )
}
