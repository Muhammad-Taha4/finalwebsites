import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import ScrollToTop from './components/ScrollToTop';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import MedicalBilling from './pages/services/MedicalBilling';
import MedicalCoding from './pages/services/MedicalCoding';
import Credentialing from './pages/services/Credentialing';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import FAQ from './pages/FAQ';
import Resources from './pages/Resources';
import ResourcePost from './pages/ResourcePost';
import SpecialtyPage from './pages/specialties/SpecialtyPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminLayout from './layouts/AdminLayout';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import BlogList from './pages/admin/BlogList';
import BlogEditor from './pages/admin/BlogEditor';
import Contacts from './pages/admin/Contacts';
import AdminUsers from './pages/admin/Users';
import AdminAppointments from './pages/admin/Appointments';
import AdminNewsletter from './pages/admin/Newsletter';
import AdminAnalytics from './pages/admin/Analytics';
import AdminSettings from './pages/admin/Settings';

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1e40af]"></div>
            </div>
        );
    }

    return user ? <>{children}</> : <Navigate to="/login" />;
}

const App: React.FC = () => {
    return (
        <Router>
            <AuthProvider>
                <ScrollToTop />
                <Routes>
                    {/* Public Routes with Navbar/Footer */}
                    <Route path="/" element={
                        <div className="min-h-screen bg-white font-sans text-[#0a1628] selection:bg-[#f59e0b] selection:text-white flex flex-col">
                            <Navbar />
                            <main className="flex-grow"><Home /></main>
                            <Footer />
                        </div>
                    } />
                    {[
                        { path: "/about", element: <About /> },
                        { path: "/services/medical-billing", element: <MedicalBilling /> },
                        { path: "/services/medical-coding", element: <MedicalCoding /> },
                        { path: "/services/credentialing", element: <Credentialing /> },
                        { path: "/specialties/:id", element: <SpecialtyPage /> },
                        { path: "/contact", element: <Contact /> },
                        { path: "/pricing", element: <Pricing /> },
                        { path: "/faq", element: <FAQ /> },
                        { path: "/resources", element: <Resources /> },
                        { path: "/resources/:slug", element: <ResourcePost /> },
                        { path: "/privacy-policy", element: <PrivacyPolicy /> },
                        { path: "/terms-of-service", element: <TermsOfService /> },
                    ].map(route => (
                        <Route key={route.path} path={route.path} element={
                            <div className="min-h-screen bg-white font-sans text-[#0a1628] selection:bg-[#f59e0b] selection:text-white flex flex-col">
                                <Navbar />
                                <main className="flex-grow">{route.element}</main>
                                <Footer />
                            </div>
                        } />
                    ))}

                    {/* Auth Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* User Dashboard */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } />

                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<Navigate to="/admin/dashboard" replace />} />
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="blogs" element={<BlogList />} />
                        <Route path="blogs/new" element={<BlogEditor />} />
                        <Route path="blogs/edit/:id" element={<BlogEditor />} />
                        <Route path="contacts" element={<Contacts />} />
                        <Route path="users" element={<AdminUsers />} />
                        <Route path="appointments" element={<AdminAppointments />} />
                        <Route path="newsletter" element={<AdminNewsletter />} />
                        <Route path="analytics" element={<AdminAnalytics />} />
                        <Route path="settings" element={<AdminSettings />} />
                    </Route>

                    {/* Catch all - 404 Page */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
};

export default App;
