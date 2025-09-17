
import { motion } from 'framer-motion';
import Image from 'next/image';
import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Team = ({title,data}) => {
  return (
    <section>
    <h1 className="text-xl font-bold leading-5 py-5 text-center text-[#273B4A]">
      {title}
    </h1>
    <div className="md:p-10 p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-10 container-sk"> 
      {data.map((item, index) => (
        <motion.div   initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }} key={index} className="flex flex-col justify-center">
          <div className="w-full max-w-xs bg-[#F5F5F5] rounded-lg p-6">
            {/* Image */}
            <Imag
              width={260}
              height={290}
              className="w-full object-cover rounded-lg"
              src={item?.image}
              alt="Profile"
            />

            {/* Name */}
            <h2 className="mt-4 text-xl font-normal text-start text-[#002359] leading-5">
             {item?.name} <span className="font-bold">{item?.role}</span>
            </h2>

            {/* Description */}
            <p className="mt-2 text-sm text-start  text-[#999999]">
              {item?.description}
            </p>
          </div>
          <div className="flex justify-start ms-4 mt-4 space-x-8 text-[#999999]">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook className="w-4 h-4 hover:text-blue-600" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="w-4 h-4 hover:text-blue-700" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="w-4 h-4 hover:text-blue-700" />
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
  );
};

export default Team;
