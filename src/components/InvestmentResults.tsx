import { type FormData } from "@/types";
import { calculateInvestmentResults, formatter } from "@/utils";

type InvestmentResultsProps = {
  formData: FormData;
};

export default function InvestmentResults({
  formData,
}: InvestmentResultsProps) {
  const data = calculateInvestmentResults(formData);
  const initialInvestment =
    data[0].valueEndOfYear - data[0].interest - data[0].annualInvestment;

  return (
    <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Investment Value</th>
            <th>Interest (Year)</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => {
            const totalInterest =
              d.valueEndOfYear -
              d.annualInvestment * d.year -
              initialInvestment;
            const totalAmountInvested = d.valueEndOfYear - totalInterest;

            return (
              <tr key={d.year} className="odd:bg-white even:bg-gray-100">
                <td>{d.year}</td>
                <td>{formatter.format(d.valueEndOfYear)}</td>
                <td>{formatter.format(d.interest)}</td>
                <td>{formatter.format(totalInterest)}</td>
                <td>{formatter.format(totalAmountInvested)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
