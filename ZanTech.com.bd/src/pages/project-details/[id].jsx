import ContactForm from "@/components/contact";
import Heading from "@/components/heading";
import LatestProjects from "@/components/latest-projects";
import { ProjectDetailsSkeleton } from "@/components/skeleton";
import { publicRequest } from "@/config/axios.config";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useCallback, useEffect, useState } from "react";

const ProjectDetails = () => {
  const router = useRouter();
  const { id } = router.query;

  const [data, setData] = useState(null);
  const [imageArray, setImageArray] = useState([]);
  const [detailloading, setDetailLoading] = useState(true);
  const [projects, setProjects] = useState([]);

  // Fetch single project
  const fetchSingleProject = useCallback(async () => {
    if (!id) return; // Avoid fetching if id is undefined
    setDetailLoading(true);
    try {
      const res = await publicRequest.get(`project/${id}`,{cache:true});
      if (res.status === 200) {
        setData(res?.data?.data);
      }
    } catch (error) {
      console.error("Error fetching project:", error);
    } finally {
      setDetailLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchSingleProject();
  }, [fetchSingleProject]);

  // Fetch all projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await publicRequest.get("project",{cache:true});
        setProjects(res?.data?.data?.data || []);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };
    fetchProjects();
  }, []);

  // Parse images
  useEffect(() => {
    if (data?.multiple_images) {
      let galleryImages = [];
      if (typeof data?.multiple_images === "string") {
        try {
          galleryImages = JSON.parse(data?.multiple_images);
        } catch (error) {
          console.error("Error parsing images:", error);
        }
      } else {
        galleryImages = data?.multiple_images;
      }

      const cleanedImages = galleryImages?.map((image) =>
        image.replace(/\\/g, "")
      );
      setImageArray(cleanedImages);
    }
  }, [data?.multiple_images]);

  return (
    <main className="pt-16">
      {detailloading ? (
        <ProjectDetailsSkeleton />
      ) : (
        data && (
          <div>
            <div className="flex justify-center">
              <img
                className="lg:h-1/2 lg:w-2/3 aspect-[16/9] shadow-md rounded-md w-full object-cover"
                alt="project"
                src={`${process.env.NEXT_PUBLIC_API_SERVER}${data?.thumbnail_image}`}
              />
            </div>

            <section className="container-sk flex justify-center">
              <div className="lg:w-2/3">
                <div className="flex items-center pt-5 gap-5 md:gap-10">
                  <p className="md:text-xl md:px-10 px-8 py-1 bg-primary rounded-full text-white leading-10 font-normal">
                    showcase
                  </p>
                </div>

                <h1 className="text-[#002359] font-semibold text-lg lg:text-3xl leading-10 py-10 md:text-5xl">
                  {data?.title}
                </h1>

                <div className="grid lg:grid-cols-2 container-sk pb-10 gap-4">
                  {imageArray?.map((img, index) => (
                    <img
                      key={index}
                      className="aspect-[16/9] w-full md:w-1/2 rounded-md"
                      src={`${process.env.NEXT_PUBLIC_API_SERVER}/${img}`}
                      alt="img"
                    />
                  ))}
                </div>

                <div
                  className="text-gray-800 text-start"
                  dangerouslySetInnerHTML={{
                    __html: `<p>${data?.short_des}</p>`,
                  }}
                />
                <div
                  className="text-gray-800 text-start"
                  dangerouslySetInnerHTML={{
                    __html: `<p>${data?.description}</p>`,
                  }}
                />
              </div>
            </section>
          </div>
        )
      )}

      <section className="container-sk py-20 flex justify-center">
        <ContactForm title="Ready to start your project?" />
      </section>

      <section className="container-sk lg:hidden py-10">
        <Heading title="See Other Projects" titleAlign="text-start" />
        <div className="grid lg:grid-cols-4 md:grid-cols-3 md:gap-8 lg:gap-12 gap-5">
          {projects?.slice(0, 4).map((item) => (
            <div
              key={item.project_id}
              className="bg-gray-300 p-4 rounded-xl h-full flex flex-col justify-between"
            >
              <div className="flex justify-center items-center">
                <img
                  className="rounded-xl object-cover h-80 w-full"
                  src={`${process.env.NEXT_PUBLIC_API_SERVER}${item?.thumbnail_image}`}
                  alt={item?.name}
                />
              </div>
              <h1 className="text-2xl text-start font-semibold leading-6 py-3">
                {item?.title}
              </h1>
              <p className="text-[#666666] text-start text-sm font-normal">
                {item?.short_des}
              </p>
              <div className="flex justify-center items-center py-6">
                <Link
                  aria-label="link"
                  href={`/project-details/${item.project_id}`}
                  className="bg-white py-2 px-6 rounded-full text-[#79D802]"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProjectDetails;
