import { publicRequest } from "@/config/axios.config";
import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
const LatestBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const fetchBlog = useCallback(async () => {
    try {
      const res = await publicRequest.get("blog",{cache:true});
      const result = res?.data?.data.data;
    
      setBlogs(result);
    } catch (error) {}
  }, []);
  useEffect(() => {
    fetchBlog();
  }, []);
  return (
    <section className=" py-5 font-poppins px-5">
  <p className="text-2xl font-bold text-primary pb-4  leading-5">
    Latest Posts
  </p>
  {blogs?.slice(0, 6).map((item) => (
    <Link
      key={item.blog_id}
      className="shadow  px-4 py-2 rounded-md my-3 block"
      // as ="Link"
      href={`/blog-details/${item.blog_id}`}
    >
      <div className="flex justify-start items-center gap-2">
        <img
          className="rounded-md h-[50px] w-[50px] object-cover"
          src={`${process.env.NEXT_PUBLIC_API_SERVER}${item?.image}`}
          alt={item?.title}
        />
        <div className="flex flex-col justify-center  gap-2">
          <p className="text-xs font-bold text-[#666666]">
            {item.short_des.slice(0, 50)}
            {item.short_des.length > 50 ? "..." : ""}
          </p>
          <h1 className="font-semibold text-[#002359] text-sm leading-[1.1rem]">
            {item.title}
          </h1>
        </div>
      </div>
    </Link>
  ))}
</section>

  );
};

export default LatestBlogs;
