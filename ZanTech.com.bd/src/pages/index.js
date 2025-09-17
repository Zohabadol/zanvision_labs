import React, { useCallback, useEffect } from "react";
import SuccessStories from "@/components/successStory";
import { useState } from "react";
import Marquee from "react-fast-marquee";
import { FiChevronDown } from "react-icons/fi";
import Wave from "react-wavify";
import CountUp from "@/components/count";
import { motion, useInView } from "framer-motion";
import Heading from "@/components/heading";
import OurClients from "@/components/OurClients";
import Technology from "@/components/technology";
import { developmentSolutions, solutions, stacks } from "@/components/data";
import ContactForm from "@/components/contact";
import Link from "next/link";
import VideoModal from "@/components/videoPlay";
import { publicRequest } from "@/config/axios.config";
import SEO from "@/components/SEO/SEO";
import { BannarApi } from "@/components/bannarApi";
import { HeroSkeleton } from "@/components/skeleton";

export default function Home() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const [openIndex, setOpenIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const [bannarData, SetbannarData] = useState([]);
  const [loading,setLoading]=useState(false)
  const [faq, setFaq] = useState([]);
  const fetchFaq = useCallback(async () => {
    try {
      const res = await publicRequest.get("faq",{cache:true});
      const result = res?.data?.data?.data;

      setFaq(result);
    } catch (error) {}
  }, []);
  useEffect(() => {
    fetchFaq();
  }, []);
  // fetch SEO for meta data
  const [fetchMetaData, setMetaData] = useState({});
  const fetchMeta = useCallback(async () => {
    try {
      const response = await publicRequest.get("/seo?page_name=home");
      if (response?.data?.data) {
        setMetaData(response.data.data);
      }
    } catch (error) {
      // networkErrorHandeller(error);
    }
  }, []);
  useEffect(() => {
    fetchMeta();
    BannarApi("home", SetbannarData,setLoading);
  }, []);
  return (
    <main className="pt-16">
      {/* meta data   */}
      <SEO {...fetchMetaData} />

      {/* hero section --------------------------------->>>>>>>>>>*/}
  {
    loading?    <HeroSkeleton/>: <section
    className="relative md:h-[650px] bg-cover mb-10 bg-center bg-no-repeat "
    style={{
      backgroundImage: `url(${process.env.NEXT_PUBLIC_API_SERVER}${bannarData?.image})`, // Replace with a default image path if needed
    }}
  >
    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"></div>

    <div className="h-full md:p-20 text-white flex items-center justify-start relative z-10">
      <div className=" text-start flex flex-col justify-center w-full md:w-3/6 lg:w-3/6 px-4">
        <h1 className="text-3xl md:text-4xl font-normal text-primary font-poppins">
          {/* {bannarData?.banner_name} <br /> */}
          <span className="font-bold font-poppins">
            {bannarData?.title}
          </span>
        </h1>

        <p
          style={{ lineHeight: "1.40rem" }}
          className="mt-4 font-poppins text-base md:text-xl font-normal text-[#666666] text-start"
        >
          {bannarData?.content ? (
            bannarData.content
          ) : (
            ''
          )}
        </p>

        <div className="flex items-center gap-4 md:my-6 my-3 font-poppins">
          {
            bannarData && <Link
            aria-label="link"
            href="/contact"
            className="bg-primary font-poppins border border-primary hover:text-white font-semibold text-xs md:text-sm rounded-full leading-5 px-4 md:px-5 py-2 text-white"
          >
            Contact Us
          </Link>
          }
          {/* <button aria-label='submit'
            onClick={handleOpenModal}
            className="text-gray-500 flex items-center gap-1 text-md"
          >
            <CiVideoOn className="text-2xl" /> Watch Video
          </button> */}
        </div>
      </div>
    </div>

    {/* Marquee Section */}
    <div className="md:flex absolute md:-bottom-10 -bottom-20 right-0 py-5 shadow-lg bg-white rounded-s-lg lg:w-1/2 w-full">
      <Marquee pauseOnHover={true}>
        {stacks?.map((item, index) => (
          <div
            key={index}
            className="flex gap-2 md:gap-5 mr-10 md:mr-20 items-center"
          >
            <img className="h-10 w-10" src={item?.img} alt={item?.name} />
            <p className="text-xl font-semibold leading-8">{item?.name}</p>
          </div>
        ))}
      </Marquee>
    </div>
  </section>
  }

      {/* Our clients--------------------------- */}
      <OurClients />
      {/* //Methodology to Collaboration---------------------- */}
      <section className="container-sk py-10 px-4 font-poppins">
        {/* Main Content Section */}
        <div className="flex flex-col md:flex-row md:justify-between gap-8">
          {/* Left Column */}
          <div className="bg-custom-gradient flex flex-col justify-between py-12 px-6 rounded-2xl w-full md:w-1/2 text-white gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <span className="border w-5 rounded-full"></span>
                <span className="text-white text-lg font-semibold leading-5">
                  Methodology to Collaboration
                </span>
              </div>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-2xl sm:text-3xl pb-2 md:text-[27px] my-5 font-semibold">
                  Agile Excellence, Guaranteed Results
                </p>
                <div className="leading-[18px] text-start">
                  We are dedicated to agile development principles that empower
                  flexibility, enhance efficiency, and guarantee the on-time
                  delivery of premium software solutions. Our unwavering
                  commitment to excellence ensures that every project is crafted
                  to meet your unique and evolving business demands, helping you
                  achieve success in an ever-changing digital landscape.
                </div>
              </motion.div>
            </div>
            <div className="flex flex-col md:flex-row md:justify-between gap-4">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <CountUp end={600} startCounting={isInView} />
                <span className="text-sm font-semibold leading-7">
                  Satisfied customers
                </span>
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <CountUp end={76} startCounting={isInView} />
                <span className="text-sm font-semibold leading-7">
                  Professionals
                </span>
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <CountUp end={763} startCounting={isInView} />
                <span className="text-sm font-semibold leading-7">
                  Projects Complete
                </span>
              </motion.div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8 w-full md:w-1/2" ref={ref}>
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="p-5 flex items-start bg-[#F7F7F7] rounded-2xl gap-4 sm:gap-8"
            >
              <div className="flex-shrink-0">
                <img
                  src="/assets/number/1.svg"
                  alt="Step "
                  className="w-20 h-28 mt-5" // Ensures image has the same width and height
                />
              </div>
              <div className="space-y-2 flex-1 py-8">
                <h3 className="text-xl sm:text-2xl font-semibold">
                  MVP Development
                </h3>
                <p className="leading-[18px] text-strt text-md text-[#666666] ">
                  From concept to launch, we deliver the essentials to create a
                  minimum viable product that drives your startups vision
                  forward efficiently and effectively.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="p-5 flex items-start bg-[#F7F7F7] rounded-2xl gap-4 sm:gap-8"
            >
              <div className="flex-shrink-0">
                <img
                  src="/assets/number/2.svg"
                  alt="Step 2"
                  className="w-20 h-32 mt-5" // Ensures image has the same width and height
                />
              </div>
              <div className="space-y-2 flex-1 py-8">
                <h3 className="text-xl sm:text-2xl font-semibold">
                  Team Augmentation
                </h3>
                <p className="leading-[18px] text-start text-md text-[#666666]">
                  Enhance your capabilities with a dedicated tech team that
                  seamlessly integrates into your business, tackling projects
                  with precision and expertise.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row gap-8 mt-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="p-5 flex items-center bg-[#F7F7F7] rounded-2xl gap-4 sm:gap-8 w-full md:w-1/2"
          >
            <img
              src="/assets/number/3.svg"
              alt="Step 3"
              className="w-20 h-32 mt-5"
            />
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-semibold">
                End-to-End Development
              </h3>
              {/* <span className="leading-[18px] text-justify text-md text-[#666666]">
                Providing comprehensive development solutions—from initial
                design and development to deployment and ongoing
                support—covering every phase of your project.
              </span> */}
              <p className="leading-[18px] text-start text-md text-[#666666]">
                Providing comprehensive development solutions—from initial
                design and development to deployment and ongoing
                support—covering every phase of your project.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="p-5 flex items-center bg-[#F7F7F7] rounded-2xl gap-4 sm:gap-8 w-full md:w-1/2"
          >
            <img
              src="/assets/number/4.svg"
              alt="Step 4"
              className="w-20 h-32 mt-5"
            />
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-semibold">
                Global Office Expansion
              </h3>
              <p className=" leading-[18px] text-start text-md  text-[#666666]">
                Expand your global footprint with our strategic office setup
                services, establishing your presence in key international
                markets for optimized growth.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      {/* //Methodology end hare---------------------- */}

      {/* software solution start hare------------------------------- */}
      <section className="relative">
        <Wave
          fill="#79D802"
          paused={false}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
            transform: "scaleY(-1)",
            zIndex: 0, // Ensures wave is behind the content
          }}
          options={{
            amplitude: 50,
            speed: 0.2,
            points: 3,
          }}
        />

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-t-2xl mb-5 relative z-10 py-16"
        >
          <Heading
            title="Comprehensive Software Solutions"
            description="Zan Vision Labs covers every stage of your software needs—from scalable
              design and development to implementation, quality assurance, and
              live support—ensuring your business is ready to grow."
            titleAlign="text-center text-white"
            textAlign="text-center text-white"
          />
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="container-sk font-poppins  py-16 px-4 sm:px-10 md:px-20 lg:px-40  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 lg:gap-10 justify-center items-center"
          >
            {solutions?.map((item) => (
              <motion.div
                key={item?.name}
                className="rounded-xl px-4 py-6 sm:py-8 lg:py-10 bg-white flex flex-col justify-center text-center transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
                // Longer duration for a smooth effect
              >
                <p className="text-sm sm:text-base font-semibold font-poppins">
                  {item?.name}
                </p>
                <div className="border-[6px] border-dashed rounded-full my-5 p-5 sm:p-8 lg:p-10 flex justify-center items-center mx-auto hover:border-primary duration-500 hover:rotate-[360deg] transform transition-all ease-in-out">
                  <img className="h-11 w-12" src={item?.img} alt={item?.name} />
                </div>

                <p className="leading-[15px] text-center text-[#666666] mt-4 text-sm">
                  {item?.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* software solution end hare---------------------------------- */}

      {/* Development solution start hare ------------------------------------- */}
      <section className="">
        <Heading
          title="Tailored Software Development Solutions"
          description=" We focus on building enduring partnerships, serving as your reliable
            software development partner to deliver tailored solutions that
            drive your business forward."
          titleAlign="text-center"
          textAlign="text-center"
        ></Heading>
        <section className="container-sk">
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 lg:gap-10 justify-center items-center">
            {developmentSolutions?.map((item, index) => (
              <div
                key={index}
                className="px-4 py-5 lg:py-10 p-5 w-full flex flex-col md:grid md:grid-cols-3 gap-5 items-center text-start transition-transform duration-300 hover:scale-105 hover:bg-gray-50 group"
              >
                <div className="rounded-full flex justify-center items-center">
                  <img
                    className="h-20 rounded-full bg-primary p-2 w-20 transition-transform duration-300 group-hover:rotate-[360deg]"
                    src={item?.img}
                    alt=" Icon"
                  />
                </div>
                <div className="col-span-2">
                  <p className="text-base pb-2 font-semibold text-[#002359] leading-5">
                    {item?.name}
                  </p>
                  <p className="text-md text-start font-normal leading-[15px] text-[#666666]">
                    {item?.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
      {/* Development solution end hare ------------------------------------- */}

      {/* Technology stack start---------------------------- */}
      <Technology />
      {/* Technology stack end---------------------------- */}

      {/* success stories start------------------------------------------->>>>>>>>>> */}
      <SuccessStories />
      {/* success stories end------------------------------------------->>>>>>>>>> */}
      {/* message section--------------------------- */}
      <section className="container-sk py-10 px-2 flex flex-col md:flex-row justify-between gap-10">
        <div className="w-full md:w-1/2">
          <iframe
            title="location"
            className="h-64 w-full md:h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29206.944708469295!2d90.34273538476562!3d23.787711235667313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c1000ec4579b%3A0xf67bb32afcb2c4ff!2sZan%20info%20tech!5e0!3m2!1sen!2sbd!4v1730280047416!5m2!1sen!2sbd"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <ContactForm title=" Do You Have Any Questions?"></ContactForm>
      </section>

      {/* message section end--------------------------- */}

      {/* Frquently Question start hare------------------------------------------> */}
      <section className="w-full md:w-2/3 lg:w-1/2 mx-auto p-4 md:p-5 space-y-4 font-poppins">
        <Heading
          title="FreQuently Asked Questions"
          titleAlign="text-center"
        ></Heading>

        {faq?.map((faq, index) => (
          <div key={index}>
            <div
              onClick={() => toggleAnswer(index)}
              className="flex justify-between bg-[#F5F5F5] items-center cursor-pointer text-[#666666] py-3 px-4 md:px-6"
            >
              <h3 className="font-semibold text-sm text-start sm:text-base px-2 sm:px-4 text-[#666666] flex-grow">
                <span className="text-base sm:text-lg font-extrabold">
                  {faq?.frequently_id}.
                </span>{" "}
                {faq?.question}
              </h3>
              <FiChevronDown
                className={`transition-transform text-[#F9C043] h-6 w-6 sm:h-7 sm:w-7 duration-500 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
                // style={{ strokeWidth: 2 }}
              />
            </div>
            <div
              className={`overflow-hidden transition-max-height duration-500 ${
                openIndex === index ? "max-h-40" : "max-h-0"
              }`}
            >
              <p className="text-[#666666] px-4 md:px-10 text-start text-xs sm:text-sm font-normal py-2">
                {faq?.answer}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Frquently Question end hare------------------------------------------> */}

      <VideoModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        videoId="XO8wew38VM8" // replace VIDEO_ID with the actual YouTube video ID
      />
    </main>
  );
}
