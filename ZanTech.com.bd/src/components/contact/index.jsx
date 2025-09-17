import { publicRequest } from '@/config/axios.config';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Toastify } from '../tostify';

const ContactForm = ({ title }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await publicRequest.post('contact', data);

      if (res.status === 200) {
        Toastify.Success(res?.data?.message);
        reset();
      }
    } catch (error) {
      Toastify.Error("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-custom-gradient text-white w-full md:w-1/2 rounded-xl p-6 lg:p-12 font-poppins">
      <h1 className="font-bold text-3xl leading-9 pb-4 font-poppins">{title}</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("name", { required: "Name is required" })}
          className="w-full text-sm font-light leading-5 rounded-md bg-green-200 ps-6 outline-none py-3 mb-2 text-black placeholder:text-gray-500"
          type="text"
          placeholder="Your Full Name"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email format",
            },
          })}
          className="w-full text-sm font-light leading-5 rounded-md bg-green-200 ps-6 outline-none py-3 mb-2 text-black placeholder:text-gray-500"
          type="email"
          placeholder="Your E-Mail Address"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        
        <input
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^\d{10,15}$/,
              message: "Invalid phone number",
            },
          })}
          className="w-full text-sm font-light leading-5 rounded-md bg-green-200 ps-6 outline-none py-3 mb-2 text-black placeholder:text-gray-500"
          type="text"
          placeholder="Phone Number"
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
        
        <textarea
          {...register("message", { required: "Message is required" })}
          className="w-full min-h-28 text-black placeholder:text-gray-500 rounded-md bg-green-200 ps-6 py-3 mb-1 text-sm outline-none font-light leading-5"
          placeholder="Your Message"
        ></textarea>
        {errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}
        
        <div className="flex justify-center items-center mt-4">
          <button disabled={loading} aria-label='submit' type="submit" className="text-primary bg-white px-5 py-2 text-base font-semibold rounded-md">
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;