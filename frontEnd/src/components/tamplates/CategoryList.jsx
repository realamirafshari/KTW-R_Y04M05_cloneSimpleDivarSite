import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCategory } from "../../services/admin";
import { deleteCategory } from "../../services/admin";
import Loader from "../../components/module/Loader";

const CategoryList = () => {
  const queryClient = useQueryClient();
  const { data, isFetching } = useQuery({
    queryKey: ["get-category"],
    queryFn: getCategory,
  });

  const { mutate } = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries(["get-category"]);
    },
  });

  return (
    <div className="flex flex-col gap-2">
      {isFetching ? (
        <Loader />
      ) : (
        data.data.map((item) => (
          <div
            className="border-1 border-gray-300 flex justify-between py-2 px-2 rounded-xl"
            key={item._id}
          >
            <section className=" w-48 flex items-center gap-2">
              <img src={`/${item.icon}.svg`} alt="" />
              <h5>{item.name}</h5>
            </section>
            <p className="w-48 flex items-center justify-center font-[500]">
              slug : {item.slug}
            </p>
            <button
              onClick={() => mutate(item._id)}
              className="border-1 border-primary text-primary py-2 px-4 rounded-md hover:bg-primary hover:text-white transition-colors"
            >
              حذف دسته بندی
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default CategoryList;
