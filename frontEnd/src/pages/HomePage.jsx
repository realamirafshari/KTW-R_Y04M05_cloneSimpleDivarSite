import { useQuery } from "@tanstack/react-query";
import HomeMainData from "../layout/HomeMainData";
import SideBar from "../layout/SideBar";
import Loader from "../components/module/Loader";
import { getAllPost } from "../services/user";

const HomePage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["get-all-post"],
    queryFn: getAllPost,
  });
  return (
    <div className=" flex gap-6 my-12 px-6">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <SideBar />
          <HomeMainData data={data} />
        </>
      )}
    </div>
  );
};

export default HomePage;
