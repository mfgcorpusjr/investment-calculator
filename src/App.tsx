import { useState, type ChangeEvent } from "react";

import InvestmentForm from "@/components/InvestmentForm";
import InvestmentResults from "@/components/InvestmentResults";
import { type FormData } from "@/types";

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    initialInvestment: 10_000,
    annualInvestment: 1_200,
    expectedReturn: 6,
    duration: 10,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [e.target.name]: +e.target.value,
    }));
  };

  const isFormDataValid = formData.duration > 0;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className="text-2xl text-green-900 text-center font-black">
        Investment Calculator
      </h1>

      <InvestmentForm value={formData} onChange={handleChange} />

      {isFormDataValid ? (
        <InvestmentResults formData={formData} />
      ) : (
        <p className="text-center text-gray-500 text-sm">
          Please enter a duration greater than zero
        </p>
      )}
    </div>
  );
}
