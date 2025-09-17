import Image from "next/image"; 
import Heading from "../heading";
import Marquee from "react-fast-marquee";
import { useCallback, useEffect, useState } from "react";
import { publicRequest } from "@/config/axios.config";

const OurClients = () => {
  const [clients, setClients] = useState([]);

  const fetchClients = useCallback(async () => {
    try {
      const res = await publicRequest.get("company", { cache: true });
      if (res.status === 200) {
        setClients(res?.data?.data?.data || []);
      }
    } catch (error) {}
  }, []);

  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <section className="container-sk py-12">
      <Heading
        title="OUR CLIENTS"
        description="We are thrilled to join forces with renowned brands in multiple industries, unlocking the potential for innovation and accelerating growth together."
        titleAlign="text-center"
        textAlign="text-center"
      />

      <Marquee 
        pauseOnHover={true} 
        speed={50}  
        loop={0}  
        gradient={false}  
      >
        {[...clients, ...clients]?.map((data, index) => (
          <div key={index} className="mx-8">
            <img
              className="h-8 w-20 md:h-16 md:w-28 object-contain"
              src={`${process.env.NEXT_PUBLIC_API_SERVER}${data?.image}`}
              alt={`Client ${index % clients.length + 1}`}  
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default OurClients;
