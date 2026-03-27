import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../store/authSlice';
import axios from 'axios';
import { Scale, User, Briefcase } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            if (userInfo.role === 'lawyer') navigate('/lawyer-dashboard');
            else navigate('/user-dashboard');
        }
    }, [navigate, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            const { data } = await axios.post('/api/auth/register', { name, email, password, role });
            dispatch(setCredentials(data));
            if (data.role === 'lawyer') navigate('/lawyer-dashboard');
            else navigate('/user-dashboard');
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center py-12 animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 w-full max-w-md">
                <div className="flex justify-center mb-6 text-primary">
                    <Scale size={48} className="drop-shadow-sm" />
                </div>
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Create an Account</h2>

                {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm font-medium border border-red-100">{error}</div>}

                <form onSubmit={submitHandler}>
                    <div className="mb-6 flex gap-4">
                        <label className="flex-1 cursor-pointer">
                            <input type="radio" value="user" checked={role === 'user'} onChange={(e) => setRole(e.target.value)} className="peer sr-only" />
                            <div className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-gray-100 peer-checked:border-primary peer-checked:bg-blue-50 peer-checked:text-primary text-gray-500 hover:bg-gray-50 transition-all font-medium">
                                <User className="mb-2" size={24} />
                                Client
                            </div>
                        </label>
                        <label className="flex-1 cursor-pointer">
                            <input type="radio" value="lawyer" checked={role === 'lawyer'} onChange={(e) => setRole(e.target.value)} className="peer sr-only" />
                            <div className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-gray-100 peer-checked:border-primary peer-checked:bg-blue-50 peer-checked:text-primary text-gray-500 hover:bg-gray-50 transition-all font-medium">
                                <Briefcase className="mb-2" size={24} />
                                Lawyer
                            </div>
                        </label>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Email Address</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all flex justify-center items-center shadow-md active:scale-[0.98]"
                        disabled={isLoading}
                    >
                        {isLoading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : 'Sign Up'}
                    </button>
                </form>
                <p className="mt-6 text-center text-gray-600">
                    Already have an account? <Link to="/login" className="text-primary hover:text-blue-700 font-semibold transition-colors">Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
