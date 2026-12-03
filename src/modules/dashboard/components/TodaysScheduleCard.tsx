const SCHEDULE = [
  {
    time: '07:30',
    period: 'AM',
    title: 'Power Flow Yoga',
    sub: 'Coach Dilani',
    status: 'Live',
  },
  {
    time: '09:00',
    period: 'AM',
    title: 'Strength Lab',
    sub: 'Coach Omal · Matara Main',
    status: '6 left',
  },
  {
    time: '12:15',
    period: 'PM',
    title: 'HIIT Express',
    sub: '',
    status: 'Full',
  },
  {
    time: '18:30',
    period: 'PM',
    title: 'Mobility Reset',
    sub: 'Coach Chathura · Akuressa Branch',
    status: '12 left',
  },
]

export default function TodaysScheduleCard() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-heading">Today's schedule</p>
        <span className="text-xs font-medium text-brand">See all</span>
      </div>

      <ul className="mt-3 divide-y divide-black/5">
        {SCHEDULE.map((s) => (
          <li key={s.title} className="flex items-center gap-3 py-3">
            <div className="w-10 text-center leading-tight">
              <p className="text-xs font-semibold text-heading">{s.time}</p>
              <p className="text-[10px] text-body-muted">{s.period}</p>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-heading">{s.title}</p>
              {s.sub && <p className="text-xs text-body-muted">{s.sub}</p>}
            </div>
            {s.status === 'Live' ? (
              <span className="flex items-center gap-1 rounded-full bg-brand-soft px-2 py-1 text-[10px] font-medium text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Live
              </span>
            ) : (
              <span className="text-xs text-body-muted">{s.status}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
