import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Router from "./routes/Route";
import { defaultOptions } from "./configs/reactQueryConfig";

import { Toaster } from "react-hot-toast";
import Layout from "./layout/Layout";

const App = () => {
  const queryClient = new QueryClient({ defaultOptions: defaultOptions });
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Router />
          <Toaster position="top-center" reverseOrder={false} />
        </Layout>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
