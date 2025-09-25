import { useState } from "react";
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { Header } from "../../../../components/custom/authentication/Header";
import { HeroSection } from "../../../../components/custom/authentication/HeroSection";
import { LoginForm } from "../components/AdminLoginForm";
import { ForgotPasswordForm } from "../components/ForgotPasswordForm";

export default function App() {
    const [currentPage, setCurrentPage] = useState<'login' | 'forgot-password'>('login');

    const navigate = useNavigate();

    // Get reCAPTCHA site key from environment variables
    const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

    if (!recaptchaSiteKey) {
        console.warn('reCAPTCHA site key not found. Please set VITE_RECAPTCHA_SITE_KEY in your environment variables.');
    }

    const showForgotPassword = () => {
        setCurrentPage('forgot-password');
    };

    const showLogin = () => {
        setCurrentPage('login');
    };

    const handleLoginSuccess = () => {
        console.log('Admin login successful');
        localStorage.setItem('isAdminAuthenticated', 'true');
        console.log('Admin authentication status:', localStorage.getItem('isAdminAuthenticated'));

        // Set default admin role to skip the login-as selection
        localStorage.setItem('selectedAdminRole', JSON.stringify({
            accountId: '1',
            siteName: 'iTech Tower Management',
            role: 'Super Admin',
            permissions: ['all_sites', 'user_management', 'system_settings']
        }));

        // Navigate directly to admin dashboard after successful login
        navigate('/_admin_/dashboard');
    };





    return (
        <GoogleReCaptchaProvider reCaptchaKey={recaptchaSiteKey || ''}>
            <div className="min-h-screen bg-[rgba(255,255,255,1)] flex flex-col">
                <Header />

                <main className="flex flex-col flex-1 lg:flex-row">
                    {/* Left side - Hero Section */}
                    <div className="lg:w-1/2 bg-gray-50">
                        <HeroSection />
                    </div>

                    {/* Right side - Form */}
                    <div className="flex items-center justify-center bg-white lg:w-1/2">
                        {currentPage === 'login' && (
                            <LoginForm
                                onForgotPassword={showForgotPassword}
                                onLoginSuccess={handleLoginSuccess}
                            />
                        )}

                        {currentPage === 'forgot-password' && (
                            <ForgotPasswordForm onCancel={showLogin} />
                        )}
                    </div>
                </main>

                <Toaster position="top-right" />
            </div>
        </GoogleReCaptchaProvider>
    );
}