import { Route, Routes } from "react-router-dom";
import { App } from "./pages/app";
import { FormStep } from "./pages/formStep";

export function Router() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/step-by-step" element={<FormStep />} />
    </Routes>
  );
}
