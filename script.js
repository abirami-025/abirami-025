/* ═══════════════════════════════════════════════════
   ABIRAMI M — Portfolio JavaScript
   Theme: Neon Cyber-Fairy Aesthetic
   Features:
   - Interactive Guiding Fairy Butterfly (Scroll + Cursor)
   - Falling Sparkles, Stardust & Floating Butterflies Canvas
   - Dynamic Stardust Trail & Mouse Sparkles
   - Typing Effect & Smooth Navigation
   ═══════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {

  // ═════════════════════════════════════════════════════
  // 1. FAIRY DUST & FALLING SPARKLES CANVAS
  // ═════════════════════════════════════════════════════
  const canvas = document.getElementById("particles");
  const ctx    = canvas.getContext("2d");
  let width, height;

  function resizeCanvas() {
    width  = canvas.width  = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Palettes for Fairy Particles
  const fairyColors = [
    { r: 255, g: 42,  b: 141 }, // Neon Pink
    { r: 0,   g: 240, b: 255 }, // Electric Cyan
    { r: 168, g: 85,  b: 247 }, // Fairy Purple
    { r: 255, g: 234, b: 167 }  // Stardust Gold
  ];

  // Falling Stardust Particle Class
  class Stardust {
    constructor(isInitial = true) {
      this.reset(isInitial);
    }
    reset(isInitial = false) {
      this.x = Math.random() * width;
      this.y = isInitial ? Math.random() * height : -15;
      this.size = Math.random() * 2.5 + 0.8;
      this.speedY = Math.random() * 0.9 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.swaySpeed = Math.random() * 0.02 + 0.01;
      this.swayDistance = Math.random() * 20 + 5;
      this.swayAngle = Math.random() * Math.PI * 2;
      this.color = fairyColors[Math.floor(Math.random() * fairyColors.length)];
      this.baseAlpha = Math.random() * 0.5 + 0.35;
      this.twinkleSpeed = Math.random() * 0.04 + 0.015;
      this.isStar = Math.random() > 0.6; // 40% are 4-point twinkle stars
    }
    update() {
      this.swayAngle += this.swaySpeed;
      this.y += this.speedY;
      this.x += Math.sin(this.swayAngle) * 0.5 + this.speedX;

      // Wrap around edges
      if (this.y > height + 20) this.reset(false);
      if (this.x < -20) this.x = width + 20;
      if (this.x > width + 20) this.x = -20;
    }
    draw(time) {
      const alpha = this.baseAlpha + Math.sin(time * this.twinkleSpeed + this.swayAngle) * 0.25;
      ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${Math.max(0.1, alpha)})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0.7)`;

      if (this.isStar && this.size > 1.8) {
        // Draw delicate 4-pointed fairy sparkle star
        const s = this.size * 2.2;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y - s);
        ctx.quadraticCurveTo(this.x, this.y, this.x + s, this.y);
        ctx.quadraticCurveTo(this.x, this.y, this.x, this.y + s);
        ctx.quadraticCurveTo(this.x, this.y, this.x - s, this.y);
        ctx.quadraticCurveTo(this.x, this.y, this.x, this.y - s);
        ctx.fill();
      } else {
        // Soft glowing circle stardust
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }
  }

  // Background Fluttering Butterfly Class
  class BackgroundButterfly {
    constructor() {
      this.reset(true);
    }
    reset(initial = false) {
      this.x = initial ? Math.random() * width : (Math.random() > 0.5 ? -30 : width + 30);
      this.y = Math.random() * height * 0.8 + 50;
      this.vx = (Math.random() * 0.7 + 0.3) * (this.x < width / 2 ? 1 : -1);
      this.vy = (Math.random() - 0.5) * 0.4;
      this.scale = Math.random() * 0.4 + 0.25; // small ambient depth
      this.wingSpeed = Math.random() * 0.15 + 0.18;
      this.wingAngle = 0;
      this.color = Math.random() > 0.5 ? '255, 42, 141' : '0, 240, 255';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy + Math.sin(this.wingAngle * 0.5) * 0.5;
      this.wingAngle += this.wingSpeed;

      if (this.x < -60 || this.x > width + 60 || this.y < -30 || this.y > height + 30) {
        this.reset(false);
      }
    }
    draw() {
      const flap = Math.abs(Math.sin(this.wingAngle));
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * (this.vx > 0 ? 1 : -1), this.scale);

      ctx.fillStyle = `rgba(${this.color}, 0.45)`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = `rgba(${this.color}, 0.7)`;

      // Left & right wing flap silhouettes
      ctx.beginPath();
      ctx.ellipse(-10 * flap, -4, 12 * flap, 7, -0.2, 0, Math.PI * 2);
      ctx.ellipse(10 * flap, -4, 12 * flap, 7, 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 0, 2, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  // Initialize Particles
  const STARDUST_COUNT = 90;
  const stardustParticles = [];
  for (let i = 0; i < STARDUST_COUNT; i++) {
    stardustParticles.push(new Stardust(true));
  }

  const bgButterflies = [];
  for (let i = 0; i < 4; i++) {
    bgButterflies.push(new BackgroundButterfly());
  }

  let animationTime = 0;
  function renderScene() {
    ctx.clearRect(0, 0, width, height);
    animationTime += 0.05;

    // Render stardust rain
    stardustParticles.forEach(p => {
      p.update();
      p.draw(animationTime);
    });

    // Render ambient butterflies
    bgButterflies.forEach(b => {
      b.update();
      b.draw();
    });

    requestAnimationFrame(renderScene);
  }
  renderScene();


  // ═════════════════════════════════════════════════════
  // 2. GUIDING FAIRY BUTTERFLY (SCROLL + CURSOR DUAL COMPANION)
  // ═════════════════════════════════════════════════════
  const fairy = document.getElementById("fairy-guide");
  // Start gracefully in the right-side gutter away from center text
  let fairyX = Math.max(window.innerWidth - 60, 200);
  let fairyY = 120;
  let targetX = fairyX;
  let targetY = fairyY;
  let fairyVx = 0;
  let fairyVy = 0;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let isMouseActive = false;
  let mouseTimer = null;

  // Track mouse
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    isMouseActive = true;

    clearTimeout(mouseTimer);
    mouseTimer = setTimeout(() => {
      isMouseActive = false;
    }, 2800); // After 2.8s of no mouse movement, returns to scroll leading position

    // Mouse sparkle burst trail
    if (Math.random() > 0.6) {
      createSparkle(mouseX, mouseY);
    }
  });

  // Calculate target position based on scroll and mouse
  function updateFairyTarget() {
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = scrollMax > 0 ? (window.scrollY / scrollMax) : 0;

    // Scroll Guide Base Path:
    // Glides gently along the clean right margin/gutter, never occluding central text
    let scrollTargetX;
    if (window.innerWidth > 1200) {
      // Wide desktop: stay in the clear right gutter outside the 1100px content box
      const contentRight = (window.innerWidth + 1100) / 2;
      const gutterX = Math.min(window.innerWidth - 70, contentRight + 55);
      scrollTargetX = gutterX + Math.sin(scrollFraction * Math.PI * 4) * 20;
    } else {
      // Narrow desktop & mobile: tuck comfortably into the right edge
      scrollTargetX = Math.max(window.innerWidth - 45, 40);
    }

    const scrollTargetY = (window.innerHeight * 0.16)
      + (scrollFraction * (window.innerHeight * 0.68))
      + Math.sin(animationTime * 0.5) * 18;

    if (isMouseActive) {
      // Playful attraction towards cursor, kept gently offset outward so it never occludes text
      const isRightHalf = mouseX > window.innerWidth / 2;
      const offsetX = isRightHalf ? 65 : -65;
      const offsetY = -55 + Math.sin(animationTime * 0.8) * 12;
      targetX = mouseX + offsetX;
      targetY = mouseY + offsetY;
    } else {
      // Guide ahead as you scroll!
      targetX = scrollTargetX;
      targetY = scrollTargetY;
    }
  }

  // Smooth Physics Flying Loop
  let trailTimer = 0;
  function animateFairyGuide() {
    updateFairyTarget();

    // Lerp smoothing
    const ease = isMouseActive ? 0.075 : 0.045;
    const prevX = fairyX;
    const prevY = fairyY;

    fairyX += (targetX - fairyX) * ease;
    fairyY += (targetY - fairyY) * ease;

    fairyVx = fairyX - prevX;
    fairyVy = fairyY - prevY;

    // Calculate natural flight banking tilt
    const bankAngle = Math.max(-35, Math.min(35, fairyVx * 3.5));

    if (fairy) {
      fairy.style.left = `${fairyX}px`;
      fairy.style.top  = `${fairyY}px`;
      fairy.style.transform = `translate(-50%, -50%) rotate(${bankAngle}deg)`;
    }

    // Emit fairy stardust sparkle trail behind the butterfly
    trailTimer++;
    if (trailTimer % 4 === 0) {
      createFairyStardustTrail(fairyX, fairyY, fairyVx, fairyVy);
    }

    requestAnimationFrame(animateFairyGuide);
  }
  animateFairyGuide();

  // Create Sparkle Trail Behind Guiding Butterfly
  function createFairyStardustTrail(x, y, vx, vy) {
    const star = document.createElement("div");
    star.className = "stardust-particle";
    
    // Choose cyan, pink, or gold
    const colors = ["#ff2a8d", "#00f0ff", "#ffeaa7", "#a855f7"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 5 + 3;

    star.style.width  = `${size}px`;
    star.style.height = `${size}px`;
    star.style.backgroundColor = color;
    star.style.boxShadow = `0 0 10px ${color}, 0 0 18px ${color}`;
    star.style.left = `${x + (Math.random() - 0.5) * 14}px`;
    star.style.top  = `${y + 12 + (Math.random() - 0.5) * 8}px`;

    // Drift trajectory opposite to velocity with downward gravity
    const tx = -vx * 12 + (Math.random() - 0.5) * 22;
    const ty = Math.random() * 30 + 15;
    star.style.setProperty("--tx", `${tx}px`);
    star.style.setProperty("--ty", `${ty}px`);

    document.body.appendChild(star);
    setTimeout(() => { star.remove(); }, 950);
  }

  // Interactive Cursor Sparkle
  function createSparkle(x, y) {
    const star = document.createElement("div");
    star.className = "stardust-particle";
    const colors = ["#00f0ff", "#ff2a8d", "#ffeaa7"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 4 + 2;

    star.style.width  = `${size}px`;
    star.style.height = `${size}px`;
    star.style.backgroundColor = color;
    star.style.boxShadow = `0 0 8px ${color}`;
    star.style.left = `${x}px`;
    star.style.top  = `${y}px`;

    const tx = (Math.random() - 0.5) * 35;
    const ty = (Math.random() - 0.5) * 35 + 10;
    star.style.setProperty("--tx", `${tx}px`);
    star.style.setProperty("--ty", `${ty}px`);

    document.body.appendChild(star);
    setTimeout(() => { star.remove(); }, 800);
  }


  // ═════════════════════════════════════════════════════
  // 3. TYPING ANIMATION
  // ═════════════════════════════════════════════════════
  const typedEl = document.getElementById("typed-text");
  const phrases = [
    "SOC Analyst 🦋",
    "Threat Hunter ✦",
    "SIEM Log Specialist 🛡️",
    "Security Defense Builder ✧",
    "Blue Team Practitioner 🦋",
  ];
  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let typeSpeed   = 85;

  function typeLoop() {
    if (!typedEl) return;
    const current = phrases[phraseIndex];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typedEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 85;
    }

    if (!isDeleting && charIndex === current.length) {
      typeSpeed = 2200; // Pause at end of phrase
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400; // Pause before next word
    }
    setTimeout(typeLoop, typeSpeed);
  }
  setTimeout(typeLoop, 1200);


  // ═════════════════════════════════════════════════════
  // 4. NAVBAR SCROLL BLUR & HAMBURGER
  // ═════════════════════════════════════════════════════
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    }
  });

  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      navLinks.classList.toggle("mobile-open");
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navLinks.classList.remove("mobile-open");
      });
    });
  }


  // ═════════════════════════════════════════════════════
  // 5. SCROLL ANIMATIONS (AOS)
  // ═════════════════════════════════════════════════════
  const aosElements = document.querySelectorAll("[data-aos]");
  const aosObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  aosElements.forEach(el => aosObserver.observe(el));


  // ═════════════════════════════════════════════════════
  // 6. ACTIVE NAV LINK HIGHLIGHT
  // ═════════════════════════════════════════════════════
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let currentSection = "";
    sections.forEach(section => {
      const top = section.offsetTop - 130;
      if (window.scrollY >= top) {
        currentSection = section.getAttribute("id");
      }
    });
    navItems.forEach(item => {
      item.style.color = "";
      if (item.getAttribute("href") === `#${currentSection}`) {
        item.style.color = "#00f0ff";
        item.style.textShadow = "0 0 10px rgba(0, 240, 255, 0.6)";
      }
    });
  });


  // ═════════════════════════════════════════════════════
  // 7. SMOOTH SCROLL FOR ALL LINKS
  // ═════════════════════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });


  // ═════════════════════════════════════════════════════
  // 8. PROJECT ARCHITECTURE & FEATURE MODAL
  // ═════════════════════════════════════════════════════
  const projectData = {
    cyberguardian: {
      badge: "Major Project · Mobile Threat Intelligence",
      title: "CyberGuardian Security Suite",
      tagline: "Android Threat Engine & Toxic Permission Auditor",
      github: "https://github.com/abirami-025",
      sections: [
        {
          title: "1. Core Architecture & Android Internals",
          icon: "bi-cpu",
          features: [
            "<strong>Native Kotlin MVVM Architecture:</strong> Built using Android Architecture Components, Kotlin Coroutines for asynchronous background I/O, and StateFlow with Jetpack Compose for a reactive UI.",
            "<strong>Offline-First Telemetry:</strong> High-speed local caching and audit history using Room Database (SQLite), paired with asynchronous synchronization to a remote PostgreSQL backend."
          ]
        },
        {
          title: "2. Real-Time Threat Interception",
          icon: "bi-shield-shaded",
          features: [
            "<strong>Sub-500ms Smishing Interceptor:</strong> High-priority <code>BroadcastReceiver</code> listening for <code>SMS_RECEIVED</code>; intercepts incoming PDUs before OS notification display, extracts shortened/disguised URLs using regex, and validates hashes against threat heuristics.",
            "<strong>Vishing Call Guardian:</strong> Monitors <code>TelephonyManager</code> incoming states to detect spoofed VoIP prefixes, international robocall patterns, and blacklisted numbers."
          ]
        },
        {
          title: "3. App Guard & Toxic Permission Matrix",
          icon: "bi-grid-3x3-gap",
          features: [
            "<strong>Package Inspection:</strong> Deep auditing of declared and granted permissions across all installed APKs via Android's <code>PackageManager</code> API.",
            "<strong>Banking Trojan Signature Detection:</strong> Flags dangerous combinations such as <code>BIND_ACCESSIBILITY_SERVICE</code> + <code>RECEIVE_SMS</code> (2FA OTP interception pattern).",
            "<strong>Overlay Phishing Detection:</strong> Audits <code>SYSTEM_ALERT_WINDOW</code> + <code>QUERY_ALL_PACKAGES</code> (fake login overlay pattern).",
            "<strong>Stalkerware Detection:</strong> Identifies stealth background tracking via <code>ACCESS_FINE_LOCATION</code> + <code>RECEIVE_BOOT_COMPLETED</code>."
          ]
        },
        {
          title: "4. Hardware Access Monitoring & AI Advisor",
          icon: "bi-eye",
          features: [
            "<strong>Anti-Spyware Surveillance:</strong> Persistent Android Foreground Service monitoring camera and microphone state callbacks, warning users if background apps secretly record audio or video.",
            "<strong>Device Risk Scoring (0–100):</strong> Aggregates active threat alerts and toxic permissions into an overall device health score.",
            "<strong>AI Security Advisor:</strong> Translates technical permission warnings into plain-English advice and recommended user actions."
          ]
        }
      ]
    },
    sentinelwatch: {
      badge: "Web Security Platform · Mini-SIEM",
      title: "SentinelWatch",
      tagline: "Web Security Platform & AI-Driven Mini-SIEM",
      github: "https://github.com/abirami-025/SentinelWatch",
      sections: [
        {
          title: "1. Architecture & Dual Ingestion Modes",
          icon: "bi-diagram-3",
          features: [
            "<strong>1-Line JavaScript Snippet (sentinel.js):</strong> Client-side script pasted into &lt;head&gt; to monitor form submissions, suspicious input tokens, and URL parameters with keepalive fetch.",
            "<strong>3-Line Python Middleware (SentinelAgent):</strong> Server-side Flask/Django middleware intercepting requests via <code>before_request</code>, sanitizing proxy headers, and streaming telemetry in non-blocking background threads (<2ms overhead).",
            "<strong>Multi-Tenant Database:</strong> SQLAlchemy models on SQLite with indexed IP and timestamp queries, supporting concurrent monitoring of multiple web applications."
          ]
        },
        {
          title: "2. Multi-Vector Threat Detection Engine",
          icon: "bi-bug",
          features: [
            "<strong>SQL Injection (SQLi) Parser (T1190):</strong> Regex heuristic detection for boolean, union, and stacked query injections (<code>' OR 1=1--</code>, <code>UNION SELECT</code>, <code>xp_cmdshell</code>).",
            "<strong>Cross-Site Scripting (XSS) Parser (T1059.007):</strong> Detects reflected and stored HTML/JS script injections (<code>&lt;script&gt;</code>, <code>onerror=</code>, <code>document.cookie</code>).",
            "<strong>Brute Force Sliding-Window Tracker (T1110):</strong> In-memory sliding-window counter flagging 5+ failed logins within 60s from the same IP.",
            "<strong>Honeypot Decoy Traps (T1083):</strong> Virtual trap routes (<code>/.env</code>, <code>/wp-login.php</code>, <code>/config.php</code>) yielding a zero false-positive rate for automated recon tools (Sqlmap, Nikto).",
            "<strong>Scanner Fingerprinting (T1595):</strong> Inspects User-Agent headers against attack tool signatures.",
            "<strong>Rate Burst & Temporal Anomalies:</strong> Flags port/path scans (10+ requests in 30s) and after-hours logins (00:00–06:00 UTC)."
          ]
        },
        {
          title: "3. Automated Active Prevention & Risk Scoring",
          icon: "bi-shield-check",
          features: [
            "<strong>Dual-Tier Mitigation:</strong> Tier 1 auto-blocks Critical threats (SQLi, Brute Force, Honeypot) at the middleware layer; Tier 2 provides an interactive quarantine queue for Medium/High threats.",
            "<strong>Dynamic IP Risk Scoring (0–100):</strong> Accumulates behavioral threat scores over time (+40 Honeypot, +35 SQLi, +30 Brute Force, +25 Scanners, +10 After-Hours)."
          ]
        },
        {
          title: "4. SOC Intelligence, AI Briefings & Telemetry",
          icon: "bi-robot",
          features: [
            "<strong>MITRE ATT&CK Mapping:</strong> Automatic classification to techniques (T1110, T1190, T1059.007, T1083, T1046, T1595, T1078) with sub-techniques and mitigations.",
            "<strong>Google Gemini AI Threat Engine:</strong> Automatically produces 3-part debriefs (What happened, Adversary objective, and 3 immediate SOC containment steps).",
            "<strong>Attack Story Correlator:</strong> Chronologically chains multi-stage alerts from the same IP over 24h into cohesive intrusion timelines.",
            "<strong>Interactive SOC Playbooks:</strong> Pre-compiled response checklists mapped to NIST/SANS incident handling phases with target SLAs.",
            "<strong>Threat Intel & GeoIP World Map:</strong> AbuseIPDB confidence check + real-time Leaflet.js world attack map with pulsing severity markers.",
            "<strong>Real-Time Pipeline:</strong> Flask-SocketIO live WebSocket dashboard feed, instant Gmail SMTP email alerts, and weekly ReportLab PDF reports."
          ]
        }
      ]
    },
    imcrypt: {
      badge: "Minor Project · Forensic Cryptography",
      title: "ImCrypt GUI",
      tagline: "Forensic-Grade Cryptographic Desktop Utility",
      github: "https://github.com/abirami-025",
      sections: [
        {
          title: "1. Cryptographic Primitives & AEAD",
          icon: "bi-key",
          features: [
            "<strong>Authenticated AES-256-GCM Encryption:</strong> Implements Galois/Counter Mode with 256-bit keys, guaranteeing both confidentiality and bit-level authenticity via a 128-bit authentication tag.",
            "<strong>Tamper Detection:</strong> Unlike CBC or ECB, GCM halts immediately and rejects decryption if even a single byte or pixel has been altered in transit.",
            "<strong>PBKDF2 Key Derivation:</strong> Derives cryptographic keys from user passphrases using 100,000+ HMAC-SHA256 iterations with unique, random 32-byte salts per file."
          ]
        },
        {
          title: "2. Key Lifecycle & Memory Hardening",
          icon: "bi-memory",
          features: [
            "<strong>Zero-Plaintext Key Persistence:</strong> Derived keys exist solely in volatile RAM during cipher streaming.",
            "<strong>Explicit Buffer Scrubbing:</strong> Key buffers are immediately zeroed out using <code>buffer.fill(0)</code> after operations, preventing memory scraping and swap file extraction."
          ]
        },
        {
          title: "3. Integrity & Forensic Audit Trail",
          icon: "bi-journal-check",
          features: [
            "<strong>Dual SHA-256 Hash Verification:</strong> Pre-encryption and post-decryption SHA-256 hashes are calculated and compared to guarantee 100% bit-for-bit file integrity.",
            "<strong>Tamper-Evident Forensic Audit Logger:</strong> Append-only event logger recording timestamps (ISO-8601), operations (ENCRYPT/DECRYPT), file sizes, cryptographic hashes, and tamper failure events."
          ]
        },
        {
          title: "4. Desktop Application Hardening (AppSec)",
          icon: "bi-shield-lock",
          features: [
            "<strong>Electron Hardening:</strong> Configured with <code>contextIsolation: true</code>, <code>nodeIntegration: false</code>, and <code>sandbox: true</code> to isolate renderer processes from the OS.",
            "<strong>Strict Content Security Policy (CSP):</strong> Enforces strict CSP headers (<code>default-src 'self'; object-src 'none'</code>) to prevent XSS-to-Remote Code Execution (RCE) escalation."
          ]
        }
      ]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalTagline = document.getElementById("modal-tagline");
  const modalBody = document.getElementById("modal-body");
  const modalGithub = document.getElementById("modal-github");

  function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data || !modal) return;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalTagline.textContent = data.tagline;
    modalGithub.href = data.github;

    // Render detailed sections
    let html = "";
    data.sections.forEach(sec => {
      html += `
        <div class="modal-section">
          <div class="modal-sec-title">
            <i class="bi ${sec.icon} modal-sec-icon"></i>
            <span>${sec.title}</span>
          </div>
          <ul class="modal-feature-list">
            ${sec.features.map(f => `<li>${f}</li>`).join("")}
          </ul>
        </div>
      `;
    });
    modalBody.innerHTML = html;

    // Show modal & prevent background scroll
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Hook button click listeners
  document.querySelectorAll(".btn-project-details").forEach(btn => {
    btn.addEventListener("click", () => {
      const pid = btn.getAttribute("data-project");
      openProjectModal(pid);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalDismiss) modalDismiss.addEventListener("click", closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeProjectModal);

  // Close on Escape key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      closeProjectModal();
    }
  });

});
