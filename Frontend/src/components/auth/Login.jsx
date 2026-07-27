import React, { useState } from 'react'
import { Label } from '../ui/label'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import store from '@/redux/store'
import { Loader2 } from 'lucide-react'
import { setLoading, setUser } from '@/redux/authslice'

const Login = () => {
    const navigate=useNavigate();
  const[input,setInput]=useState({
     email:"",
     password:"",
    role:"",
    
  });
  const {loading}=useSelector(store=>store.auth);
  const dispatch=useDispatch();
 const USER_API_ENDPOINT =
  "http://localhost:8000/api/v1/user";
  const changeEventHandler=(e)=>{
    setInput({...input,[e.target.name]:e.target.value});
  }
  const changeFileHandler=(e)=>{
    setInput({...input,file:e.target.files?.[0]});
  }
      const submitHandler=async(e)=>{
        e.preventDefault();
        try {
            dispatch(setLoading(true));
            const  res=await axios.post(`${USER_API_ENDPOINT}/login`,input,{
                headers:{
                    "Content-Type":"application/json"
                },
                withCredentials:true
            });
            if(res.data.success){
                dispatch(setUser(res.data.user));
                navigate("/") 
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error);
        }finally{
            dispatch(setLoading(false));
        }
    }
    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form onSubmit={submitHandler} className='w-1/2 border border-gray-200 rounded-md p-4 my-10'>
                    <h1 className='font-bold text-xl mb-5'>Login</h1>
                   
                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input
                            type="text"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="abc@gmail.com"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Password</Label>
                        <Input
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder=""
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <div>
                            <input
                                type="radio"
                                id="student"
                                name="role"
                                value="student"
                                checked={input.role === "student"}
                                onChange={changeEventHandler}
                            />
                            <label htmlFor="student">Student</label>
                        </div>

                        <div>
                            <input
                                type="radio"
                                id="recruiter"
                                name="role"
                                value="recruiter"
                                checked={input.role === "recruiter"}
                                onChange={changeEventHandler}
                            />
                            <label htmlFor="recruiter">Recruiter</label>
                        </div>
                    </div>
                    {
                        loading?<Button className="w-full my-4"><Loader2 className='mr-2 h-4 w-4 animate-spin'/></Button>:<Button type="submit"className='w-full my-4 bg-black text-white hover:bg-black'>Login</Button>
                    }
                    
                    <span>Don't have an account?<Link to="/signup" className='text-blue-600'>Signup</Link></span>

                </form>
            </div>
        </div>

    )
}

export default Login