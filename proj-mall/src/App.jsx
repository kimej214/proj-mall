// src/App.jsx
import React, { Suspense, lazy } from "react";
import AppMDXProvider from "@/providers/MDXProvider";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import GlobalLayout from "@/layouts/GlobalLayout";

const SampleHome = lazy(() => import("@/samples/SampleHome"));
const SampleProductDetail = lazy(() => import("@/samples/SampleProductDetail"));
const SampleProductList = lazy(() => import("@/samples/SampleProductList"));
const SampleCart = lazy(() => import("@/samples/SampleCart"));
const SampleStore = lazy(() => import("@/samples/SampleStore"));

import Home from "@/pages/Home";
import DocBySlug from "@/pages/DocBySlug";
import MgrProduct from "./pages/MgrProduct";
import MgrStore from "./pages/MgrStore";
import MgrHome from "./pages/MgrHome";
import MgrLayout from "./layouts/MgrLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const AuthJoin = lazy(() => import("@/pages/AuthJoin"));
const AuthLogin = lazy(() => import("@/pages/AuthLogin"));
/* 상품 */
const ProductList = lazy(() => import("@/pages/ProductList"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));
/* 주문 */
const ShoppingCart = lazy(() => import("@/pages/ShoppingCart"));
const ShoppingOrder = lazy(() => import("@/pages/ShoppingOrder"));
/* 매장찾기 */
const Store = lazy(() => import("@/pages/Store"));
/* 404페이지 */
const NotFound = lazy(() => import("@/pages/NotFound"));

const router = createBrowserRouter([
  {
    path: "docs",
    children: [
      { index: true, element: <DocBySlug slug="Intro" /> },
      { path: "*", element: <DocBySlug /> },
    ],
  },
  {
    path: "/",
    element: <GlobalLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/products/:category/:id", element: <ProductDetail /> },
      { path: "products/:category", element: <ProductList /> },
      { path: "shopping/cart", element: <ShoppingCart /> },
      { path: "shopping/order", element: <ShoppingOrder /> },
      { path: "login", element: <AuthLogin /> },
      { path: "join", element: <AuthJoin /> },
      { path: "store", element: <Store /> },
      {
        path: "sample",
        children: [
          {
            path: "SampleHome",
            element: <SampleHome />,
          },
          {
            path: "SampleProductDetail",
            element: <SampleProductDetail />,
          },
          {
            path: "SampleProductList",
            element: <SampleProductList />,
          },
          {
            path: "SampleCart",
            element: <SampleCart />,
          },
          {
            path: "SampleStore",
            element: <SampleStore />,
          },
        ],
      },
    ],
  },
  {
    path: "mgr",
    element: <MgrLayout />,
    children: [
      {
        index: true,
        element: <MgrHome />,
      },
      {
        path: "store",
        element: <MgrStore />,
      },
      { path: "product", element: <MgrProduct /> },
    ],
  },
]);

// QueryClient 인스턴스 생성
const queryClient = new QueryClient();

function App() {
  return (
    <AppMDXProvider>
      <QueryClientProvider client={queryClient}>
        <Suspense fallback={<div className="p-6">로딩중…</div>}>
          <RouterProvider router={router} />
        </Suspense>
      </QueryClientProvider>
    </AppMDXProvider>
  );
}

export default App;
