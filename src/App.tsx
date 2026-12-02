import { useEffect, useState } from 'react'

const family = [
  ['Grandfather', 'Mr. Nepal Singh'],
  ['Father', 'Mr. Praveen Kumar (Kauwa Chandel)'],
  ['Mother', 'Mrs. Babita (Pindwar)'],
  ['Brothers', 'Ritik > Utsav > Lavish'],
]

const occupations = [
  ['Father', 'PVVNL', 'Private Meter Reader'],
  ['Grandfather', 'Bajrang Alum', 'Accountant & Sales Coordinator'],
  ['Ritik', 'Infosys', 'Senior Cyber Security Engineer'],
  ['Utsav', 'Preparing', 'Government Job Aspirant'],
]

function App() {
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible'))
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav>
        <a className="brand" href="#top">Himanshi</a>
        <button className="menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">☰</button>
        <div className={menu ? 'navlinks open' : 'navlinks'}>
          <a href="#profile" onClick={() => setMenu(false)}>Profile</a>
          <a href="#education" onClick={() => setMenu(false)}>Education</a>
          <a href="#career" onClick={() => setMenu(false)}>Career</a>
          <a href="#family" onClick={() => setMenu(false)}>Family</a>
        </div>
      </nav>

      <main id="top">
        <section className="hero" id="profile">
          <div className="hero-copy reveal">
            
            <h1>Himanshi<br/><em>Pal</em></h1>
            <p className="role">Assistant Manager <span>ICICI Bank</span></p>
            <p className="intro">A dedicated banking professional building meaningful relationships and delivering trusted financial service.</p>
            <div className="hero-actions">
              <a className="button" href="#career">Explore profile</a>
              <a className="text-link" href="#contact">Contact details →</a>
            </div>
          </div>
          <div className="portrait-wrap reveal">
            <div className="portrait-frame"><img src="./himanshi.jpg" alt="Portrait of Himanshi Pal" /></div>
          </div>
        </section>

        <section className="info-strip reveal" id="contact">
          <article>
            <span>01</span>
            <div>
              <small>Himanshi Details</small>
              <div className="detail-list">
                <p><b>DOB</b><span>10-Aug-1999</span></p>
                <p><b>Height</b><span>5.3</span></p>
                <p><b>Education</b><span>B.Com, M.Com</span></p>
                <p><b>Zodiac Sign</b><span>Cancer (Kark)</span></p>
              </div>
            </div>
          </article>
          <article><span>02</span><div><small>Residence</small><p>Amit Vihar Colony, Street No. 3<br/>Muzaffarnagar (251001)</p></div></article>
          <article><span>03</span><div><small>Contact</small><p><a href="tel:+919457638601">9457638601</a><br/>Guardian: Nepal Singh</p></div></article>
        </section>

        <section className="section" id="education">
          <header className="section-head reveal"><p>01 / Academic journey</p><h2>Education</h2></header>
          <div className="education-grid">
            <article className="education-card reveal">
              <div className="year">— School</div><h3>Bhagwanti Saraswati Vidya Mandir</h3><p>High School &amp; Intermediate</p>
            </article>
            <article className="education-card featured reveal">
              <div className="year">— Higher Education</div><h3>S.D. College of Management Studies</h3><p><b>B.Com</b> &amp; <b>M.Com</b></p>
            </article>
          </div>
        </section>

        <section className="career-section" id="career">
          <div className="bank-image reveal"><img src="./ICICI-banner.png" alt="ICICI Bank banner" /></div>
          <div className="career-copy reveal">
            <p className="eyebrow">02 / Professional experience</p><h2>Career<br/><em>Profile</em></h2>
            <div className="job"><span>Current role</span><h3>Assistant Manager</h3><p>ICICI Bank · Field Ganj, Ludhiana, Punjab</p></div>
            <div className="timeline"><i/><div><strong>September 2023</strong><span>Joined the organization</span></div></div>
          </div>
        </section>

        <section className="section" id="family">
          <header className="section-head reveal"><p>03 / Roots &amp; relationships</p><h2>Family</h2></header>
          <div className="family-grid">
            {family.map(([label, name], i) => <article className="family-card reveal" key={label}><span>0{i + 1}</span><small>{label}</small><h3>{name}</h3></article>)}
          </div>
        </section>

        <section className="occupations-section">
          <header className="section-head reveal"><p>04 / Family endeavours</p><h2>Occupations</h2></header>
          <div className="occupation-list">
            {occupations.map(([person, place, work]) => <article className="occupation reveal" key={person}><h3>{person}</h3><span>{place}</span><p>{work}</p></article>)}
          </div>
        </section>
      </main>

      <footer><div><a className="brand" href="#top">Himanshi</a><p>Himanshi Pal · Assistant Manager</p></div><a href="#top">Back to top ↑</a></footer>
    </>
  )
}

export default App
