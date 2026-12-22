import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home.tsx";
import "./App.css";

// Loads the page and every polyfill file in parallel, only when it is first rendered.
const OpenConsole = lazy(async () => {
  const polyfills = import.meta.glob("./polyfills/*.js");
  const [page] = await Promise.all([
    import("./pages/OpenConsole.tsx"),
    ...Object.values(polyfills).map((load) => load()),
  ]);
  return page;
});

// Same as above, for the array manipulation problems.
const ArrayManipulation = lazy(async () => {
  const problems = import.meta.glob("./arrayManipulation/*.js");
  const [page] = await Promise.all([
    import("./pages/OpenConsole.tsx"),
    ...Object.values(problems).map((load) => load()),
  ]);
  return page;
});

// Same as above, for the recursion on objects problems.
const RecursionOnObjects = lazy(async () => {
  const problems = import.meta.glob("./recursionOnObjects/*.js");
  const [page] = await Promise.all([
    import("./pages/OpenConsole.tsx"),
    ...Object.values(problems).map((load) => load()),
  ]);
  return page;
});

const AccordionPage = lazy(() => import("./pages/AccordionPage.tsx"));
const DebouncePage = lazy(() => import("./pages/DebouncePage.tsx"));
const TabPage = lazy(()=>import("./pages/TabPage.tsx"));
const SearchPage = lazy(()=>import("./pages/SearchPage.tsx"));
const GridLightPage = lazy(()=>import("./pages/GridLightPage.tsx"));
const CountryCapitalPage = lazy(()=>import("./pages/CountryCapitalPage.tsx"))
const MultiSelectInputPage = lazy(() => import("./pages/MultiSelectInputPage.tsx"));
const ToastPage = lazy(()=>import("./pages/ToastPage.tsx"));
const CheckboxesPage = lazy(() => import("./pages/CheckboxesPage.tsx"));
const SpotlightGridPage = lazy(() => import("./pages/SpotlightGridPage.tsx"));
const ToggleCellPage = lazy(() => import("./pages/ToggleCellPage.tsx"));
const NestedCheckboxesPage = lazy(() => import("./pages/NestedCheckboxesPage.tsx"));
const UserDirectoryPage = lazy(() => import("./pages/UserDirectoryPage.tsx"));

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/accordion", element: <AccordionPage /> },
  { path: "/polyfill", element: <OpenConsole /> },
  { path: "/debounce", element: <DebouncePage /> },
  {path:"/tab" , element: <TabPage/>},
  {path:"/search" , element:<SearchPage/>},
  {path:"/grid-light" , element:<GridLightPage/>},
  {path:"/cc" , element:<CountryCapitalPage/>},
  { path: "/array-manipulation", element: <ArrayManipulation /> },
  { path: "/multi-select-input", element: <MultiSelectInputPage /> },
  {path:"/toast" , element:<ToastPage/>},
  { path: "/check-box", element: <CheckboxesPage /> },
  { path: "/spotlight-grid", element: <SpotlightGridPage /> },
  { path: "/toggle-cell", element: <ToggleCellPage /> },
  { path: "/recursion-on-objects", element: <RecursionOnObjects /> },
  { path: "/nested-checkboxes", element: <NestedCheckboxesPage /> },
  { path: "/user-directory", element: <UserDirectoryPage /> }
]);

function App() {
  // One Suspense boundary covers every lazy route.
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
