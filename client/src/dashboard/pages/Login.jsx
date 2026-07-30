import { useContext, useState } from 'react';
import { FaEye, FaEyeSlash, FaEnvelope, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { base_url } from '../../config/config';
import axios from 'axios';
import toast from 'react-hot-toast';
import storeContext from '../../context/storeContext';

const Login = () => {

    const navigate = useNavigate();
    const [loader, setLoader] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { dispatch } = useContext(storeContext);

    const [state, setState] = useState({
        email: "",
        password: ""
    })


    const inputHandle = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
    }

    const submit = async (e) => {
        e.preventDefault();
        try {
            setLoader(true);
            const {data} = await axios.post(`${base_url}/api/login`, state);
            setLoader(false);
            localStorage.setItem('newsToken', data.token);
            toast.success(data.message);
            dispatch({
                type: "login_success",
                payload: {
                    token: data.token
                }
            });
            navigate('/dashboard');
        } catch (error) {
            setLoader(false);
            toast.error(error.response?.data?.message || 'Login failed, please try again');
        }
    }

    const inputClass = 'w-full h-12 pl-11 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10';

    return (
        <div className='min-h-screen bg-white flex items-center justify-center px-4 py-10'>
            <div className='w-full max-w-[430px]'>

                <div className='flex justify-center mb-8'>
                    <img className='w-[170px]' src="https://res.cloudinary.com/dklvaehhq/image/upload/v1757697284/mainlogo_efaxox.png" alt="EasyNews24" />
                </div>

                <div className='bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-200/60 p-8'>

                    <div className='mb-8 text-center'>
                        <h1 className='text-2xl font-bold tracking-tight text-slate-900'>Welcome back</h1>
                        <p className='mt-2 text-sm text-slate-500'>Sign in to manage your newsroom.</p>
                    </div>

                    <form onSubmit={submit} className='space-y-5'>

                        <div>
                            <label htmlFor="email" className='block text-sm font-semibold text-slate-700 mb-2'>E-mail</label>
                            <div className='relative'>
                                <FaEnvelope className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />
                                <input value={state.email} onChange={inputHandle} required type="email" name='email' id='email' autoComplete='email' placeholder='you@example.com' className={inputClass} />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className='block text-sm font-semibold text-slate-700 mb-2'>Password</label>
                            <div className='relative'>
                                <FaLock className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />
                                <input value={state.password} onChange={inputHandle} required type={showPassword ? "text" : "password"} name='password' id='password' autoComplete='current-password' placeholder='Enter your password' className={`${inputClass} pr-11`} />
                                <button type='button' onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'} className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600'>
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        <button type='submit' disabled={loader} className='w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/25 disabled:cursor-not-allowed disabled:bg-blue-400'>
                            {loader && <span className='h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white' />}
                            {loader ? 'Signing in...' : 'Sign in'}
                        </button>

                    </form>
                </div>

                <p className='mt-6 text-center text-xs text-slate-400'>Admin and writer access only.</p>

            </div>
        </div>
    );
};

export default Login;
