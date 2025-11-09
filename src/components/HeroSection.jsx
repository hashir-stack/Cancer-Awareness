import { useState } from "react";
import Image from "../assets/Cancer Poster.webp";
import toast from "react-hot-toast";

const HeroSection = () => {
  const[formData,setFormData] = useState({fullName:"",email:"",message:""});

  const handleOnChnage =(e)=>{
    const{name,value} = e.target;
    setFormData((prev)=>({...prev,[name]:value}))
  }

  const handleformSubmit =(e)=>{
    e.preventDefault();
    console.log(formData);
    setFormData({
      fullName:"",email:"",message:""
    });
    toast.success("Your Form Submitted Successfully...")
  }

  return (
    <div className="max-w-[1080px] mx-auto">
      
      <p className="text-4xl text-center text-richblack-50 font-semibold italic">Cancer Awareness</p>

      <img
        src={Image}
        alt="poster"
        loading="lazy"
        className="w-[1080px] h-auto rounded-2xl animate-pulse transition-all duration-200 shadow-2xl shadow-blue-50 mt-5 mb-5"
      />

      <div className="mt-16 text-white flex flex-col place-items-center justify-center gap-2">
       <div className="text-center space-y-1.5 mt-5 mb-5">
         <p className="text-4xl font-semibold">🎗️ Cancer Awareness: Why It Matters</p>
        <p className="font-semibold mt-1">Raising awareness about cancer helps with:</p> 
        <p className="text-md font-semibold text-justify"><span className="font-bold text-md"> Early Detection : </span> 
        Educating people about symptoms and screening can lead to earlier
        diagnoses and better outcomes.</p>
        <p className="text-md font-semibold text-justify ">  <span className="font-bold text-md">Prevention :</span> Promoting healthy
        lifestyles (e.g., quitting smoking, healthy diet, sun protection)
        reduces cancer risk.</p>
        <p className="text-md font-semibold text-justify "> <span className="font-bold text-md">Reducing Stigma :</span> Open conversations help dispel
        myths and support those affected.</p> 
        <p className="text-md font-semibold text-justify "><span className="font-bold text-md">Funding Research :</span> Awareness
        campaigns often drive donations for life-saving research and treatments.</p> 
        </div> 

        <p className="mt-5 text-lg text-justify font-semibold">Raising awareness helps people recognize early symptoms, understand the importance of regular screenings, and adopt healthier lifestyles that can reduce cancer risk. It also breaks down stigma, encourages open conversations, and drives funding for research and treatment. Support for cancer patients and their families comes in many forms—emotional support through counseling and peer groups, practical help like transportation and meal services, and financial assistance from nonprofits, government programs, or crowdfunding efforts. Individuals can contribute by volunteering, donating, advocating for better healthcare policies, and educating others about prevention and early detection. Key awareness campaigns throughout the year, such as Breast Cancer Awareness Month in October and World Cancer Day on February 4, help spotlight specific types of cancer and mobilize communities worldwide. Together, awareness and support foster hope, resilience, and progress in the fight against cancer</p>

        <p className="mt-10 text-2xl italic font-semibold font-mono">Cancer awareness saves lives—early detection, healthy choices, and support systems make all the difference. Let’s stand together to educate, empower, and uplift those affected. Every voice, every action counts. 🎗️
        </p>

        <div className="mt-16 mb-5 p-4 border border-richblack-400 px-4 py-3 rounded-2xl shadow-2xl shadow-blue-700 lg:w-[650px] md:w-[450px] sm:w-auto">
          <p className="text-white font-semibold font-serif text-3xl italic text-center">🌟 Get in Touch 🌟</p>

          <form onSubmit={handleformSubmit}>
            <label htmlFor="fullName" className="flex flex-col gap-2 px-2 py-1"><p className="text-lg font-semibold p-2">Full Name<span className="text-pink-50"> *</span></p>
              <input type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleOnChnage}
              required
              placeholder="Enter Your Full name..."
              className="w-full bg-richblack-600 p-3 rounded-2xl outline-none text-lg font-bold"
              />
            </label>

            <label htmlFor="email" className="flex flex-col gap-2 px-2 py-1"><p className="text-lg font-semibold p-2">Email<span className="text-pink-50"> *</span></p>
              <input type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleOnChnage}
              required
              placeholder="Enter Your Email..."
               className="w-full bg-richblack-600 p-3 rounded-2xl outline-none text-lg font-bold"
              />
            </label>

            <label htmlFor="message" className="flex flex-col gap-2 px-2 py-1"><p className="text-lg font-semibold p-2">Message<span className="text-pink-50"> *</span></p>
              <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleOnChnage}
              required
              placeholder="Enter Your Message..."
               className="w-full bg-richblack-600 p-3 rounded-2xl outline-none text-lg font-bold h-[200px]"
              />
            </label>

            <button type="submit" className="bg-yellow-200 mt-5 mb-5 px-2 rounded-2xl text-richblack-800 w-full h-10 font-bold text-xl cursor-pointer hover:bg-green-600 hover:text-white transition-all duration-100">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
