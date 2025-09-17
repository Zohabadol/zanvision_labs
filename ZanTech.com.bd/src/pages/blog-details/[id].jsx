import Heading from "@/components/heading";
import LatestBlogs from "@/components/latest-blogs";
import SEO from "@/components/SEO/SEO";
import { BlogDetailsSkeleton } from "@/components/skeleton";
import { publicRequest } from "@/config/axios.config";
import { networkErrorHandeller } from "@/utils/helpers";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useCallback, useEffect, useState } from "react";
import { BiRightArrowAlt } from "react-icons/bi";

const BlogDetails = () => {
  const router = useRouter();
  const { id } = router.query;
  const [blogLoading,setBlogloading]=useState(false)
  // console.log(id);
  const [blog, setBlog] = useState(null); // Set to null initially instead of an empty array
  // Fetch blog details when `id` changes
  const fetchBlogDetail = useCallback(async () => {
    setBlogloading(true)
    try {
      // console.log(id, "my rules b");
      const res = await publicRequest.get(`blog/${id}`);
      const result = res?.data?.data;
      // console.log(result, "my result my rules");
      setBlogloading(false)
      setBlog(result);
    } catch (error) {
      // console.log(error, "my error for singel");
      // networkErrorHandeller(error)
    } finally {
    }
  }, [id]);
  const [blogs, setBlogs] = useState([]);
  const fetchBlog = useCallback(async (page = 1) => {
    try {
      const res = await publicRequest.get(`blog?page=${page}`,{cache:true});

      const result = res?.data?.data.data;
      setBlogs(result);
      // setCurrentPage(res?.data.data?.current_page); // set current page
      // setTotalPages(res?.data.data?.last_page);
    } catch (error) {
      // networkErrorHandeller(error)
    }
  }, []);
  // Fetch blog details when component mounts or id changes
  useEffect(() => {
    fetchBlogDetail();
    fetchBlog();
  }, [id, fetchBlogDetail]);
  // fetch SEO for meta data
  const [fetchMetaData, setMetaData] = useState({});
  const fetchMeta = useCallback(async () => {
    try {
      const response = await publicRequest.get(`/seo?blog_id=${id}`,{cache:true});
      if (response?.data?.data) {
        setMetaData(response.data.data);
      }
    } catch (error) {
      // console.log(error);
      // networkErrorHandeller(error)
    }
  }, []);
  useEffect(() => {
    fetchMeta();
  }, []);
  return (
    <main className="pt-16">
    <SEO {...fetchMetaData} />
    {blogLoading ? (
  <BlogDetailsSkeleton />
) : (
  <div>
    <div className="flex container-sk w-full justify-center">
      <img
        className="lg:w-2/3 aspect-[16/9] object-cover rounded-md shadow-md"
        src={`${process.env.NEXT_PUBLIC_API_SERVER}${blog?.image}`}
        alt="title"
      />
    </div>

    <div className="flex container-sk min-h-screen">
      {/* Left Content (Scrollable) */}
      <div className="lg:w-2/3 pr-4">
        <div className="flex items-center pt-5 gap-10">
          <p className="text-xl leading-10 font-normal text-[#999999]">
            {blog?.created_at && format(new Date(blog?.created_at), "d MMM yyyy")}
          </p>
        </div>
        <h1 className="md:text-5xl text-3xl leading-8 py-10 font-semibold md:leading-10 text-[#002359]">
          {blog?.title}
        </h1>
        <p>{blog?.short_des}</p>
        <div
          className="text-gray-800 text-start"
          dangerouslySetInnerHTML={{
            __html: `<p>${blog?.content}</p>`,
          }}
        />
      </div>

      {/* Sidebar with Sticky Positioning */}
      <div className="w-1/3 hidden lg:block">
        <div className="sticky top-16 z-10">
          <LatestBlogs />
        </div>
      </div>
    </div>
  </div>
)}

  
    <section className="container-sk py-10 lg:hidden">
      <Heading title="Similar Posts" titleAlign="text-start" />
      <div className="grid lg:grid-cols-4 md:grid-cols-3 md:gap-8 lg:gap-12 gap-5">
        {blogs.slice(0, 3).map((blog) => (
          <div key={blog?.blog_id} className="w-full bg-[#F5F5F5] rounded-xl flex flex-col">
            <img
              src={`${process.env.NEXT_PUBLIC_API_SERVER}${blog?.image}`}
              alt="blog"
              className="w-full h-96 rounded-t-xl"
            />
            <div className="px-5 py-5 flex flex-col flex-grow justify-between">
              <div className="flex-grow">
                <p className="text-[#999999] text-xs font-bold leading-5 py-5">
                  {blog.date}
                </p>
                <h1 className="text-xl font-semibold leading-5 text-[#002359] pb-5">
                  {blog.title}
                </h1>
                <div>
                  <p>{blog?.short_des}</p>
                </div>
              </div>
              <hr className="mt-5 w-2/3 border" />
              <div className="flex justify-between pt-5">
                <Link
                  aria-label="link"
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
    </section>
  </main>
  
  
  
  );
};

export default BlogDetails;
