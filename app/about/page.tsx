
import Link from "next/link";
import {
    Star,
    Store,
    Users,
    Gift,
    ShieldCheck,
    Target,
    Eye,
    Heart,
    ArrowRight,
    CheckCircle,
    MessageSquare,
    TrendingUp,
} from "lucide-react";

export default function AboutPage() {
    return (
        <main className="bg-white">

            {/* Hero Section */}
            <section className="bg-slate-50 py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                    <div>
                        <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            About ShopReview
                        </span>

                        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
                            Making Every
                            <span className="text-blue-600"> Shopping </span>
                            Experience Count.
                        </h1>

                        <p className="text-slate-600 mt-6 leading-8 text-base md:text-lg">
                            ShopReview connects customers with local businesses
                            through genuine shopping experiences, customer
                            feedback and exciting rewards.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">
                            <Link
                                href="/shops"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-xl font-semibold flex items-center gap-2 transition"
                            >
                                Explore Shops
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/contact"
                                className="border border-slate-300 hover:border-blue-600 text-slate-700 px-7 py-3.5 rounded-xl font-semibold transition"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    {/* Hero Illustration */}
                    <div className="relative">
                        <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-3xl p-8 md:p-12">

                            <div className="bg-white rounded-2xl shadow-lg p-6 max-w-sm mx-auto">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-blue-100 p-3 rounded-xl">
                                            <Store className="text-blue-600" size={25} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900">
                                                Local Shop
                                            </h3>
                                            <p className="text-xs text-slate-500">
                                                Customer Experience
                                            </p>
                                        </div>
                                    </div>

                                    <span className="text-green-600 text-sm font-semibold">
                                        Active
                                    </span>
                                </div>

                                <div className="border-t border-slate-100 my-6" />

                                <h3 className="font-bold text-slate-800">
                                    Share Your Experience
                                </h3>

                                <div className="flex gap-2 mt-4">
                                    {[1, 2, 3, 4, 5].map((item) => (
                                        <Star
                                            key={item}
                                            size={27}
                                            className="fill-yellow-400 text-yellow-400"
                                        />
                                    ))}
                                </div>

                                <div className="bg-green-50 rounded-xl p-4 mt-6">
                                    <div className="flex items-center gap-3">
                                        <Gift className="text-green-600" size={28} />
                                        <div>
                                            <p className="font-bold text-green-700">
                                                Exciting Rewards
                                            </p>
                                            <p className="text-xs text-green-600">
                                                Earn rewards on approved visits
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            <div className="absolute -bottom-5 -left-3 md:left-5 bg-white shadow-lg rounded-xl p-4 flex items-center gap-3">
                                <div className="bg-green-100 p-2 rounded-lg">
                                    <CheckCircle className="text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">
                                        Review Submitted
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Thank you for your feedback!
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

            {/* About Us */}
            <section className="py-20">
                <div className="max-w-5xl mx-auto px-5 text-center">

                    <span className="text-blue-600 font-bold text-sm uppercase tracking-wider">
                        Who We Are
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
                        Connecting Customers and Local Businesses
                    </h2>

                    <p className="text-slate-600 leading-8 mt-6 max-w-4xl mx-auto">
                        ShopReview is a platform designed to make local shopping
                        more rewarding and engaging. We help customers discover
                        shops, share their honest experiences and earn rewards
                        through approved visits. At the same time, we empower
                        shop owners to understand customer feedback, build trust
                        and strengthen customer relationships.
                    </p>

                </div>
            </section>

            {/* Mission Vision */}
            <section className="bg-slate-50 py-20">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        <div className="bg-white border border-slate-100 rounded-2xl p-8 md:p-10 shadow-sm">
                            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                                <Target className="text-blue-600" size={28} />
                            </div>

                            <h3 className="text-2xl font-bold text-slate-900 mt-6">
                                Our Mission
                            </h3>

                            <p className="text-slate-600 leading-7 mt-4">
                                Our mission is to make local shopping more valuable
                                by creating meaningful connections between customers
                                and businesses through genuine feedback, trust and
                                rewarding experiences.
                            </p>
                        </div>

                        <div className="bg-white border border-slate-100 rounded-2xl p-8 md:p-10 shadow-sm">
                            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                                <Eye className="text-green-600" size={28} />
                            </div>

                            <h3 className="text-2xl font-bold text-slate-900 mt-6">
                                Our Vision
                            </h3>

                            <p className="text-slate-600 leading-7 mt-4">
                                We envision a world where every local business can
                                build stronger customer relationships and every
                                shopping experience creates value for both customers
                                and shop owners.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="text-center mb-14">
                        <span className="text-green-600 font-bold text-sm uppercase tracking-wider">
                            Simple Process
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
                            How ShopReview Works
                        </h2>

                        <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
                            A simple process that makes shopping experiences
                            rewarding for everyone.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        <div className="text-center p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
                                <Store className="text-blue-600" size={30} />
                            </div>

                            <span className="text-blue-600 font-bold text-sm mt-6 block">
                                STEP 01
                            </span>

                            <h3 className="text-xl font-bold mt-3 text-slate-900">
                                Visit a Shop
                            </h3>

                            <p className="text-slate-500 leading-7 mt-3">
                                Visit a participating local shop and scan its
                                ShopReview QR code.
                            </p>
                        </div>

                        <div className="text-center p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition">
                            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                                <MessageSquare className="text-green-600" size={30} />
                            </div>

                            <span className="text-green-600 font-bold text-sm mt-6 block">
                                STEP 02
                            </span>

                            <h3 className="text-xl font-bold mt-3 text-slate-900">
                                Share Your Review
                            </h3>

                            <p className="text-slate-500 leading-7 mt-3">
                                Submit your rating and honest feedback.
                                The shop owner reviews your request.
                            </p>
                        </div>

                        <div className="text-center p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition">
                            <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto">
                                <Gift className="text-yellow-600" size={30} />
                            </div>

                            <span className="text-yellow-600 font-bold text-sm mt-6 block">
                                STEP 03
                            </span>

                            <h3 className="text-xl font-bold mt-3 text-slate-900">
                                Earn Rewards
                            </h3>

                            <p className="text-slate-500 leading-7 mt-3">
                                Once your visit request is approved, your
                                reward progress increases.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="bg-slate-50 py-20">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                            Why Choose ShopReview?
                        </h2>

                        <p className="text-slate-500 mt-4">
                            Bringing more value to customers and local businesses.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {[
                            {
                                icon: Users,
                                title: "Customer Engagement",
                                desc: "Build meaningful connections with local customers.",
                                color: "blue",
                            },
                            {
                                icon: ShieldCheck,
                                title: "Trusted Feedback",
                                desc: "Encourage genuine customer feedback and reviews.",
                                color: "green",
                            },
                            {
                                icon: Gift,
                                title: "Exciting Rewards",
                                desc: "Reward customers for approved shop visits.",
                                color: "yellow",
                            },
                            {
                                icon: TrendingUp,
                                title: "Business Growth",
                                desc: "Build customer loyalty and improve experiences.",
                                color: "purple",
                            },
                        ].map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={index}
                                    className="bg-white p-7 rounded-2xl border border-slate-100 hover:shadow-lg transition"
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color === "blue" ? "bg-blue-100 text-blue-600" :
                                            item.color === "green" ? "bg-green-100 text-green-600" :
                                                item.color === "yellow" ? "bg-yellow-100 text-yellow-600" :
                                                    "bg-purple-100 text-purple-600"
                                        }`}>
                                        <Icon size={25} />
                                    </div>

                                    <h3 className="font-bold text-lg text-slate-900 mt-5">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-slate-500 leading-6 mt-3">
                                        {item.desc}
                                    </p>
                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-3xl p-9 md:p-16 text-center">

                        <Heart className="text-green-400 mx-auto" size={40} />

                        <h2 className="text-3xl md:text-4xl font-bold text-white mt-6">
                            Let's Make Shopping More Rewarding
                        </h2>

                        <p className="text-blue-100 max-w-2xl mx-auto mt-5 leading-7">
                            Join ShopReview today. Discover local shops,
                            share your experiences and enjoy rewarding visits.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mt-8">

                            <Link
                                href="/register"
                                className="bg-green-500 hover:bg-green-600 text-white px-7 py-3.5 rounded-xl font-semibold transition"
                            >
                                Get Started
                            </Link>

                            <Link
                                href="/contact"
                                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-7 py-3.5 rounded-xl font-semibold transition"
                            >
                                Contact Us
                            </Link>

                        </div>

                    </div>
                </div>
            </section>

        </main>
    );
}
