import { useEffect } from 'react';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { Header } from "../../../../components/custom/authentication/Header";
import { HeroSection } from "../../../../components/custom/authentication/HeroSection";
import { LoginForm } from "../components/LoginForm";
import { registerNavigate } from '../services/LoginService';

export default function App() {
    const navigate = useNavigate();

    // Register the navigate function with the API client for SPA navigation
    useEffect(() => {
        registerNavigate(navigate);
    }, [navigate]);

    // Get reCAPTCHA site key from environment variables
    const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

    if (!recaptchaSiteKey) {
        console.warn('reCAPTCHA site key not found. Please set VITE_RECAPTCHA_SITE_KEY in your environment variables.');
    }

    const showActivationOTP = (identifier: string, isPhone: boolean) => {
        // Store the data in sessionStorage for the OTP page
        sessionStorage.setItem('otpIdentifier', identifier);
        sessionStorage.setItem('otpIsPhone', String(isPhone));

        // Navigate to the dedicated OTP page
        navigate('/one-time-password');
    };

    const handleLoginSuccess = () => {
        // We'll let the API client handle the navigation based on profile count
        // The navigation will be handled by the API client's response interceptor
        console.log('Login success callback - letting API client handle navigation');
        // Not navigating here anymore, as it would override the API client's logic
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

                    {/* Right side - Login Form */}
                    <div className="flex items-center justify-center bg-white lg:w-1/2">
                        <LoginForm
                            onActivationSubmit={showActivationOTP}
                            onLoginSuccess={handleLoginSuccess}
                        />
                    </div>
                </main>

                <Toaster position="top-right" />
            </div>
        </GoogleReCaptchaProvider>
    );
}