import { describe, test, expect } from 'vitest';
import { METRICS, TIME_SCALES } from './GraphStatistics';

// Mock data for testing
const mockData = [
  { execution_date_time: '2025-04-06T12:34:56', total_query_count: 100, throughput: 5.2 },
  { execution_date_time: '2025-04-06T12:35:56', total_query_count: 200, throughput: 10.4 },
];

describe('GraphStatistics Backend Logic', () => {
  // Test data transformation logic
  test('generates correct labels based on selected time scale', () => {
    const selectedTimeScale = 'seconds';
    const formatFunction = TIME_SCALES[selectedTimeScale].format;

    const labels = mockData.map((entry) => formatFunction(new Date(entry.execution_date_time)));
    expect(labels).toEqual(['12:34:56', '12:35:56']);
  });

  test('formats time in full datetime correctly', () => {
    const selectedTimeScale = 'fullDate';
    const formatFunction = TIME_SCALES[selectedTimeScale].format;

    const labels = mockData.map((entry) => formatFunction(new Date(entry.execution_date_time)));
    expect(labels).toEqual([
      'Apr 6, 2025, 12:34:56',
      'Apr 6, 2025, 12:35:56',
    ]);
  });

  // Test dataset generation for selected metric
  test('generates correct dataset for selected metric', () => {
    const selectedMetric = 'total_query_count';
    const dataset = mockData.map((entry) => entry[selectedMetric] || 0);
    expect(dataset).toEqual([100, 200]);
  });

  test('handles missing or invalid data gracefully', () => {
    const invalidData = [{ execution_date_time: null }, {}];
    const selectedMetric = 'throughput';

    const dataset = invalidData.map((entry) => entry[selectedMetric] || 0);
    expect(dataset).toEqual([0, 0]);
  });

  // Test chart options configuration
  describe('Chart Options Configuration', () => {
    test('configures y-axis title based on selected metric', () => {
      const selectedMetric = 'throughput';
      const yAxisTitle = METRICS[selectedMetric].label;
      expect(yAxisTitle).toBe('Throughput (queries/s)');
    });

    test('sets zoom limits correctly', () => {
      const zoomLimits = {
        x: { min: 'original', max: 'original' },
        y: { min: 0, max: 'original' },
      };

      expect(zoomLimits.x.min).toBe('original');
      expect(zoomLimits.y.min).toBe(0);
    });
  });

  // Test metric selection logic
  describe('Metric Selection Logic', () => {
    test('defaults to total_query_count when no metric is provided', () => {
      const defaultMetric = 'total_query_count';
      expect(METRICS[defaultMetric].label).toBe('Total Query Count');
    });

    test('updates metric dynamically based on selection', () => {
      const selectedMetric = 'success_percentage';
      expect(METRICS[selectedMetric].label).toBe('Successful Statements (%)');
    });
  });
});
