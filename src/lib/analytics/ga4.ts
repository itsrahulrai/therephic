import { google } from 'googleapis';

function getAnalyticsClient() {
  const propertyId = process.env.GA4_PROPERTY_ID;
  const clientEmail = process.env.GA4_CLIENT_EMAIL;
  const rawPrivateKey = process.env.GA4_PRIVATE_KEY;

  if (!propertyId || !clientEmail || !rawPrivateKey) {
    throw new Error('GA4 environment variables are not configured');
  }

  const privateKey = rawPrivateKey.replace(/\\n/g, '\n');
  const jwtClient = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/analytics.readonly'],
  });

  const analyticsData = google.analyticsdata({ version: 'v1beta', auth: jwtClient });
  return { propertyId, analyticsData };
}

function getDateRange(preset: string, customStart?: string, customEnd?: string) {
  const today = new Date();
  const format = (d: Date) => d.toISOString().split('T')[0];

  const ranges: Record<string, [string, string]> = {
    today: [format(today), format(today)],
    yesterday: [(d => { const x = new Date(d); x.setDate(x.getDate() - 1); return format(x); })(today), format(today)],
    last7days: [(d => { const x = new Date(d); x.setDate(x.getDate() - 7); return format(x); })(today), format(today)],
    last30days: [(d => { const x = new Date(d); x.setDate(x.getDate() - 30); return format(x); })(today), format(today)],
    last90days: [(d => { const x = new Date(d); x.setDate(x.getDate() - 90); return format(x); })(today), format(today)],
    last365days: [(d => { const x = new Date(d); x.setDate(x.getDate() - 365); return format(x); })(today), format(today)],
  };

  if (preset === 'custom' && customStart && customEnd) {
    return { startDate: customStart, endDate: customEnd };
  }
  const [startDate, endDate] = ranges[preset] || ranges.last30days;
  return { startDate, endDate };
}

export async function fetchMetrics(preset: string, customStart?: string, customEnd?: string) {
  const { propertyId, analyticsData } = getAnalyticsClient();
  const { startDate, endDate } = getDateRange(preset, customStart, customEnd);

  const [overview, topPages] = await Promise.all([
    analyticsData.properties.runReport({
      property: `properties/${propertyId}`,
      requestBody: {
        dateRanges: [{ startDate, endDate }],
        metrics: [
          { name: 'activeUsers' },
          { name: 'screenPageViews' },
          { name: 'sessions' },
          { name: 'bounceRate' },
          { name: 'averageSessionDuration' },
        ],
      },
    }),
    analyticsData.properties.runReport({
      property: `properties/${propertyId}`,
      requestBody: {
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: 'pagePath' }],
        metrics: [{ name: 'screenPageViews' }, { name: 'activeUsers' }],
        orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
        limit: '5',
      },
    }),
  ]);

  const row = overview.data.rows?.[0]?.metricValues || [];
  return {
    dateRange: { startDate, endDate },
    activeUsers: Number(row[0]?.value || 0),
    pageViews: Number(row[1]?.value || 0),
    sessions: Number(row[2]?.value || 0),
    bounceRate: Number(row[3]?.value || 0),
    avgSessionDuration: Number(row[4]?.value || 0),
    topPages: topPages.data.rows?.map(r => ({
      page: r.dimensionValues?.[0]?.value || '/',
      views: Number(r.metricValues?.[0]?.value || 0),
      users: Number(r.metricValues?.[1]?.value || 0),
    })) || [],
  };
}

export async function fetchTimeSeries(preset: string, metric: string, customStart?: string, customEnd?: string) {
  const { propertyId, analyticsData } = getAnalyticsClient();
  const { startDate, endDate } = getDateRange(preset, customStart, customEnd);

  const res = await analyticsData.properties.runReport({
    property: `properties/${propertyId}`,
    requestBody: {
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: 'date' }],
      metrics: [{ name: metric }],
      orderBys: [{ dimension: { dimensionName: 'date' } }],
    },
  });

  return (res.data.rows || []).map(r => ({
    date: r.dimensionValues?.[0]?.value || '',
    value: Number(r.metricValues?.[0]?.value || 0),
  }));
}

export const METRICS = {
  activeUsers: 'Active Users',
  screenPageViews: 'Page Views',
  sessions: 'Sessions',
  bounceRate: 'Bounce Rate',
  averageSessionDuration: 'Avg Session Duration',
} as const;

export type MetricKey = keyof typeof METRICS;