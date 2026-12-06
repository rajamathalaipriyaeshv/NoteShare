import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Login(){
 const [formdata, setFormdata]=useState({
        email:"",
        pass:""
    })

    const location = useLocation()
    const navigate = useNavigate()
    const data = location.state
    const onSubmit = (e)=>{
        e.preventDefault()
        if(data.email===formdata.email && data.pass===formdata.pass){
            alert("Login Successful")
            console.log(formdata.email);
            console.log(formdata.pass);
            navigate("/home",{state: formdata})
        }
        else{
            alert("Wrong Credentials")
        }
    }

    function handleChange(e){
        setFormdata({
            ...formdata,
            [e.target.name] : e.target.value
        })
    }

    return(
        <>
            <div>
                <div className="text-blue-500 font-bold text-4xl my-10 w-fit mx-auto">LOGIN</div>
                <form onSubmit={onSubmit}>
                    <div className="flex flex-col gap-2 bg-gray-100 w-100 mx-auto mt-5 p-5 pl-10 rounded-lg shadow-2xl shadow-gray-700">
                    <label htmlFor="email" className="font-semibold">Email:</label>
                    <input className="border p-1 rounded-lg w-75" onChange={handleChange} type="email" placeholder="Enter Email" id="email" name="email" value={formdata.email}/>
                    <label htmlFor="pass" className="font-semibold">Password:</label>
                    <input className="border p-1 rounded-lg w-75" onChange={handleChange} type="password" placeholder="Enter Password" id="pass" name="pass" value={formdata.pass}/>
                    <button className="border w-fit p-1 px-2 rounded-xl mt-2 bg-blue-500 hover:bg-blue-600 transition duration-400 text-white font-bold">Sumbit</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Login