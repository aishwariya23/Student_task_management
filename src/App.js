import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ErrorBoundary from "./components/ErrorBoundary";

const Home = lazy(() => import("./pages/Home"));
const Counter = lazy(() => import("./pages/Counter"));
const Tasks = lazy(() => import("./pages/Tasks"));
const Profile = lazy(() => import("./pages/Profile"));
const NotFound = lazy(() => import("./pages/404"));

function App() {
  return (
    <div>
      <Navbar />

      <hr />

      <ErrorBoundary>
        <Suspense fallback={<h2>Loading page...</h2>}>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export default App;