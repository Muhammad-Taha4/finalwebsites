import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Calendar, User, Clock, Phone, Search, MoreHorizontal } from 'lucide-react'

export default function AdminAppointments() {
    const [appointments, setAppointments] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        fetchAppointments()
    }, [])

    const fetchAppointments = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .order('scheduled_at', { ascending: false })

        if (!error) setAppointments(data || [])
        setLoading(false)
    }

    const filteredAppointments = appointments.filter(app =>
        app.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.practice_name?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const updateStatus = async (id: string, newStatus: string) => {
        const { error } = await supabase
            .from('appointments')
            .update({ status: newStatus })
            .eq('id', id)

        if (!error) fetchAppointments()
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Appointments</h2>
                    <p className="text-sm text-gray-500">View and manage scheduled consultation calls</p>
                </div>
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by patient or practice..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e40af] focus:border-transparent outline-none"
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Name / Practice</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Date & Time</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Contact</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Status</th>
                                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e40af] mx-auto mb-2"></div>
                                        Loading appointments...
                                    </td>
                                </tr>
                            ) : filteredAppointments.length > 0 ? filteredAppointments.map((app) => (
                                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                                                <User size={20} />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">{app.full_name}</p>
                                                <p className="text-xs text-gray-500">{app.practice_name || 'N/A'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col text-sm text-gray-600">
                                            <div className="flex items-center gap-2"><Calendar size={14} /> {new Date(app.scheduled_at).toLocaleDateString()}</div>
                                            <div className="flex items-center gap-2 mt-1"><Clock size={14} /> {new Date(app.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col text-sm text-gray-600">
                                            <div className="flex items-center gap-2 mb-1"><Phone size={14} /> {app.phone}</div>
                                            <div className="text-xs text-gray-400">{app.email}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={app.status || 'pending'}
                                            onChange={(e) => updateStatus(app.id, e.target.value)}
                                            className={`text-[10px] font-bold uppercase py-1 px-2 rounded-full border-none focus:ring-0 cursor-pointer ${app.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                                                    app.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="confirmed">Confirmed</option>
                                            <option value="completed">Completed</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-gray-400 hover:text-[#1e40af] hover:bg-blue-50 rounded-lg transition-colors">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500 italic">
                                        No appointments found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
