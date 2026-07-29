import React, { useContext, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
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
            const {data} = await axios.post(`${base_url}/api/login`, state);
            setLoader(false);
            //console.log(data);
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
            toast.error(error.response.data.message);
        }
    }

    return (
        <div className='min-h-screen bg-slate-100 flex items-center justify-center'>
            <div className='bg-white shadow-lg rounded-lg w-[400px]'>
                <div className='p-8'>
                    <div className='flex justify-center mb-8'>
                        <img className='w-[150px]' src="https://res.cloudinary.com/dklvaehhq/image/upload/v1757697284/mainlogo_efaxox.png" alt="logo" />

                    </div>
                    <form onSubmit={submit} className='space-y-6'>

                        <div>
                            <label htmlFor="email" className='block text-md font-medium text-gray-700 mb-2'>E-mail</label>
                            <input value={state.email} onChange={inputHandle} type="email" name='email' id='email' placeholder='Enter your email' className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 transition' />
                        </div>
                        <div>
                            <label htmlFor="password" className='block text-md font-medium text-gray-700 mb-2'>Password</label>
                            <div className='relative'>
                                <input value={state.password} onChange={inputHandle} type={showPassword ? "text" : "password"} name='password' id='password' placeholder='Enter your password' className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 transition pr-10' />
                                <button type='button' onClick={() => setShowPassword(!showPassword)} className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700'>
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>
                        
                        <div>
                            <button type='submit' disabled={loader} className={`w-full py-3 text-white rounded-md transition font-semibold ${loader ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-400'}`}>
                                {loader ? 'Loading...' : 'Login'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;