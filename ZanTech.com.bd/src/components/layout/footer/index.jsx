import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { ImLocation2 } from "react-icons/im";
import { MdEmail } from "react-icons/md";
import { FaXTwitter } from "react-icons/fa6";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaPhoneAlt,
} from "react-icons/fa";
import { company, contact, logoPart } from "./footer";
import { Toastify } from "@/components/tostify";
import { useForm } from "react-hook-form";
import { networkErrorHandeller } from "@/utils/helpers";
import { publicRequest } from "@/config/axios.config";
const Footer = () => {

const {
  register,
     handleSubmit,
     reset, // <-- Added reset function
     formState: { errors },
   } = useForm(); 

   const [subLoading,setSubLoading]=useState(false)
   const onSubmit = async(data) => {
     console.log("Form Data:", data);
     try {
       setSubLoading(true);
       const res = await publicRequest.post('subscribe', data);
 
       if (res.status === 200) {
         // console.log(res?.data?.message);
         Toastify.Success(res?.data?.message);
         reset();
       }
     } catch (error) {
       // Toastify.Error("Failed to send message");
       networkErrorHandeller(error)
     } finally {
       setSubLoading(false);
     }
    
   };

  return (
    <footer className="bg-[#F5F5F5] font-poppins ">
      <div className="grid py-16 px-4  gap-10 justify-center grid-cols-1 md:grid-cols-3 lg:grid-cols-3 container-sk">
        <div className="text-">
          <div className="flex justify-">
            <Link aria-label="link" href="/">
              <img 
                
                className="object-fill h-16 w-72 aspect-auto"
                src={logoPart?.logo}
                alt="Logo"
              />
            </Link>
          </div>
          <p className="font-medium py-3 text-sm leading-[18px] text-gray-500">
            {logoPart.about}
          </p>

          <p className="text-[#002359] pb-3 font-semibold text-sm leading-4">
            Stay Update With Us
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="relative flex">
            <input    {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter valid email",
            },
          })}
              className="rounded-full placeholder:px-1 px-4 font-normal text-sm border outline-none text-[#999999] p-2 w-full h-12"
              type="email"
              placeholder="Enter your e-mail here"
            />
              {errors.email && <p className="text-red-500 py-3  px-5 text-sm absolute top-full left-0">{errors.email.message}</p>}
            <button  disabled={subLoading}  type="submit" aria-label='submit' className="absolute hover:opacity-80 right-0 border-t border-r border-b rounded-full flex justify-center items-center h-12 w-12 bg-[#EFEFEF] ">
              <img className="h-4 w-4"  src="/assets/sentsvg.svg" alt="img" />
            </button> 
          </form>
        </div>
        <div className="flex items-start  flex-col h-full  md:items-center">
          <h1 className="text-lg leading-[14px] pb-8 font-bold text-[#002359]">
            Company
          </h1>
          <div className="flex flex-col gap-3 space-y-1">
            {company?.map((data, index) => (
              <Link aria-label="link"
                href={data?.link}
                key={index}
                className="font-medium text-base leading-[18px] text-[#002359]"
              >
                {data?.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="text-[#002359] font-normal">
          <h1 className="text-lg leading-[21px] pb-8 font-bold ">
            Contact Info
          </h1>
          <p className="font-medium text-sm   leading-[18px] text-gray-500 ">
            {contact?.info}
          </p>
          <hr className="border my-2" />
          <div className="flex  items-center font-normal text-base gap-4">
            <ImLocation2 />
            <p className="font-medium text-xs leading-[18px]  ]">
            13-B/3B, Block-B, Babar Road, Mohammadpur, Dhaka 1207
            </p>
          </div>
          <div className="flex items-center gap-4 my-1">
            <MdEmail />

            <p className="font-medium text-base leading-[18px] ">
           Email:  support@zanvisionlabs.com
            </p>
          </div>
          <div className="flex items-center gap-4">
            <FaPhoneAlt />
            <p className="font-medium text-base leading-[18px] ">
              Phone : +8801771104908
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white">
        <div className="container-sk flex items-center justify-between">
          <p className="text-xs text-[#AAAAAA] py-4">
            &copy; Copyright {new Date().getFullYear()} All Rights Reserved by.
          </p>
          <p className="flex text-base gap-10 text-[#AAAAAA]">
            <Link aria-label="link" href="https://www.facebook.com/zanvisionlabs" target="blank">
              <FaFacebookF className="text-[#002359]" />
            </Link>

            <Link aria-label="link" href="https://www.linkedin.com/company/zan-vision-labs/posts/?feedView=all" target="blank">
              <FaLinkedinIn className="text-[#002359]" />
            </Link>

            {/* <Link  aria-label="link" href="">
              <FaInstagram className="text-[#002359]" />
            </Link> */}

            <Link aria-label="link" href="https://x.com/zan_vision_labs" target="blank">
              <FaXTwitter className="text-[#002359]" />
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
