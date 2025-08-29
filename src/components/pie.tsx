import { Pie } from "react-chartjs-2";
import { Chart as ChartJs, Tooltip, Legend, ArcElement } from "chart.js";
import { pieChartData } from "../data/fakeData";

ChartJs.register(Tooltip, Legend, ArcElement);

export const PieGraph = () => {
  const options = {};
  return (
    <>
      <div style={{ width: "300px", height: "300px" }}>
        {" "}
        <Pie data={pieChartData} options={options} />
      </div>
    </>
  );
};
