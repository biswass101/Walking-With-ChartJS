export const lineChartData: {
    labels: string[];
    datasets: {
        label: string;
        data: number[];
        borderColor: string;
    }[]
} = {
    labels: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    datasets: [
        {
            label: 'Steps By Niloy',
            data: [120, 190, 300, 500, 200, 300, 400],
            borderColor: 'rgba(75,192,192,1)',
        },
        {
            label: 'Steps By Emon',
            data: [90, 130, 320, 400, 220, 320, 395],
            borderColor: 'rgba(192, 114, 75, 1)',
        },
    ], 
}


export const barChartData: {
    labels: string[];
    datasets: {
        label: string;
        data: number[];
        backgroundColor: string[];
        borderColor: string[];
        borderWidth: number;
    }[]
} = {
    labels: ["Rent", "Food", "Transport", "Entertainment", "Utilities"],
    datasets: [
        {
            label: 'Expenses',
            data: [500, 300, 200, 150, 100],
            backgroundColor: 
                ['rgba(162, 0, 0, 0.2)',
                'rgba(0, 162, 0, 0.2)',
                'rgba(0, 0, 162, 0.2)',
                'rgba(162, 162, 0, 0.2)',
                'rgba(162, 0, 162, 0.2)'
                ],
           
            borderColor: 
                ['rgba(162, 0, 0, 1)',
                'rgba(0, 162, 0, 1)',
                'rgba(0, 0, 162, 1)',
                'rgba(162, 162, 0, 1)',
                'rgba(162, 0, 162, 1)'
                ],
            
            borderWidth: 2
        },
    ]
}

export const pieChartData: {
    labels: string[];
    datasets: {
        label: string,
        data: number[],
        backgroundColor: string[],
        hoverOffset: number
    }[]
} = {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple'],
    datasets: [
        {
            label: 'Colors',
            data: [300, 50, 100, 40, 120],
            backgroundColor: [
                'rgba(255, 99, 132, 0.9)',
                'rgba(54, 162, 235, 0.9)',
                'rgba(255, 206, 86, 0.9)',
                'rgba(75, 192, 192, 0.9)',
                'rgba(153, 102, 255, 0.9)'
            ],
            hoverOffset: 4
        }
    ]
}