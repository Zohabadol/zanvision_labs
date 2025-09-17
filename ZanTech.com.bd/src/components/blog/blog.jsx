import LatestBlogs from "@/components/latest-blogs";
import { publicRequest } from "@/config/axios.config";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { BiRightArrowAlt } from "react-icons/bi";
import { format } from "date-fns";
import { BannarApi } from "../bannarApi";
import { BlogCardSkeleton, CategoryFilterSkeleton } from "../skeleton";
// import Head from "next/head";
const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
const [categoryLoading,setCategoryLoading]=useState(false)
const [blogLoading,setBlogloading]=useState(false)
  const endpoint = "blog";
  // console.log('=======================>>>>>>>>>>>>>>>>',bannarData)
  const fetchBlog = useCallback(async (page = 1) => {
    setBlogloading(true)
    try {
      const res = await publicRequest.get(`blog?page=${page}` ,{cache:true});
      const result = res?.data?.data.data;
      setBlogs(result);
      setCurrentPage(res?.data.data?.current_page); // set current page
      setTotalPages(res?.data.data?.last_page);
      setBlogloading(false)
    } catch (error) {setBlogloading(false)}
  }, []);

  const [activeFilter, setActiveFilter] = useState("All");
  const [category, setCategory] = useState([]);
  const fetchCategory = useCallback(async () => {
    setCategoryLoading(true)
    try {
      const res = await publicRequest.get("category",{cache:true});
      if (res.status === 200) {
        setCategory(res.data?.data?.data);
        setCategoryLoading(false)
      }
    } catch (error) {setCategoryLoading(false)}
  }, []);

  useEffect(() => {
    fetchCategory();
    fetchBlog();
    // BannarApi(endpoint, SetbannarData);
  }, [fetchCategory]);
  // Filtered blogs based on active filter

  const categoryWaysBlog = async (id) => {
    try {
      const res = await publicRequest.get(`category/${id}`,{cache:true});
      if (res.status === 200) {
        setBlogs(res.data?.data?.blogs);

        setActiveFilter(id);
      }
    } catch (error) {}
  };
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      fetchBlog(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      fetchBlog(currentPage - 1);
    }
  };

  return (
    <main className="pt-16">
      {/* <section
        className="font-poppins text-center text-white bg-primary p-2 md:p-20 bg-cover bg-center"
        style={{
          backgroundImage: `url(${process.env.NEXT_PUBLIC_API_SERVER}${bannarData?.image})`, // Replace with a default image path if needed
        }}
      >
        <p className="text-2xl font-normal text-primary leading-10 md:leading-[35px]">
          {bannarData?.banner_name}
          <br />
          <span className="md:text-5xl font-extrabold">
            {bannarData?.title}
          </span>
        </p>
        <p className="md:text-center text-justify text-lg font-normal py-5 leading-[20px]">
          {bannarData?.content
            ? bannarData.content
            : "At Zan Vision Labs, we specialize in innovative IT solutions designed to elevate your business. From seamless software development to personalized IT services, we are here to help you stay ahead in the digital age."}
        </p>
      </section> */}

      {/* nav section */}
      <section className="container-sk py-10 font-poppins">
     {
      categoryLoading ? <CategoryFilterSkeleton/> :   <div className="flex flex-wrap items-center justify-center gap-4 py-4 px-1">
      {/* Filter Options */}
      <button
        aria-label="submit"
        onClick={() => {
          setActiveFilter("All");
          fetchBlog();
        }}
        className={`relative inline-block px-6 py-3 text-gray-500 uppercase text-sm tracking-wider font-bold rounded-full overflow-hidden transition-all duration-300   before:absolute before:inset-0   before:bg-[#78d8028f] before:scale-x-0 before:origin-left before:transition-transform before:duration-300 hover:before:scale-x-100  ${
          activeFilter === "All"
            ? "bg-primary text-white hover:text-[#423939]"
            : "text-gray-500 bg-[#78d80221] hover:text-[#423939]"
        }`}
      >
        All
      </button>

      {category.map((item) => (
        <button
          aria-label="submit"
          key={item?.category_id}
          onClick={() => categoryWaysBlog(item?.category_id)}
        >
          <div className="text-center">
            <span
              className={`relative inline-block px-6 py-3 text-gray-500 uppercase text-sm tracking-wider font-bold rounded-full overflow-hidden transition-all duration-300   before:absolute before:inset-0   before:bg-[#78d8028f] before:scale-x-0 before:origin-left before:transition-transform before:duration-300 hover:before:scale-x-100  ${
                activeFilter === item?.category_id
                  ? "bg-primary text-white hover:text-[#423939]"
                  : "text-gray-500 bg-[#78d80221] hover:text-[#423939]"
              }`}
            >
              <span className="relative z-10"> {item?.name}</span>
            </span>
          </div>
        </button>
      ))}
    </div>
     }
      </section>

      {/* Blogs Section */}
      <section className="container-sk mx-auto flex flex-col lg:grid lg:grid-cols-4 gap-5 pb-10 px-5">
        {/* Main Content - 3/4 for lg screens */}
        <div className="lg:col-span-4">
  <div className="grid lg:gap-4 md:gap-2 gap-1 lg:grid-cols-4 md:grid-cols-2">
    {blogLoading
      ? [...Array(8)].map((_, index) => <BlogCardSkeleton key={index} />)
      : blogs?.map((blog, index) => (
          <div
            key={blog?.title}
            className="w-full  bg-[#F5F5F5]  rounded-xl flex flex-col p-3"
          >
            <img
              src={`${process.env.NEXT_PUBLIC_API_SERVER}${blog?.image}`}
              alt="blog"
              className="w-full aspect-[16/9] transition-transform duration-500 hover:scale-110"
            />
            <div className="py-5 flex flex-col flex-grow justify-between font-poppins">
              <div className="flex-grow">
                <p className="text-[#999999] text-xs font-bold leading-5 py-5">
                  {format(new Date(blog?.created_at), "d MMM yyyy")}
                </p>
                <h1 className="text-xl font-semibold leading-5 text-[#002359] pb-5">
                  {blog?.title}
                </h1>
                <p className="text-sm leading-5 font-normal text-start">
                  {blog?.short_des?.length > 300
                    ? blog.short_des.slice(0, 300) + "..."
                    : blog?.short_des}
                </p>
              </div>
              <hr className="mt-5 w-2/3 border" />
              <div className="flex justify-between pt-5">
                <Link
                  href={`/blog-details/${blog.blog_id}`}
                  className="rounded-sm text-center flex items-center gap-3 px-7 py-2 text-xs font-semibold"
                >
                  <span className="text-[#002359]">Read More</span>
                  <div className="h-7 w-7 border-primary border rounded-full flex justify-center items-center">
                    <BiRightArrowAlt className="text-primary h-5 w-5 animate-bounce" />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        ))}
  </div>

  {/* Pagination Section */}
  <div className="flex justify-center pt-20 p-10">
    <div className="flex items-center gap-4">
      <button
        aria-label="submit"
        onClick={handlePreviousPage}
        className="px-6 py-2 rounded-full bg-primary text-white font-bold hover:bg-lime-600 transition-colors duration-300"
      >
        Previous
      </button>
      <p className="text-gray-600 text-lg font-medium">
        Pages: {currentPage} / {totalPages}
      </p>
      <button
        aria-label="submit"
        onClick={handleNextPage}
        className="px-6 py-2 rounded-full bg-primary text-white font-bold hover:bg-lime-600 transition-colors duration-300"
      >
        Next
      </button>
    </div>
  </div>
</div>


        {/* Sidebar - Latest Blogs */}
        {/* <div className="lg:col-span-1 w-full">
          <LatestBlogs />
        </div> */}
      </section>
    </main>
  );
};

export default Blogs;
