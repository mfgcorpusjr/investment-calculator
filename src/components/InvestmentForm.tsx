import { type ChangeEvent } from "react";

import Input from "@/components/ui/Input";
import { type FormData } from "@/types";

type InvestmentFormProps = {
  value: FormData;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export default function InvestmentForm({
  value,
  onChange,
}: InvestmentFormProps) {
  return (
    <div className="bg-gray-50 border border-gray-300 rounded p-8 space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <Input
          id="initialInvestment"
          name="initialInvestment"
          type="number"
          label="Initial Investment"
          value={value.initialInvestment}
          onChange={onChange}
        />

        <Input
          id="annualInvestment"
          name="annualInvestment"
          type="number"
          label="Annual Investment"
          value={value.annualInvestment}
          onChange={onChange}
        />
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <Input
          id="expectedReturn"
          name="expectedReturn"
          type="number"
          label="Expected Return"
          value={value.expectedReturn}
          onChange={onChange}
        />

        <Input
          id="duration"
          name="duration"
          type="number"
          label="Duration"
          value={value.duration}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
