import React from "react";
import { PortfolioProvider } from "./components/PortfolioContext";
import { SarahOSOpening } from "./sarah-os/SarahOSOpening";

export const App: React.FC = () => {
  return (
    <PortfolioProvider>
      <SarahOSOpening />
    </PortfolioProvider>
  );
};

export default App;
