import { Bar } from 'react-chartjs-2'
import { barChartData } from '../data/fakeData'
import { 
    Chart as ChartJs,
     CategoryScale,
     LinearScale,
     BarElement,
     Title,
     Tooltip, 
     Legend         
} from 'chart.js'

ChartJs.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip, 
    Legend  
)

export const BarGraph = () => {
    const options = {}
    
    return <>    
        <Bar options={options} data={barChartData}/>
    </>
}