import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import { publicRequest } from "@/config/axios.config";
import { SuccessSkeleton } from "../skeleton";


const SuccessStories = () => {
  const [projects, setProjects] = useState([]);
  const fetchProjects = useCallback(async () => {
    try {
      const res = await publicRequest.get("project",{ cache: true });
      if (res?.status === 200) {
        setProjects(res?.data?.data?.data);

        // console.log(res.cached ? "✅ Data loaded from cache" : "❌ Fetched from API");
      }
    } catch (error) {}
  }, []);
  useEffect(() => {
    fetchProjects();
  }, []);
  return (
    <section className="bg-custom-gradient py-10 flex flex-col lg:flex-row">
      <div className="lg:w-1/3 py-10 px-5 flex text-white items-center justify-center text-start">
        <div className="">
          <h1 className="font-bold font-poppins text-4xl uppercase">
            See Our Success Stories
          </h1>
          <p className="leading-[20px] text-xl py-6 text-left font-poppins">
            Explore our portfolio to see how Zan Vision Labs has empowered
            businesses across industries with innovative, custom-built
            solutions. From dynamic software development to seamless user
            experience design, each project showcases our commitment to quality,
            functionality, and client success. Discover the results of our
            tailored approach and see how we bring ideas to life with precision
            and creativity.
          </p>
        </div>
      </div>
      <Swiper
        className="w-full lg:w-2/3 mx-auto"
        spaceBetween={20}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={3000}
        modules={[Autoplay]}
        breakpoints={{
          640: {
            slidesPerView: 1, // 1 slide for small screens
          },
          768: {
            slidesPerView: 2, // 2 slides for medium screens
          },
          1024: {
            slidesPerView: 3, // 3 slides for large screens
          },
        }}
      >
        {projects.length>0? projects?.map((item, index) => (
          <SwiperSlide key={index}>
        <div
  key={item?.project_id}
  className="bg-gray-100 p-6 rounded-xl shadow-lg flex flex-col h-[550px] sm:h-[550px]"
>
  <div className="flex justify-center mb-4 overflow-hidden">
    <img
      className="w-full aspect-[16/9] object-cover rounded-md transition-transform duration-500 hover:scale-110"
      src={`${process.env.NEXT_PUBLIC_API_SERVER}${item?.thumbnail_image}`}
      alt={item?.title}
    />
  </div>

  <h2 className="text-xl font-semibold text-[#002359]">{item?.title}</h2>
  
  {/* Ensure the description area takes up a fixed height */}
  <p className="text-sm text-gray-600 mt-2 flex-1 overflow-hidden">
    {item?.short_des?.length > 350
      ? item.short_des.slice(0, 350) + "..."
      : item?.short_des}
  </p>
  
  {/* Ensure the button always stays at the bottom */}
  <div className="pt-4 flex justify-center">
    <Link href={`/project-details/${item?.project_id}`}>
      <button 
        aria-label="submit" 
        className="bg-[#79D802] text-white hover:opacity-80 py-2 px-6 rounded-full text-center text-sm font-semibold"
      >
        View Details
      </button>
    </Link>
  </div>
</div>


          </SwiperSlide>
        )):[...Array(5)].map((_, index) => (
          <SwiperSlide key={index}>
            <SuccessSkeleton/>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default SuccessStories;
