import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Search, Download, Eye, Trash2, Filter, Mail, Phone, Calendar } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Contacts() {
    const [contacts, setContacts] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [selectedContact, setSelectedContact] = useState<any>(null)

    useEffect(() => {
        fetchContacts()
    }, [statusFilter])

    const fetchContacts = async () => {
        setLoading(true)
        let query = supabase
            .from('contact_submissions')
            .select('*')
            .order('created_at', { ascending: false })

        if (statusFilter !== 'all') {
            query = query.eq('status', statusFilter)
        }

        const { data, error } = await query
        if (!error) setContacts(data || [])
        setLoading(false)
    }

    const updateStatus = async (id: string, newStatus: string) => {
        const { error } = await supabase
            .from('contact_submissions')
            .update({ status: newStatus })
            .eq('id', id)

        if (!error) {
            setContacts(contacts.map(c => c.id === id ? { ...c, status: newStatus } : c))
            if (selectedContact?.id === id) {
                setSelectedContact({ ...selectedContact, status: newStatus })
            }
        }
    }

    const deleteContact = async (id: string) => {
        if (!confirm('Are you sure you want to delete this submission?')) return
        const { error } = await supabase.from('contact_submissions').delete().eq('id', id)
        if (!error) {
            setContacts(contacts.filter(c => c.id !== id))
            if (selectedContact?.id === id) setSelectedContact(null)
        }
    }

    const exportCSV = () => {
        const headers = ['Name', 'Email', 'Phone', 'Practice', 'Specialty', 'Providers', 'Status', 'Message', 'Date']
        const csvContent = [
            headers.join(','),
            ...contacts.map(c => [
                `"${c.full_name}"`,
                `"${c.email}"`,
                `"${c.phone}"`,
                `"${c.practice_name}"`,
                `"${c.specialty}"`,
                `"${c.number_of_providers}"`,
                `"${c.status || 'new'}"`,
                `"${(c.message || '').replace(/"/g, '""')}"`,
                `"${new Date(c.created_at).toLocaleString()}"`
            ].join(','))
        ].join('\n')

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.setAttribute('href', url)
        link.setAttribute('download', `curebridge-contacts-${new Date().toISOString().split('T')[0]}.csv`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    const filteredContacts = contacts.filter(contact =>
        contact.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.practice_name?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const statusColors: Record<string, string> = {
        new: 'bg-green-100 text-green-700 border-green-200',
        contacted: 'bg-blue-100 text-blue-700 border-blue-200',
        converted: 'bg-purple-100 text-purple-700 border-purple-200',
        closed: 'bg-gray-100 text-gray-700 border-gray-200'
    }

    return (
        <div className="space-y-6">
            {/* Filters Bar */}
            <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, email or practice..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] focus:border-transparent outline-none text-sm transition-all"
                    />
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                        <Filter size={16} />
                        <span>Filter:</span>
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-[#1e40af] outline-none"
                    >
                        <option value="all">All Submissions</option>
                        <option value="new">New / Unread</option>
                        <option value="contacted">Contacted</option>
                        <option value="converted">Converted</option>
                        <option value="closed">Closed</option>
                    </select>

                    <button
                        onClick={exportCSV}
                        className="flex items-center gap-2 px-4 py-2 bg-[#10b981] text-white rounded-lg hover:bg-[#059669] transition-colors text-sm font-bold ml-auto md:ml-0"
                    >
                        <Download size={16} />
                        <span className="hidden sm:inline">Export CSV</span>
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Main Table List */}
                <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Client Info</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Practice</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {loading ? (
                                    <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-400">Loading contacts...</td></tr>
                                ) : filteredContacts.length > 0 ? filteredContacts.map((contact) => (
                                    <tr
                                        key={contact.id}
                                        onClick={() => setSelectedContact(contact)}
                                        className={`group hover:bg-blue-50/50 cursor-pointer transition-colors ${selectedContact?.id === contact.id ? 'bg-blue-50' : ''}`}
                                    >
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-bold text-gray-900">{contact.full_name}</p>
                                                <p className="text-xs text-gray-500">{contact.email}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium text-gray-900">{contact.practice_name}</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase">{contact.specialty}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full border ${statusColors[contact.status || 'new']}`}>
                                                {contact.status || 'new'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                                            {new Date(contact.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-1">
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); setSelectedContact(contact); }}
                                                    className="p-2 text-gray-400 hover:text-[#1e40af] hover:bg-white rounded-lg transition-all"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">No submissions found matching your filters.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Contact Details Side Panel */}
                <AnimatePresence>
                    {selectedContact && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="w-full lg:w-96 bg-white rounded-xl shadow-lg border border-gray-200 p-6 flex flex-col h-fit sticky top-24"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-gray-900">Submission Details</h3>
                                <button onClick={() => setSelectedContact(null)} className="text-gray-400 hover:text-gray-600">
                                    <Trash2 size={18} className="hover:text-red-500 transition-colors" onClick={(e) => { e.stopPropagation(); deleteContact(selectedContact.id); }} />
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* Main Header */}
                                <div className="pb-6 border-b border-gray-100">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Full Name</p>
                                    <p className="text-xl font-black text-primary">{selectedContact.full_name}</p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        <a href={`mailto:${selectedContact.email}`} className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-bold text-gray-600 transition-colors">
                                            <Mail size={14} /> Email
                                        </a>
                                        <a href={`tel:${selectedContact.phone}`} className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs font-bold text-gray-600 transition-colors">
                                            <Phone size={14} /> Call
                                        </a>
                                    </div>
                                </div>

                                {/* Info Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Practice</p>
                                        <p className="text-sm font-bold text-gray-800">{selectedContact.practice_name}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Specialty</p>
                                        <p className="text-sm font-bold text-gray-800">{selectedContact.specialty}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Providers</p>
                                        <p className="text-sm font-bold text-gray-800">{selectedContact.number_of_providers || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Submitted</p>
                                        <p className="text-sm font-bold text-gray-800">{new Date(selectedContact.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Inquiry Message</p>
                                    <p className="text-sm text-gray-700 leading-relaxed italic">
                                        "{selectedContact.message || 'No message provided.'}"
                                    </p>
                                </div>

                                {/* Status Management */}
                                <div className="pt-6 border-t border-gray-100">
                                    <p className="text-xs font-bold text-gray-400 uppercase mb-3 text-center">Update Pipeline Status</p>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['new', 'contacted', 'converted', 'closed'].map((status) => (
                                            <button
                                                key={status}
                                                onClick={() => updateStatus(selectedContact.id, status)}
                                                className={`px-3 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all border ${selectedContact.status === status
                                                        ? 'bg-[#1e40af] text-white border-transparent shadow-lg'
                                                        : 'bg-white text-gray-400 border-gray-200 hover:border-[#1e40af] hover:text-[#1e40af]'
                                                    }`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
