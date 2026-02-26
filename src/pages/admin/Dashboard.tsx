import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Users, FileText, Calendar, Mail, TrendingUp, DollarSign } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalBlogs: 0,
        totalContacts: 0,
        totalAppointments: 0,
        totalNewsletter: 0,
        recentContacts: [] as any[],
        recentAppointments: [] as any[]
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchStats()
    }, [])

    const fetchStats = async () => {
        try {
            // Get counts
            const [users, blogs, contacts, appointments, newsletter] = await Promise.all([
                supabase.from('profiles').select('*', { count: 'exact', head: true }),
                supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
                supabase.from('contact_submissions').select('*', { count: 'exact', head: true }),
                supabase.from('appointments').select('*', { count: 'exact', head: true }),
                supabase.from('newsletter_subscriptions').select('*', { count: 'exact', head: true })
            ])

            // Get recent data
            const { data: recentContacts } = await supabase
                .from('contact_submissions')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(5)

            const { data: recentAppointments } = await supabase
                .from('appointments')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(5)

            setStats({
                totalUsers: users.count || 0,
                totalBlogs: blogs.count || 0,
                totalContacts: contacts.count || 0,
                totalAppointments: appointments.count || 0,
                totalNewsletter: newsletter.count || 0,
                recentContacts: recentContacts || [],
                recentAppointments: recentAppointments || []
            })
        } catch (error) {
            console.error('Error fetching stats:', error)
        } finally {
            setLoading(false)
        }
    }

    const statCards = [
        { name: 'Total Users', value: stats.totalUsers, icon: Users, color: 'bg-blue-500', change: '+12%' },
        { name: 'Blog Posts', value: stats.totalBlogs, icon: FileText, color: 'bg-green-500', change: '+3' },
        { name: 'Contacts', value: stats.totalContacts, icon: Mail, color: 'bg-purple-500', change: '+25' },
        { name: 'Appointments', value: stats.totalAppointments, icon: Calendar, color: 'bg-orange-500', change: '+8' },
        { name: 'Newsletter Subs', value: stats.totalNewsletter, icon: TrendingUp, color: 'bg-pink-500', change: '+47' },
        { name: 'Est. Revenue', value: '$125K', icon: DollarSign, color: 'bg-indigo-500', change: '+18%' },
    ]

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e40af]"></div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {statCards.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <motion.div
                            key={stat.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 font-medium">{stat.name}</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                    <p className="text-xs text-green-600 mt-2 font-semibold">{stat.change} this month</p>
                                </div>
                                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center shadow-lg`}>
                                    <Icon className="text-white" size={24} />
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Contacts */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">Recent Contacts</h3>
                        <button className="text-[#1e40af] text-sm font-semibold hover:underline">View All</button>
                    </div>
                    <div className="space-y-3">
                        {stats.recentContacts.length > 0 ? stats.recentContacts.map((contact: any) => (
                            <div key={contact.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-medium text-gray-900">{contact.full_name}</p>
                                    <p className="text-xs text-gray-500">{contact.email}</p>
                                </div>
                                <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded-full ${contact.status === 'new' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                    }`}>
                                    {contact.status || 'new'}
                                </span>
                            </div>
                        )) : (
                            <p className="text-center py-4 text-gray-500 text-sm italic">No recent contacts found</p>
                        )}
                    </div>
                </div>

                {/* Recent Appointments */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">Recent Appointments</h3>
                        <button className="text-[#1e40af] text-sm font-semibold hover:underline">View All</button>
                    </div>
                    <div className="space-y-3">
                        {stats.recentAppointments.length > 0 ? stats.recentAppointments.map((apt: any) => (
                            <div key={apt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-medium text-gray-900">{apt.full_name}</p>
                                    <p className="text-xs text-gray-500">
                                        {new Date(apt.scheduled_at).toLocaleDateString()} at {new Date(apt.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                                <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded-full ${apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {apt.status || 'pending'}
                                </span>
                            </div>
                        )) : (
                            <p className="text-center py-4 text-gray-500 text-sm italic">No recent appointments found</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
