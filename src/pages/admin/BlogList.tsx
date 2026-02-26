import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Plus, Edit, Trash2, Eye, Search, FileText } from 'lucide-react'
import { Button } from '../../components/ui/Button'

export default function BlogList() {
    const [blogs, setBlogs] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        fetchBlogs()
    }, [])

    const fetchBlogs = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .order('created_at', { ascending: false })

        if (!error) setBlogs(data || [])
        setLoading(false)
    }

    const deleteBlog = async (id: string) => {
        if (!confirm('Are you sure you want to delete this blog post?')) return

        const { error } = await supabase
            .from('blog_posts')
            .delete()
            .eq('id', id)

        if (!error) {
            setBlogs(blogs.filter(b => b.id !== id))
            alert('Blog deleted successfully!')
        } else {
            alert('Error deleting blog: ' + error.message)
        }
    }

    const toggleStatus = async (id: string, currentStatus: string) => {
        const newStatus = currentStatus === 'published' ? 'draft' : 'published'
        const { error } = await supabase
            .from('blog_posts')
            .update({
                status: newStatus,
                published_at: newStatus === 'published' ? new Date().toISOString() : null
            })
            .eq('id', id)

        if (!error) fetchBlogs()
    }

    const filteredBlogs = blogs.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.category.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative flex-1 w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search blogs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1e40af] focus:border-transparent outline-none"
                    />
                </div>
                <Link to="/admin/blogs/new" className="w-full sm:w-auto">
                    <Button variant="accent" className="w-full flex items-center justify-center gap-2">
                        <Plus size={20} />
                        New Blog Post
                    </Button>
                </Link>
            </div>

            {/* Blog Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Title</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Category</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Views</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Date</th>
                                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e40af] mx-auto mb-2"></div>
                                        Loading blog posts...
                                    </td>
                                </tr>
                            ) : filteredBlogs.length > 0 ? filteredBlogs.map((blog) => (
                                <tr key={blog.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 min-w-[200px]">
                                        <div className="flex items-center gap-3">
                                            {blog.featured_image ? (
                                                <img src={blog.featured_image} alt="" className="w-12 h-12 rounded object-cover shadow-sm" />
                                            ) : (
                                                <div className="w-12 h-12 rounded bg-gray-100 flex items-center justify-center text-gray-400">
                                                    <FileText size={20} />
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-semibold text-gray-900 leading-tight">{blog.title}</p>
                                                <p className="text-xs text-gray-500 mt-1 line-clamp-1">{blog.excerpt}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <span className="px-2 py-1 bg-blue-50 text-[#1e40af] text-[10px] font-bold uppercase rounded-md">
                                            {blog.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => toggleStatus(blog.id, blog.status)}
                                            className={`px-2 py-1 text-[10px] font-bold uppercase rounded-full ${blog.status === 'published'
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                } transition-colors`}
                                        >
                                            {blog.status}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{blog.views || 0}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {new Date(blog.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-1">
                                            <Link to={`/resources/${blog.slug}`} target="_blank">
                                                <button title="View on Site" className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                                    <Eye size={18} />
                                                </button>
                                            </Link>
                                            <Link to={`/admin/blogs/edit/${blog.id}`}>
                                                <button title="Edit" className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                                                    <Edit size={18} />
                                                </button>
                                            </Link>
                                            <button
                                                title="Delete"
                                                onClick={() => deleteBlog(blog.id)}
                                                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500 italic">
                                        No blog posts found. Click "New Blog Post" to create your first article.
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
