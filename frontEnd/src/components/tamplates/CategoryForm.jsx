import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { addCategory } from "../../services/admin";

const CategoryForm = () => {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    icon: "",
  });

  const { mutate, isLoading, data, error } = useMutation({
    mutationFn: addCategory,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["get-category"]);
      setForm({ name: "", slug: "", icon: "" });
    },
    onError: (error) => {
      return error;
    },
  });

  const changeHandler = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submitHandler = (event) => {
    event.preventDefault();

    if (!form.name || !form.slug || !form.icon) return;
    mutate(form);
  };

  return (
    <form
      onChange={changeHandler}
      onSubmit={submitHandler}
      className="border-1 border-gray-300 w-80 flex flex-col rounded-xl p-4 py-6 my-10"
    >
      <h3 className="font-[700] after:w-16 after:h-0.5 text-primary after:bg-primary after:flex after:mt-1 mb-4">
        دسته بندی جدید
      </h3>
      {data?.status === 201 && (
        <p className="bg-primary text-white flex justify-center items-center py-2 rounded-xl mb-4">
          با موفقیت اضافه شد
        </p>
      )}

      <label htmlFor="name" className="font-[500]">
        اسم دسته بندی
      </label>
      <input
        className="border-1 border-gray-300 rounded-lg h-10  outline-none px-2 mt-2 mb-6"
        type="text"
        name="name"
        value={form.name}
        id="name"
      />

      <label htmlFor="slug" className="font-[500]">
        اسلاگ{" "}
      </label>
      <input
        className="border-1 border-gray-300 rounded-lg h-10 outline-none px-2 mt-2 mb-6"
        type="text"
        value={form.slug}
        name="slug"
        id="slug"
      />

      <label htmlFor="icon" className="font-[500]">
        آیکون
      </label>
      <input
        className="border-1 border-gray-300 rounded-lg h-10 outline-none px-2 mt-2 mb-6"
        type="text"
        value={form.icon}
        name="icon"
        id="icon"
      />

      <button
        type="submit"
        className="bg-primary h-10 rounded-lg text-white font-bold hover:bg-red-700 transition-colors cursor-pointer"
      >
        ایجاد
      </button>
    </form>
  );
};

export default CategoryForm;
