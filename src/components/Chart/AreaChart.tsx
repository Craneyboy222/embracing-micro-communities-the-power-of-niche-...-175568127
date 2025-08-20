import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import 'tailwindcss/tailwind.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface AreaChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      fill: boolean;
      backgroundColor: string;
      borderColor: string;
    }[];
  };
  title: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, title }) => {
  return (
    <div className="w-full md:w-1/2 p-4">
      <h2 className="text-lg font-semibold mb-2" aria-label={title}>{title}</h2>
      <Line data={data} options={{
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
          title: {
            display: true,
            text: title,
          },
        },
        elements: {
          line: {
            tension: 0.4,
          },
        },
      }} />
    </div>
  );
};

export default AreaChart;