
import Link from "next/link";
import {
    ShieldCheck,
    LockKeyhole,
    Database,
    Eye,
    UserCheck,
    Mail,
    ArrowLeft,
} from "lucide-react";

export default function PrivacyPolicy() {
    const sections = [
        {
            icon: Database,
            title: "1. Information We Collect",
            content: [
                "Personal information such as your name, email address, and phone number when you register on ShopReview.",
                "Shop information including shop name, business address, contact details, and business profile.",
                "Reviews, ratings, feedback, and other content submitted by users.",
                "Technical information such as browser type, device information, and website usage data.",
            ],
        },
        {
            icon: Eye,
            title: "2. How We Use Your Information",
            content: [
                "To create and manage customer and shop owner accounts.",
                "To display shop reviews, ratings, and feedback.",
                "To process customer visit and reward requests.",
                "To communicate important updates and notifications.",
                "To improve website performance, security, and user experience.",
            ],
        },
        {
            icon: LockKeyhole,
            title: "3. Data Protection and Security",
            content: [
                "We take reasonable security measures to protect your personal information.",
                "We use appropriate technical and organizational safeguards to prevent unauthorized access, misuse, or disclosure.",
                "However, no online platform can guarantee complete security of information transmitted over the internet.",
            ],
        },
        {
            icon: UserCheck,
            title: "4. Sharing of Information",
            content: [
                "We do not sell or rent your personal information to third parties.",
                "Your submitted reviews and ratings may be publicly visible on the platform.",
                "Information may be shared with shop owners when required to process customer reviews and visit requests.",
                "Information may be disclosed when required by applicable law or legal authorities.",
            ],
        },
        {
            icon: Database,
            title: "5. Cookies and Tracking",
            content: [
                "ShopReview may use cookies and similar technologies to improve website functionality.",
                "Cookies may help remember user preferences and maintain login sessions.",
                "You can manage or disable cookies through your browser settings.",
            ],
        },
        {
            icon: UserCheck,
            title: "6. Your Privacy Rights",
            content: [
                "You can request access to your personal information.",
                "You can request correction of inaccurate information.",
                "You can request deletion of your account and personal information, subject to applicable legal requirements.",
                "You can contact us regarding any privacy-related concerns.",
            ],
        },
        {
            icon: ShieldCheck,
            title: "7. Third-Party Services",
            content: [
                "Our website may use third-party services such as Firebase for authentication and data storage.",
                "These services may process information according to their own privacy policies and terms.",
                "We encourage users to review the privacy policies of third-party services.",
            ],
        },
        {
            icon: LockKeyhole,
            title: "8. Children's Privacy",
            content: [
                "ShopReview is not intended for children under the age of 18.",
                "We do not knowingly collect personal information from children under 18.",
                "If we become aware of such information being collected, we will take appropriate steps to address it.",
            ],
        },
        {
            icon: ShieldCheck,
            title: "9. Changes to This Privacy Policy",
            content: [
                "We may update this Privacy Policy from time to time.",
                "Any changes will be published on this page with an updated effective date.",
                "Users are encouraged to review this page periodically.",
            ],
        },
    ];

    return (
        <main className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
                <div className="max-w-7xl mx-auto px-6 py-20">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-blue-100 hover:text-white mb-8 transition"
                    >
                        <ArrowLeft size={18} />
                        Back to Home
                    </Link>

                    <div className="flex items-center gap-3 mb-5">
                        <div className="p-3 rounded-xl bg-white/15">
                            <ShieldCheck size={30} />
                        </div>
                        <span className="text-blue-100 font-semibold">
                            Your Privacy Matters
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold mb-5">
                        Privacy Policy
                    </h1>

                    <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
                        At ShopReview, we respect your privacy and are committed to
                        protecting your personal information and ensuring a safe
                        experience for every user.
                    </p>

                    <p className="mt-6 text-sm text-blue-200">
                        Effective Date: December 29, 2026
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="max-w-5xl mx-auto px-6 py-14">
                <div className="bg-white rounded-2xl border border-slate-200 p-7 md:p-9 shadow-sm mb-10">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                        Introduction
                    </h2>
                    <p className="text-slate-600 leading-8">
                        Welcome to ShopReview. This Privacy Policy explains how we
                        collect, use, store, and protect your information when you
                        visit or use our website and services. By using ShopReview,
                        you agree to the practices described in this policy.
                    </p>
                </div>

                {/* Policy Sections */}
                <div className="space-y-6">
                    {sections.map((section, index) => {
                        const Icon = section.icon;

                        return (
                            <div
                                key={index}
                                className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                        <Icon size={22} />
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-900">
                                        {section.title}
                                    </h2>
                                </div>

                                <ul className="space-y-3">
                                    {section.content.map((item, i) => (
                                        <li
                                            key={i}
                                            className="flex gap-3 text-slate-600 leading-7"
                                        >
                                            <span className="text-blue-600 mt-1">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>

                {/* Contact Section */}
                <div className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-7 md:p-9">
                    <div className="flex items-center gap-3 mb-4">
                        <Mail className="text-blue-600" size={25} />
                        <h2 className="text-2xl font-bold text-slate-900">
                            Contact Us
                        </h2>
                    </div>

                    <p className="text-slate-600 leading-7 mb-5">
                        If you have any questions, concerns, or requests regarding
                        this Privacy Policy or your personal information, please
                        contact our team.
                    </p>

                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
                    >
                        Contact ShopReview
                    </Link>
                </div>

                <p className="text-center text-sm text-slate-400 mt-10">
                    © 2026 ShopReview. All Rights Reserved.
                </p>
            </section>
        </main>
    );
}
