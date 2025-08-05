import AddPost from "../components/tamplates/AddPost";
import PostList from "../components/tamplates/PostList";

const DashboardPage = () => {
  return (
    <div className="container h-340 m-auto ">
      <AddPost />
      <PostList />
    </div>
  );
};

export default DashboardPage;
