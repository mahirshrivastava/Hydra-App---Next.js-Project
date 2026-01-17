import React, { useEffect } from 'react'
import ReactApexChart from 'react-apexcharts'

function Chart() {
    const options = {
        colors: ['#00E396', '#022996']
        ,
        xaxis: {
            categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999]
        },
        yaxis: {
            show: false
        },
        grid : {
            yaxis: {
                lines: {
                    show: false
                }
            },
            xaxis : {
                lines : {
                    show: false
                }
            }
        }
    }
    const series = [{
        name: 'sales',
        data: [30, 40, 35, 50, 49, 60, 70, 91, 125]
    },
    {
        name:'lays',
        data:[100,40,70,42,83,60,75, 125,200]
    }
    ]

    return(
        <ReactApexChart
            options={options}
            series={series}
            type='line'
            width='400px'

        />
    )
}

export default Chart