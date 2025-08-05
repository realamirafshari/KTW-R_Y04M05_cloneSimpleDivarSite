import axios from "axios";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { getCookie } from "../../utils/cookies";
import { getCategory } from "../../services/admin";

const AddPost = () => {
  const [form, setForm] = useState({
    title: "",
    content: "",
    amount: null,
    city: "",
    images: null,
    category: "",
  });

  const { data } = useQuery({
    queryKey: ["get-category"],
    queryFn: getCategory,
  });

  const changeHandler = (event) => {
    const name = event.target.name;
    if (name !== "images") {
      setForm({ ...form, [name]: event.target.value });
    } else {
      setForm({ ...form, [name]: event.target.files[0] });
    }
  };

  const addHandler = (event) => {
    event.preventDefault();

    const formData = new FormData();
    for (let i in form) {
      formData.append(i, form[i]);
    }

    const token = getCookie("accessToken");

    axios
      .post(`${import.meta.env.VITE_BASE_URL}/post/create`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        toast.success(res.data.message);
        setForm({
          title: "",
          content: "",
          amount: null,
          city: "",
          images: null,
          category: "",
        });
      })
      .catch((err) => {
        toast.error("مشکلی پیش آمده است");
      });
  };

  return (
    <form
      onSubmit={addHandler}
      className="border-1 border-gray-300 w-80 flex flex-col rounded-xl p-4 py-6 my-10"
    >
      <h3 className="font-[700] after:w-16 after:h-0.5 text-primary after:bg-primary after:flex after:mt-1 mb-4">
        افزودن آگهی
      </h3>

      <label htmlFor="title" className="font-[500]">
        عنوان
      </label>
      <input
        type="text"
        name="title"
        id="title"
        value={form.title}
        onChange={changeHandler}
        className="border-1 border-gray-300 rounded-lg h-10 outline-none px-2 mt-2 mb-6"
      />

      <label htmlFor="content">توضیحات</label>
      <textarea
        name="content"
        id="content"
        value={form.content}
        onChange={changeHandler}
        className="border-1 border-gray-300 rounded-lg h-20 outline-none px-2 mt-2 mb-6"
      />

      <label htmlFor="amount">مبلغ</label>
      <input
        type="number"
        name="amount"
        id="amount"
        value={form.amount || ""}
        onChange={changeHandler}
        className="border-1 border-gray-300 rounded-lg h-10 outline-none px-2 mt-2 mb-6"
      />

      <label htmlFor="city">شهر</label>
      <input
        type="text"
        name="city"
        id="city"
        value={form.city}
        onChange={changeHandler}
        className="border-1 border-gray-300 rounded-lg h-10 outline-none px-2 mt-2 mb-6"
      />

      <label htmlFor="category">دسته‌بندی</label>
      <select
        name="category"
        id="category"
        value={form.category}
        onChange={changeHandler}
        className="border-1 border-gray-300 rounded-lg h-10 outline-none px-2 mt-2 mb-6"
      >
        <option value="">انتخاب کنید</option>
        {data?.data.map((item) => (
          <option key={item._id} value={item._id}>
            {item.name}
          </option>
        ))}
      </select>

      <label htmlFor="images">عکس</label>
      <input
        type="file"
        name="images"
        id="images"
        onChange={changeHandler}
        className="border-1 border-gray-300 rounded-lg h-10 outline-none px-2 mt-2 mb-6"
      />

      <button
        type="submit"
        className="bg-primary h-10 rounded-lg text-white font-bold hover:bg-red-700 transition-colors cursor-pointer"
      >
        ایجاد آگهی
      </button>
      
    </form>
  );
};

export default AddPost;
