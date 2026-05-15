import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function HourlyChart({ data }) {
  return (
    <section className="panel chart-panel" aria-labelledby="hourly-title">
      <h2 id="hourly-title">Hourly Forecast</h2>

      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#16c7ff" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#d946ef" stopOpacity={0.35} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.12)" />
            <XAxis dataKey="time" tickLine={false} axisLine={false} stroke="#dbeafe" />
            <YAxis tickLine={false} axisLine={false} stroke="#dbeafe" unit=" deg" />
            <Tooltip formatter={(value) => [`${value} deg C`, 'Temperature']} />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="#e879f9"
              strokeWidth={3}
              fill="url(#tempGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default HourlyChart
