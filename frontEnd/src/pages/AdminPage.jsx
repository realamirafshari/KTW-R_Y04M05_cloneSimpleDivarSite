import CategoryForm from "../components/tamplates/CategoryForm";
import CategoryList from "../components/tamplates/CategoryList";

const AdminPage = () => {
  return (
    <div className="container m-auto  py-12">
      <h1 className="mb-4">پنل ادمین : </h1>
      <CategoryList />
      <CategoryForm />
    </div>
  );
};

export default AdminPage;
