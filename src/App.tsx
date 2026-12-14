import axios from "axios";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import AppRouter from "./routes/AppRouter";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      // Weather data does not need to be re-fetched on every mount.
      staleTime: 5 * 60 * 1000,
      retry: (failureCount, error) => {
        // Never retry client errors such as a missing/invalid API key.
        if (
          axios.isAxiosError(error) &&
          [400, 401, 403, 404].includes(error.response?.status ?? 0)
        ) {
          return false;
        }

        return failureCount < 2;
      },
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
      <Toaster />
    </QueryClientProvider>
  );
};

export default App;
