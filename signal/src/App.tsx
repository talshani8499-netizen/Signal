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
import Trends from "./pages/Trends";
import IdeasBoard from "./pages/IdeasBoard";

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="analyze" element={<Analyze />} />
          </Route>
          <Route path="/ideas" element={<IdeasBoard />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
