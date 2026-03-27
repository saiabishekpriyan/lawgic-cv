import { Link } from 'react-router-dom';
import { Search, FileText, MessageSquare } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col items-center text-center py-16 animate-in fade-in duration-500">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 drop-shadow-sm leading-tight">
                Find the Right Lawyer Based on <br />
                <span className="text-primary relative inline-block">
                    <span className="relative z-10">Real Case Experience</span>
                    <span className="absolute bottom-1 left-0 w-full h-3 bg-blue-100 -z-10"></span>
                </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                Connect with legal professionals who have successfully handled issues exactly like yours.
            </p>

            <div className="flex justify-center flex-col sm:flex-row gap-4 mb-24 w-full sm:w-auto">
                <Link to="/search" className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 hover:bg-blue-700 transition-all">
                    Find a Lawyer
                </Link>
                <Link to="/register" className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 hover:-translate-y-1 transition-all">
                    Post Your Problem
                </Link>
            </div>

            <h2 className="text-3xl font-bold mb-12 text-gray-800">How it Works</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all group">
                    <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <FileText size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800">1. Describe Your Issue</h3>
                    <p className="text-gray-600 leading-relaxed">Post your legal problem securely and detail your specific requirements.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all group">
                    <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <Search size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800">2. Match with Experts</h3>
                    <p className="text-gray-600 leading-relaxed">Our system finds lawyers who have proven experience in your exact category.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all group">
                    <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <MessageSquare size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800">3. Connect & Proceed</h3>
                    <p className="text-gray-600 leading-relaxed">Chat with the lawyer directly, discuss terms securely, and resolve your case.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
