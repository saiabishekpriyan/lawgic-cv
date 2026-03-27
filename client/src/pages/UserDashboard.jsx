import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { PlusCircle, FileText, CheckCircle } from 'lucide-react';

const UserDashboard = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const [problems, setProblems] = useState([]);
    const [isPosting, setIsPosting] = useState(false);

    // Form State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Family Law');
    const [location, setLocation] = useState('');

    useEffect(() => {
        fetchMyProblems();
    }, []);

    const fetchMyProblems = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.get('/api/problems/my', config);
            setProblems(data);
        } catch (error) {
            console.error(error);
        }
    };

    const submitProblem = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            await axios.post('/api/problems', { title, description, category, location }, config);
            setIsPosting(false);
            setTitle('');
            setDescription('');
            setLocation('');
            fetchMyProblems();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="py-8 animate-in fade-in duration-300">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
                    <p className="text-gray-600 mt-1">Welcome back, {userInfo?.name}</p>
                </div>
                <button
                    onClick={() => setIsPosting(!isPosting)}
                    className="bg-primary text-white px-5 py-2.5 rounded-xl font-medium shadow flex items-center hover:bg-blue-700 transition-all active:scale-[0.98]"
                >
                    {isPosting ? 'Cancel' : <><PlusCircle className="mr-2" size={20} /> Post Legal Problem</>}
                </button>
            </div>

            {isPosting && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-10 animate-in slide-in-from-top-4">
                    <h2 className="text-xl font-bold mb-6">Describe Your Legal Issue</h2>
                    <form onSubmit={submitProblem} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
                                <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none" placeholder="e.g. Property Dispute" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none bg-white">
                                    <option>Family Law</option>
                                    <option>Criminal Defense</option>
                                    <option>Corporate Law</option>
                                    <option>Property Law</option>
                                    <option>Cyber Crime</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Location</label>
                            <input type="text" required value={location} onChange={(e) => setLocation(e.target.value)} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none" placeholder="City, State" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                            <textarea required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-primary outline-none min-h-[120px]" placeholder="Explain your situation in detail..."></textarea>
                        </div>
                        <div className="flex justify-end pt-2">
                            <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-lg font-medium shadow hover:bg-blue-700 transition-colors">Submit Problem</button>
                        </div>
                    </form>
                </div>
            )}

            <h2 className="text-2xl font-bold mb-6">Your Posted Problems</h2>
            {problems.length === 0 ? (
                <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center text-gray-500">
                    <FileText size={48} className="mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">No problems posted yet.</p>
                    <p className="mt-1">Click the button above to get started.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-6">
                    {problems.map((prob) => (
                        <div key={prob._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-2 h-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="flex justify-between items-start mb-3">
                                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">{prob.category}</span>
                                <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full"><CheckCircle size={12} className="mr-1" /> {prob.status}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">{prob.title}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{prob.description}</p>
                            <div className="text-xs text-gray-500 flex items-center">
                                <span className="font-medium mr-3">{prob.location}</span>
                                <span>{new Date(prob.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
