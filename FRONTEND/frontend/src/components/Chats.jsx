// components/Charts.jsx
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

const Charts = () => {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      { label: "Income", data: [300, 500, 400, 600], backgroundColor: "green" },
      { label: "Expense", data: [200, 300, 350, 450], backgroundColor: "red" },
    ],
  };

  return (
    <div className="card p-3 mt-3">
      <h5>Fee Collection & Expenses</h5>
      <Bar data={data} />
    </div>
  );
};

export default Charts;