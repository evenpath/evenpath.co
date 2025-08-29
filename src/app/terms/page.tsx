
'use client';

import { Metadata } from 'next';
import { useEffect, useState } from 'react';

// Note: Metadata is still used for static generation, but the component itself is dynamic.
export const metadata: Metadata = {
    title: 'Terms of Service | EvenPath AI',
    description: 'Terms of Service for EvenPath AI.',
    robots: {
        index: true,
        follow: true,
    }
};

export default function TermsPage() {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
    }, []);

    return (
        <main className="bg-white">
            <div className="max-w-4xl mx-auto px-8 lg:px-12 pt-48 pb-32">
                <div className="space-y-12 text-gray-700 font-body">
                    <h1 className="text-4xl font-bold text-blue-950 font-headline mb-4">Terms of Service</h1>
                    <p className="text-sm text-gray-500">Last Updated: {currentDate}</p>

                    <div className="prose prose-lg max-w-none text-gray-700">
                        <p className="font-semibold text-red-600 bg-red-50 p-4 rounded-lg">
                            Disclaimer: This is a general template and not legal advice. EvenPath is currently in the process of incorporation. You should consult with a legal professional to create a legally binding agreement tailored to your business and compliant with regulations in the US, UAE, and India.
                        </p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-16 mb-6">1. Agreement to Terms</h2>
                        <p>By using our website, you agree to be bound by these Terms of Service. If you do not agree to these terms, you may not use the services. The company is currently in the process of incorporation, and these terms are subject to change upon completion of that process.</p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">2. Use of Services</h2>
                        <p>You agree to use our services and website for lawful purposes only. You may not use our site: in any way that breaches any applicable local, national, or international law or regulation; to transmit, or procure the sending of, any unsolicited or unauthorized advertising or promotional material (spam); or to knowingly transmit any data, send or upload any material that contains viruses or other harmful programs.</p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">3. Intellectual Property</h2>
                        <p>The content on our website, including text, graphics, logos, and software, is the property of EvenPath and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works from this content without our express permission.</p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">4. Disclaimers and Limitation of Liability</h2>
                        <p>The information and services on this site are provided on an "as is" and "as available" basis. We make no warranties, expressed or implied, and hereby disclaim all other warranties. In no event shall EvenPath or its suppliers be liable for any damages arising out of the use or inability to use the materials on our website.</p>
                        
                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">5. Governing Law</h2>
                        <p>These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which EvenPath is formally incorporated, without regard to its conflict of law provisions. We will update this section with the specific jurisdiction upon the completion of the incorporation process.</p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">6. Changes to Terms</h2>
                        <p>We reserve the right to modify these terms at any time. We will notify users of any changes by posting the new terms on this site. Your continued use of the service after any such changes constitutes your acceptance of the new terms.</p>

                        <h2 className="text-2xl font-bold text-blue-950 font-headline mt-12 mb-6">7. Contact Us</h2>
                        <p>If you have any questions about these Terms, please contact us at core@evenpath.co.</p>
                    </div>
                </div>
            </div>
        </main>
    );
}
