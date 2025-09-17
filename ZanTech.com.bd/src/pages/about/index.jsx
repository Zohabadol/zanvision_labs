import OurClients from "@/components/OurClients";
import SuccessStories from "@/components/successStory"; 
import React, { useCallback, useEffect, useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation"; 
import { motion } from "framer-motion";
import Heading from "@/components/heading";
import { publicRequest } from "@/config/axios.config";
import { networkErrorHandeller } from "@/utils/helpers";
import SEO from "@/components/SEO/SEO";
const About = () => {
  const [activeStep, setActiveStep] = useState(3);

  // Array of steps; update the length according to the number of steps you need.
  const steps = [
    {
      id: 1,
      name: "Foundation & Vision",
      img: "/assets/about/foundation.jpg",
      detail: "Zan Vision Lab was founded to provide innovative software solutions, helping businesses transform digitally with cutting-edge technology and expertise.",
    },
    {
      id: 2,
      name: "First Milestone",
      img: "/assets/about/milestone.png",
      detail: "We successfully launched our first enterprise software, earning trust by delivering high-quality solutions tailored to client needs and expectations.",
    },
    {
      id: 3,
      name: "Expansion & Growth",
      img: "/assets/about/expention.png",
      detail: "We expanded our services to offer advanced web solutions, including high-performance websites, e-commerce platforms, and custom web applications.",
    },
    {
      id: 4,
      name: "Industry Leader",
      img: "/assets/about/lead.jpeg",
      detail: "Zan Vision Lab is now a trusted software provider, empowering global businesses with scalable, efficient, and future-ready digital solutions.",
    },
  ];
  
  
  const [testimonial, setTestimonial] = useState([]);
  const fetchTestimonial = useCallback(async () => {
    try {
      const res = await publicRequest.get("testimonial",{cache:true});
      if (res.status === 200) {
        setTestimonial(res.data?.data?.data);
      }
    } catch (error) {}
  }, []);
  useEffect(() => {
    fetchTestimonial();
  }, []);
  // fetch SEO for meta data
  const [fetchMetaData, setMetaData] = useState({});
  const fetchMeta = useCallback(async () => {
    try {
      const response = await publicRequest.get("/seo?page_name=about",{cache:true});
      if (response?.data?.data) {
        setMetaData(response.data.data);
      }
    } catch (error) {
      // networkErrorHandeller(error);
    }
  }, []);
  useEffect(() => {
    fetchMeta();
  }, []);
  return (
    <main className="pt-16">
      {/* meta data   */}
      <SEO {...fetchMetaData} />
      {/* hero section --------------------------------->>>>>>>>>>*/}
      <section className=" font-poppins relative w-full  lg:w-11/12  lg:bg-custom-gradient rounded-r-[35px] lg:py-10 mb-5 lg:mb-24 bg-cover bg-no-repeat bg-primary ">
        <div className="text-start p-2 md:p-20 lg:w-1/2">
          <h1 className="text-4xl pb-2 font-extralight leading-9 ">
            Empowering Your
          </h1>
          <h1 className="font-bold lg:font-extrabold text-4xl text-white pb-10">
            Digital Transformation
          </h1>

          <p className="text-lg font-normal text-start leading-[20px] text-gray-600 ">
          At Zan Vision Labs, we provide smart IT solutions to grow your business. From smooth software development to customized IT services, we help you stay ahead in the digital world.
          </p>
        </div>

        {/* Image component for large screens */}
        <div className="hidden lg:block">
          <img
            className="absolute top-20 h-[510px] w-[610px] -right-28"
            src="/assets/about/banner.svg"
            alt="banner"
          />
        </div>
      </section>

      {/* Our story */}
      <section className="container-sk py-10 font-poppins">
        <Heading
          title="Our Story"
          description="Take the trip to our journey from founding to today"
          textAlign="text-center md:text-start "
          titleAlign="text-center md:text-start "
        ></Heading>
        <div className="lg:flex items-center hidden ms-44 w-full">
          {steps.map((step, index) => (
            <div key={step?.id} className="flex items-center w-full">
              {/* Step Circle */}
              <div onClick={() => setActiveStep(step.id)}
                className={`flex items-center justify-center w-6 h-6 rounded-full cursor-pointer
        ${
          activeStep === step.id
            ? "border-4 border-primary bg-white"
            : "border-4 border-gray-300 bg-gray-100"
        }`}
              ></div>

              {index < steps.length - 1 && (
                <div className="flex-grow h-1 bg-gray-300" />
              )}
            </div>
          ))}
        </div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-8"
        >
          {steps.map((step) => (
            <motion.div
              onClick={() => setActiveStep(step.id)}
              onMouseEnter={() => setActiveStep(step.id)}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              key={step.id}
              className={`flex relative flex-col cursor-pointer items-center mt-1 bg-gray-50 rounded-md p-2 ${activeStep==step?.id ? '': ''}`}

            >
               <div className={`absolute inset-0  bg-white  rounded-md ${activeStep==step?.id ? 'border-2 border-primary opacity-10': 'bg-opacity-80'}`}></div>
              <h2 className="text-lg text-center font-semibold mb-2 font-poppins text-gray-600">
                {step.name}
              </h2>
              <div className="flex flex-col justify-center items-center">
                <img
                  src={step?.img} // Replace with your image URL
                  alt={`Cart Item ${step.name}`}
                  className=" object-cover mb-2 h-28 w-full rounded-md"
                />
                <p className="text-gray-600 px-2 text-center text-base font-normal  leading-[18px] ">
                  {step.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* mission vission  */}
      <section className="">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center container-sk  relative  con z-10 object-cover"
        >
          <img
            src="/assets/about/mission1.svg"
            className="w-full h-auto px-2 md:p-10"
            alt="mission"
          ></img>
        </motion.div>
        <div className=" flex justify-between  lg:pb-36 lg:-mt-64  inset-0 z-0">
          <div className=" w-full md:w-1/2 flex flex-col container-sk justify-end px-2 md:p-10">
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="py-5"
            >
              <h1 className="text-4xl font-bold text-[#002359] font-poppins">
                Our Mission
              </h1>
              <p className="text-xl text-gray-600 font-normal pb-12 pt-4 leading-[20px] text-start">
              At Zan Vision Labs, our mission is to innovate, build, and transform the digital landscape by delivering cutting-edge web and software solutions. We strive to empower businesses with scalable, efficient, and user-centric applications, leveraging the latest in React, Next.js, and modern web technologies
              </p>
            </motion.div>
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="py-5"
            >
              <h1 className="text-4xl font-bold text-[#002359] font-poppins">
                Our vision
              </h1>
              <p
                className={`text-xl text-gray-600 font-normal pb-12 pt-4 leading-[20px] text-start`}
              >
               At Zan Vision Labs, our vision is to become a leading force in digital innovation, shaping the future of technology with cutting-edge web and software solutions. We aspire to bridge the gap between ideas and reality by delivering high-performance, scalable, and user-centric applications that drive businesses forward.
              </p>
            </motion.div>
          </div>
          <div className=" hidden lg:block inset-0 z-0 py-10 relative">
            <div>
              <img
                className="w-full h-[830px]"
                src="/assets/about/bg.svg"
                alt="bg"
              ></img>
            </div>
            <div className="absolute -bottom-24 -left-16">
              <div className="relative">
                <img
                  className="object-cover w-[560px] h-[460px] rounded-tr-[110px] rounded-bl-[110px] relative z-10"
                  src="/assets/about/vision.svg"
                  alt="Vision"
                />

                <img
                  className="absolute h-[200px] w-[200px] z-0 -top-8 -right-8"
                  src="/assets/about/rectangle.svg"
                  alt="Rectangle"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* work section =============================>>>>>>>>>>>>>>>>>>>>>>>>*/}

      <section className="container-sk flex flex-col md:flex-row gap-5 md:gap-20 justify-between items-center px-4 md:px-0">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-full md:w-1/3 flex justify-center md:justify-start"
        >
          <img
            src="/assets/about/workbg.svg"
            className=" w-2/3 sm:w-full md:w-full"
            alt="Background Illustration"
          />
          <img
            className="absolute top-4 sm:top-8 md:left-2 left-9 w-3/4 sm:w-2/3 md:w-full"
            src="/assets/about/work.svg"
            alt="Overlay Illustration"
          />
        </motion.div>

        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={`w-full md:w-2/3 flex pt-10 flex-col items-center font-poppins md:items-start text-center md:text-left`}
        >
          <h1 className={`text-4xl font-bold   text-[#002359]`}>How We Work</h1>
          <p className={`text-xl font-normal py-5 leading-[22px] text-start`}>
            At  Zan Vision Labs, we believe that collaboration, transparency, and agility
            are key to delivering successful solutions. Our process begins by
            understanding your unique goals and challenges, ensuring every
            project is tailored to your needs. We follow agile methodologies to
            stay flexible and responsive, providing regular updates and adapting
            to feedback throughout the journey. Quality and innovation are at
            the core of everything we do, as we strive to deliver impactful
            results on time and within budget. From start to finish, our team is
            dedicated to making your vision a reality.
          </p>
        </motion.div>
      </section>

      {/* Our Clients section -------------------------->>>>>>>>> */}
      <OurClients />
      <SuccessStories />
      {/* Clients comments sectoions====================================>>>>>>>>>>>>>> */}
      <section className="container-sk py-20 ">
        <Swiper
          loop={true}
          autoplay={{
            delay: 2000, // time each slide is visible
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          speed={2000}
          spaceBetween={50}
          pagination={{ clickable: true }}
          navigation={{ clickable: true }}
          modules={[Navigation, Autoplay]}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="mySwiper"
        >
          {testimonial?.map((item, index) => (
            <SwiperSlide
              key={index}
              className={`p-10  rounded-xl w-full ${
                index % 2 == 0 ? "bg-[#F5F5F5]" : ""
              }`}
            >
              <div className="flex justify-center py-5 items-center">
                <img
                  className="rounded-full h-32 w-32 border-4 border-primary"
                  src={`${process.env.NEXT_PUBLIC_API_SERVER}${item.image}`}
                  alt="Person"
                />
              </div>
              <div>
                <h1 className="text-5xl font-semibold text-[#002359] -mb-8 leading-10">
                  "
                </h1>
                <p className="font-normal px-5 text-sm text-center leading-[15px] italic text-[#666666]">
                  {item?.comment}
                </p>
                <h1 className="text-5xl  rotate-180 -mt-8 font-semibold text-[#002359] leading-10">
                  "
                </h1>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </main>
  );
};

export default About;
