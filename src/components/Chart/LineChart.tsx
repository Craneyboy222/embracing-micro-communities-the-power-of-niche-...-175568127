import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

interface LineChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
}

export const LineChart: React.FC<LineChartProps> = ({ data, options }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <Line data={data} options={options} />
    </div>
  );
};
export default LineChart;