
import { useEffect, useRef, useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
  const { user, login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);
  const [arataParola, setArataParola] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const audioRef = useRef(null);

  const destinatie = location.state?.from?.pathname || "/";

  useEffect(() => {
    return () => {
      const audio = audioRef.current;

      if (audio) {
        audio.oscillators.forEach((oscillator) => {
          try {
            oscillator.stop();
          } catch {
            // Oscillator may already be stopped.
          }
        });

        audio.context.close().catch(() => {});
        audioRef.current = null;
      }
    };
  }, []);

  if (user) {
    return <Navigate to={destinatie} replace />;
  }

  function toggleSound() {
    if (soundOn) {
      const audio = audioRef.current;

      if (audio) {
        const now = audio.context.currentTime;

        audio.master.gain.cancelScheduledValues(now);
        audio.master.gain.setTargetAtTime(0, now, 0.25);

        window.setTimeout(() => {
          audio.oscillators.forEach((oscillator) => {
            try {
              oscillator.stop();
            } catch {
              // Oscillator already stopped.
            }
          });

          audio.context.close().catch(() => {});

          if (audioRef.current === audio) {
            audioRef.current = null;
          }
        }, 900);
      }

      setSoundOn(false);
      return;
    }

    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) {
        setEroare("Your browser does not support audio playback.");
        return;
      }

      const context = new AudioContextClass();
      const master = context.createGain();

      master.gain.setValueAtTime(0, context.currentTime);
      master.gain.setTargetAtTime(0.035, context.currentTime, 0.8);
      master.connect(context.destination);

      const oscillators = [];

      const notes = [
        { frequency: 110, type: "sine", volume: 0.35 },
        { frequency: 164.81, type: "sine", volume: 0.22 },
        { frequency: 220, type: "triangle", volume: 0.12 },
        { frequency: 329.63, type: "sine", volume: 0.08 },
      ];

      notes.forEach((note) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = note.type;
        oscillator.frequency.value = note.frequency;
        gain.gain.value = note.volume;

        oscillator.connect(gain);
        gain.connect(master);
        oscillator.start();

        oscillators.push(oscillator);
      });

      audioRef.current = {
        context,
        master,
        oscillators,
      };

      setSoundOn(true);
      setEroare("");
    } catch {
      setEroare("Sound could not be enabled. Please try again.");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setEroare("");

    if (!email.trim() || !parola) {
      setEroare("Please enter your email and password.");
      return;
    }

    setTrimite(true);

    try {
      await login(email, parola);
      navigate(destinatie, { replace: true });
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <main className={styles.page}>
      {/* Animated background */}
      <div className={styles.background} aria-hidden="true">
        <div className={styles.grid} />

        <div className={styles.orbOne} />
        <div className={styles.orbTwo} />
        <div className={styles.orbThree} />
        <div className={styles.orbFour} />

        <div className={`${styles.orbit} ${styles.orbitOne}`}>
          <span />
        </div>

        <div className={`${styles.orbit} ${styles.orbitTwo}`}>
          <span />
        </div>

        <div className={`${styles.orbit} ${styles.orbitThree}`}>
          <span />
        </div>

        <div className={styles.particles}>
          {Array.from({ length: 22 }, (_, i) => (
            <span
              key={i}
              style={{
                "--x": `${(i * 37) % 100}%`,
                "--duration": `${8 + (i % 7) * 2}s`,
                "--delay": `${(i % 8) * -1.5}s`,
              }}
            />
          ))}
        </div>

        <div className={styles.musicNotes}>
          <span>♪</span>
          <span>♫</span>
          <span>♬</span>
          <span>♪</span>
          <span>♫</span>
          <span>♬</span>
        </div>

        <div className={styles.waveLine}>
          {Array.from({ length: 65 }, (_, i) => (
            <span
              key={i}
              style={{
                "--bar-height": `${12 + (i % 8) * 8}px`,
                "--delay": `${i * -0.07}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main horizontal card */}
      <section className={styles.wrap}>
        {/* LEFT SIDE */}
        <div className={styles.visualSide}>
          <div className={styles.visualGlow} />
          <div className={styles.visualRings} />

          <div className={styles.brand}>
            <div className={styles.brandIcon}>♫</div>

            <span>
              MUSIC<span>GUIDE</span>
            </span>
          </div>

          <div className={styles.visualContent}>
            <div className={styles.eyebrow}>
              <span />
              YOUR PERSONAL MUSIC SPACE
            </div>

            <h1>
              Find your
              <br />
              <span>own rhythm.</span>
            </h1>

            <p>
              Discover new instruments, learn new techniques
              and create your own journey through music.
            </p>

            <div className={styles.soundVisual}>
              <div className={styles.equalizer}>
                {[18, 30, 22, 42, 26, 35, 16, 29, 43, 21, 33, 17, 38, 24, 31].map(
                  (height, i) => (
                    <span
                      key={i}
                      style={{
                        "--height": `${height}px`,
                        "--delay": `${i * 0.09}s`,
                      }}
                    />
                  )
                )}
              </div>

              <span className={styles.soundLabel}>
                LET THE MUSIC BEGIN
              </span>
            </div>
          </div>

          <div className={styles.visualFooter}>
            <span>♪</span>
            LEARN · PLAY · EXPLORE
          </div>

          <div className={styles.soundToggle}>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              className={soundOn ? styles.soundActive : ""}
            >
              <span className={styles.soundIcon}>
                {soundOn ? "♫" : "♪"}
              </span>

              {soundOn ? "Sound on" : "Enable sound"}

              <span className={styles.soundStatus} />
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className={styles.formSide}>
          <div className={styles.formHeader}>
            <span className={styles.welcome}>WELCOME BACK</span>
            <h2>Sign in</h2>
            <p>We're glad to see you again!</p>
          </div>

          <form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
          >
            <label className={styles.field}>
              <span>Email address</span>

              <div className={styles.inputWrap}>
                <span className={styles.inputIcon}>✉</span>

                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  data-testid="login-email"
                />
              </div>
            </label>

            <label className={styles.field}>
              <span>Password</span>

              <div className={styles.inputWrap}>
                <span className={styles.inputIcon}>⌑</span>

                <input
                  type={arataParola ? "text" : "password"}
                  placeholder="Enter your password"
                  value={parola}
                  onChange={(e) => setParola(e.target.value)}
                  autoComplete="current-password"
                  data-testid="login-password"
                />

                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setArataParola(!arataParola)}
                  aria-label={
                    arataParola ? "Hide password" : "Show password"
                  }
                >
                  {arataParola ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            {eroare && (
              <p className={styles.error} data-testid="login-error">
                <span>!</span>
                {eroare}
              </p>
            )}

            <button
              type="submit"
              className={styles.submit}
              disabled={trimite}
              data-testid="login-submit"
            >
              {trimite ? "Signing in..." : "Sign in"}
              {!trimite && <span>→</span>}
            </button>
          </form>

          <div className={styles.register}>
            <span>Don't have an account?</span>

            <Link to="/register">
              Create one <span>↗</span>
            </Link>
          </div>

          <div className={styles.demo}>
            <span className={styles.demoIcon}>♫</span>

            <div>
              <strong>Try the demo account</strong>
              <p>ana@musicguide.local / parola123</p>
            </div>
          </div>

          <div className={styles.formDecoration}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <div className={styles.bottomText}>
        MADE FOR MUSIC LOVERS <span>✦</span> MUSICGUIDE
      </div>
    </main>
  );
}
