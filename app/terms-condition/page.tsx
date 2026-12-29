
import Link from "next/link";
import {
    ArrowLeft,
    FileText,
    UserCheck,
    Store,
    Star,
    ShieldCheck,
    Gift,
    CreditCard,
    AlertTriangle,
    Scale,
    Mail,
} from "lucide-react";

export default function TermsCondition() {
    const sections = [
        {
            icon: UserCheck,
            title: "1. User Account and Registration",
            content: [
                "Users must provide accurate and complete information during registration.",
                "Users are responsible for maintaining the confidentiality of their login credentials.",
                "Each user should maintain only one genuine account unless otherwise permitted.",
                "Users must immediately notify ShopReview if they suspect unauthorized access to their account.",
            ],
        },
        {
            icon: Store,
            title: "2. Shop Owner Responsibilities",
            content: [
                "Shop owners must provide accurate business information, including shop name, address, and contact details.",
                "Shop owners are responsible for managing their business profiles.",
                "Shop owners must review customer submissions fairly and honestly.",
                "Shop owners must not misuse customer information obtained through ShopReview.",
            ],
        },
        {
            icon: Star,
            title: "3. Reviews and Ratings",
            content: [
                "Customers should submit genuine reviews based on their actual shopping or service experience.",
                "Fake, misleading, abusive, or promotional reviews are not permitted.",
                "Users must not post offensive, defamatory, or unlawful content.",
                "ShopReview reserves the right to remove content that violates these Terms.",
                "Users should not submit reviews on behalf of another person.",
            ],
        },
        {
            icon: Gift,
            title: "4. QR Code and Reward System",
            content: [
                "Customers can scan a participating shop's QR code to submit a review and rating.",
                "A visit or reward request may be sent to the respective shop owner for verification.",
                "The shop owner can accept or reject the submitted request.",
                "Reward or visit counts will increase only after the shop owner accepts the request.",
                "Duplicate, fraudulent, or manipulated submissions are not eligible for rewards.",
                "ShopReview may investigate suspicious reward activity and take appropriate action.",
            ],
        },
        {
            icon: CreditCard,
            title: "5. Payments and Subscriptions",
            content: [
                "Certain ShopReview features may require a paid plan or subscription.",
                "Customers must provide valid payment information when purchasing paid services.",
                "Subscription charges and applicable fees will be displayed before payment.",
                "Users are responsible for checking their selected plan before completing payment.",
                "Refund requests will be handled according to our Return & Refund Policy.",
            ],
        },
        {
            icon: ShieldCheck,
            title: "6. Privacy and Personal Information",
            content: [
                "ShopReview collects and processes information according to its Privacy Policy.",
                "Users agree to provide information necessary to operate the platform.",
                "Users must not collect, share, or misuse another user's personal information without authorization.",
                "We take reasonable measures to protect user information.",
            ],
        },
        {
            icon: AlertTriangle,
            title: "7. Prohibited Activities",
            content: [
                "Creating fake accounts or submitting fake reviews.",
                "Manipulating QR scans, ratings, or reward counts.",
                "Using automated bots or unauthorized software.",
                "Attempting to access another user's account or private information.",
                "Uploading malicious content or attempting to damage the platform.",
                "Using ShopReview for illegal, fraudulent, or harmful activities.",
            ],
        },
        {
            icon: Scale,
            title: "8. Suspension and Termination",
            content: [
                "ShopReview may restrict or suspend accounts involved in fraudulent or prohibited activities.",
                "Accounts may be terminated if users repeatedly violate these Terms.",
                "ShopReview may investigate suspicious activities before taking action.",
                "Users may request account closure by contacting our support team.",
            ],
        },
        {
            icon: FileText,
            title: "9. Limitation of Liability",
            content: [
                "ShopReview provides a platform for customers and businesses to connect through reviews and ratings.",
                "We do not guarantee the accuracy of every review submitted by users.",
                "ShopReview is not responsible for independent business transactions between customers and shop owners.",
                "We are not liable for temporary service interruptions caused by technical issues or circumstances beyond our reasonable control.",
            ],
        },
        {
            icon: FileText,
            title: "10. Changes to Terms and Conditions",
            content: [
                "ShopReview reserves the right to update these Terms and Conditions when necessary.",
                "Updated terms will be published on this page.",
                "Continued use of the platform after changes become effective will be subject to the updated terms, as permitted by applicable law.",
            ],
        },
        {
            icon: Scale,
            title: "11. Governing Law",
            content: [
                "These Terms and Conditions shall be governed by the applicable laws of India.",
                "Any disputes will be subject to the jurisdiction of competent courts in accordance with applicable law.",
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
                            <FileText size={30} />
                        </div>
                        <span className="text-blue-100 font-semibold">
                            Please Read Carefully
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold mb-5">
                        Terms & Conditions
                    </h1>

                    <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
                        Welcome to ShopReview. These Terms and Conditions explain
                        the rules and responsibilities for using our platform,
                        services, QR code system, reviews, ratings, and rewards.
                    </p>

                    <p className="mt-6 text-sm text-blue-200">
                        Effective Date: December 29, 2026
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="max-w-5xl mx-auto px-6 py-14">
                {/* Introduction */}
                <div className="bg-white rounded-2xl border border-slate-200 p-7 md:p-9 shadow-sm mb-10">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                        Introduction
                    </h2>

                    <p className="text-slate-600 leading-8">
                        Welcome to ShopReview. By accessing or using our website
                        and services, you agree to comply with these Terms and
                        Conditions. These terms apply to all customers, shop
                        owners, and visitors using the ShopReview platform.
                        If you do not agree with these terms, please do not use
                        our services.
                    </p>
                </div>

                {/* Sections */}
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

                {/* Agreement */}
                <div className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-7 md:p-9">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                        12. Agreement to Terms
                    </h2>

                    <p className="text-slate-600 leading-7 mb-5">
                        By registering, accessing, or using ShopReview, you
                        acknowledge that you have read, understood, and agreed
                        to these Terms and Conditions and our Privacy Policy.
                    </p>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/privacy-policy"
                            className="px-5 py-3 bg-white border border-blue-200 text-blue-700 font-semibold rounded-xl hover:bg-blue-100 transition"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="/return-refund-policy"
                            className="px-5 py-3 bg-white border border-blue-200 text-blue-700 font-semibold rounded-xl hover:bg-blue-100 transition"
                        >
                            Return & Refund Policy
                        </Link>
                    </div>
                </div>

                {/* Contact */}
                <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-7 md:p-9 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <Mail className="text-blue-600" size={25} />
                        <h2 className="text-2xl font-bold text-slate-900">
                            Contact Us
                        </h2>
                    </div>

                    <p className="text-slate-600 leading-7 mb-5">
                        If you have any questions about these Terms and Conditions,
                        please contact our support team.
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
