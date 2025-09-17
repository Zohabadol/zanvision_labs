import Marquee from "react-fast-marquee"

export const HeroSkeleton=()=>{
    return(
      <section
      className="relative h-[650px] bg-gray-200 animate-pulse mb-10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/assets/logo2.jpg')" }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"></div>
    
      <div className="h-full md:p-20 text-white flex items-center justify-start relative z-10">
        <div className="text-start flex flex-col justify-center w-full md:w-3/6 lg:w-3/6 px-4">
          {/* Title Skeleton */}
          <div className="h-10 w-3/4 bg-gray-300 rounded mb-4"></div>
    
          {/* Content Skeleton */}
          <div className="h-5 w-full bg-gray-300 rounded mb-2"></div>
          <div className="h-5 w-5/6 bg-gray-300 rounded mb-2"></div>
          <div className="h-5 w-4/6 bg-gray-300 rounded mb-4"></div>
    
          {/* Button Skeleton */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-10 w-32 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    
      {/* Marquee Section Skeleton */}
      <div className="md:flex absolute -bottom-10 right-0 py-5 shadow-lg bg-white rounded-s-lg lg:w-1/2 w-full">
        <Marquee pauseOnHover={true}>
          {[...Array(5)].map((_, index) => (
            <div key={index} className="flex gap-2 md:gap-5 mr-10 md:mr-20 items-center">
              <div className="h-10 w-10 bg-gray-300 rounded-full"></div>
              <div className="h-5 w-24 bg-gray-300 rounded"></div>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
    
    
    )
}
export const SuccessSkeleton = () => {
    return (
      <div className="bg-gray-100 p-6 h-full rounded-xl shadow-lg flex flex-col animate-pulse">
        {/* Image Skeleton */}
        <div 
    className="w-full relative aspect-[16/9] bg-cover bg-center bg-no-repeat rounded-md"
    style={{ backgroundImage: "url('/assets/logo2.jpg')" }}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"></div>
  </div>
  
        {/* Title Skeleton */}
        <div className="h-6 w-3/4 bg-gray-300 rounded mb-3"></div>
  
        {/* Description Skeleton */}
        <div className="h-4 w-full bg-gray-300 rounded mb-2"></div>
        <div className="h-4 w-5/6 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 w-4/6 bg-gray-300 rounded mb-4"></div>
  
        {/* Button Skeleton */}
        <div className="mt-auto pt-4 flex justify-center">
          <div className="h-10 w-32 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    );
  };
  
 export const PortFolioSkeleton = () => {
    return (
      <section
      className="font-poppins relative text-center text-white bg-gray-200 p-2 md:p-20 bg-cover bg-center bg-no-repeat animate-pulse"
      style={{ backgroundImage: "url('/assets/logo2.jpg')" }}
    >
      {/* Title Skeleton */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"></div>
      <div className="h-6 w-3/4 md:w-1/2 bg-gray-300 mx-auto rounded"></div>
      <div className="h-10 w-2/3 md:w-1/3 bg-gray-400 mx-auto rounded mt-2"></div>
    
      {/* Content Skeleton */}
      <div className="md:text-center text-start text-lg font-normal py-5 leading-[20px]">
        <div className="h-4 w-5/6 bg-gray-300 mx-auto rounded mt-3"></div>
        <div className="h-4 w-4/5 bg-gray-300 mx-auto rounded mt-2"></div>
        <div className="h-4 w-3/4 bg-gray-300 mx-auto rounded mt-2"></div>
      </div>
    </section>
    
    );
  };

  export const CategoryFilterSkeleton = () => {
    return (
      <div className="flex flex-wrap items-center justify-center gap-4 py-4 px-1">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="w-24 h-10 bg-gray-300 rounded-full animate-pulse"
          ></div>
        ))}
      </div>
    );
  };
  export const BlogCardSkeleton = () => {
    return (
      <div className="w-full bg-[#F5F5F5] rounded-xl flex flex-col p-3 animate-pulse">
  {/* Image Section with Background Image */}
  <div 
    className="w-full relative aspect-[16/9] bg-cover bg-center bg-no-repeat rounded-md"
    style={{ backgroundImage: "url('/assets/logo2.jpg')" }}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"></div>
  </div>

  <div className="py-5 flex flex-col flex-grow justify-between font-poppins">
    <div className="flex-grow">
      <div className="w-1/3 h-4 bg-gray-300 rounded my-3"></div>
      <div className="w-2/3 h-6 bg-gray-400 rounded my-3"></div>
      <div className="w-full h-12 bg-gray-300 rounded my-3"></div>
    </div>
    <hr className="mt-5 w-2/3 border-gray-300" />
    <div className="flex justify-between pt-5">
      <div className="w-24 h-8 bg-gray-300 rounded"></div>
      <div className="h-7 w-7 border-gray-300 border rounded-full"></div>
    </div>
  </div>
</div>

    );
  };
  
  export const ProjectCardSkeleton = () => {
    return (
      <div className="bg-gray-100 p-6 rounded-xl shadow-lg flex flex-col animate-pulse">
         <div 
    className="w-full relative aspect-[16/9] bg-cover bg-center bg-no-repeat rounded-md"
    style={{ backgroundImage: "url('/assets/logo2.jpg')" }}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"></div>
  </div>
        <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-full mb-4"></div>
        <div className="h-4 bg-gray-300 rounded w-5/6 mb-4"></div>
        <div className="mt-auto pt-4 flex justify-center">
          <div className="h-8 w-24 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    );
  };
  
  export const BlogDetailsSkeleton = () => {
    return (
      <div>
        {/* Image Skeleton */}
        <div className="flex container-sk w-full justify-center">
          <div className="lg:w-2/3 aspect-[16/9] bg-gray-300 rounded-md shadow-md animate-pulse"></div>
        </div>
  
        <div className="flex container-sk min-h-screen">
          {/* Left Content (Scrollable) */}
          <div className="lg:w-2/3 pr-4">
            <div className="flex items-center pt-5 gap-10">
              <div className="h-6 w-32 bg-gray-300 rounded animate-pulse"></div>
            </div>
            <div className="h-12 w-full bg-gray-300 rounded mt-4 animate-pulse"></div>
            <div className="h-6 w-3/4 bg-gray-300 rounded mt-2 animate-pulse"></div>
  
            {/* Content Skeleton */}
            <div className="space-y-4 mt-10">
              {[...Array(5)].map((_, index) => (
                <div key={index} className="h-4 w-full bg-gray-300 rounded animate-pulse"></div>
              ))}
            </div>
          </div>
  
          {/* Sidebar with Sticky Positioning */}
          <div className="w-1/3 mt-5 hidden lg:block">
            <div className="sticky  top-20 z-10">
              <div className="h-64 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  

  
  export const ProjectDetailsSkeleton = () => {
    return (
      <div>
        {/* Main Image Skeleton */}
        <div className="flex justify-center">
          <div className="lg:h-1/2 lg:w-2/3 aspect-[16/9] w-full bg-gray-300 rounded-md shadow-md animate-pulse"></div>
        </div>
  
        <section className="container-sk flex justify-center mt-10">
          <div className="lg:w-2/3">
            <div className="flex items-center pt-5 gap-5 md:gap-10">
              <div className="md:text-xl md:px-10 px-8 py-1 bg-gray-300 rounded-full h-10 w-32 animate-pulse"></div>
            </div>
  
            {/* Title Skeleton */}
            <div className="h-10 w-3/4 bg-gray-300 rounded mt-6 animate-pulse"></div>
  
            {/* Image Grid Skeleton */}
            <div className="grid lg:grid-cols-2 pb-10 gap-4 mt-6">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="aspect-[16/9] w-full md:w-1/2 bg-gray-300 rounded-md animate-pulse"
                ></div>
              ))}
            </div>
  
            {/* Short Description Skeleton */}
            <div className="h-6 w-full bg-gray-300 rounded mt-4 animate-pulse"></div>
  
            {/* Long Description Skeleton */}
            <div className="space-y-4 mt-6">
              {[...Array(5)].map((_, index) => (
                <div
                  key={index}
                  className="h-4 w-full bg-gray-300 rounded animate-pulse"
                ></div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  };
  

  
  