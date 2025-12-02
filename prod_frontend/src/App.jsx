import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProductPage from "./pages/ProductPage";

const client = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <div className="app-container">
        <ProductPage />
      </div>
    </QueryClientProvider>
  );
}

