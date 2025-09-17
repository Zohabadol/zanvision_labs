import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link"; // Ensure you use Link to navigate to project details if needed
import { publicRequest } from "@/config/axios.config";
import { BannarApi } from "@/components/bannarApi";
import { PortFolioSkeleton, ProjectCardSkeleton } from "@/components/skeleton";

const PortFolio = () => {
  const [bannarData, SetbannarData] = useState([]);
  const [projects, setProjets] = useState([]);
  const [loading,setLoading]=useState(false)
  const [projectsLoading,setProjectLoading]=useState(false)
  const fetchProjects = useCallback(async () => {
    setProjectLoading(true)
    try {
      const res = await publicRequest.get("project");
      setProjets(res?.data?.data?.data);
      setProjectLoading(false)
    } catch (error) {setProjectLoading(false)}
  }, []);
  useEffect(() => {
    fetchProjects();
    BannarApi("portfolio", SetbannarData,setLoading);
  }, []);
  return (
    <main className="pt-16">
{
  loading ? (
    <PortFolioSkeleton />
  ) : (
    <section
      className="font-poppins relative text-center text-white p-2 md:p-20 bg-cover bg-center"
      style={{
        backgroundImage: `url(${process.env.NEXT_PUBLIC_API_SERVER}${bannarData?.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Darker Gradient Overlay to Improve Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/30 to-transparent"></div>

      {/* Text Content (No Structure Changes) */}
      <p className="text-2xl font-normal text-primary leading-10 md:leading-[35px] relative z-10">
        <br />
        <span className="md:text-5xl font-extrabold">{bannarData?.title}</span>
      </p>
      <p className="md:text-center text-start text-lg font-normal py-5 leading-[20px] relative z-10">
        {bannarData?.content ? bannarData.content : ""}
      </p>
    </section>
  )
}


      <div className="container-sk py-16">
        {/* Grid of Projects */}
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-8">
  {projectsLoading
    ? [...Array(8)].map((_, index) => <ProjectCardSkeleton key={index} />)
    : projects?.map((project) => (
        <div
          key={project?.project_id}
          className="bg-gray-100 p-6 rounded-xl shadow-lg flex flex-col"
        >
          <div className="flex justify-center mb-4 overflow-hidden">
            <img
              className="w-full aspect-[16/9] object-cover rounded-md transition-transform duration-500 hover:scale-110"
              src={`${process.env.NEXT_PUBLIC_API_SERVER}${project?.thumbnail_image}`}
              alt={project?.title}
            />
          </div>

          <h2 className="text-xl font-semibold text-[#002359]">
            {project?.title}
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            {project?.short_des?.length > 350
              ? project.short_des.slice(0, 350) + "..."
              : project?.short_des}
          </p>
          <div className="mt-auto pt-4 flex justify-center">
            <Link href={`/project-details/${project?.project_id}`}>
              <button
                aria-label="submit"
                className="bg-[#79D802] text-white hover:opacity-80 py-2 px-6 rounded-full text-center text-sm font-semibold"
              >
                View Details
              </button>
            </Link>
          </div>
        </div>
      ))}
</div>

      </div>
    </main>
  );
};

export default PortFolio;
