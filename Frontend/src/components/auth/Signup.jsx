import React, { useState } from 'react'
import { Label } from '../ui/label'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '@/redux/authslice'
import { Loader2 } from 'lucide-react'
import { USER_API_ENDPOINT } from '@/utils/constant'
const Signup = () => {
    const navigate = useNavigate();

    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phonenumber: "",
        password: "",
        role: "",
        file: ""
    });
    const { loading, user } = useSelector(store => store.auth);

    const dispatch = useDispatch();
    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }
    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    }
    const submitHandler = async (e) => {
        e.preventDefault();
        const formdata = new FormData();
        formdata.append("fullname", input.fullname);
        formdata.append("email", input.email);
        formdata.append("password", input.password);
        formdata.append("role", input.role);
        formdata.append("phonenumber", input.phonenumber);
        if (input.file) {
            formdata.append("file", input.file);
        }
        try {
            dispatch(setLoading(true));


            const res = await axios.post(`${USER_API_ENDPOINT}/register`, formdata, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                withCredentials: true
            });

            if (res.data.success) {
                dispatch(setUser(res.data.user));
                navigate("/")
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error);
        } finally {
            dispatch(setLoading(false));
        }
    }

    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form onSubmit={submitHandler} className='w-1/2 border border-gray-200 rounded-md p-4 my-10'>
                    <h1 className='font-bold text-xl mb-5'>Sign up</h1>
                    <div className='my-2'>
                        <Label>Full name</Label>
                        <Input
                            type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventHandler}
                            placeholder="nakul"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input
                            type="text"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="nakul@gmail.com"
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
                    <div className='my-2'>
                        <Label>Phonenumber</Label>
                        <Input
                            type="text"
                            value={input.phonenumber}
                            name="phonenumber"
                            onChange={changeEventHandler}
                            placeholder="9090909090"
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
                    <div className='flex items-center gap 4'>
                        <Label>Profile</Label>
                        <Input
                            accept="image/*"
                            type="file"
                            onChange={changeFileHandler}
                            className="cursor-pointer"
                        />
                    </div>
                    {
                        loading ? <Button className="w-full my-4"><Loader2 className='mr-2 h-4 w-4 animate-spin' /></Button> : <Button type="submit" className='w-full my-4 bg-black text-white hover:bg-black'>Signup</Button>
                    }
                    <span>Already have an account?<Link to="/login" className='text-blue-600'>Login</Link></span>
                </form>
            </div>
        </div>

    )
}

export default Signup