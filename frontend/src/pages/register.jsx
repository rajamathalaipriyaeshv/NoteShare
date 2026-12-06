import { useNavigate } from "react-router-dom";
import { registerSchema } from "../components/FormSchema/registerSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

function Register(){
    const navigate = useNavigate()
    
    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver : zodResolver(registerSchema)
    })

    const onSubmit = (data)=>{
        console.log(data);
        alert("Registration Successfull")
        navigate("/login",{state:data})
    }

    return(
        <>
            <div>
                <div className="text-blue-500 font-bold text-4xl my-10 w-fit mx-auto">WELCOME !</div>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex flex-col gap-2 bg-gray-100 w-100 mx-auto mt-5 p-5 pl-10 rounded-lg shadow-2xl shadow-gray-700">
                    <label htmlFor="name" className="font-semibold">Name:</label>
                    <input className="border p-1 rounded-lg w-75" {...register("name")} type="text" placeholder="Enter Name" id="name" name="name"/>
                    <label htmlFor="email" className="font-semibold">Email:</label>
                    <input className="border p-1 rounded-lg w-75" {...register("email")} type="email" placeholder="Enter Email" id="email" name="email"/>
                    <label htmlFor="pass" className="font-semibold">Password:</label>
                    <input className="border p-1 rounded-lg w-75" {...register("pass")} type="password" placeholder="Enter Password" id="pass" name="pass"/>
                    <button className="border w-fit p-1 px-2 rounded-xl mt-2 bg-blue-500 hover:bg-blue-600 transition duration-400 text-white font-bold">Sumbit</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Register