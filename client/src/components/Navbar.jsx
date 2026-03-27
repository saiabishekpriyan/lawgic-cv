import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { Scale } from 'lucide-react';

const Navbar = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    return (
        <nav className="bg-white shadow sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center text-primary text-2xl font-bold">
                    <Scale className="mr-2" /> Lawgic
                </Link>
                <div className="flex items-center space-x-6">
                    <Link to="/search" className="text-gray-600 font-medium hover:text-primary">Find a Lawyer</Link>
                    {userInfo ? (
                        <>
                            {userInfo.role === 'lawyer' ? (
                                <Link to="/lawyer-dashboard" className="text-gray-600 font-medium hover:text-primary">Dashboard</Link>
                            ) : (
                                <Link to="/user-dashboard" className="text-gray-600 font-medium hover:text-primary">Dashboard</Link>
                            )}
                            <Link to="/messages" className="text-gray-600 font-medium hover:text-primary">Messages</Link>
                            <button
                                onClick={handleLogout}
                                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition-colors"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 font-medium hover:text-primary">Login</Link>
                            <Link to="/register" className="bg-primary text-white px-5 py-2 rounded-lg font-medium shadow hover:bg-blue-700 transition-colors">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
