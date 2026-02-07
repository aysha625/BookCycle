import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Books Read',
                data: [2, 4, 3, 5, 2, 6],
                backgroundColor: 'rgba(79, 70, 229, 0.6)',
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Monthly Reading Progress',
            },
        },
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Reading Analytics</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-gray-500 font-medium">Total Books Read</h3>
                    <p className="text-4xl font-bold text-primary mt-2">22</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-gray-500 font-medium">Pages Read</h3>
                    <p className="text-4xl font-bold text-green-600 mt-2">5,430</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h3 className="text-gray-500 font-medium">Reading Streak</h3>
                    <p className="text-4xl font-bold text-orange-500 mt-2">12 Days</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <Bar options={options} data={data} />
            </div>
        </div>
    );
}
