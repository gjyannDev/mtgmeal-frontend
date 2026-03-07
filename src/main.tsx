import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import queryClient from "./app/config/query.client";
import { mainRouter } from "./app/router/main.routes";
import "./styles/index.css";
import { Toaster } from "sonner";
import { setNavigate } from "@/lib/navigation";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

const TOAST_POSITION: ToastPosition =
  (import.meta.env.VITE_TOAST_POSITION as ToastPosition) ?? "top-right";

const TOAST_OFFSET = Number(import.meta.env.VITE_TOAST_OFFSET ?? 64);

setNavigate(mainRouter.navigate);

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      {import.meta.env.NODE_ENV ? (
        <StrictMode>
          <RouterProvider router={mainRouter} />
        </StrictMode>
      ) : (
        <RouterProvider router={mainRouter} />
      )}
      <Toaster position={TOAST_POSITION} offset={TOAST_OFFSET} richColors />

      <ReactQueryDevtools initialIsOpen={false} position="right" />
    </QueryClientProvider>
  </HelmetProvider>,
);
