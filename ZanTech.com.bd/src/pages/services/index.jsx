import { services, stacks } from "@/components/data";
import Heading from "@/components/heading";
import { motion } from "framer-motion";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { LiaCheckCircle } from "react-icons/lia";
import Technology from "@/components/technology";
import SEO from "@/components/SEO/SEO";
import { publicRequest } from "@/config/axios.config";
import { BannarApi } from "@/components/bannarApi";
import { HeroSkeleton } from "@/components/skeleton";

const Services = () => {
  const [bannarData, SetbannarData] = useState([]);
  const [fetchMetaData, setMetaData] = useState({});
  const [loading, setLoading] = useState(false);
  const endpoint = "service";
  const fetchMeta = useCallback(async () => {
    try {
      const response = await publicRequest.get("/seo?page_name=service");
      if (response?.data?.data) {
        setMetaData(response.data.data);
      }
    } catch (error) {
      //  networkErrorHandeller(error)
    }
  }, []);
  useEffect(() => {
    fetchMeta();
    BannarApi(endpoint, SetbannarData, setLoading);
  }, []);
  return (
    <main className="pt-16">
      {/* SEO */}
      <SEO {...fetchMetaData} />
      {loading ? (
        <HeroSkeleton />
      ) : (
        <section
          className="relative md:h-[650px]  bg-cover mb-10 bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${process.env.NEXT_PUBLIC_API_SERVER}${bannarData?.image})`, // Replace with a default image path if needed
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute  inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"></div>

          {/* Content */}
          <div className="font-poppins h-full pb-10 md:p-20 text-white flex justify-center items-center md:justify-start relative">
            <div className="text-start flex flex-col justify-center  w-full md:w-3/5 lg:w-3/5 px-4">
              <h1 className="text-3xl md:text-5xl font-extrabold md:leading-1 text-primary">
                {bannarData?.title}
              </h1>

              <p className="mt-4 text-xl pb-5 md:text-xl font-normal leading-8 text-[#666666]">
                {bannarData?.content ? bannarData?.content : ""}
              </p>

              <div>
                {bannarData && (
                  <Link
                    aria-label="link"
                    href="/contact"
                    className="bg-primary font-semibold text-xs md:text-sm rounded-full mt-6 md:mt-10 leading-5 px-4 md:px-5 py-2 text-white"
                  >
                    Contact Us
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Marquee Section */}
          <div className="md:flex absolute md:-bottom-10 -bottom-20 right-0 py-5 shadow-lg bg-white rounded-s-lg lg:w-1/2 w-full">
            <Marquee>
              {stacks?.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-2 md:gap-5 mr-10 md:mr-20 items-center"
                >
                  <img
                    className="h-[40px] w-[40px]"
                    src={item?.img}
                    alt={item?.name}
                  />
                  <p className="text-xl font-semibold leading-8">
                    {item?.name}
                  </p>
                </div>
              ))}
            </Marquee>
          </div>
        </section>
      )}
      {/* services section */}
      <section className="font-poppins container-sk grid lg:grid-cols-3 md:grid-cols-2 py-10  ">
        {services?.map((service, index) => (
          <motion.div
            initial={{ y: 70, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            key={index}
            className={`p-10 w-full rounded-lg ${
              index % 2 !== 0 ? "bg-[#F7F7F7] lg:bg-[#F7F7F7] md:bg-white " : ""
            } group`} // Added group class here for hover functionality
          >
            <div className="flex justify-center">
              <img
                className="transition-transform h-[115px] w-[115px] duration-500 group-hover:rotate-180" // This will rotate the image on hover
                src={service?.img}
                alt="service"
              ></img>
            </div>
            <p className="text-primary text-xl font-semibold leading-5 py-2 text-center">
              {service?.name}
            </p>
            <p className=" text-gray-600 font-semibold pt-3  text-start">
              {service?.title}
            </p>
            <p className="text-sm font-normal text-start leading-5 text-[#999999] ">
              {service?.detail}
            </p>
          </motion.div>
        ))}
      </section>
      <section>
        <Technology />
      </section>
      {/* Mobile App Development */}
      <section className="font-poppins flex px-10 flex-col md:flex-row bg-custom-gradient">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="container-sk flex flex-col md:flex-row justify-center py-32 items-center  "
        >
          <div className="text-white flex flex-col text-center md:text-start  ">
            <h3 className="text-2xl font-bold leading-9 pb-2">Featured</h3>
            <h1 className="font-extrabold text-4xl md:tex-5xl leading-10">
              Mobile App <br /> Development
            </h1>
            <p className="text-xl py-5 font-base lg:w-1/2 leading-8 ">
              We specialized in developing mobile apps that may stand out in the
              crowd and enhance your business.
            </p>
            <div>
              {" "}
              <Link
                aria-label="link"
                href="/contact"
                className="text-primary bg-white px-5 py-2 rounded-full text-sm font-semibold leading-5 "
              >
                Get Yours Now{" "}
              </Link>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-end lg:items-end"
        >
          <img
            className="h-[600px] object-fill w-[850px]"
            src="/assets/service/mobileCover.svg"
            alt="cover"
          ></img>
        </motion.div>
      </section>
      {/* Why chooseZan Vision Labs */}
      <section className="container-sk font-poppins">
        <Heading
          title="Why Choose Zan Vision Labs"
          description="Leveraging our deep technical knowledge to provide you with advanced, customized solutions that drive growth."
          titleAlign="text-center"
          textAlign="text-center"
        ></Heading>
        <div className="flex flex-col pb-10 md:flex-row justify-center gap-10 sm:gap-10 px-4">
          {/* Innovation & Expertise Section */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-1/2 max-w-md"
          >
            <h3 className="text-xl   font-bold py-5 leading-6 text-[#273B4A]">
              Innovation & Expertise
            </h3>
            <div className="px-6 py-8 sm:py-10 md:px-10 md:py-16 bg-[#F7F7F7] rounded-2xl">
              <p className="flex items-center pb-4 leading-5 font-medium gap-2">
                <LiaCheckCircle className="text-primary h-5 w-5" />
                <span>
                  Customized solutions <br /> aligned with your goals
                </span>
              </p>
              <p className="flex items-center pb-4 leading-5 font-medium gap-2">
                <LiaCheckCircle className="text-primary h-5 w-5" />
                <span>
                  Skilled team with cutting <br /> edge technical expertise
                </span>
              </p>
              <p className="flex items-center pb-4 leading-5 font-medium gap-2">
                <LiaCheckCircle className="text-primary h-5 w-5" />
                <span>
                  Future-ready designs for <br /> long-term scalability
                </span>
              </p>
              <p className="flex items-center pb-4 leading-5 font-medium gap-2">
                <LiaCheckCircle className="text-primary h-5 w-5" />
                <span>
                  Continuous adoption of <br /> latest technologies
                </span>
              </p>
            </div>
          </motion.div>

          {/* Efficiency & Reliability Section */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-1/2 max-w-md"
          >
            <h3 className="text-xl font-bold py-5 leading-6 text-[#273B4A]">
              Efficiency & Reliability
            </h3>
            <div className="px-6 py-8 sm:py-10 md:px-10 md:py-16 bg-[#F7F7F7] rounded-2xl">
              <p className="flex items-center pb-4 leading-5 font-medium gap-2">
                <LiaCheckCircle className="text-primary h-5 w-5" />
                <span>
                  Agile development for <br /> faster delivery
                </span>
              </p>
              <p className="flex items-center pb-4 leading-5 font-medium gap-2">
                <LiaCheckCircle className="text-primary h-5 w-5" />
                <span>
                  Consistent quality <br /> assurance at every stage
                </span>
              </p>
              <p className="flex items-center pb-4 leading-5 font-medium gap-2">
                <LiaCheckCircle className="text-primary h-5 w-5" />
                <span>
                  Ongoing support and <br /> maintenance services
                </span>
              </p>
              <p className="flex items-center pb-4 leading-5 font-medium gap-2">
                <LiaCheckCircle className="text-primary h-5 w-5" />
                <span>
                  Transparent communication <br /> and latest technologies
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      <section>
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            title="Ready to give a try ?"
            description="Contact us for your preferred software solution"
            titleAlign="text-center"
            textAlign="text-center"
          ></Heading>
          <div className="flex justify-center pb-5">
            <Link
              aria-label="link"
              href="/contact"
              className="bg-primary text-white rounded-full px-7 py-2"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default Services;
