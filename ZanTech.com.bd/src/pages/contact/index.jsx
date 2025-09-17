import ContactForm from "@/components/contact";
import SEO from "@/components/SEO/SEO";
import { publicRequest } from "@/config/axios.config";
import { networkErrorHandeller } from "@/utils/helpers";
import React, { useCallback, useEffect, useState } from "react";

const Contact = () => {
  // fetch SEO for meta data
  const [fetchMetaData, setMetaData] = useState({});
  const fetchMeta = useCallback(async () => {
    try {
      const response = await publicRequest.get("/seo?page_name=contact");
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
      <section className="flex justify-center  py-20">
        <ContactForm title=" Do You Have Any Questions?"></ContactForm>
      </section>
    </main>
  );
};

export default Contact;
