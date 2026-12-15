
"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [programme, setProgramme] = useState(
    "Postgraduate Diploma in Biostatistics"
  );
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, programme })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Unable to process your request. Please try again."
        );
      }

      setSuccess(true);
      setName("");
      setEmail("");

      window.setTimeout(() => {
        document.getElementById("apply")?.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 100);

    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  function submitAnother() {
    setSuccess(false);
    setMessage("");
    setProgramme("Postgraduate Diploma in Biostatistics");
  }

  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#">
          <img src="/mdc-logo.jpg" alt="MDC Learning Academy logo" />
          <span>MDC LEARNING ACADEMY</span>
        </a>
        <a className="nav-link" href="#apply">
          Apply Now <span>↗</span>
        </a>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <i /> ADMISSIONS NOW OPEN
          </div>
          <h1>
            Build your future in <em>Biostatistics.</em>
          </h1>
          <p className="lead">
            Take the next step in your professional journey with MDC Learning
            Academy. Gain practical knowledge and skills through flexible
            online learning.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#apply">
              Start Your Application <span>→</span>
            </a>
            <span className="secure-note">
              Simple online application · Secure payment
            </span>
          </div>
          <div className="facts">
            <div>
              <strong>9 Months</strong>
              <span>PGD programme</span>
            </div>
            <div>
              <strong>6 Months</strong>
              <span>Certificate programme</span>
            </div>
            <div>
              <strong>Online</strong>
              <span>Mode of study</span>
            </div>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-card">
            <div className="art-top">
              <span>MDC</span>
              <span>LEARNING ACADEMY</span>
            </div>
            <div className="art-mark">
              <img src="/mdc-logo.jpg" alt="" />
            </div>
            <div className="art-lines">
              <b></b><b></b><b></b>
            </div>
            <div className="art-caption">
              KNOWLEDGE · SKILLS · OPPORTUNITY
            </div>
          </div>
          <div className="float-tag">
            <span className="check">✓</span>
            <span>
              <b>Applications open</b>
              <small>Take your next step today</small>
            </span>
          </div>
        </div>
      </section>

      <section className="details">
        <div className="wrap details-inner">
          <div>
            <span className="section-kicker">YOUR NEXT CHAPTER</span>
            <h2>Learn. Advance. Make an impact.</h2>
            <p>
              Choose the programme that aligns with your academic and
              professional goals.
            </p>
          </div>

          <div className="programme-grid">
            <article className="programme">
              <span className="programme-no">01 / PROGRAMME</span>
              <h3>Postgraduate Diploma in Biostatistics</h3>
              <p>
                Develop your understanding of statistical methods and their
                application in health and research.
              </p>
              <div className="programme-meta">
                <span>9 Months</span>
                <span>2 Semesters</span>
              </div>
            </article>

            <article className="programme">
              <span className="programme-no">02 / PROGRAMME</span>
              <h3>Certificate in Biostatistics</h3>
              <p>
                Build a foundation in statistical concepts and practical
                applications.
              </p>
              <div className="programme-meta">
                <span>6 Months</span>
                <span>Online</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="apply-section" id="apply">
        <div className="wrap apply-wrap">
          <div className="apply-copy">
            <span className="section-kicker">BEGIN HERE</span>
            <h2>Take the first step towards your qualification.</h2>
            <p>
              Enter your details and select your preferred programme. The
              admissions team will email you the bank-transfer details for
              the non-refundable application fee. After payment, follow the
              instructions sent by the team to receive your application form.
            </p>
            <div className="fee">
              <span>Application fee</span>
              <strong>₦10,000</strong>
              <small>Non-refundable · Per application</small>
            </div>
          </div>

          {success ? (
            <div
              className="apply-card"
              role="status"
              aria-live="polite"
              style={{
                textAlign: "center",
                padding: "42px 28px"
              }}
            >
              <img
                src="/mdc-logo.jpg"
                alt="MDC Learning Academy"
                style={{
                  width: "125px",
                  height: "auto",
                  objectFit: "contain",
                  margin: "0 auto 24px",
                  display: "block"
                }}
              />

              <div
                style={{
                  width: "76px",
                  height: "76px",
                  borderRadius: "50%",
                  background: "#e6f7ec",
                  border: "2px solid #27a65b",
                  color: "#188747",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "43px",
                  fontWeight: 700,
                  margin: "0 auto 22px"
                }}
                aria-label="Successful submission"
              >
                ✓
              </div>

              <p
                style={{
                  color: "#188747",
                  fontWeight: 700,
                  fontSize: "12px",
                  letterSpacing: "1.5px",
                  marginBottom: "12px"
                }}
              >
                SUBMISSION CONFIRMED
              </p>

              <h2
                style={{
                  fontSize: "27px",
                  lineHeight: 1.3,
                  marginBottom: "14px"
                }}
              >
                Application Successfully Submitted!
              </h2>

              <p style={{ lineHeight: 1.7, marginBottom: "18px" }}>
                Thank you for choosing MDC Learning Academy. Your registration
                details have been successfully received.
              </p>

              <div
                style={{
                  background: "#f2f8f4",
                  borderRadius: "12px",
                  padding: "18px",
                  marginBottom: "24px",
                  textAlign: "left"
                }}
              >
                <strong style={{ display: "block", marginBottom: "8px" }}>
                  What happens next?
                </strong>
                <p style={{ fontSize: "14px", lineHeight: 1.7, margin: 0 }}>
                  Our admissions team will contact you by email with the
                  ₦10,000 application fee bank-transfer instructions.
                  Please check your inbox for further information.
                </p>
              </div>

              <button
                type="button"
                className="submit-btn"
                onClick={submitAnother}
                style={{ width: "100%" }}
              >
                Submit Another Enquiry <span>→</span>
              </button>

              <p
                style={{
                  fontSize: "12px",
                  color: "#777",
                  marginTop: "20px"
                }}
              >
                MDC Learning Academy · Admissions Office
              </p>
            </div>
          ) : (
            <form className="apply-card" onSubmit={submit}>
              <div className="form-heading">
                <span className="form-icon">✳</span>
                <div>
                  <h3>Begin Your Application</h3>
                  <p>
                    Complete your details to begin the admission process.
                  </p>
                </div>
              </div>

              <label>
                Full name
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Programme
                <select
                  value={programme}
                  onChange={e => setProgramme(e.target.value)}
                >
                  <option>
                    Postgraduate Diploma in Biostatistics
                  </option>
                  <option>Certificate in Biostatistics</option>
                </select>
              </label>

              <button
                className="submit-btn"
                type="submit"
                disabled={busy}
              >
                {busy ? "Sending..." : "Commence Registration"}{" "}
                <span>→</span>
              </button>

              {message && (
                <p
                  className="form-message"
                  role="alert"
                  style={{ color: "#c0392b" }}
                >
                  {message}
                </p>
              )}

              <p className="privacy">
                Your details will only be used to process your admission
                enquiry.
              </p>
            </form>
          )}
        </div>
      </section>

      <footer>
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <img src="/mdc-logo.jpg" alt="MDC logo" />
            <span>
              <b>MDC LEARNING ACADEMY</b>
              <small>Application for Admission</small>
            </span>
          </div>

          <div className="footer-contact">
            <span>ADMISSIONS ENQUIRIES</span>
            <a href="mailto:mercdataconsulting@gmail.com">
              mercdataconsulting@gmail.com
            </a>
          </div>

          <small className="copyright">
            © {new Date().getFullYear()} MDC Learning Academy. All rights
            reserved.
          </small>
        </div>
      </footer>
    </main>
  );
}
