import { useMemo, useState } from 'react'
import { MEMBERS, type MemberStatus } from './data'
import MembersToolbar from './components/MembersToolbar'
import MembersTable from './components/MembersTable'

export default function MembersPage() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<MemberStatus | 'all'>('all')

  const filtered = useMemo(() => {
    return MEMBERS.filter((m) => {
      const matchesFilter = filter === 'all' || m.status === filter
      const q = query.trim().toLowerCase()
      const matchesQuery =
        q.length === 0 ||
        m.name.toLowerCase().includes(q) ||
        m.phone.includes(q) ||
        m.memberNo.includes(q)
      return matchesFilter && matchesQuery
    })
  }, [query, filter])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-heading">Members</h1>
          <p className="mt-1 text-sm text-body-muted">
            {MEMBERS.length} total members
          </p>
        </div>
      </div>

      <MembersToolbar
        query={query}
        onQueryChange={setQuery}
        filter={filter}
        onFilterChange={setFilter}
      />

      <MembersTable members={filtered} />
    </div>
  )
}
