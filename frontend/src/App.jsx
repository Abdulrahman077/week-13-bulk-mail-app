import { useState } from "react";
import "./App.css";

function App() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [recipients, setRecipients] = useState("");
  const [loading, setLoading] = useState(false);

  const [sentCount, setSentCount] = useState(0);
  const [failedCount, setFailedCount] = useState(0);

  const emailList = recipients
    .split(",")
    .map((email) => email.trim())
    .filter((email) => email !== "");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!subject.trim() || !body.trim() || emailList.length === 0) {
      alert("Please fill in all fields.");
      return;
    }

    const invalidEmails = emailList.filter(
      (email) => !emailRegex.test(email)
    );

    if (invalidEmails.length > 0) {
      alert(`Invalid email address: ${invalidEmails.join(", ")}`);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/emails/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            subject,
            body,
            recipients: emailList,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send emails");
      }

      setSentCount((previous) => previous + 1);

      alert("Your email campaign was sent successfully!");

      setSubject("");
      setBody("");
      setRecipients("");

    } catch (error) {
      console.error("Email Error:", error);

      setFailedCount((previous) => previous + 1);

      alert(error.message || "Something went wrong!");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">M</div>
          <div>
            <h2>MailFlow</h2>
            <span>EMAIL PLATFORM</span>
          </div>
        </div>

        <div className="menu-label">WORKSPACE</div>

        <nav className="navigation">
          <a href="#overview" className="nav-item active">
            <span>▦</span> Overview
          </a>

          <a href="#campaign" className="nav-item">
            <span>✉</span> Campaigns
          </a>

          <a href="#analytics" className="nav-item">
            <span>▥</span> Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <h3>Need help?</h3>
            <p>Manage your email campaigns with ease.</p>
          </div>

          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <h4>Administrator</h4>
              <span>Workspace Owner</span>
            </div>
            <span className="profile-menu">•••</span>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content" id="overview">

        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Overview</p>
            <h1>Dashboard</h1>
          </div>

          <div className="topbar-right">
            <div className="status-badge">
              <span className="status-dot"></span>
              System Online
            </div>

            <div className="top-avatar">A</div>
          </div>
        </header>

        {/* WELCOME SECTION */}
        <section className="welcome-section">
          <div>
            <p className="welcome-tag">YOUR EMAIL WORKSPACE</p>
            <h2>Welcome back! <span>👋</span></h2>
            <p className="welcome-description">
              Create campaigns and connect with your audience.
            </p>
          </div>

          <div className="welcome-decoration">
            <div className="decoration-circle">✉</div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="stats-grid" id="analytics">

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Campaigns</span>
              <div className="stat-icon purple">✉</div>
            </div>
            <h2>{sentCount + failedCount}</h2>
            <p>Campaigns attempted this session</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Successful Campaigns</span>
              <div className="stat-icon green">✓</div>
            </div>
            <h2>{sentCount}</h2>
            <p>Successfully sent this session</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Failed Campaigns</span>
              <div className="stat-icon red">!</div>
            </div>
            <h2>{failedCount}</h2>
            <p>Failed attempts this session</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Recipients</span>
              <div className="stat-icon blue">♙</div>
            </div>
            <h2>{emailList.length}</h2>
            <p>Recipients in current campaign</p>
          </div>

        </section>

        {/* COMPOSER */}
        <section className="composer-section" id="campaign">

          <div className="section-heading">
            <div>
              <p className="section-tag">CAMPAIGN CREATOR</p>
              <h2>Create New Campaign</h2>
              <p>Compose your message and send it to multiple recipients.</p>
            </div>

            <div className="draft-badge">
              ● NEW CAMPAIGN
            </div>
          </div>

          <div className="composer-card">

            <div className="composer-header">
              <div className="composer-title">
                <div className="composer-icon">✉</div>
                <div>
                  <h3>Email Composer</h3>
                  <p>Prepare your email campaign</p>
                </div>
              </div>

              <span className="secure-label">🔒 Secure</span>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Email Subject</label>

                <input
                  type="text"
                  placeholder="Enter an attractive email subject..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <div className="label-row">
                  <label>Recipients</label>
                  <span className="recipient-count">
                    {emailList.length} recipient(s)
                  </span>
                </div>

                <textarea
                  className="recipient-input"
                  placeholder="example@gmail.com, hello@gmail.com"
                  value={recipients}
                  onChange={(e) => setRecipients(e.target.value)}
                  required
                />

                <p className="field-hint">
                  Separate multiple email addresses using commas.
                </p>
              </div>

              <div className="form-group">
                <label>Email Message</label>

                <textarea
                  className="message-input"
                  placeholder="Write your email message here..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  required
                />

                <div className="editor-footer">
                  <span>✎ Plain text email</span>
                  <span>{body.length} characters</span>
                </div>
              </div>

              <div className="composer-footer">

                <div className="privacy-note">
                  <span>🔐</span>
                  Recipients are added using BCC for privacy.
                </div>

                <button
                  type="submit"
                  className="send-button"
                  disabled={loading}
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Campaign <span>➤</span>
                    </>
                  )}
                </button>

              </div>

            </form>
          </div>

        </section>

        <footer className="footer">
          <p>© 2026 MailFlow. Built for smarter communication.</p>
          <p>Made with care ✦</p>
        </footer>

      </main>
    </div>
  );
}

export default App;