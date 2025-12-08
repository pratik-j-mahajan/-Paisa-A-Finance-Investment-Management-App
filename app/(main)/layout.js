import React from "react";
import { AiFinancialAdvisor } from "@/components/ai-financial-advisor";

const MainLayout = ({ children }) => {
  return (
    <div className="container mx-auto my-32">
      {children}
      <AiFinancialAdvisor />
    </div>
  );
};

export default MainLayout;
