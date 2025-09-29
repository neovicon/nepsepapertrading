import React, { useEffect, useRef } from 'react';
import { createChart, CandlestickSeries} from 'lightweight-charts';

export default function Charts() {
  const chartContainerRef = useRef();

  useEffect(() => {
    const chart = createChart(chartContainerRef.current, {
      width: 600,
      height: 300,
    });
    console.log('Chart object:', chart);
    const candleSeries = chart.addSeries(CandlestickSeries, { upColor: '#26a69a', downColor: '#ef5350', borderVisible: false, wickUpColor: '#26a69a', wickDownColor: '#ef5350' });
    candleSeries.setData([
      { time: '2025-09-25', open: 71, high: 75, low: 70, close: 74 },
      { time: '2025-09-26', open: 74, high: 76, low: 72, close: 73 },
    ]);

    return () => chart.remove();
  }, []);

  return <div ref={chartContainerRef} />;
}
