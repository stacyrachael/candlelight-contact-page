'use client';
import { useEffect, useState } from 'react';
import styles from './admin.module.css';

export default function AdminPage() {
  const [contacts, setContacts] = useState([]);
  const [stats,    setStats]    = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState('');
  const [selected, setSelected] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const [cr, sr] = await Promise.all([
        fetch('/api/contact'),
        fetch('/api/contact?stats=1'),
      ]);
      const cd = await cr.json();
      const sd = await sr.json();
      setContacts(cd.contacts ?? []);
      setStats(sd.stats ?? null);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.message.toLowerCase().includes(search.toLowerCase())
  );

  function formatDate(iso) {
    return new Date(iso).toLocaleString('en-KE', {
      timeZone: 'Africa/Nairobi',
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  }

  const statusColors = {
    new:      styles.badgeNew,
    read:     styles.badgeRead,
    replied:  styles.badgeReplied,
    archived: styles.badgeArchived,
  };

  return (
    <div className={styles.root}>

      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.logo}>
            <svg width="28" height="28" viewBox="0 0 34 34" fill="none">
              <path d="M17 3C17 3 9 11 9 18.5A8 8 0 0025 18.5C25 11 17 3 17 3Z" fill="#1B4332"/>
              <path d="M17 9C17 9 13 14 13 18.5A4 4 0 0021 18.5C21 14 17 9 17 9Z" fill="#52B788"/>
              <circle cx="17" cy="18.5" r="2.2" fill="#D8F3DC"/>
            </svg>
            <span>Candlelight Kenya</span>
          </div>
          <h1>Admin Dashboard</h1>
        </div>
        <button className={styles.refreshBtn} onClick={load}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"/>
          </svg>
          Refresh
        </button>
      </header>

      <main className={styles.main}>

        {/* STATS */}
        {stats && (
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <p className={styles.statLabel}>Total Submissions</p>
              <p className={styles.statNum}>{stats.total}</p>
            </div>
            <div className={styles.statCard}>
              <p className={styles.statLabel}>New</p>
              <p className={`${styles.statNum} ${styles.numNew}`}>{stats.new}</p>
            </div>
            <div className={styles.statCard}>
              <p className={styles.statLabel}>Read</p>
              <p className={`${styles.statNum} ${styles.numRead}`}>{stats.read}</p>
            </div>
            <div className={styles.statCard}>
              <p className={styles.statLabel}>Replied</p>
              <p className={`${styles.statNum} ${styles.numReplied}`}>{stats.replied}</p>
            </div>
            <div className={styles.statCard}>
              <p className={styles.statLabel}>Archived</p>
              <p className={`${styles.statNum} ${styles.numArchived}`}>{stats.archived}</p>
            </div>
          </div>
        )}

        {/* SEARCH */}
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/>
            </svg>
            <input
              type="text"
              placeholder="Search by name, email or message…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <p className={styles.count}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</p>
        </div>

        {/* TABLE + DETAIL */}
        <div className={styles.layout}>

          {/* Table */}
          <div className={styles.tableWrap}>
            {loading ? (
              <div className={styles.empty}>
                <div className={styles.spinner}/>
                <p>Loading submissions…</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className={styles.empty}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                </svg>
                <p>No submissions yet</p>
              </div>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c => (
                    <tr
                      key={c.id}
                      className={`${styles.row} ${selected?.id === c.id ? styles.rowActive : ''}`}
                      onClick={() => setSelected(c)}
                    >
                      <td>
                        <div className={styles.nameCell}>
                          <div className={styles.avatar}>
                            {c.name.charAt(0).toUpperCase()}
                          </div>
                          <span>{c.name}</span>
                        </div>
                      </td>
                      <td className={styles.emailCell}>{c.email}</td>
                      <td className={styles.dateCell}>{formatDate(c.createdAt)}</td>
                      <td>
                        <span className={`${styles.badge} ${statusColors[c.status] ?? ''}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Detail panel */}
          {selected && (
            <div className={styles.detail}>
              <div className={styles.detailHeader}>
                <div className={styles.detailAvatar}>
                  {selected.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2>{selected.name}</h2>
                  <a href={`mailto:${selected.email}`} className={styles.detailEmail}>
                    {selected.email}
                  </a>
                </div>
                <button className={styles.closeBtn} onClick={() => setSelected(null)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>

              <div className={styles.detailBody}>
                <div className={styles.detailMeta}>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Submission ID</span>
                    <span className={styles.metaValue}>{selected.id}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Submitted</span>
                    <span className={styles.metaValue}>{formatDate(selected.createdAt)}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Status</span>
                    <span className={`${styles.badge} ${statusColors[selected.status] ?? ''}`}>
                      {selected.status}
                    </span>
                  </div>
                </div>

                <div className={styles.messageBox}>
                  <p className={styles.messageLabel}>Message</p>
                  <p className={styles.messageText}>{selected.message}</p>
                </div>

                <a>
                  href={`mailto:${selected.email}?subject=Re: Your message to Candlelight Kenya`}
                  className={styles.replyBtn}
                
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"/>
                  </svg>
                  Reply via Email
                </a>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}