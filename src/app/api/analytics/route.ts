import { NextRequest, NextResponse } from 'next/server';
import { fetchMetrics, fetchTimeSeries } from '@/lib/analytics/ga4';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'overview';
  const preset = searchParams.get('preset') || 'last30days';
  const metric = searchParams.get('metric') || 'screenPageViews';
  const customStart = searchParams.get('customStart') || undefined;
  const customEnd = searchParams.get('customEnd') || undefined;

  try {
    if (type === 'timeseries') {
      const data = await fetchTimeSeries(preset, metric, customStart, customEnd);
      return NextResponse.json({ data, metric });
    }

    const data = await fetchMetrics(preset, customStart, customEnd);
    return NextResponse.json(data);
  } catch (error) {
    console.error('GA4 API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics data' },
      { status: 500 }
    );
  }
}