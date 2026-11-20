import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowRight, Bell, Check, ChevronDown, Eye, EyeOff, GitFork, Heart, Home,
  Mail, MapPin, Menu, Phone, Search, ShieldCheck, SlidersHorizontal, Sparkles,
  UserPlus, Users, X,
} from 'lucide-react'
import { events, familyMembers, members, type Member } from './data'

type Modal = 'join' | 'privacy' | 'profile' | null

const Logo = () => (
  <a className="brand" href="#top" aria-label="Vadodara Ahir Connect home">
    <span className="brand-mark">અ</span>
    <span><strong>Vadodara Ahir</strong><small>Our city, our community</small></span>
  </a>
)

export default function App() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('All Vadodara areas')
  const [modal, setModal] = useState<Modal>(null)
  const [selected, setSelected] = useState<Member>(members[0])
  const [toast, setToast] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [privacy, setPrivacy] = useState<Record<string, boolean>>({ phone: false, email: true, location: true, nativePlace: true, birthday: false, family: true })

  const filtered = useMemo(() => members.filter(member => {
    const haystack = `${member.name} ${member.role} ${member.location} ${member.nativePlace} ${member.family}`.toLowerCase()
    const matchesQuery = haystack.includes(query.toLowerCase())
    const matchesLocation = location === 'All Vadodara areas' || member.location.startsWith(location)
    return matchesQuery && matchesLocation
  }), [query, location])

  const flash = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  const openProfile = (member: Member) => {
    setSelected(member)
    setModal('profile')
  }

  const submitRegistration = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setModal(null)
    flash('Registration received — an admin will review your profile.')
  }

  return (
    <div id="top">
      <div className="topbar"><span>નમસ્તે વડોદરા</span> Welcome to the Vadodara Ahir Samaj community <span>✦</span> Profiles are visible to approved local members only</div>
      <header className="header">
        <Logo />
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open navigation"><Menu /></button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#directory" onClick={() => setMenuOpen(false)}>Directory</a>
          <a href="#family" onClick={() => setMenuOpen(false)}>Family tree</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Notifications"><Bell size={19} /></button>
          <button className="button button-outline" onClick={() => setModal('privacy')}><ShieldCheck size={17} /> Privacy</button>
          <button className="button button-solid" onClick={() => setModal('join')}><UserPlus size={17} /> Join community</button>
        </div>
      </header>

      <main>
        <section className="hero page-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Vadodara Ahir Samaj · Connected locally</p>
            <h1>Our Vadodara.<br /><em>Our community.</em></h1>
            <p className="hero-lead">A trusted local directory where Ahir Samaj families across Vadodara connect by area, native place and family branch—with privacy in every member’s hands.</p>
            <div className="hero-actions">
              <a className="button button-solid button-large" href="#directory"><Search size={18} /> Explore directory</a>
              <button className="text-button" onClick={() => setModal('join')}>Create your profile <ArrowRight size={17} /></button>
            </div>
            <div className="trust-row">
              <div className="avatar-stack"><span>RP</span><span>NS</span><span>KM</span><span>+2k</span></div>
              <div><strong>Vadodara members</strong><small>Connecting every area of our city</small></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Community connections illustration">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-card card-main"><span className="portrait portrait-lg">YP</span><strong>Yash Patel</strong><small>Gotri · Patel family</small><span className="verified"><Check size={12} /> Vadodara member</span></div>
            <div className="visual-card card-top"><span className="portrait">AP</span><div><strong>Anita Patel</strong><small>Mother</small></div></div>
            <div className="visual-card card-bottom"><span className="portrait">NP</span><div><strong>Neha Patel</strong><small>Sister</small></div></div>
          </div>
        </section>

        <section className="benefit-strip">
          <div><ShieldCheck /><span><strong>Member approved</strong><small>Every profile is reviewed</small></span></div>
          <div><Eye /><span><strong>You choose visibility</strong><small>Control every personal field</small></span></div>
          <div><GitFork /><span><strong>Family connections</strong><small>Build a verified family tree</small></span></div>
        </section>

        <section className="directory-section page-shell" id="directory">
          <div className="section-heading">
            <div><p className="eyebrow"><span /> Vadodara member directory</p><h2>Meet your local community</h2><p>Search approved Vadodara profiles by name, profession, area or native place.</p></div>
            <button className="button button-outline"><SlidersHorizontal size={17} /> More filters</button>
          </div>
          <div className="search-panel">
            <label className="search-field"><Search size={20} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by name, profession, Vadodara area or family…" /></label>
            <label className="select-field"><MapPin size={19} /><select value={location} onChange={event => setLocation(event.target.value)}><option>All Vadodara areas</option><option>Alkapuri</option><option>Gotri</option><option>Karelibaug</option><option>Manjalpur</option><option>Sama</option><option>Waghodia Road</option></select><ChevronDown size={16} /></label>
            <a className="button button-solid search-button" href="#member-results">Search members</a>
          </div>
          <div className="results-row" id="member-results"><span><strong>{filtered.length}</strong> members found</span><span className="private-note"><ShieldCheck size={15} /> Contact details respect each member’s privacy choices</span></div>
          <div className="member-grid">
            {filtered.map(member => <article className="member-card" key={member.id} onClick={() => openProfile(member)}>
              <div className="member-top"><span className="member-avatar" style={{background: member.color}}>{member.initials}</span>{member.verified && <span className="verified-badge"><Check size={12} /> Verified</span>}</div>
              <h3>{member.name}</h3><p className="member-role">{member.role}</p>
              <div className="member-meta"><span><MapPin size={15} /> {member.location}</span><span><Home size={15} /> Native: {member.nativePlace}</span></div>
              <div className="tags">{member.interests.map(item => <span key={item}>{item}</span>)}</div>
              <button className="profile-link">View profile <ArrowRight size={16} /></button>
            </article>)}
            {!filtered.length && <div className="empty-state"><Search size={32} /><h3>No members found</h3><p>Try a broader name or select all locations.</p></div>}
          </div>
          <button className="button button-outline centered" onClick={() => flash('More profiles will appear as the community grows.')}>View all members <ArrowRight size={16} /></button>
        </section>

        <section className="family-section" id="family">
          <div className="page-shell family-layout">
            <div className="family-copy">
              <p className="eyebrow light"><span /> Family connections</p>
              <h2>Every family has<br /><em>a story worth keeping.</em></h2>
              <p>Connect parents, spouses, children and siblings to create a living history of Vadodara’s Ahir families. Every relationship is confirmed by the people involved before it appears.</p>
              <ul><li><Check /> Add multiple generations</li><li><Check /> Confirm both sides of each relationship</li><li><Check /> Control who can see your family branch</li></ul>
            </div>
            <div className="tree-card">
              <div className="tree-header"><div><span>Your family</span><h3>Three generations, connected</h3></div><span className="tree-count"><Users size={17} /> 6 people</span></div>
              <div className="tree">
                <div className="generation">{familyMembers.slice(0,2).map(person => <PersonNode key={person.name} person={person} />)}</div>
                <div className="tree-stem" />
                <div className="generation">{familyMembers.slice(2,4).map(person => <PersonNode key={person.name} person={person} />)}</div>
                <div className="tree-stem" />
                <div className="generation">{familyMembers.slice(4).map(person => <PersonNode key={person.name} person={person} active={person.relation === 'You'} />)}</div>
              </div>
              <button className="add-relative" onClick={() => flash('Add-relative flow is ready for database connection.')}><UserPlus size={17} /> Add a relative</button>
            </div>
          </div>
        </section>

        <section className="events-section page-shell" id="events">
          <div className="section-heading"><div><p className="eyebrow"><span /> Vadodara coming together</p><h2>Local community events</h2><p>Meet, learn and celebrate with Ahir Samaj members across Vadodara.</p></div><a className="text-button" href="#events">View full calendar <ArrowRight size={17} /></a></div>
          <div className="event-grid">{events.map(event => <article className="event-card" key={event.title}>
            <div className="event-date"><strong>{event.day}</strong><span>{event.month}</span></div>
            <div className="event-content"><span className="event-tag">{event.tag}</span><h3>{event.title}</h3><p>{event.detail}</p><span className="event-place"><MapPin size={15} /> {event.location}</span></div>
            <button className="round-link" onClick={() => flash(`Saved “${event.title}” to your events.`)} aria-label={`Save ${event.title}`}><Heart size={17} /></button>
          </article>)}</div>
        </section>

        <section className="privacy-section page-shell" id="about">
          <div className="privacy-art"><div className="shield"><ShieldCheck /></div><span className="privacy-chip chip-one"><EyeOff /> Phone hidden</span><span className="privacy-chip chip-two"><Eye /> City visible</span><span className="privacy-chip chip-three"><Users /> Members only</span></div>
          <div className="privacy-copy"><p className="eyebrow"><span /> Privacy by choice</p><h2>Your profile.<br /><em>Your boundaries.</em></h2><p>Share only what feels right. Each profile field can be visible to everyone in the community, connections only, or just you.</p><div className="privacy-points"><span><Check /> Phone hidden by default</span><span><Check /> Admin-reviewed profiles</span><span><Check /> Change settings anytime</span></div><button className="button button-solid" onClick={() => setModal('privacy')}><ShieldCheck size={17} /> See privacy controls</button></div>
        </section>

        <section className="join-banner"><div><span className="spark"><Sparkles /></span><p className="eyebrow light">There is a place for you in Vadodara</p><h2>Bring your family story<br /><em>into our local community.</em></h2><p>Join approved Ahir Samaj members living across Vadodara.</p><button className="button button-cream button-large" onClick={() => setModal('join')}>Create my profile <ArrowRight size={18} /></button></div></section>
      </main>

      <footer className="footer page-shell"><div><Logo /><p>A private, welcoming digital home for Ahir Samaj families in Vadodara.</p></div><div><strong>Explore</strong><a href="#directory">Vadodara directory</a><a href="#family">Family connections</a><a href="#events">Local events</a></div><div><strong>Community</strong><a href="#about">About the Vadodara chapter</a><a href="#about">Privacy promise</a><a href="#events">Get involved</a></div><div className="footer-note"><ShieldCheck /><p>Personal information is only shown according to each member’s choices.</p></div></footer>
      <div className="copyright">© 2026 Vadodara Ahir Connect <span>Made for our Vadodara community, with care.</span></div>

      {modal && <div className="modal-backdrop" onMouseDown={() => setModal(null)}><div className="modal" role="dialog" aria-modal="true" onMouseDown={event => event.stopPropagation()}><button className="modal-close" onClick={() => setModal(null)}><X /></button>
        {modal === 'join' && <RegistrationForm onSubmit={submitRegistration} />}
        {modal === 'privacy' && <PrivacyPanel privacy={privacy} setPrivacy={setPrivacy} onSave={() => { setModal(null); flash('Your privacy choices have been saved.') }} />}
        {modal === 'profile' && <ProfilePanel member={selected} onConnect={() => { setModal(null); flash(`Connection request sent to ${selected.name}.`) }} />}
      </div></div>}
      {toast && <div className="toast"><Check size={17} /> {toast}</div>}
    </div>
  )
}

function PersonNode({ person, active = false }: { person: typeof familyMembers[number], active?: boolean }) {
  return <div className={active ? 'person-node active' : 'person-node'}><span style={{background: person.color}}>{person.initials}</span><strong>{person.name}</strong><small>{person.relation} · {person.years}</small></div>
}

function RegistrationForm({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <form onSubmit={onSubmit} className="modal-form"><p className="eyebrow"><span /> Join Vadodara Ahir Samaj</p><h2>Create your local member profile</h2><p>Your Vadodara membership will be reviewed by a community administrator before appearing in the directory.</p><div className="form-grid"><label>Full name<input required placeholder="Your full name" /></label><label>Phone number<input required type="tel" placeholder="+91" /></label><label>Email address<input required type="email" placeholder="you@example.com" /></label><label>Vadodara area<input required placeholder="e.g. Gotri or Manjalpur" /></label><label>Native place<input placeholder="Village or hometown" /></label><label>Profession<input placeholder="Your profession" /></label></div><label className="consent"><input type="checkbox" required /> <span>I confirm that I am part of the Vadodara Ahir Samaj community and agree to profile verification.</span></label><button className="button button-solid button-large full-width" type="submit">Submit for review <ArrowRight size={18} /></button></form>
}

function PrivacyPanel({ privacy, setPrivacy, onSave }: { privacy: Record<string, boolean>, setPrivacy: (value: Record<string, boolean>) => void, onSave: () => void }) {
  const labels: Record<string, [string, string]> = { phone: ['Phone number', 'Hidden by default'], email: ['Email address', 'Approved members'], location: ['Current city', 'Shown in directory'], nativePlace: ['Native place', 'Helps families reconnect'], birthday: ['Date of birth', 'Hidden by default'], family: ['Family relationships', 'Approved members'] }
  return <div className="privacy-modal"><div className="modal-icon"><ShieldCheck /></div><p className="eyebrow">Profile privacy</p><h2>Choose what members can see</h2><p>You can update these settings anytime. Sensitive fields start private.</p><div className="toggle-list">{Object.entries(labels).map(([key, [title, note]]) => <button key={key} className="toggle-row" onClick={() => setPrivacy({...privacy, [key]: !privacy[key]})}><span><strong>{title}</strong><small>{note}</small></span><span className={privacy[key] ? 'toggle on' : 'toggle'}><i /></span></button>)}</div><button className="button button-solid full-width" onClick={onSave}>Save privacy choices</button></div>
}

function ProfilePanel({ member, onConnect }: { member: Member, onConnect: () => void }) {
  return <div className="profile-modal"><div className="profile-cover"><span className="member-avatar profile-avatar" style={{background: member.color}}>{member.initials}</span></div><div className="profile-body"><span className="verified-badge"><Check size={12} /> Approved member</span><h2>{member.name}</h2><p className="member-role">{member.role}</p><p className="profile-bio">{member.bio}</p><div className="profile-details"><span><MapPin /> <small>Current location</small><strong>{member.location}</strong></span><span><Home /> <small>Native place</small><strong>{member.nativePlace}</strong></span><span><Users /> <small>Family</small><strong>{member.family}</strong></span>{member.phone && <span><Phone /> <small>Phone</small><strong>{member.phone}</strong></span>}{member.email && <span><Mail /> <small>Email</small><strong>{member.email}</strong></span>}</div><div className="profile-actions"><button className="button button-solid" onClick={onConnect}><UserPlus size={17} /> Connect</button><button className="button button-outline"><GitFork size={17} /> View family</button></div></div></div>
}
