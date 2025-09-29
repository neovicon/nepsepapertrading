import React, { useEffect, useRef, useContext } from 'react';
import { createChart, CandlestickSeries } from 'lightweight-charts';
import { ThemeContext } from '../ThemeContext';

export default function Charts() {
  const chartContainerRef = useRef();
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    const chart = createChart(chartContainerRef.current, {
      width: 600,
      height: 300,
      layout: {
        background: { type: 'solid', color: theme === 'dark' ? '#222' : '#fff' },
        textColor: theme === 'dark' ? '#fff' : '#222',
      },
    });
    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350'
    });
    candleSeries.setData([
      { time: '2025-09-25', open: 71, high: 75, low: 70, close: 74 },
      { time: '2025-09-26', open: 74, high: 76, low: 72, close: 73 },
    ]);

    return () => chart.remove();
  }, [theme]);

  return <div ref={chartContainerRef} />;
}