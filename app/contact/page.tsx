
"use client";

import { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageSquare,
    Headphones,
} from "lucide-react";

export default function ContactPage() {
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            // Connect your Firebase contact API here
            console.log("Contact Data:", formData);

            alert("Your message has been submitted successfully!");

            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            console.error(error);
            alert("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="bg-white min-h-screen">

            {/* Hero Section */}
            <section className="bg-slate-50 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-5 text-center">

                    <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                        Contact Us
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
                        Let's Start a{" "}
                        <span className="text-blue-600">Conversation</span>
                    </h1>

                    <p className="text-slate-600 mt-5 max-w-2xl mx-auto leading-7">
                        Have questions about Shop Review? We're here to help.
                        Get in touch with our team and we'll help you find the
                        right solution for your business.
                    </p>

                </div>
            </section>

            {/* Contact Section */}
            <section className="py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Contact Information */}
                        <div>

                            <h2 className="text-3xl font-bold text-slate-900">
                                Get in Touch
                            </h2>

                            <p className="text-slate-500 mt-4 leading-7">
                                Whether you're a shop owner or a customer,
                                feel free to contact us. Our team is always
                                ready to assist you.
                            </p>

                            <div className="space-y-7 mt-10">

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                        <Mail size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">
                                            Email Us
                                        </h3>
                                        <p className="text-slate-500 text-sm mt-1">
                                            support@shopreview.com
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                                        <Phone size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">
                                            Call Us
                                        </h3>
                                        <p className="text-slate-500 text-sm mt-1">
                                            +91 XXXXX XXXXX
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                        <MapPin size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">
                                            Our Location
                                        </h3>
                                        <p className="text-slate-500 text-sm mt-1">
                                            Pune, Maharashtra, India
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                                        <Clock size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">
                                            Working Hours
                                        </h3>
                                        <p className="text-slate-500 text-sm mt-1">
                                            Monday - Saturday, 10 AM - 6 PM
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* Support Card */}
                            <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-7 text-white">
                                <Headphones size={32} />

                                <h3 className="text-xl font-bold mt-4">
                                    Need Quick Support?
                                </h3>

                                <p className="text-blue-100 text-sm mt-2 leading-6">
                                    Our support team is ready to help you with
                                    account, shop registration, reviews and rewards.
                                </p>
                            </div>

                        </div>

                        {/* Contact Form */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-9 shadow-sm">

                            <h2 className="text-2xl font-bold text-slate-900">
                                Send Us a Message
                            </h2>

                            <p className="text-slate-500 text-sm mt-2 mb-7">
                                Fill out the form below and we'll get back to you.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-5">

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="your@email.com"
                                            value={formData.email}
                                            onChange={(e) =>
                                                setFormData({ ...formData, email: e.target.value })
                                            }
                                            className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            placeholder="+91 XXXXX XXXXX"
                                            value={formData.phone}
                                            onChange={(e) =>
                                                setFormData({ ...formData, phone: e.target.value })
                                            }
                                            className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                                        />
                                    </div>

                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Subject
                                    </label>
                                    <select
                                        required
                                        value={formData.subject}
                                        onChange={(e) =>
                                            setFormData({ ...formData, subject: e.target.value })
                                        }
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                                    >
                                        <option value="">Select a subject</option>
                                        <option value="General Inquiry">General Inquiry</option>
                                        <option value="Shop Registration">Shop Registration</option>
                                        <option value="Customer Support">Customer Support</option>
                                        <option value="Reviews and Rewards">Reviews & Rewards</option>
                                        <option value="Technical Support">Technical Support</option>
                                        <option value="Business Partnership">Business Partnership</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Your Message
                                    </label>
                                    <textarea
                                        required
                                        rows={5}
                                        placeholder="Write your message here..."
                                        value={formData.message}
                                        onChange={(e) =>
                                            setFormData({ ...formData, message: e.target.value })
                                        }
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition"
                                >
                                    {loading ? "Sending..." : "Send Message"}
                                    <Send size={18} />
                                </button>

                                <p className="text-xs text-center text-slate-400">
                                    Your information will be kept private and secure.
                                </p>

                            </form>
                        </div>

                    </div>
                </div>
            </section>

        </main>
    );
}
