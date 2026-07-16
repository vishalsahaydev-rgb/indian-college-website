import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState('home')
  const [studentName, setStudentName] = useState('')
  const [enrollment, setEnrollment] = useState('')
  const [email, setEmail] = useState('')
  const [verification, setVerification] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [successData, setSuccessData] = useState(null)
  const [error, setError] = useState('')

  const programs = [
    'B.Tech in Computer Science & Engineering',
    'B.Tech in Electronics & Communication Engineering',
    'B.Tech in Information Technology',
    'B.Tech in Mechanical Engineering',
    'B.Tech in Civil Engineering',
    'B.Tech in Electronics & Instrumentation Engineering'
  ]

  const handleVerify = async (event) => {
    event.preventDefault()
    setVerification('')
    setError('')
    setSuccess(false)

    if (!studentName.trim() || !enrollment.trim() || !email.trim()) {
      setError('Please enter a student name, enrollment number, and email.')
      return
    }

    // Basic enrollment format check: 10 digits
    const enrollmentOk = /^\d{10}$/.test(enrollment.trim())
    if (!enrollmentOk) {
      setError('Enrollment must be a 10-digit number (e.g. 1549540015).')
      return
    }

    try {
      setLoading(true)
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5176'
      const res = await fetch(`${apiUrl}/api/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: studentName.trim(), enrollment: enrollment.trim(), email: email.trim() })
      })
      const data = await res.json()
      if (res.ok && data.ok) {
        setSuccess(true)
        setSuccessData({ name: studentName.trim(), email: email.trim() })
        // clear form
        setStudentName('')
        setEnrollment('')
        setEmail('')
        // show success page
        setPage('success')
      } else {
        setError(data.message || 'Failed to submit verification request.')
      }
      setLoading(false)
    } catch (err) {
      setError('Network error submitting verification request.')
      setLoading(false)
      console.error(err)
    }
  }

  useEffect(() => {
    if (page === 'success') {
      const t = setTimeout(() => setPage('home'), 5000)
      return () => clearTimeout(t)
    }
  }, [page])

  return (
    <div className="site">
      <header className="topbar">
        <div className="brand">
          <span className="badge">FIEM</span>
          <div>
            <h1>Focus Institute of Engineering & Management</h1>
            <p>Affiliated to AKTU | Bareilly, Uttar Pradesh</p>
          </div>
        </div>

        <nav>
          <button
            className={page === 'home' ? 'active' : ''}
            type="button"
            onClick={() => setPage('home')}
          >
            Home
          </button>
          <button
            className={page === 'verify' ? 'active' : ''}
            type="button"
            onClick={() => setPage('verify')}
          >
            Student Verification
          </button>
        </nav>
      </header>

      {page === 'home' ? (
        <>
          <section className="hero">
            <div className="heroOverlay" />
            <div className="heroContent">
              <p className="tag">Established 2009 | Technical Education in Bareilly</p>
              <h2>Unlock your engineering future at FIEM Bareilly</h2>
              <p className="subtitle">
                A campus built for innovation, practical learning, and strong
                placements across engineering disciplines.
              </p>
              <div className="heroActions">
                <button type="button" onClick={() => setPage('verify')}>
                  Verify Student
                </button>
                <button type="button" className="light">
                  View Courses
                </button>
              </div>
            </div>
            <img
              className="heroImage"
              src="https://www.vidyavision.com/CollegeUploads/Photos/2017-21-11-17-39-47_ff.jpg"
              alt="FIEM campus"
            />
          </section>

          <main>
            <section id="about" className="card wideCard">
              <h3>About FIEM Bareilly</h3>
              <p>
                Focus Institute of Engineering & Management, Bareilly, is a leading
                private engineering college established in 2009. Situated at 19th
                Km Stone, NH 24, West Rampur Road, near Toll Plaza, the institute
                is committed to producing industry-ready professionals with modern
                laboratories, strong faculty, and academic rigor.
              </p>
              <div className="aboutGrid">
                <div>
                  <h4>Location</h4>
                  <p>NH 24 West Rampur Road, Bareilly, Uttar Pradesh 243501</p>
                </div>
                <div>
                  <h4>Affiliation</h4>
                  <p>Dr. A.P.J. Abdul Kalam Technical University, Lucknow</p>
                </div>
                <div>
                  <h4>Campus</h4>
                  <p>Hostels, library, IT infrastructure, sports, and training labs</p>
                </div>
              </div>
            </section>

            <section id="programs" className="card">
              <h3>Popular Programs</h3>
              <ul>
                {programs.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </section>

            <section id="admissions" className="card">
              <h3>Admissions 2026</h3>
              <p>
                Admissions are open for B.Tech programs. FIEM offers a clear,
                student-friendly admission process and supports students with
                scholarships, counseling, and placement training.
              </p>
              <p>
                Students can apply for engineering programs and start their journey
                with strong academic support and practical training.
              </p>
            </section>

            <section id="contact" className="card contactCard">
              <h3>Contact FIEM</h3>
              <p>Address: 19th Km Stone, NH 24, West Rampur Road, Bareilly-243501</p>
              <p>College Type: Private | Co-Educational | Non-Minority</p>
            </section>
          </main>
        </>
      ) : page === 'verify' ? (
        <main className="card verifyPage">
          <section className="verification">
            <h2>Student Verification</h2>
            <p>
              Check the enrollment status of FIEM students. Enter the student name
              and enrollment number below to verify the record.
            </p>
            <form onSubmit={handleVerify} className="verifyForm">
              <label>
                Student Name
                <input
                  type="text"
                  value={studentName}
                  onChange={(event) => setStudentName(event.target.value)}
                  placeholder="Enter full name"
                />
              </label>
              <label>
                Enrollment Number
                <input
                  type="text"
                  value={enrollment}
                  onChange={(event) => setEnrollment(event.target.value)}
                  placeholder="e.g. 1549540015"
                />
              </label>
              <label>
                Email for Verification
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                />
              </label>
              <button type="submit">Verify Record</button>
            </form>
            {loading && <p className="verifyResult">Submitting verification request...</p>}
            {error && <p className="verifyResult verifyError">{error}</p>}
            <div className="verifyNotes">
              <p>
                This form is for demonstration only. Real student verification would
                require secure access to FIEM student records.
              </p>
            </div>
          </section>
        </main>
      ) : page === 'success' ? (
        <main className="card successPage" role="status">
          <div className="successCenter">
            <div className="successTick">✓</div>
            <h2>Verification request received</h2>
            <p>
              {successData
                ? `Verification request received for ${successData.name}. We will send details to ${successData.email} within 2 business days.`
                : 'Verification request received. We will send details to the provided email within 2 business days.'}
            </p>
            <div className="successActions">
              <button onClick={() => setPage('home')}>Go to Home</button>
            </div>
          </div>
        </main>
      ) : null}

      <footer>© 2026 Focus Institute of Engineering & Management, Bareilly.</footer>
    </div>
  )
}

export default App
