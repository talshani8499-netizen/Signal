/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./contexts/UserContext";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Analyze from "./pages/Analyze";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";

function IdeasPlaceholder() {
  return <div className="p-8 text-center text-ink-light text-lg">Ideas</div>;
}

function TrendsPlaceholder() {
  return <div className="p-8 text-center text-ink-light text-lg">Trends</div>;
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="analyze" element={<Analyze />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="ideas" element={<IdeasPlaceholder />} />
            <Route path="trends" element={<TrendsPlaceholder />} />
          </Route>
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
