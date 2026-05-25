/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import BitcoinTicker from "./pages/BitcoinTicker";
import Showcase from "./pages/Showcase";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BitcoinTicker />} />
        <Route path="/showcase" element={<Showcase />} />
      </Routes>
    </BrowserRouter>
  );
}
