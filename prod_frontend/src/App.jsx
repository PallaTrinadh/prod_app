import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import UsingState from "./components/UsingState";

const client = new QueryClient();

export default function App() {
  return (
    
    <QueryClientProvider client={client}>
      <div className="app-container">
        <UsingState />
      </div>
    </QueryClientProvider>
  );
}

