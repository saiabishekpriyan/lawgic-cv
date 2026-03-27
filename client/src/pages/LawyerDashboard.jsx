import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { Briefcase, MapPin, User, Search, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LawyerDashboard = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const [profile, setProfile] = useState(null);
    const [problems, setProblems] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const navigate = useNavigate();

    // Form State
    const [specialization, setSpecialization] = useState('');
    const [experience, setExperience] = useState('');
    const [location, setLocation] = useState('');
    const [bio, setBio] = useState('');

    useEffect(() => {
        fetchProfile();
        fetchRelevantProblems();
    }, []);

    const fetchProfile = async () => {
        try {
            // In a real app we'd have a specific GET /api/lawyers/me endpoint
            // So here we assume it defaults to edit mode, or if they save it stays in memory
            setIsEditing(true);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchRelevantProblems = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.get('/api/problems', config);
            setProblems(data);
        } catch (error) {
            console.error(error);
        }
    };

    const submitProfile = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const specArray = specialization.split(',').map(s => s.trim());
            const { data } = await axios.post('/api/lawyers/profile', {
                specialization: specArray,
                experience: Number(experience),
                location,
                bio
            }, config);
            setProfile(data);
            setIsEditing(false);
            fetchRelevantProblems();
        } catch (error) {
            console.error(error);
        }
    };

    const startChat = async (userId) => {
        navigate('/messages', { state: { userId } });
    };

    return (
        <div className="py-8 animate-in fade-in duration-300">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-gray-900">Lawyer Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome back, Counselor {userInfo?.name}</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold flex items-center"><User className="mr-2 text-primary" /> Profile</h2>
                            {!isEditing && <button onClick={() => setIsEditing(true)} className="text-primary text-sm font-medium hover:underline">Edit</button>}
                        </div>

                        {isEditing ? (
                            <form onSubmit={submitProfile} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Specializations (comma separated)</label>
                                    <input type="text" required value={specialization} onChange={(e) => setSpecialization(e.target.value)} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none text-sm" placeholder="Family Law, Corporate..." />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Years of Experience</label>
                                    <input type="number" required value={experience} onChange={(e) => setExperience(e.target.value)} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none text-sm" placeholder="e.g. 5" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Location</label>
                                    <input type="text" required value={location} onChange={(e) => setLocation(e.target.value)} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none text-sm" placeholder="City, State" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Bio</label>
                                    <textarea required value={bio} onChange={(e) => setBio(e.target.value)} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none text-sm min-h-[100px]" placeholder="Brief professional bio..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">Save Profile</button>
                            </form>
                        ) : (
                            profile && (
                                <div className="space-y-4">
                                    <div className="flex items-start">
                                        <Briefcase className="text-gray-400 mt-1 mr-3 shrink-0" size={18} />
                                        <div>
                                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Experience</p>
                                            <p className="font-medium">{profile.experience} Years</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <MapPin className="text-gray-400 mt-1 mr-3 shrink-0" size={18} />
                                        <div>
                                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Location</p>
                                            <p className="font-medium">{profile.location}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Areas of Practice</p>
                                        <div className="flex flex-wrap gap-2">
                                            {profile.specialization.map((spec, i) => (
                                                <span key={i} className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-md">{spec}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-gray-100">
                                        <p className="text-sm text-gray-700 leading-relaxed">{profile.bio}</p>
                                    </div>
                                </div>
                            )
                        )}

                        {!profile && !isEditing && (
                            <div className="text-center py-6 text-gray-500 text-sm">
                                Please complete your profile so clients can find you.
                                <button onClick={() => setIsEditing(true)} className="block w-full mt-4 bg-primary text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">Complete Profile</button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold flex items-center"><Search className="mr-2 text-primary" /> Open Legal Problems</h2>
                    </div>

                    {problems.length === 0 ? (
                        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
                            <p className="text-gray-500 font-medium text-lg">No open problems available at the moment.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {problems.map(prob => (
                                <div key={prob._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">{prob.category}</span>
                                        <span className="text-sm font-medium text-gray-500 bg-gray-50 px-3 py-1 rounded-full flex items-center"><MapPin size={12} className="mr-1" /> {prob.location}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 text-gray-900">{prob.title}</h3>
                                    <p className="text-gray-600 text-sm mb-6 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">{prob.description}</p>

                                    <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                                        <div className="flex items-center text-sm text-gray-500">
                                            <User size={16} className="mr-2" /> Posted by <span className="font-semibold text-gray-700 ml-1">{prob.userId.name}</span>
                                        </div>
                                        <button
                                            onClick={() => startChat(prob.userId._id)}
                                            className="flex items-center text-primary bg-blue-50 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors"
                                        >
                                            <MessageSquare size={16} className="mr-2" /> Message Client
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LawyerDashboard;
