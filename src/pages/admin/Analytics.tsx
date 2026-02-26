import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { BarChart3, TrendingUp, Users, MousePointer2, Calendar, Layout } from 'lucide-react'

export default function AdminAnalytics() {
    const [stats, setStats] = useState({
        totalViews: 12450,
        conversionRate: 3.2,
        avgSession: '4m 12s',
        bounceRate: 42
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Simulated fetch for analytics
        const timer = setTimeout(() => setLoading(false), 800)
        return () => clearTimeout(timer)
    }, [])

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e40af]"></div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Analytics & Reports</h2>
                <p className="text-sm text-gray-500">Track website performance and user engagement metrics</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Page Views', value: stats.totalViews.toLocaleString(), icon: Layout, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Conversion Rate', value: stats.conversionRate + '%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Avg. Session', value: stats.avgSession, icon: MousePointer2, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Bounce Rate', value: stats.bounceRate + '%', icon: BarChart3, color: 'text-orange-600', bg: 'bg-orange-50' },
                ].map((item) => (
                    <div key={item.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${item.bg} ${item.color}`}>
                            <item.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{item.label}</p>
                            <p className="text-2xl font-black text-primary">{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-80 flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="font-bold text-lg">Traffic Overview</h3>
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                            <Calendar size={14} /> Last 30 Days
                        </div>
                    </div>
                    <div className="flex-grow flex items-end gap-2 px-4">
                        {[40, 60, 45, 70, 55, 80, 65, 90, 75, 100, 85, 95].map((h, i) => (
                            <div key={i} className="flex-1 bg-blue-100 rounded-t-lg hover:bg-[#1e40af] transition-colors cursor-pointer group relative" style={{ height: `${h}%` }}>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                    {h * 123} views
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">
                        <span>Week 1</span>
                        <span>Week 2</span>
                        <span>Week 3</span>
                        <span>Week 4</span>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-80">
                    <h3 className="font-bold text-lg mb-8">Top Traffic Sources</h3>
                    <div className="space-y-6">
                        {[
                            { name: 'Direct Traffic', value: 45, color: 'bg-blue-600' },
                            { name: 'Organic Search', value: 30, color: 'bg-green-600' },
                            { name: 'Social Media', value: 15, color: 'bg-purple-600' },
                            { name: 'Referrals', value: 10, color: 'bg-orange-600' }
                        ].map(source => (
                            <div key={source.name} className="space-y-2">
                                <div className="flex justify-between text-sm font-bold">
                                    <span className="text-gray-600">{source.name}</span>
                                    <span className="text-primary">{source.value}%</span>
                                </div>
                                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                    <div className={`h-full ${source.color}`} style={{ width: `${source.value}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
