 
import Blogs from '@/components/blog/blog';
import SEO from '@/components/SEO/SEO'; 
import { publicRequest } from '@/config/axios.config';
import { networkErrorHandeller } from '@/utils/helpers';
import React, { useCallback, useEffect, useState } from 'react';

const Blog = () => {
  // fetch seo for meta data 
    const [fetchMetaData,setMetaData] = useState({});
    const fetchMeta = useCallback(async () => {
      try {
          const response = await publicRequest.get('/seo?page_name=blog',{cache:true});
          if (response?.data?.data) {
              setMetaData(response.data.data);  
          }
      } catch (error) {
          // Toastify.Error(error?.message)
          // networkErrorHandeller(error)
      }
  }, []);
    useEffect(() => {
      fetchMeta();
  }, []); 
  return (
    <div>
      <SEO {...fetchMetaData} />
      <Blogs/>
    </div>
  );
};

export default Blog;