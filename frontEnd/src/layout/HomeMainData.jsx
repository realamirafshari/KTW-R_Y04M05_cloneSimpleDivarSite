import React from "react";

const sp = (num) => {
  if (!num && num !== 0) return "نامشخص";
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const getImageUrl = (img) => {
  if (!img) return "/no-image.png"; // مسیر عکس پیش‌فرض اگر تصویری نبود
  return `${import.meta.env.VITE_BASE_URL}${img.replace(/\\/g, "/")}`;
};

const HomeMainData = ({ data, isLoading, isError }) => {
  if (isLoading) return <p className="text-center py-8">در حال بارگذاری...</p>;
  if (isError)
    return (
      <p className="text-center py-8 text-red-500">خطا در دریافت اطلاعات.</p>
    );
  if (!data?.data?.posts?.length)
    return <p className="text-center py-8">آگهی‌ای یافت نشد.</p>;

  return (
    <div className="flex w-[85%] flex-wrap gap-5 justify-center ">
      {data.data.posts.map((post) => (
        <div
          key={post._id}
          className="bg-white w-80 rounded-2xl shadow hover:shadow-lg transition overflow-hidden border"
        >
          <img
            src={getImageUrl(post.images[0])}
            alt={post.options?.title || "بدون عنوان"}
            className="w-full h-48 object-cover"
          />

          <div className="p-4 flex flex-col gap-2">
            <h3 className="text-lg font-semibold text-gray-800 truncate">
              {post.options?.title || "بدون عنوان"}
            </h3>

            <p className="text-green-600 font-bold text-md">
              {sp(post.amount)} تومان
            </p>

            <p className="text-gray-500 text-sm">
              تاریخ ثبت: {new Date(post.createdAt).toLocaleDateString("fa-IR")}
            </p>

            <p className="text-gray-400 text-xs">
              شهر: {post.options?.city || "نامشخص"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomeMainData;
