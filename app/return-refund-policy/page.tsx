
import Link from "next/link";
import {
    ArrowLeft,
    RefreshCcw,
    Clock,
    CheckCircle,
    AlertCircle,
    XCircle,
    CreditCard,
    Mail,
} from "lucide-react";

export default function ReturnRefundPolicy() {
    const refundRules = [
        {
            title: "Within 12 Hours",
            percentage: "100%",
            description:
                "If you cancel your purchase or subscription within 12 hours of payment, you will receive a full refund.",
            icon: CheckCircle,
            color: "green",
            badge: "Full Refund",
        },
        {
            title: "Within 24 Hours",
            percentage: "50%",
            description:
                "If you request a cancellation after 12 hours but within 24 hours of payment, you will receive 50% of the paid amount.",
            icon: AlertCircle,
            color: "amber",
            badge: "Half Refund",
        },
        {
            title: "After 24 Hours",
            percentage: "0%",
            description:
                "Cancellation requests made after 24 hours from the payment time will not be eligible for a refund.",
            icon: XCircle,
            color: "red",
            badge: "No Refund",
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
                            <RefreshCcw size={30} />
                        </div>
                        <span className="text-blue-100 font-semibold">
                            Transparent Refund Process
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold mb-5">
                        Return & Refund Policy
                    </h1>

                    <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
                        At ShopReview, we believe in transparency and fair policies.
                        Please read our return and refund terms before purchasing
                        any paid service or subscription.
                    </p>

                    <p className="mt-6 text-sm text-blue-200">
                        Effective Date: December 29, 2026
                    </p>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 py-14">
                {/* Introduction */}
                <div className="bg-white rounded-2xl border border-slate-200 p-7 md:p-9 shadow-sm mb-10">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">
                        1. Introduction
                    </h2>
                    <p className="text-slate-600 leading-8">
                        This Return & Refund Policy explains the conditions under
                        which customers can request a refund for payments made
                        towards ShopReview services, plans, or subscriptions.
                        We aim to provide a simple and transparent refund process
                        for all our customers.
                    </p>
                </div>

                {/* Refund Rules */}
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                    2. Refund Eligibility
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
                    {refundRules.map((rule, index) => {
                        const Icon = rule.icon;

                        const styles = {
                            green: {
                                bg: "bg-green-50",
                                text: "text-green-600",
                                border: "border-green-200",
                                badge: "bg-green-100 text-green-700",
                            },
                            amber: {
                                bg: "bg-amber-50",
                                text: "text-amber-600",
                                border: "border-amber-200",
                                badge: "bg-amber-100 text-amber-700",
                            },
                            red: {
                                bg: "bg-red-50",
                                text: "text-red-600",
                                border: "border-red-200",
                                badge: "bg-red-100 text-red-700",
                            },
                        };

                        const style = styles[rule.color as keyof typeof styles];

                        return (
                            <div
                                key={index}
                                className={`bg-white rounded-2xl border ${style.border} p-6 shadow-sm`}
                            >
                                <div
                                    className={`w-12 h-12 rounded-xl ${style.bg} ${style.text} flex items-center justify-center mb-5`}
                                >
                                    <Icon size={25} />
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 mb-3">
                                    {rule.title}
                                </h3>

                                <p className={`text-4xl font-bold ${style.text} mb-3`}>
                                    {rule.percentage}
                                </p>

                                <span
                                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${style.badge} mb-4`}
                                >
                                    {rule.badge}
                                </span>

                                <p className="text-sm text-slate-600 leading-7">
                                    {rule.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Additional Sections */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <Clock className="text-blue-600" size={24} />
                            <h2 className="text-xl font-bold text-slate-900">
                                3. Refund Time Calculation
                            </h2>
                        </div>
                        <ul className="space-y-3 text-slate-600 leading-7">
                            <li>• Refund time will be calculated from the successful payment timestamp.</li>
                            <li>• The time of submitting a refund request will be considered for eligibility.</li>
                            <li>• The 12-hour and 24-hour limits are calculated continuously, including weekends and holidays.</li>
                        </ul>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <CreditCard className="text-blue-600" size={24} />
                            <h2 className="text-xl font-bold text-slate-900">
                                4. Refund Processing
                            </h2>
                        </div>
                        <p className="text-slate-600 leading-7">
                            Once a refund request is reviewed and approved, the
                            applicable refund amount will be initiated to the
                            original payment method, wherever supported. The time
                            taken for the amount to appear in your account may
                            depend on your bank or payment service provider.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertCircle className="text-blue-600" size={24} />
                            <h2 className="text-xl font-bold text-slate-900">
                                5. Non-Refundable Situations
                            </h2>
                        </div>
                        <ul className="space-y-3 text-slate-600 leading-7">
                            <li>• Refund requests submitted after 24 hours of successful payment.</li>
                            <li>• Services or subscription benefits already fully consumed, where applicable.</li>
                            <li>• Cases involving fraudulent or unauthorized refund claims.</li>
                        </ul>
                        <p className="text-sm text-slate-500 mt-4">
                            This section does not limit any refund rights available
                            under applicable law.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-4">
                            6. How to Request a Refund
                        </h2>
                        <p className="text-slate-600 leading-7 mb-4">
                            To request a refund, contact our support team with the
                            following details:
                        </p>
                        <ul className="space-y-2 text-slate-600">
                            <li>• Registered name and email address.</li>
                            <li>• Payment transaction ID.</li>
                            <li>• Payment date and time.</li>
                            <li>• Reason for requesting a refund.</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-7 md:p-9">
                        <div className="flex items-center gap-3 mb-4">
                            <Mail className="text-blue-600" size={25} />
                            <h2 className="text-2xl font-bold text-slate-900">
                                Need Help?
                            </h2>
                        </div>

                        <p className="text-slate-600 leading-7 mb-5">
                            If you have questions about our Return & Refund Policy
                            or want to submit a refund request, please contact us.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
                        >
                            Contact Support
                        </Link>
                    </div>
                </div>

                <p className="text-center text-sm text-slate-400 mt-10">
                    © 2026 ShopReview. All Rights Reserved.
                </p>
            </section>
        </main>
    );
}
