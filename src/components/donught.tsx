import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJs, Tooltip, Legend, ArcElement } from "chart.js";

ChartJs.register(Tooltip, Legend, ArcElement);

export const DoughnutChart = () => {
  const options = {};
  const data = {
    labels: ["Rent", "Food", "Transport", "Entertainment", "Utilities"],
    datasets: [
      {
        label: "Expenses",
        data: [500, 300, 200, 150, 100],
        backgroundColor: [
                'rgba(255, 99, 132, 0.9)',
                'rgba(54, 162, 235, 0.9)',
                'rgba(255, 206, 86, 0.9)',
                'rgba(75, 192, 192, 0.9)',
                'rgba(153, 102, 255, 0.9)'
            ],
        // hoverOffset: 4,  
        borderColor: [
          "rgba(162, 0, 0, 1)",
          "rgba(0, 162, 0, 1)",
          "rgba(0, 0, 162, 1)",
          "rgba(162, 162, 0, 1)",
          "rgba(162, 0, 162, 1)",
        ],
        borderWidth: 2,
      },
    ],
  }
  return (
    <div style={{ width: "500px", height: "500px", background: "#437bdbff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
      <Doughnut options={options} data={data} />
    </div>
  );
};
