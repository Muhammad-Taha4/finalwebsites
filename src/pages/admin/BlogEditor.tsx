import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { Save, Eye, ArrowLeft, Image as ImageIcon } from 'lucide-react'
import { Button } from '../../components/ui/Button'

export default function BlogEditor() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        category: 'Medical Billing',
        featured_image: '',
        status: 'draft',
        tags: [] as string[]
    })

    useEffect(() => {
        if (id) fetchBlog()
    }, [id])

    const fetchBlog = async () => {
        setFetching(true)
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .eq('id', id)
            .single()

        if (data) {
            setFormData(data)
        } else if (error) {
            console.error('Error fetching blog:', error)
            alert('Could not find the requested blog post.')
            navigate('/admin/blogs')
        }
        setFetching(false)
    }

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '')
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => {
            const newData = { ...prev, [name]: value }
            if (name === 'title' && !id) {
                newData.slug = generateSlug(value)
            }
            return newData
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        const blogData = {
            ...formData,
            published_at: formData.status === 'published' ? new Date().toISOString() : (formData as any).published_at || null,
            updated_at: new Date().toISOString()
        }

        let result
        if (id) {
            result = await supabase
                .from('blog_posts')
                .update(blogData)
                .eq('id', id)
        } else {
            result = await supabase
                .from('blog_posts')
                .insert([{ ...blogData, created_at: new Date().toISOString() }])
        }

        setLoading(false)

        if (!result.error) {
            alert(`Blog ${id ? 'updated' : 'created'} successfully!`)
            navigate('/admin/blogs')
        } else {
            alert('Error saving blog: ' + result.error.message)
        }
    }

    const categories = [
        'Medical Billing',
        'Medical Coding',
        'Credentialing',
        'Compliance',
        'Technology',
        'Practice Management',
        'Revenue Cycle'
    ]

    if (fetching) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e40af]"></div>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/blogs')}
                        className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-200"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{id ? 'Edit' : 'New'} Blog Post</h2>
                        <p className="text-sm text-gray-500">{id ? 'Update your published content' : 'Draft a new article for your readers'}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        onClick={() => window.open(`/resources/${formData.slug}`, '_blank')}
                        variant="outline"
                        disabled={!formData.slug}
                        className="flex items-center gap-2"
                    >
                        <Eye size={18} />
                        Preview
                    </Button>
                    <Button onClick={handleSubmit} variant="accent" disabled={loading} className="flex items-center gap-2">
                        <Save size={18} />
                        {loading ? 'Saving...' : 'Save Post'}
                    </Button>
                </div>
            </div>

            {/* Editor Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8 space-y-6">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Article Title *</label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-lg font-semibold focus:ring-2 focus:ring-[#1e40af] focus:border-transparent outline-none transition-all"
                            placeholder="How to Improve Your Billing Efficiency..."
                        />
                    </div>

                    {/* Slug */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">URL Slug *</label>
                        <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg">
                            <span className="text-gray-400 text-sm">curebridgercm.com/resources/</span>
                            <input
                                type="text"
                                name="slug"
                                required
                                value={formData.slug}
                                onChange={handleChange}
                                className="flex-1 bg-transparent border-none p-0 text-sm font-medium focus:ring-0 outline-none text-[#1e40af]"
                                placeholder="article-url-slug"
                            />
                        </div>
                    </div>

                    {/* Category & Status */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Category *</label>
                            <select
                                name="category"
                                required
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] focus:border-transparent outline-none transition-all"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Status *</label>
                            <select
                                name="status"
                                required
                                value={formData.status}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] focus:border-transparent outline-none transition-all font-bold ${formData.status === 'published' ? 'text-green-600' : 'text-gray-600'
                                    }`}
                            >
                                <option value="draft">Draft (Internal Only)</option>
                                <option value="published">Published (Visible on Site)</option>
                                <option value="archived">Archived</option>
                            </select>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Featured Image URL</label>
                        <div className="relative">
                            <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="url"
                                name="featured_image"
                                value={formData.featured_image}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] focus:border-transparent outline-none transition-all text-sm"
                                placeholder="https://images.unsplash.com/photo-..."
                            />
                        </div>
                        {formData.featured_image && (
                            <div className="mt-4 relative group rounded-xl overflow-hidden aspect-video border-2 border-gray-100">
                                <img src={formData.featured_image} alt="Preview" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-white text-xs font-bold px-3 py-1 bg-black/50 rounded-full">Image Preview</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Excerpt */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Excerpt (Brief Description)</label>
                        <textarea
                            name="excerpt"
                            value={formData.excerpt}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e40af] focus:border-transparent outline-none transition-all text-sm leading-relaxed"
                            placeholder="Summarize the article in 2-3 sentences for search results and cards..."
                        />
                    </div>

                    {/* Content Container */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Article Content *</label>
                        <div className="border border-gray-200 rounded-xl overflow-hidden">
                            <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex items-center gap-4 text-xs font-bold text-gray-500">
                                <span>MARKDOWN SUPPORTED</span>
                                <div className="h-4 w-px bg-gray-300" />
                                <span>RICH TEXT MODE</span>
                            </div>
                            <textarea
                                name="content"
                                required
                                value={formData.content}
                                onChange={handleChange}
                                rows={15}
                                className="w-full px-4 py-4 border-none focus:ring-0 outline-none font-mono text-sm leading-relaxed"
                                placeholder="# Main Heading\n\nWrite your content here..."
                            />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
