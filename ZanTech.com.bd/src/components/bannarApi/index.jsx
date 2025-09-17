import { publicRequest } from "@/config/axios.config";

export const BannarApi = async (endpoint, SetbannarData,setLoading) => {
  setLoading(true)
  try {
const response = await publicRequest.get(`/banner?banner_name=${endpoint}`,{cache:true
  
}); 
// console.log(response)// Send GET request to the endpoint
    if (response.status == 200) {
        SetbannarData(response?.data?.data); // Set data in the page's state
        setLoading(false)
    }
  } catch (error) {
    // console.error("Error fetching data from API:", error);
    // Handle the error appropriately, maybe set an error state
    setLoading(false)
  }
};
