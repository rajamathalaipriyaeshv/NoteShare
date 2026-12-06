import { Link, useNavigate } from "react-router-dom";
import { registerSchema } from "../components/FormSchema/registerSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";

function Register(){
    const navigate = useNavigate()
    
    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver : zodResolver(registerSchema)
    })

    const onSubmit = async(data)=>{
        try{
            const response = await API.post("api/auth/register",data)
            if(response.data.success === true){
                alert(response.data.message)
                navigate("/login",{state:data})
            }
            else{
                alert(response.data.message)
            }
        }
        catch(error){
            alert(error.response?.data?.message || error.message)
        }
    }

    return(
        <>
            <div>
                <div className="text-blue-500 font-bold text-4xl my-10 w-fit mx-auto">WELCOME !</div>
                <form onSubmit={handleSubmit(onSubmit, (err) => alert(Object.keys(err)))}>
                    <div className="flex flex-col gap-2 bg-gray-100 w-100 mx-auto mt-5 p-5 pl-10 rounded-lg shadow-2xl shadow-gray-700">
                    <label htmlFor="name" className="font-semibold">Name:</label>
                    <input className="border p-1 rounded-lg w-75" {...register("name")} type="text" placeholder="Enter Name" id="name" name="name"/>
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>
                    <label htmlFor="email" className="font-semibold">Email:</label>
                    <input className="border p-1 rounded-lg w-75" {...register("email")} type="email" placeholder="Enter Email" id="email" name="email"/>
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>
                    <label htmlFor="phno" className="font-semibold">Phone No:</label>
                    <input className="border p-1 rounded-lg w-75" {...register("phno")} type="tel" placeholder="Enter Phone No" id="phno" name="phno"/>
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>
                    <label htmlFor="pass" className="font-semibold">Password:</label>
                    <input className="border p-1 rounded-lg w-75" {...register("pass")} type="password" placeholder="Enter Password" id="pass" name="pass"/>
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>
                    <label htmlFor="cpass" className="font-semibold">Confirm Password:</label>
                    <input className="border p-1 rounded-lg w-75" {...register("cpass")} type="password" placeholder="Enter Confirm Password" id="cpass" name="cpass"/>
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>
                    <button className="border w-fit p-1 px-2 rounded-xl mt-2 bg-blue-500 hover:bg-blue-600 transition duration-400 text-white font-bold">Sumbit</button>
                    </div>
                </form>
                <p className="mt-5 w-98 mx-auto mb-10">
                    Already have an account? <Link to="/login" className="p-1 hover:underline hover:text-blue-600">Login</Link>
                </p>
            </div>
        </>
    )
}

export default Register