const ctx = document.getElementById('wealthChart');

new Chart(ctx, {
    type: 'line',

    data: {
        labels: [
            'Yr 0',
            'Yr 1',
            'Yr 3',
            'Yr 5',
            'Yr 7',
            'Yr 9',
            'Yr 11',
            'Yr 13',
            'Yr 15',
            'Yr 17',
            'Yr 20'
        ],

        datasets: [
            {
                label: '2.50%',
                data: [1.0, 1.06, 1.18, 1.33, 1.50, 1.69, 1.90, 2.12, 2.36, 2.55, 2.39],
                borderColor: '#d4a53a',
                backgroundColor: '#d4a53a',
                borderWidth: 3,
                tension: 0.4,
                pointRadius: 3,
                pointHoverRadius: 6,
                clip: false
            },

            {
                label: '2.00%',
                data: [1.0, 1.07, 1.20, 1.36, 1.55, 1.76, 1.99, 2.23, 2.49, 2.71, 2.51],
                borderColor: '#8b6b1f',
                backgroundColor: '#8b6b1f',
                borderWidth: 3,
                tension: 0.4,
                pointRadius: 3,
                pointHoverRadius: 6,
                clip: false
            },

            {
                label: '1.50%',
                data: [1.0, 1.08, 1.23, 1.40, 1.61, 1.84, 2.09, 2.36, 2.65, 2.89, 2.63],
                borderColor: '#7c1830',
                backgroundColor: '#7c1830',
                borderWidth: 3,
                tension: 0.4,
                pointRadius: 3,
                pointHoverRadius: 6,
                clip: false
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        layout: {
            padding: {
                top: 20,
                right: 50,
                left: 10,
                bottom: 20
            }
        },

        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'circle'
                }
            },

            tooltip: {
                enabled: true
            }
        },

        scales: {
            y: {
                min: 0,
                max: 3,
                ticks: {
                    callback: function (value) {
                        return '₹' + value + ' Cr';
                    }
                },
                grid: {
                    color: '#e7e7e7',
                    borderDash: [5, 5]
                }
            },

            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});