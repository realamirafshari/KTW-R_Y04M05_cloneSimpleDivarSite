const HeaderSearchInput = () => {
  return (
    <div className=" flex items-center gap-2">
      <a
        href="#"
        className="flex gap-1 items-center justify-center px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
      >
        <p>دسته ها</p>
        <i className="bx  bx-chevron-down"></i>
      </a>
      <div className="bg-gray-200 focus-within:bg-white focus-within:border-[1px] focus-within:border-gray-200 transition-colors w-110 h-[40px] rounded-lg px-3 flex justify-between items-center">
        <input
          type="text"
          placeholder="جستجو در همه آگهی ها"
          className=" h-full flex flex-1 outline-none "
        />
        <span className=" flex justify-between items-center">
          <i className="bx  bx-search  text-lg text-gray-500"></i>
        </span>
      </div>
    </div>
  );
};

export default HeaderSearchInput;
