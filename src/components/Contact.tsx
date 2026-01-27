import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const verifyEmail = async (email: string): Promise<boolean> => {
        try {
            // Add timeout to prevent hanging
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 second timeout
            
            const response = await fetch(
                `https://emailvalidation.abstractapi.com/v1/?api_key=${import.meta.env.VITE_ABSTRACT_API_KEY}&email=${encodeURIComponent(email)}`,
                { signal: controller.signal }
            );
            clearTimeout(timeoutId);
            
            const data = await response.json();
            
            console.log('Email verification response:', data); // Debug log
            
            // Only reject if it's clearly invalid or disposable
            // Allow DELIVERABLE and UNKNOWN deliverability (some servers block verification)
            const isDisposable = data.is_disposable_email?.value === true;
            const isValidFormat = data.is_valid_format?.value !== false;
            const isNotUndeliverable = data.deliverability !== "UNDELIVERABLE";
            
            return isValidFormat && !isDisposable && isNotUndeliverable;
        } catch (error) {
            console.error('Email verification error:', error);
            // If API fails or times out, allow submission (graceful degradation)
            return true;
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
        
        if (value && !validateEmail(value)) {
            setEmailError('Please enter a valid email address');
        } else {
            setEmailError('');
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        // Validate email format
        if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            return;
        }
        
        // Get form data before async operations
        const form = e.currentTarget;
        const formData = new FormData(form);
        
        setStatus('submitting');
        
        // Verify email exists and is deliverable
        const isValidEmail = await verifyEmail(email);
        
        if (!isValidEmail) {
            setEmailError('This email address does not exist or is invalid. Please use a real email.');
            setStatus('idle');
            return;
        }

        formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "");
        formData.append("from_name", "Portfolio Contact Form");
        formData.append("subject", "New Contact Form Submission");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                setStatus('success');
                form.reset();
                setEmail('');
                setEmailError('');
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-20 bg-secondary/20">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
                        <span className="w-12 h-1 bg-accent rounded-full"></span>
                        Get In Touch
                    </h2>
                    <p className="text-text-secondary mb-12">
                        Interested in collaborating on a project or discussing data science?
                        Feel free to drop me a message!
                    </p>

                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        onSubmit={handleSubmit}
                        className="space-y-6 text-left"
                    >
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-deep-blue border border-white/10 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors text-white"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    required
                                    value={email}
                                    onChange={handleEmailChange}
                                    className={`w-full px-4 py-3 rounded-lg bg-deep-blue border ${emailError ? 'border-red-500' : 'border-white/10'} focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors text-white`}
                                    placeholder="your@email.com"
                                />
                                {emailError && (
                                    <p className="mt-1 text-sm text-red-500">{emailError}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                            <textarea
                                name="message"
                                id="message"
                                required
                                rows={5}
                                className="w-full px-4 py-3 rounded-lg bg-deep-blue border border-white/10 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors text-white resize-none"
                                placeholder="Your message..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="w-full py-4 rounded-lg bg-accent hover:bg-accent-hover text-white font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {status === 'submitting' ? (
                                'Sending...'
                            ) : (
                                <>
                                    Send Message
                                    <Send size={18} />
                                </>
                            )}
                        </button>

                        {status === 'success' && (
                            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 flex items-center gap-2">
                                <CheckCircle size={20} />
                                Message sent successfully!
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 flex items-center gap-2">
                                <AlertCircle size={20} />
                                Something went wrong. Please try again.
                            </div>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
