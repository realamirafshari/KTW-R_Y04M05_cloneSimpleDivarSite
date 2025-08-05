import { useQuery } from "@tanstack/react-query";
import { getPostList } from "../../services/user";
import Loader from "../module/Loader";
import { sp } from "../../utils/helper";

const PostList = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["my-post-list"],
    queryFn: getPostList,
  });
  console.log(data);
  if (isLoading) return <Loader />;

  const posts = data?.data?.posts || [];

  return (
    <div className="grid grid-cols-1 my-20 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div
            key={post._id}
            className="bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <img
              src={`${import.meta.env.VITE_BASE_URL}${post.images[0]}`}
              alt={post.options?.title || "بدون عنوان"}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2">
                {post.options?.title || "بدون عنوان"}
              </h3>
              <p className="text-green-600 font-bold text-md mb-2">
                {sp(post.amount)} تومان
              </p>
              <p className="text-gray-500 text-sm">
                تاریخ ثبت:{" "}
                {new Date(post.createdAt).toLocaleDateString("fa-IR")}
              </p>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center col-span-full">هیچ پستی وجود ندارد.</p>
      )}
    </div>
  );
};

export default PostList;
