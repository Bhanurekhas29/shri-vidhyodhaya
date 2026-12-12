import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { api } from '../../services/api.js'
import { useCountUp } from '../hooks/useCountUp.js'
import { timeAgo } from '../utils/format.js'
import { Avatar, TypeBadge } from '../components/Badges.jsx'
import { InboxIcon, BellIcon, CapIcon, ChatIcon, ArrowRightIcon } from '../components/Icons.jsx'
import '../styles/dashboard.css'

// One summary card with a counting number
function Stat({ i, label, value, icon: Icon, color, to }) {
  const n = useCountUp(value)
  return (
    <Link to={to} className="stat" style={{ '--c': color, '--i': i }}>
      <span className="stat-icon"><Icon /></span>
      <span className="stat-num">{n}</span>
      <span className="stat-label">{label}</span>
    </Link>
  )
}

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

export default function Dashboard() {
  const { admin } = useOutletContext()
  const [data, setData] = useState(null)

  useEffect(() => {
    api('/admin/dashboard.php').then((r) => (r.stats || r.restricted) && setData(r))
  }, [])

  const max = data ? Math.max(1, ...data.week.map((d) => d.count)) : 1

  return (
    <>
      <div className="page-head">
        <h1>{greeting()}, {admin.username}</h1>
        <p>Here is what is happening on your website.</p>
      </div>

      {!data ? (
        <>
          <div className="stat-grid">
            {[0, 1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 130 }} />)}
          </div>
          <div className="dash-grid">
            <div className="skeleton" style={{ height: 300 }} />
            <div className="skeleton" style={{ height: 300 }} />
          </div>
        </>
      ) : data.restricted ? (
        <section className="card" style={{ textAlign: 'center', padding: 40 }}>
          <h3 style={{ margin: 0, color: 'var(--navy)' }}>Welcome to the admin panel</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Use the menu to open the pages you have access to.</p>
        </section>
      ) : (
        <>
          <div className="stat-grid">
            <Stat i={0} label="Total enquiries" value={data.stats.total} icon={InboxIcon} color="#1C2C4B" to="/admin/enquiries" />
            <Stat i={1} label="New enquiries" value={data.stats.new_count} icon={BellIcon} color="#E8307A" to="/admin/enquiries?status=new" />
            <Stat i={2} label="Admission enquiries" value={data.stats.admission} icon={CapIcon} color="#D87848" to="/admin/enquiries?type=admission" />
            <Stat i={3} label="Contact messages" value={data.stats.contact} icon={ChatIcon} color="#288F88" to="/admin/enquiries?type=contact" />
          </div>

          <div className="dash-grid">
            <section className="card">
              <div className="card-title"><h2>Enquiries this week</h2></div>
              <div className="bars" role="img" aria-label="Enquiries in the last 7 days">
                {data.week.map((d, i) => (
                  <div key={d.date} className={`bar-col ${i === 6 ? 'today' : ''}`}>
                    <span className="bar-val">{d.count}</span>
                    <span className="bar-fill" style={{ '--h': `${(d.count / max) * 100}%`, '--i': i }} />
                    <span className="bar-day">{new Date(d.date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short' })}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="card-title">
                <h2>Recent enquiries</h2>
                <Link to="/admin/enquiries" className="link-btn">View all <ArrowRightIcon /></Link>
              </div>
              {data.recent.length === 0 ? (
                <div className="empty">
                  <InboxIcon />
                  <h3>No enquiries yet</h3>
                  <p>Messages from your Contact and Admission forms will appear here.</p>
                </div>
              ) : (
                <div className="recent">
                  {data.recent.map((e) => (
                    <Link key={e.id} to="/admin/enquiries" className="recent-row">
                      <Avatar name={e.name} />
                      <div className="recent-body">
                        <b>{e.status === 'new' && <i className="dot-new" />}<span>{e.name}</span></b>
                        <p>{e.message}</p>
                      </div>
                      <div className="recent-meta"><TypeBadge type={e.type} />{timeAgo(e.created_at)}</div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </>
  )
}
