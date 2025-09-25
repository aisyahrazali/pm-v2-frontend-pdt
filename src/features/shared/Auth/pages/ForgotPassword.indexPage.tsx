import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { Header } from "../../../../components/custom/authentication/Header";
import { HeroSection } from "../../../../components/custom/authentication/HeroSection";
import { ForgotPasswordForm } from "../components/ForgotPasswordForm";

export default function ForgotPasswordIndexPage() {
    // No need for currentPage state since this is a dedicated page
    // Get reCAPTCHA site key from environment variables
    const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
    const navigate = useNavigate();

    if (!recaptchaSiteKey) {
        console.warn('reCAPTCHA site key not found. Please set VITE_RECAPTCHA_SITE_KEY in your environment variables.');
    }

    // Navigate back to login page
    const showLogin = () => {
        navigate('/login');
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
                        <ForgotPasswordForm onCancel={showLogin} />
                    </div>
                </main>

                <Toaster position="top-right" />
            </div>
        </GoogleReCaptchaProvider>
    );
}