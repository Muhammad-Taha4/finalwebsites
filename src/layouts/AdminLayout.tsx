import { useState, useEffect } from 'react'
import { Link, useLocation, Navigate, Outlet } from 'react-router-dom'
import {
    LayoutDashboard,
    FileText,
    Users,
    Calendar,
    Mail,
    MessageSquare,
    Settings,
    BarChart3,
    LogOut,
    Menu,
    X
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const location = useLocation()
    const { user, signOut } = useAuth()
    const [userRole, setUserRole] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    // Check if user is admin
    useEffect(() => {
        const checkAdmin = async () => {
            if (!user) {
                setLoading(false)
                return
            }

            const { data } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', user.id)
                .single()

            setUserRole(data?.role || 'user')
            setLoading(false)
        }
        checkAdmin()
    }, [user])

    if (!user && !loading) return <Navigate to="/admin/login" />
    if (!loading && userRole !== 'admin') return <Navigate to="/" />

    const navigation = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Blog Posts', href: '/admin/blogs', icon: FileText },
        { name: 'Contacts', href: '/admin/contacts', icon: MessageSquare },
        { name: 'Appointments', href: '/admin/appointments', icon: Calendar },
        { name: 'Users', href: '/admin/users', icon: Users },
        { name: 'Newsletter', href: '/admin/newsletter', icon: Mail },
        { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
        { name: 'Settings', href: '/admin/settings', icon: Settings },
    ]

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-gray-100">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1e40af]"></div>
            </div>
        )
    }

    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden">
            {/* Sidebar */}
            <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-[#0a1628] transition-all duration-300 flex flex-col z-20`}>
                {/* Logo */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
                    {sidebarOpen && (
                        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                            <img
                                src="/logo.png"
                                alt="Cure Bridge Admin"
                                className="h-8 w-auto"
                            />
                        </Link>
                    )}
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white p-1 hover:bg-white/10 rounded">
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {navigation.map((item) => {
                        const Icon = item.icon
                        const isActive = location.pathname === item.href || (item.href !== '/admin/dashboard' && location.pathname.startsWith(item.href))
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive
                                    ? 'bg-[#1e40af] text-white'
                                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                <Icon size={20} className="flex-shrink-0" />
                                {sidebarOpen && <span className="font-medium">{item.name}</span>}
                            </Link>
                        )
                    })}
                </nav>

                {/* Logout */}
                <div className="p-3 border-t border-white/10">
                    <button
                        onClick={() => signOut()}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                    >
                        <LogOut size={20} className="flex-shrink-0" />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
                    <h1 className="text-xl font-bold text-gray-800 truncate">
                        {navigation.find(n => location.pathname.startsWith(n.href))?.name || 'Admin'}
                    </h1>
                    <div className="flex items-center gap-4">
                        <div className="text-sm text-gray-600 hidden sm:block">{user?.email}</div>
                        <div className="w-10 h-10 bg-[#1e40af] rounded-full flex items-center justify-center text-white font-bold">
                            {user?.email?.[0].toUpperCase()}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
