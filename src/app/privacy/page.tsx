
'use client';

import { Metadata } from 'next';
import { useEffect, useState } from 'react';

// Note: Metadata is still used for static generation, but the component itself is dynamic.
export const metadata: Metadata = {
    title: 'Privacy Policy | EvenPath AI',
    description: 'Privacy Policy for EvenPath AI. Learn how we collect, use, and protect your data.',
    robots: {
        index: true,
        follow: true,
    }
};

export default function PrivacyPolicyPage() {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
    }, []);

    return (
        <main className="bg-white">
            <div className="max-w-4xl mx-auto px-8 lg:px-12 pt-48 pb-32">
                <div className="space-y-12 text-gray-700 font-body">
                    <h1 className="text-4xl font-bold text-blue-950 font-headline mb-4">Privacy Policy</h1>
                    <p className="text-sm text-gray-500">Last Updated: {currentDate}</p>

                    <div className="prose prose-lg max-w-none text-gray-700">
                        <p className="font-semibold text-red-600 bg-red-50 p-4 rounded-lg">
                            Disclaimer: This is a general template and not legal advice. EvenPath is currently in the process of incorporation. You should consult with a legal professional to ensure this policy meets all legal requirements for your specific situation and jurisdictions (including US, UAE, and India).
                        </p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-16 mb-6">1. Introduction</h2>
                        <p>Welcome to EvenPath ("Company", "we", "our", "us"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">2. Information We Collect</h2>
                        <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
                        <ul>
                            <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, that you voluntarily give to us when you use our chat widget, schedule a booking, or contact us.</li>
                            <li><strong>Conversation Data:</strong> The history of your conversation with our AI-powered chat assistant. We use this data to improve our services and assist with your inquiries.</li>
                            <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">3. Use of Your Information</h2>
                        <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
                        <ul>
                            <li>Respond to your inquiries and schedule consultations.</li>
                            <li>Analyze chat transcripts to understand user needs and improve our AI and service offerings.</li>
                            <li>Monitor and analyze usage and trends to improve your experience with the Site.</li>
                            <li>Send you a confirmation email for your booking.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">4. Disclosure of Your Information</h2>
                        <p>We do not share your personal information with third parties except as described in this Privacy Policy. We may share information we have collected about you in certain situations:</p>
                        <ul>
                           <li><strong>By Law or to Protect Rights:</strong> If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others.</li>
                           <li><strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us or on our behalf, including data analysis, email delivery, hosting services, and customer service. This includes Google for its Generative AI models.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">5. Data Security</h2>
                        <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.</p>
                        
                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">6. Policy for Children</h2>
                        <p>We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us using the contact information provided below.</p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">7. Contact Us</h2>
                        <p>If you have questions or comments about this Privacy Policy, please contact us at core@evenpath.co.</p>
                    </div>
                </div>
            </div>
        </main>
    );
}
