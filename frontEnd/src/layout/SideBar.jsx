import { useQuery } from "@tanstack/react-query";
import { getCategory } from "../services/admin";

const SideBar = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["get-category"],
    queryFn: getCategory,
  });

 

  return (
    <div className="border border-gray-400 w-[15%] rounded-2xl h-fit py-6 px-4">
      <h2>دسته بندی سایت: </h2>
      <div >
        {data?.data?.map((category) => (
          <div className="flex px-2 py-3" key={category._id}>
            <img src={`${category.icon}.svg`} alt={category.name} />
            <p>{category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
