import { lazy, Suspense } from "react";
import type { ReactNode } from "react";
import { createHashRouter, RouterProvider, useParams } from "react-router";
import { PropertyProvider } from "./context/PropertyContext";
import { Layout } from "./components/Layout";
import "../styles/fonts.css";

// MARKER-MAKE-KIT-INVOKED

const HomePage = lazy(() =>
  import("./components/pages/HomePage").then((module) => ({ default: module.HomePage }))
);
const PropertiesPage = lazy(() =>
  import("./components/pages/PropertiesPage").then((module) => ({ default: module.PropertiesPage }))
);
const PropertyDetailPage = lazy(() =>
  import("./components/pages/PropertyDetailPage").then((module) => ({
    default: module.PropertyDetailPage,
  }))
);
const InvestmentGuidePage = lazy(() =>
  import("./components/pages/InvestmentGuidePage").then((module) => ({ default: module.InvestmentGuidePage }))
);
const ContactPage = lazy(() =>
  import("./components/pages/ContactPage").then((module) => ({ default: module.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import("./components/pages/NotFoundPage").then((module) => ({ default: module.NotFoundPage }))
);

function PageSkeleton() {
  return (
    <div className="bg-background min-h-screen pt-16 md:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="h-8 w-56 bg-[#E1E6EA] animate-pulse mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="space-y-3 bg-white border border-[#E1E6EA] p-3">
              <div className="aspect-[4/3] bg-[#E9EEF2] animate-pulse" />
              <div className="h-3 w-2/5 bg-[#E1E6EA] animate-pulse" />
              <div className="h-5 w-4/5 bg-[#E1E6EA] animate-pulse" />
              <div className="h-4 w-1/2 bg-[#E1E6EA] animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageSkeleton />}>{children}</Suspense>;
}

function PropertyDetailRoute() {
  const { slug, id } = useParams<{ slug?: string; id?: string }>();
  return (
    <LazyPage>
      <PropertyDetailPage key={slug ?? id} />
    </LazyPage>
  );
}

const router = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <LazyPage><HomePage /></LazyPage> },
      { path: "properties", element: <LazyPage><PropertiesPage /></LazyPage> },
      { path: "properties/:category", element: <LazyPage><PropertiesPage /></LazyPage> },
      { path: "shop", element: <LazyPage><PropertiesPage /></LazyPage> },
      { path: "shop/:category", element: <LazyPage><PropertiesPage /></LazyPage> },
      { path: "property/:slug", element: <PropertyDetailRoute /> },
      { path: "product/:id", element: <PropertyDetailRoute /> },
      { path: "investment-guide", element: <LazyPage><InvestmentGuidePage /></LazyPage> },
      { path: "about", element: <LazyPage><InvestmentGuidePage /></LazyPage> },
      { path: "contact", element: <LazyPage><ContactPage /></LazyPage> },
      { path: "*", element: <LazyPage><NotFoundPage /></LazyPage> },
    ],
  },
]);

export default function App() {
  return (
    <PropertyProvider>
      <RouterProvider router={router} />
    </PropertyProvider>
  );
}
