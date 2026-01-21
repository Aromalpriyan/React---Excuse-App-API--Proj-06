import React, { useState } from 'react'
import axios from 'axios'
import img from "./assets/excusebg.jpg"


const App = () => {

    const[excuse,setExcuse] = useState("I got into a plane by mistake instead of a taxi. So I am not in the city now")

    // fetch data
    const fetchdata = async(reason) =>{
        try{
            const {data} = await axios.get(`https://excuser-three.vercel.app/v1/excuse/${reason}`)
            //console.log(data[0].excuse);
            setExcuse(data[0].excuse)

        }catch(error){
            console.log(error);
        }
    }


  return (
    <div className="min-h-screen relative overflow-hidden">
        <img src={img} alt="" className="absolute brightness-75 inset-0 w-full h-full object-cover" />
        <div className="relative min-h-screen flex items-center">
            <div  className="ml-6 lg:ml-30 w-full max-w-md text-left space-y-6">
                <h1 className="text-7xl font-bold font-head text-gray-600 lg:text-gray-800 text-center">Excuse App</h1>

                <div className="flex flex-col gap-3 items-center font-button font-bold ">
                    <button className="px-10 py-2 text-2xl rounded-md bg-pink-500 text-white  hover:bg-pink-600 transition cursor-pointer w-fit " onClick={()=>{fetchdata("funny")}}>Funny</button>
                    <button className="px-11 py-2 text-2xl rounded-md bg-purple-500 text-white hover:bg-purple-600 transition cursor-pointer w-fit" onClick={()=>{fetchdata("party")}}>Party</button>
                    <button className="px-6 py-2 text-2xl rounded-md bg-green-500 text-white hover:bg-green-600 transition  cursor-pointer w-fit" onClick={()=>{fetchdata("developer")}}>Developer</button>
                    <button className="px-9 py-2 text-2xl rounded-md bg-indigo-500 text-white hover:bg-indigo-600 transition cursor-pointer w-fit" onClick={()=>{fetchdata("gaming")}}>Gaming</button>
                </div>

                <div className="text-center font-content max-w-xl mx-auto text-white p-6 rounded-xl shadow-lg text-2xl">{excuse}</div>
            </div>
        </div>
    </div>
  )
}

export default App

