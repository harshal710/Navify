import  { useState, useEffect } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, Building, Navigation, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


function LoginUser() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [users, setUsers] = useState([]);  
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:8082/users/getAllUser');  
        console.log('resp', response);
        setUsers(response.data.data);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError('Failed to fetch users. Please try again later.');
      }
    };

    fetchUsers();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      console.log('Login successful:', { email, password });
      navigate('/user', { state: { email, password } });
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 h-full">
          {/* Left Side - Main Login */}
          <div className="p-8 md:p-12 bg-white">
            <div className="max-w-md mx-auto">
              {/* Added Navify Branding */}
              <div className="mb-8 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Navigation className="h-8 w-8 text-blue-600" />
                  <h1 className="text-4xl font-extrabold text-blue-950">NAVIFY</h1>
                </div>
                <h2 className="text-2xl font-bold text-blue-600 mb-2">Smart Shopping</h2>
                <p className="text-sm text-blue-500">Navigate your shopping experience with intelligence</p>
              </div>

              <h2 className="text-3xl font-bold text-blue-950 mb-2">Welcome Back</h2>
              <p className="text-blue-600 mb-8">Please enter your details to continue</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="group">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="peer w-full px-4 py-3 border-2 border-blue-100 rounded-xl bg-blue-50/50 text-blue-900 placeholder-transparent focus:border-blue-400 focus:outline-none transition-all"
                      placeholder="Email"
                      id="email"
                    />
                    <label
                      htmlFor="email"
                      className="absolute left-4 -top-2.5 bg-white px-2 text-sm text-blue-600 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-blue-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-blue-600"
                    >
                      Email Address
                    </label>
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-400 h-5 w-5" />
                  </div>
                </div>

                <div className="group">
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="peer w-full px-4 py-3 border-2 border-blue-100 rounded-xl bg-blue-50/50 text-blue-900 placeholder-transparent focus:border-blue-400 focus:outline-none transition-all"
                      placeholder="Password"
                      id="password"
                    />
                    <label
                      htmlFor="password"
                      className="absolute left-4 -top-2.5 bg-white px-2 text-sm text-blue-600 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-blue-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-blue-600"
                    >
                      Password
                    </label>
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-400 h-5 w-5" />
                  </div>
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center space-x-2 text-blue-600">
                    <input type="checkbox" className="rounded border-blue-300 text-blue-500 focus:ring-blue-400" />
                    <span>Remember me</span>
                  </label>
                  <a href="/forgot" className="text-blue-600 hover:text-blue-700">Forgot password?</a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300"
                >
                  Log In
                </button>
              </form>

              <p className="mt-6 text-center text-blue-600">
                Dont have an account?{' '}
                <a href="/signup" className="font-semibold hover:text-blue-700">
                  Sign up for free
                </a>
              </p>

              {/* Added Features Section */}
              <div className="mt-8 pt-8 border-t border-blue-100">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 rounded-xl bg-blue-50">
                    <ShoppingBag className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-blue-600 font-medium">Smart Shopping Assistant</p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50">
                    <Navigation className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-blue-600 font-medium">Offer Suggestions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Admin/Mall Selection */}
          <div className="bg-blue-600 p-8 md:p-12">
            <div className="h-full flex flex-col justify-center space-y-6">
              {/* Admin Card */}
              <div
                className={`relative p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                  activeCard === 'admin' 
                    ? 'bg-white text-blue-600' 
                    : 'bg-blue-500 text-white hover:bg-blue-400'
                }`}
                onMouseEnter={() => setActiveCard('admin')}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl ${
                    activeCard === 'admin' ? 'bg-blue-50' : 'bg-blue-600'
                  }`}>
                    <ShieldCheck className={`h-6 w-6 ${
                      activeCard === 'admin' ? 'text-blue-600' : 'text-white'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">Admin Portal</h3>
                    <p className={`text-sm ${
                      activeCard === 'admin' ? 'text-blue-600' : 'text-blue-100'
                    }`}>
                      Access system controls and administrative features
                    </p>
                    <a
                      href="/adminlogin"
                      className={`inline-flex items-center mt-4 space-x-2 text-sm font-medium ${
                        activeCard === 'admin' ? 'text-blue-600' : 'text-white'
                      }`}
                    >
                      <span>Open Admin Dashboard</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Mall Owner Card */}
              <div
                className={`relative p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                  activeCard === 'mall' 
                    ? 'bg-white text-blue-600' 
                    : 'bg-blue-500 text-white hover:bg-blue-400'
                }`}
                onMouseEnter={() => setActiveCard('mall')}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl ${
                    activeCard === 'mall' ? 'bg-blue-50' : 'bg-blue-600'
                  }`}>
                    <Building className={`h-6 w-6 ${
                      activeCard === 'mall' ? 'text-blue-600' : 'text-white'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">Mall Management</h3>
                    <p className={`text-sm ${
                      activeCard === 'mall' ? 'text-blue-600' : 'text-blue-100'
                    }`}>
                      Manage your mall operations and analytics
                    </p>
                    <a
                      href="/loginmall"
                      className={`inline-flex items-center mt-4 space-x-2 text-sm font-medium ${
                        activeCard === 'mall' ? 'text-blue-600' : 'text-white'
                      }`}
                    >
                      <span>Access Mall Dashboard</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginUser;