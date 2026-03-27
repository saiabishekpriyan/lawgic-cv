import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Briefcase, Star, MessageSquare } from 'lucide-react';

const SearchLawyers = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const [lawyers, setLawyers] = useState([]);
    const [category, setCategory] = useState('');
    const [location, setLocation] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchLawyers();
    }, []);

    const fetchLawyers = async (e) => {
        if (e) e.preventDefault();
        try {
            let url = '/api/lawyers?';
            if (category) url += `category=${category}&`;
            if (location) url += `location=${location}`;

            const { data } = await axios.get(url);
            setLawyers(data);
        } catch (error) {
            console.error(error);
        }
    };

    const startChat = (lawyerId) => {
        if (!userInfo) {
            navigate('/login');
            return;
        }
        navigate('/messages', { state: { userId: lawyerId } });
    };

    return (
        <div className="py-8 animate-in fade-in duration-300">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 text-primary">Find the Right Legal Expert</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">Browse verified lawyers by specialization and location to find the perfect match for your case.</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100 mb-12 max-w-4xl mx-auto">
                <form onSubmit={fetchLawyers} className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none appearance-none bg-white font-medium"
                        >
                            <option value="">All Categories</option>
                            <option value="Family Law">Family Law</option>
                            <option value="Criminal Defense">Criminal Defense</option>
                            <option value="Corporate Law">Corporate Law</option>
                            <option value="Property Law">Property Law</option>
                            <option value="Cyber Crime">Cyber Crime</option>
                        </select>
                    </div>
                    <div className="flex-1 relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Location (City, State)"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none font-medium"
                        />
                    </div>
                    <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-sm active:scale-95">Search</button>
                </form>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                {lawyers.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-3xl border border-dashed border-gray-200">
                        <Search size={48} className="mx-auto mb-4 text-gray-300" />
                        <p className="text-xl font-medium">No lawyers found matching your criteria.</p>
                    </div>
                ) : (
                    lawyers.map(lawyer => (
                        <div key={lawyer._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition group">
                            <div className="h-24 bg-gradient-to-r from-blue-50 to-blue-100"></div>
                            <div className="px-6 pb-6 relative">
                                <div className="w-20 h-20 bg-white rounded-full border-4 border-white shadow-sm flex items-center justify-center -mt-10 mb-4 text-primary">
                                    <Briefcase size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{lawyer.userId.name}</h3>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {lawyer.specialization.slice(0, 3).map((spec, i) => (
                                        <span key={i} className="text-xs font-semibold text-primary bg-blue-50 px-2.5 py-1 rounded-md">{spec}</span>
                                    ))}
                                    {lawyer.specialization.length > 3 && <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 by-1 rounded-md">+{lawyer.specialization.length - 3}</span>}
                                </div>

                                <div className="space-y-2 mb-6">
                                    <div className="flex items-center text-sm font-medium text-gray-600">
                                        <MapPin size={16} className="mr-3 text-gray-400" />
                                        {lawyer.location}
                                    </div>
                                    <div className="flex items-center text-sm font-medium text-gray-600">
                                        <Star size={16} className="mr-3 text-gray-400" />
                                        {lawyer.experience} Years Experience
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-100 flex gap-3">
                                    <button
                                        onClick={() => startChat(lawyer.userId._id)}
                                        className="w-full bg-white border-2 border-primary text-primary py-2.5 rounded-xl font-medium hover:bg-blue-50 flex items-center justify-center transition focus:outline-none"
                                    >
                                        <MessageSquare size={18} className="mr-2" /> Message Lawyer
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SearchLawyers;
