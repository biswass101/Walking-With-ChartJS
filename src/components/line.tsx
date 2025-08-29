import { Line } from 'react-chartjs-2'
import { 
    Chart as ChartJs,
     CategoryScale,
     LinearScale,
     PointElement,
     LineElement,
     Title,
     Tooltip, 
     Legend,        
} from 'chart.js'
import { lineChartData } from '../data/fakeData'

ChartJs.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip, 
    Legend  
)

export const LineGraph = () => {
    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "left" as const,
            },
            title: {
                display: true,
                text: "This is a Graph Representation of Steps"
            },

        },
        animations: {
        tension: {
        duration: 1000,
        easing: 'linear' as const,
        from: 1,
        to: 0,
        loop: true
      }
        },
    }
    return <>
    
        <Line options={options} data={lineChartData}/>
    </>
}