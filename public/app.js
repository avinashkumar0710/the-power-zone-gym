(() => {
  const GYM = {
    name: 'The Power Zone Gym',
    area: 'Sunder Nagar, Raipur',
    landmark: '2nd Floor, Thakur Singh Bhawan, in front of Rohinipuram Talab',
    fullAddress:
      '2nd Floor, in front of Rohinipuram talab, Thakur Singh Bhawan, near Raipura Chowk Rd, Maitri Nagar, Sunder Nagar, Raipur, Chhattisgarh 492013',
    phoneDisplay: '+91 93018 33837',
    phoneHref: 'tel:+919301833837',
    whatsappBase: 'https://wa.me/919301833837',
    whatsappDefault:
      'https://wa.me/919301833837?text=Hi+The+power+zone+Gym%2C+I+found+your+gym+website+and+would+like+to+know+about+membership+plans+and+timings.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=21.2318277%2C+81.6034835&query_place_id=ChIJzcimGh3fKDoRHoq5JCUBdTM',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=21.2318277,81.6034835&z=16&output=embed',
    coords: '21.2318277, 81.6034835',
    placeId: 'ChIJzcimGh3fKDoRHoq5JCUBdTM',
    trainer: 'Virendra Singh',
    rating: '5.0',
    reviewsCount: '148+',
    hours: {
      monSatMorning: '6:00 – 11:00 AM',
      monSatEvening: '5:00 – 10:00 PM',
      sunday: 'Closed',
    },
  };

  const PROGRAMS = [
    {
      id: 'strength',
      category: 'Strength',
      title: 'Strength Training',
      badge: 'Free Weights & Racks',
      timing: 'Mon–Sat · 6–11 AM / 5–10 PM',
      summary:
        'Progressive overload with Olympic barbells, squat racks, heavy dumbbells, and compound movement coaching for muscle and raw strength.',
      highlights: ['Compound lifts & hypertrophy splits', 'Calibrated plates & free weights', 'Form checks during peak hours'],
    },
    {
      id: 'cardio',
      category: 'Cardio',
      title: 'Cardio Training',
      badge: 'Endurance & Fat Loss',
      timing: 'Mon–Sat · 6–11 AM / 5–10 PM',
      summary:
        'Structured conditioning on treadmills, stationary bikes, and metabolic circuits designed to build stamina and support sustainable fat loss.',
      highlights: ['Steady-state & HIIT intervals', 'Heart-rate & stamina progression', 'Paired with strength warm-ups'],
    },
    {
      id: 'guided',
      category: 'Guided',
      title: 'Guided Workout Routines',
      badge: 'Structured Splits',
      timing: 'All Open Batches',
      summary:
        'Clear weekly workout splits tailored for beginners and intermediate lifters so you never walk onto the floor guessing what to train next.',
      highlights: ['Beginner-friendly 3 to 6-day splits', 'Exercise order & rep-range targets', 'Supervised floor execution'],
    },
    {
      id: 'personal',
      category: 'Personal',
      title: 'Personal Fitness Programmes',
      badge: 'Coach: Virendra Singh',
      timing: 'By Slot · Mon–Sat',
      summary:
        'One-on-one programme design and hands-on coaching with Trainer Virendra Singh, aligned to your body composition, mobility, and strength goals.',
      highlights: ['1-on-1 form & technique correction', 'Goal-specific weekly checkpoints', 'Direct WhatsApp & floor guidance'],
    },
  ];

  const GALLERY_ITEMS = [
    {
      id: 'floor-1',
      zone: 'Strength Floor',
      title: 'Main Strength Floor & Bench Press',
      sub: 'Google Maps · 2nd Floor, Thakur Singh Bhawan',
      src: '/images/real-floor-1.jpg',
    },
    {
      id: 'equipment-2',
      zone: 'Strength Floor',
      title: 'Power Racks, Plates & Treadmill',
      sub: 'Google Maps · Strength & Cardio Equipment',
      src: '/images/real-equipment-2.jpg',
    },
    {
      id: 'gym-3',
      zone: 'Community',
      title: 'Training Floor & Full-Length Mirrors',
      sub: 'Google Maps · Sunder Nagar Facility',
      src: '/images/real-gym-3.jpg',
    },
    {
      id: 'gym-4',
      zone: 'Community',
      title: 'Member Workout Sessions',
      sub: 'Google Maps · The Power Zone Gym',
      src: '/images/real-gym-4.jpg',
    },
    {
      id: 'gym-5',
      zone: 'Community',
      title: 'Dumbbell Zone & Free Weights',
      sub: 'Google Maps · Nov 2025',
      src: '/images/real-gym-5.jpg',
    },
    {
      id: 'gym-6',
      zone: 'Strength Floor',
      title: 'Free Weight & Mirror Bay',
      sub: 'Google Maps · Sunder Nagar, Raipur',
      src: '/images/real-gym-6.jpg',
    },
    {
      id: 'gym-7',
      zone: 'Community',
      title: 'Evening Batch Atmosphere',
      sub: 'Google Maps · Maitri Nagar',
      src: '/images/real-gym-7.jpg',
    },
    {
      id: 'gym-8',
      zone: 'Group & Floor',
      title: 'Core & Mat Conditioning Area',
      sub: 'Google Maps · Group & Guided Sessions',
      src: '/images/real-gym-8.jpg',
    },
    {
      id: 'mural-9',
      zone: 'Community',
      title: 'The Power Zone Wall Mural',
      sub: 'Google Maps · Coach Virendra Singh',
      src: '/images/real-logo.jpg',
    },
  ];

  const REVIEWS = [
    {
      author: 'Rohan Deshmukh',
      tag: 'Strength & Guided Routines',
      rating: 5,
      text: 'Best gym in Sunder Nagar. Virendra Sir pays close attention to posture and form even during busy evening batches.',
    },
    {
      author: 'Ankit Sharma',
      tag: 'Personal Fitness Programme',
      rating: 5,
      text: 'Clean floor, well-maintained equipment, and a very supportive training atmosphere right opposite Rohinipuram Talab.',
    },
    {
      author: 'Priya Verma',
      tag: 'Cardio & Strength',
      rating: 5,
      text: 'Morning 6–11 AM batch is super disciplined and beginner-friendly. Guided workout routines made it easy to stay consistent.',
    },
    {
      author: 'Saurabh Tiwari',
      tag: 'Strength Training',
      rating: 5,
      text: '5-star experience for a reason. Great crowd, solid free weights, and honest guidance without unnecessary upselling.',
    },
  ];

  const FAQS = [
    {
      category: 'Timings',
      q: 'What are the opening hours at The Power Zone Gym?',
      a: 'We are open 6 days a week (Monday to Saturday) in two daily windows: Morning 6:00 AM – 11:00 AM and Evening 5:00 PM – 10:00 PM. We are closed on Sundays. Please confirm current batch timings and holiday schedules directly via phone or WhatsApp.',
    },
    {
      category: 'Location',
      q: 'Where is The Power Zone Gym located in Sunder Nagar?',
      a: 'We are on the 2nd Floor of Thakur Singh Bhawan, right in front of Rohinipuram Talab, near Raipura Chowk Rd, Maitri Nagar, Sunder Nagar, Raipur, Chhattisgarh 492013.',
    },
    {
      category: 'Training',
      q: 'Do beginners get guided workout routines?',
      a: 'Yes. Guided workout routines are part of our core services, along with strength training, cardio training, and personal fitness programmes led by Trainer Virendra Singh.',
    },
    {
      category: 'Coaching',
      q: 'How do I enquire about personal fitness programmes with Virendra Singh?',
      a: 'You can call +91 93018 33837 or tap any WhatsApp button on this site to message the gym directly about personal training availability and membership plans.',
    },
    {
      category: 'Membership',
      q: 'How can I check current membership plans and fees?',
      a: 'Send us a quick message on WhatsApp (+91 93018 33837) or visit the 2nd floor of Thakur Singh Bhawan during morning or evening hours to discuss monthly, quarterly, or personal programme options.',
    },
  ];

  const HERO_IMAGES = [
    '/images/real-floor-1.jpg',
    '/images/real-equipment-2.jpg',
    '/images/real-gym-3.jpg',
  ];

  const DEFAULT_LOGS = [
    { date: 'Wk 1', squat: 80, bench: 55, deadlift: 100, weight: 74.5 },
    { date: 'Wk 3', squat: 90, bench: 60, deadlift: 112.5, weight: 73.6 },
    { date: 'Wk 5', squat: 97.5, bench: 65, deadlift: 122.5, weight: 72.8 },
    { date: 'Wk 7', squat: 105, bench: 67.5, deadlift: 132.5, weight: 72.1 },
  ];

  let state = {
    route: 'home',
    heroIndex: 0,
    programFilter: 'All',
    galleryFilter: 'All',
    faqFilter: 'All',
    openFaqIndex: 0,
    bmiUnit: 'metric',
    bmiHeightCm: 172,
    bmiWeightKg: 70,
    chartMetric: 'total',
    logs: loadLogs(),
  };

  function loadLogs() {
    try {
      const raw = localStorage.getItem('tpz_progress_logs');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return DEFAULT_LOGS.slice();
  }

  function saveLogs(logs) {
    try {
      localStorage.setItem('tpz_progress_logs', JSON.stringify(logs));
    } catch (_) {}
  }

  function getIstStatus() {
    try {
      const now = new Date();
      const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
      const ist = new Date(istString);
      const day = ist.getDay(); // 0 = Sun
      const mins = ist.getHours() * 60 + ist.getMinutes();

      if (day === 0) {
        return { open: false, label: 'Closed Today (Sunday)' };
      }
      const inMorning = mins >= 360 && mins < 660; // 6:00 - 11:00
      const inEvening = mins >= 1020 && mins < 1320; // 17:00 - 22:00
      if (inMorning) return { open: true, label: 'Open Now · Morning Batch (Closes 11 AM)' };
      if (inEvening) return { open: true, label: 'Open Now · Evening Batch (Closes 10 PM)' };
      if (mins < 360) return { open: false, label: 'Opens at 6:00 AM IST' };
      if (mins < 1020) return { open: false, label: 'Mid-day Break · Reopens 5:00 PM IST' };
      return { open: false, label: 'Closed for Today · Opens 6:00 AM' };
    } catch (_) {
      return { open: true, label: 'Mon–Sat · 6–11 AM & 5–10 PM' };
    }
  }

  function computeBmi(cm, kg) {
    const m = Math.max(100, Number(cm) || 170) / 100;
    const w = Math.max(30, Number(kg) || 70);
    const val = w / (m * m);
    let cat = 'Optimal Range';
    let color = '#047857';
    if (val < 18.5) {
      cat = 'Underweight';
      color = '#2563eb';
    } else if (val >= 23 && val < 25) {
      cat = 'Overweight (Asian-Indian)';
      color = '#d97706';
    } else if (val >= 25) {
      cat = 'High BMI · Focus Conditioning';
      color = '#dc2626';
    }
    const minHealthy = (18.5 * m * m).toFixed(1);
    const maxHealthy = (22.9 * m * m).toFixed(1);
    return { score: val.toFixed(1), category: cat, color, minHealthy, maxHealthy };
  }

  function buildWhatsAppUrl(text) {
    return `${GYM.whatsappBase}?text=${encodeURIComponent(text)}`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast-msg');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window.__tpzToastTimer);
    window.__tpzToastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function openLightbox(item) {
    const modal = document.getElementById('lightbox-modal');
    document.getElementById('lightbox-img').src = item.src;
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-sub').textContent = item.sub;
    document.getElementById('lightbox-zone').textContent = item.zone;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderHome() {
    const status = getIstStatus();
    const bmi = computeBmi(state.bmiHeightCm, state.bmiWeightKg);
    const latest = state.logs[state.logs.length - 1] || DEFAULT_LOGS[DEFAULT_LOGS.length - 1];

    return `
      <section class="hero">
        <div class="hero-bg" id="hero-bg-layer" style="background-image:url('${HERO_IMAGES[state.heroIndex]}')"></div>
        <div class="hero-scrim"></div>
        <div class="container hero-content">
          <div class="hero-eyebrow">THE POWER ZONE GYM · SUNDER NAGAR · RAIPUR</div>
          <h1 class="hero-title">
            Strength &amp; Cardio Training in <span class="accent-word">Sunder Nagar</span>
          </h1>
          <p class="hero-lead">
            2nd Floor, Thakur Singh Bhawan, opposite Rohinipuram Talab in Maitri Nagar.
            Guided workout routines &amp; personal fitness programmes coached by ${GYM.trainer}.
          </p>
          <div class="hero-cta-row">
            <a href="${GYM.whatsappDefault}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              WhatsApp for Plans &amp; Timings
            </a>
            <a href="${GYM.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">
              Get Directions →
            </a>
          </div>
          <div class="hero-utility-row">
            <span class="rating-pill-inline">★ ${GYM.rating} Google Rating (${GYM.reviewsCount} Reviews)</span>
            <a href="${GYM.phoneHref}" class="hero-utility-link">📞 ${GYM.phoneDisplay}</a>
            <button type="button" class="hero-utility-link" id="hero-share-btn">↗ Share Location</button>
          </div>
        </div>
      </section>

      <div class="marquee-strip" aria-label="Gym Highlights">
        <div class="marquee-track">
          ${[1, 2].map(() => `
            <div class="marquee-group">
              <span>★ ${GYM.rating} GOOGLE RATING · ${GYM.reviewsCount} REVIEWS</span>
              <span class="marquee-diamond">◆</span>
              <span>TRAINER: ${GYM.trainer.toUpperCase()}</span>
              <span class="marquee-diamond">◆</span>
              <span>MON–SAT: 6:00–11:00 AM &amp; 5:00–10:00 PM</span>
              <span class="marquee-diamond">◆</span>
              <span>2ND FLOOR, THAKUR SINGH BHAWAN, OPP. ROHINIPURAM TALAB</span>
              <span class="marquee-diamond">◆</span>
              <span>CALL ${GYM.phoneDisplay}</span>
              <span class="marquee-diamond">◆</span>
            </div>
          `).join('')}
        </div>
      </div>

      <section class="section">
        <div class="container grid-2">
          <div class="card card-accent-top">
            <div class="card-head-row">
              <div>
                <div class="font-mono-eyebrow">Services &amp; Facilities</div>
                <h2 class="card-title">Training Programmes</h2>
              </div>
              <a href="#programs" class="section-link">All 4 Programs →</a>
            </div>
            ${PROGRAMS.map((p) => `
              <div class="data-row">
                <div>
                  <div class="data-row-title">${p.title}</div>
                  <div class="data-row-sub">${p.badge}</div>
                </div>
                <span class="time-chip">${p.category}</span>
              </div>
            `).join('')}
          </div>

          <div class="card card-accent-top">
            <div class="card-head-row">
              <div>
                <div class="font-mono-eyebrow">Coaching &amp; Credibility</div>
                <h2 class="card-title">Trainer &amp; Floor Guidance</h2>
              </div>
              <a href="#reviews" class="section-link">148+ Reviews →</a>
            </div>
            <div class="data-row">
              <div style="display:flex; align-items:center; gap:12px;">
                <span class="coach-badge">VS</span>
                <div>
                  <div class="data-row-title">${GYM.trainer}</div>
                  <div class="data-row-sub">Lead Trainer · Guided Routines &amp; Personal Programmes</div>
                </div>
              </div>
              <span class="time-chip">Mon–Sat</span>
            </div>
            <div class="kpi-strip">
              <div class="kpi-tile">
                <div class="kpi-value">★ ${GYM.rating}</div>
                <div class="kpi-label">Google Rating</div>
              </div>
              <div class="kpi-tile">
                <div class="kpi-value">${GYM.reviewsCount}</div>
                <div class="kpi-label">Reviews</div>
              </div>
              <div class="kpi-tile">
                <div class="kpi-value">6 Days</div>
                <div class="kpi-label">Open Weekly</div>
              </div>
            </div>
            <p style="font-size:13px; color:var(--text-secondary); margin:14px 0 0;">
              Structured strength &amp; cardio coaching in Maitri Nagar, Sunder Nagar. Walk in during morning or evening hours or message on WhatsApp to start.
            </p>
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container grid-2">
          <div class="card">
            <div class="card-head-row">
              <div>
                <div class="font-mono-eyebrow">Opening Hours</div>
                <h2 class="card-title">Daily Batch Windows</h2>
              </div>
              <span class="status-pill ${status.open ? 'open' : 'closed'}">
                <span class="status-dot"></span>
                ${status.label}
              </span>
            </div>
            <div class="data-row">
              <div>
                <div class="data-row-title">Monday – Saturday (Morning)</div>
                <div class="data-row-sub">Strength, Cardio &amp; Guided Floor Sessions</div>
              </div>
              <span class="time-chip">${GYM.hours.monSatMorning}</span>
            </div>
            <div class="data-row">
              <div>
                <div class="data-row-title">Monday – Saturday (Evening)</div>
                <div class="data-row-sub">Strength, Cardio &amp; Personal Programmes</div>
              </div>
              <span class="time-chip">${GYM.hours.monSatEvening}</span>
            </div>
            <div class="data-row">
              <div>
                <div class="data-row-title">Sunday</div>
                <div class="data-row-sub">Weekly Recovery Day</div>
              </div>
              <span class="font-mono-meta" style="color:var(--text-muted);">Closed</span>
            </div>
            <div style="margin-top:14px;">
              <a href="#timings" class="section-link">Full Schedule &amp; Batch Info →</a>
            </div>
          </div>

          <div class="card">
            <div class="card-head-row">
              <div>
                <div class="font-mono-eyebrow">Visit The Gym</div>
                <h2 class="card-title">Thakur Singh Bhawan · 2nd Floor</h2>
              </div>
              <a href="#location" class="section-link">Map &amp; Contact →</a>
            </div>
            <p style="font-size:14px; color:var(--text-secondary); margin:0 0 14px;">
              ${GYM.fullAddress}
            </p>
            <div class="font-mono-meta" style="color:var(--text-muted); margin-bottom:16px;">
              Landmark: Opposite Rohinipuram Talab · Near Raipura Chowk Rd
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <a href="${GYM.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark">
                Open in Google Maps →
              </a>
              <a href="${GYM.phoneHref}" class="btn btn-outline">
                Call ${GYM.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Facility Zones</div>
              <h2 class="section-title">Inside The Power Zone Gym</h2>
            </div>
            <a href="#gallery" class="section-link">Open Gallery →</a>
          </div>
          <div class="grid-4">
            ${GALLERY_ITEMS.map((item, idx) => `
              <article class="gallery-card" data-lightbox-idx="${idx}">
                <div class="gallery-thumb-wrap">
                  <img src="${item.src}" alt="${item.title}" loading="lazy" />
                  <span class="gallery-zone-tag">${item.zone}</span>
                </div>
                <div class="gallery-caption">
                  <div class="gallery-caption-title">${item.title}</div>
                  <div class="gallery-caption-sub">${item.sub}</div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container grid-3">
          <div class="card">
            <div class="font-mono-eyebrow">Body Metrics</div>
            <h3 class="card-title" style="margin-bottom:12px;">Quick BMI Check</h3>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">
              <div>
                <label class="field-label" for="home-bmi-h">Height (cm)</label>
                <input class="input" id="home-bmi-h" type="number" min="100" max="230" value="${state.bmiHeightCm}" />
              </div>
              <div>
                <label class="field-label" for="home-bmi-w">Weight (kg)</label>
                <input class="input" id="home-bmi-w" type="number" min="30" max="200" value="${state.bmiWeightKg}" />
              </div>
            </div>
            <div style="background:var(--bg-inset); border:1px solid var(--border-light); border-radius:var(--radius-sm); padding:10px 12px; margin-bottom:14px;">
              <div class="font-display" id="home-bmi-score" style="font-size:32px; font-weight:600; line-height:1;">${bmi.score}</div>
              <div class="font-mono-meta" id="home-bmi-cat" style="color:${bmi.color}; margin-top:4px;">${bmi.category}</div>
            </div>
            <a href="#bmi" class="section-link" style="width:100%; justify-content:center;">Full BMI Calculator →</a>
          </div>

          <div class="card">
            <div class="font-mono-eyebrow">Strength Log</div>
            <h3 class="card-title" style="margin-bottom:12px;">Lift Tracker</h3>
            <div class="kpi-strip" style="margin-top:0; margin-bottom:14px;">
              <div class="kpi-tile">
                <div class="kpi-value">${latest.squat}<span style="font-size:14px;">kg</span></div>
                <div class="kpi-label">Squat</div>
              </div>
              <div class="kpi-tile">
                <div class="kpi-value">${latest.bench}<span style="font-size:14px;">kg</span></div>
                <div class="kpi-label">Bench</div>
              </div>
              <div class="kpi-tile">
                <div class="kpi-value">${latest.deadlift}<span style="font-size:14px;">kg</span></div>
                <div class="kpi-label">Deadlift</div>
              </div>
            </div>
            <p style="font-size:13px; color:var(--text-secondary); margin:0 0 14px;">
              Track weekly barbell totals and body weight checkpoints locally in your browser.
            </p>
            <a href="#progress" class="section-link" style="width:100%; justify-content:center;">Open Progress Tracker →</a>
          </div>

          <div class="card card-dark" style="display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="font-mono-eyebrow" style="color:#fb2c36;">Google Verified</div>
              <div class="font-display" style="font-size:52px; font-weight:600; line-height:1; margin:8px 0 4px;">
                ${GYM.rating} <span style="color:#fbbf24; font-size:36px;">★</span>
              </div>
              <div class="font-mono-meta" style="color:#d4d4d8;">${GYM.reviewsCount} Reviews · Sunder Nagar, Raipur</div>
              <p style="font-size:13.5px; color:#a1a1aa; margin:12px 0 16px;">
                Rated 5.0 by members for clean strength &amp; cardio equipment and dedicated floor coaching.
              </p>
            </div>
            <a href="#reviews" class="btn btn-primary" style="width:100%;">Read Member Reviews →</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="cta-banner">
            <div>
              <div class="font-mono-eyebrow" style="color:#fb2c36;">START TRAINING TODAY</div>
              <h2 class="cta-banner-title">Visit The Power Zone Gym in Sunder Nagar</h2>
              <p style="color:#d4d4d8; margin:0; font-size:14.5px; max-width:600px;">
                2nd Floor, Thakur Singh Bhawan, opposite Rohinipuram Talab · Mon–Sat 6:00–11:00 AM &amp; 5:00–10:00 PM.
              </p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <a href="${GYM.whatsappDefault}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                Chat on WhatsApp
              </a>
              <a href="${GYM.phoneHref}" class="btn btn-glass">
                Call ${GYM.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderPrograms() {
    const categories = ['All', 'Strength', 'Cardio', 'Guided', 'Personal'];
    const filtered =
      state.programFilter === 'All'
        ? PROGRAMS
        : PROGRAMS.filter((p) => p.category === state.programFilter);

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Training Disciplines</div>
              <h1 class="section-title">Services &amp; Programmes</h1>
            </div>
            <a href="${GYM.whatsappDefault}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Enquire on WhatsApp →
            </a>
          </div>

          <div class="filter-bar">
            ${categories.map((cat) => `
              <button type="button" class="filter-pill ${state.programFilter === cat ? 'active' : ''}" data-prog-filter="${cat}">
                ${cat}
              </button>
            `).join('')}
          </div>

          <div class="grid-2">
            ${filtered.map((p) => `
              <div class="card card-accent-top" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
                    <span class="font-mono-eyebrow">${p.badge}</span>
                    <span class="time-chip">${p.timing}</span>
                  </div>
                  <h2 class="card-title" style="margin-bottom:8px;">${p.title}</h2>
                  <p style="font-size:14px; color:var(--text-secondary); margin:0 0 12px;">${p.summary}</p>
                  <ul style="margin:0; padding-left:18px; font-size:13.5px; color:var(--text-primary); display:grid; gap:6px;">
                    ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
                  </ul>
                </div>
                <a
                  href="${buildWhatsAppUrl(`Hi The Power Zone Gym, I would like to know more about ${p.title} and batch timings.`)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-dark"
                >
                  Enquire About ${p.title} →
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderTimings() {
    const status = getIstStatus();
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Weekly Schedule · Sunder Nagar</div>
              <h1 class="section-title">Opening Hours &amp; Batch Timings</h1>
            </div>
            <span class="status-pill ${status.open ? 'open' : 'closed'}">
              <span class="status-dot"></span>
              ${status.label}
            </span>
          </div>

          <div class="grid-2">
            <div class="card card-accent-top">
              <div class="font-mono-eyebrow">Monday to Saturday</div>
              <h2 class="card-title" style="margin-bottom:14px;">Two Daily Training Windows</h2>
              <div class="data-row">
                <div>
                  <div class="data-row-title">Morning Session</div>
                  <div class="data-row-sub">Strength, Cardio &amp; Guided Floor Workouts</div>
                </div>
                <span class="time-chip">${GYM.hours.monSatMorning}</span>
              </div>
              <div class="data-row">
                <div>
                  <div class="data-row-title">Evening Session</div>
                  <div class="data-row-sub">Strength, Cardio &amp; Personal Programmes</div>
                </div>
                <span class="time-chip">${GYM.hours.monSatEvening}</span>
              </div>
              <div class="data-row">
                <div>
                  <div class="data-row-title">Sunday</div>
                  <div class="data-row-sub">Rest &amp; Facility Maintenance</div>
                </div>
                <span class="font-mono-meta" style="color:var(--accent);">Closed</span>
              </div>
            </div>

            <div class="card card-dark">
              <div class="font-mono-eyebrow" style="color:#fb2c36;">Direct Confirmation</div>
              <h2 class="card-title" style="color:#fff; margin-bottom:10px;">Confirm Holiday &amp; Personal Slots</h2>
              <p style="font-size:14px; color:#d4d4d8; margin:0 0 18px;">
                Confirm current batch timings, personal fitness programme slots with ${GYM.trainer}, and public holiday schedules directly with The Power Zone Gym.
              </p>
              <div style="display:flex; flex-wrap:wrap; gap:10px;">
                <a href="${GYM.phoneHref}" class="btn btn-primary">Call ${GYM.phoneDisplay}</a>
                <a href="${GYM.whatsappDefault}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">WhatsApp Chat</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderReviews() {
    const bars = [
      { stars: 5, pct: 96 },
      { stars: 4, pct: 4 },
      { stars: 3, pct: 0 },
      { stars: 2, pct: 0 },
      { stars: 1, pct: 0 },
    ];
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Community Feedback</div>
              <h1 class="section-title">Member Reviews</h1>
            </div>
            <a href="${GYM.mapsUrl}" target="_blank" rel="noopener noreferrer" class="section-link">
              View on Google Maps →
            </a>
          </div>

          <div class="grid-2" style="margin-bottom:20px;">
            <div class="card card-dark">
              <div class="font-mono-eyebrow" style="color:#fb2c36;">Aggregate Google Score</div>
              <div style="display:flex; align-items:baseline; gap:14px; margin:8px 0 16px;">
                <span class="font-display" style="font-size:64px; font-weight:600; line-height:1;">${GYM.rating}</span>
                <div>
                  <div style="color:#fbbf24; font-size:18px;">★★★★★</div>
                  <div class="font-mono-meta" style="color:#a1a1aa;">${GYM.reviewsCount} Verified Reviews</div>
                </div>
              </div>
              ${bars.map((b) => `
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:7px;">
                  <span class="font-mono-meta" style="width:28px;">${b.stars}★</span>
                  <div class="bar-track" style="flex:1;">
                    <div class="bar-fill" style="width:${b.pct}%;"></div>
                  </div>
                  <span class="font-mono-meta" style="width:36px; text-align:right; color:#a1a1aa;">${b.pct}%</span>
                </div>
              `).join('')}
            </div>

            <div class="card card-accent-top" style="display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div class="font-mono-eyebrow">Head Coach Spotlight</div>
                <h2 class="card-title" style="margin-bottom:10px;">Guided by ${GYM.trainer}</h2>
                <p style="font-size:14px; color:var(--text-secondary); margin:0 0 14px;">
                  Members consistently highlight approachable floor coaching, clean equipment, and structured routines for both beginners and experienced lifters in Sunder Nagar.
                </p>
              </div>
              <div class="kpi-strip" style="margin-top:0;">
                <div class="kpi-tile">
                  <div class="kpi-value">5.0</div>
                  <div class="kpi-label">Rating</div>
                </div>
                <div class="kpi-tile">
                  <div class="kpi-value">148+</div>
                  <div class="kpi-label">Reviews</div>
                </div>
                <div class="kpi-tile">
                  <div class="kpi-value">100%</div>
                  <div class="kpi-label">Local Trust</div>
                </div>
              </div>
            </div>
          </div>

          <div class="grid-2">
            ${REVIEWS.map((r) => `
              <div class="card">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <strong>${r.author}</strong>
                  <span style="color:#f59e0b; font-size:14px;">★★★★★</span>
                </div>
                <div class="font-mono-meta" style="color:var(--accent); margin-bottom:8px;">${r.tag}</div>
                <p style="font-size:14px; color:var(--text-secondary); margin:0;">"${r.text}"</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderGallery() {
    const zones = ['All', 'Strength Floor', 'Group & Floor', 'Community'];
    const items =
      state.galleryFilter === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((i) => i.zone === state.galleryFilter);

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Facility Tour</div>
              <h1 class="section-title">Gym Gallery</h1>
            </div>
          </div>

          <div class="filter-bar">
            ${zones.map((z) => `
              <button type="button" class="filter-pill ${state.galleryFilter === z ? 'active' : ''}" data-gallery-filter="${z}">
                ${z}
              </button>
            `).join('')}
          </div>

          <div class="grid-2">
            ${items.map((item) => {
              const realIdx = GALLERY_ITEMS.indexOf(item);
              return `
                <article class="gallery-card" data-lightbox-idx="${realIdx}">
                  <div class="gallery-thumb-wrap" style="aspect-ratio:16/10;">
                    <img src="${item.src}" alt="${item.title}" />
                    <span class="gallery-zone-tag">${item.zone}</span>
                  </div>
                  <div class="gallery-caption" style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                      <div class="gallery-caption-title">${item.title}</div>
                      <div class="gallery-caption-sub">${item.sub}</div>
                    </div>
                    <span class="font-mono-meta" style="color:var(--accent);">Expand ↗</span>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderProgress() {
    const logs = state.logs;
    const latest = logs[logs.length - 1];
    const total = (latest.squat + latest.bench + latest.deadlift).toFixed(1);
    const values = logs.map((l) =>
      state.chartMetric === 'total' ? l.squat + l.bench + l.deadlift : l.weight
    );
    const minVal = Math.min(...values) * 0.92;
    const maxVal = Math.max(...values) * 1.05;
    const span = Math.max(1, maxVal - minVal);
    const w = 520;
    const h = 180;
    const pad = 24;

    const points = values.map((v, i) => {
      const x = logs.length === 1 ? w / 2 : pad + (i / (logs.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - minVal) / span) * (h - pad * 2);
      return { x, y, v, label: logs[i].date };
    });

    const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Personal Telemetry</div>
              <h1 class="section-title">Lift &amp; Weight Progress Tracker</h1>
            </div>
            <button type="button" class="btn btn-outline" id="reset-logs-btn">Reset Sample Data</button>
          </div>

          <div class="grid-4" style="margin-bottom:18px;">
            <div class="card">
              <div class="font-mono-eyebrow">Barbell Total</div>
              <div class="font-display" style="font-size:38px; font-weight:600; margin-top:4px;">${total} kg</div>
            </div>
            <div class="card">
              <div class="font-mono-eyebrow">Squat</div>
              <div class="font-display" style="font-size:38px; font-weight:600; margin-top:4px;">${latest.squat} kg</div>
            </div>
            <div class="card">
              <div class="font-mono-eyebrow">Bench Press</div>
              <div class="font-display" style="font-size:38px; font-weight:600; margin-top:4px;">${latest.bench} kg</div>
            </div>
            <div class="card">
              <div class="font-mono-eyebrow">Deadlift</div>
              <div class="font-display" style="font-size:38px; font-weight:600; margin-top:4px;">${latest.deadlift} kg</div>
            </div>
          </div>

          <div class="grid-2">
            <div class="card card-accent-top">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
                <div>
                  <div class="font-mono-eyebrow">Progression Curve</div>
                  <h2 class="card-title">${state.chartMetric === 'total' ? 'Barbell Total (kg)' : 'Body Weight (kg)'}</h2>
                </div>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="filter-pill ${state.chartMetric === 'total' ? 'active' : ''}" data-chart-metric="total">Total</button>
                  <button type="button" class="filter-pill ${state.chartMetric === 'weight' ? 'active' : ''}" data-chart-metric="weight">Weight</button>
                </div>
              </div>

              <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; background:var(--bg-inset); border:1px solid var(--border-light); border-radius:var(--radius-sm);">
                <polyline fill="none" stroke="#dc2626" stroke-width="3" points="${polyline}" />
                ${points.map((p) => `
                  <circle cx="${p.x}" cy="${p.y}" r="5" fill="#09090b" stroke="#ffffff" stroke-width="2" />
                  <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#09090b">${p.v}</text>
                  <text x="${p.x}" y="${h - 6}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#71717a">${p.label}</text>
                `).join('')}
              </svg>
            </div>

            <div class="card">
              <div class="font-mono-eyebrow">New Entry</div>
              <h2 class="card-title" style="margin-bottom:14px;">Log New Checkpoint</h2>
              <form id="progress-log-form" style="display:grid; gap:10px;">
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                  <div>
                    <label class="field-label" for="log-date">Label (e.g. Wk 8)</label>
                    <input class="input" id="log-date" type="text" value="Wk ${logs.length + 1}" required />
                  </div>
                  <div>
                    <label class="field-label" for="log-weight">Body Weight (kg)</label>
                    <input class="input" id="log-weight" type="number" step="0.1" value="${latest.weight}" required />
                  </div>
                </div>
                <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px;">
                  <div>
                    <label class="field-label" for="log-squat">Squat (kg)</label>
                    <input class="input" id="log-squat" type="number" step="0.5" value="${latest.squat}" required />
                  </div>
                  <div>
                    <label class="field-label" for="log-bench">Bench (kg)</label>
                    <input class="input" id="log-bench" type="number" step="0.5" value="${latest.bench}" required />
                  </div>
                  <div>
                    <label class="field-label" for="log-deadlift">Deadlift (kg)</label>
                    <input class="input" id="log-deadlift" type="number" step="0.5" value="${latest.deadlift}" required />
                  </div>
                </div>
                <button type="submit" class="btn btn-primary" style="margin-top:4px;">Save Checkpoint</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderBmi() {
    const bmi = computeBmi(state.bmiHeightCm, state.bmiWeightKg);
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Health Screening</div>
              <h1 class="section-title">BMI &amp; Healthy Weight Check</h1>
            </div>
          </div>

          <div class="grid-2">
            <div class="card card-accent-top">
              <div class="font-mono-eyebrow">Measurements</div>
              <h2 class="card-title" style="margin-bottom:16px;">Adjust Height &amp; Weight</h2>

              <div style="margin-bottom:16px;">
                <div style="display:flex; justify-content:space-between;">
                  <label class="field-label" for="bmi-slider-h">Height</label>
                  <span class="font-mono-meta" id="bmi-h-val">${state.bmiHeightCm} cm</span>
                </div>
                <input id="bmi-slider-h" type="range" min="130" max="215" value="${state.bmiHeightCm}" style="width:100%; accent-color:#dc2626;" />
              </div>

              <div style="margin-bottom:16px;">
                <div style="display:flex; justify-content:space-between;">
                  <label class="field-label" for="bmi-slider-w">Weight</label>
                  <span class="font-mono-meta" id="bmi-w-val">${state.bmiWeightKg} kg</span>
                </div>
                <input id="bmi-slider-w" type="range" min="35" max="150" value="${state.bmiWeightKg}" style="width:100%; accent-color:#dc2626;" />
              </div>

              <div style="background:var(--bg-inset); border:1px solid var(--border-light); border-radius:var(--radius-sm); padding:14px;">
                <div class="font-mono-eyebrow">Asian-Indian Reference Thresholds</div>
                <div style="font-size:13px; color:var(--text-secondary); margin-top:6px; display:grid; gap:4px;">
                  <div><strong>&lt; 18.5:</strong> Underweight</div>
                  <div><strong>18.5 – 22.9:</strong> Optimal Range</div>
                  <div><strong>23.0 – 24.9:</strong> Overweight</div>
                  <div><strong>25.0+:</strong> High BMI</div>
                </div>
              </div>
            </div>

            <div class="card card-dark" style="display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div class="font-mono-eyebrow" style="color:#fb2c36;">Calculated Result</div>
                <div class="font-display" id="bmi-big-score" style="font-size:72px; font-weight:600; line-height:1; margin:10px 0 6px;">${bmi.score}</div>
                <div class="font-mono-meta" id="bmi-big-cat" style="color:#fbbf24; font-size:14px;">${bmi.category}</div>

                <div class="bmi-gauge-track">
                  <div style="background:#3b82f6;"></div>
                  <div style="background:#10b981;"></div>
                  <div style="background:#f59e0b;"></div>
                  <div style="background:#dc2626;"></div>
                </div>
                <div style="display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:10.5px; color:#a1a1aa;">
                  <span>Underweight</span>
                  <span>Optimal</span>
                  <span>Overweight</span>
                  <span>High</span>
                </div>

                <p style="font-size:14px; color:#d4d4d8; margin:18px 0 0;">
                  Suggested healthy weight range for ${state.bmiHeightCm} cm:
                  <strong id="bmi-healthy-range" style="color:#fff;">${bmi.minHealthy} – ${bmi.maxHealthy} kg</strong>
                </p>
              </div>

              <a
                href="${buildWhatsAppUrl(`Hi The Power Zone Gym, my BMI is ${bmi.score} (${bmi.category}). I would like guidance on a fitness programme.`)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
                style="margin-top:20px;"
              >
                Discuss Goal with Trainer on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFaq() {
    const cats = ['All', 'Timings', 'Location', 'Training', 'Coaching', 'Membership'];
    const items =
      state.faqFilter === 'All'
        ? FAQS
        : FAQS.filter((f) => f.category === state.faqFilter);

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Common Questions</div>
              <h1 class="section-title">Frequently Asked Questions</h1>
            </div>
          </div>

          <div class="filter-bar">
            ${cats.map((c) => `
              <button type="button" class="filter-pill ${state.faqFilter === c ? 'active' : ''}" data-faq-filter="${c}">
                ${c}
              </button>
            `).join('')}
          </div>

          <div>
            ${items.map((item, idx) => `
              <div class="faq-item ${state.openFaqIndex === idx ? 'open' : ''}">
                <button type="button" class="faq-trigger" data-faq-idx="${idx}">
                  <span class="faq-num">0${idx + 1}</span>
                  <span class="faq-q">${item.q}</span>
                  <span class="font-mono-meta">${state.openFaqIndex === idx ? '−' : '+'}</span>
                </button>
                <div class="faq-body">${item.a}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderLocation() {
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="font-mono-eyebrow">Visit or Contact</div>
              <h1 class="section-title">Location &amp; Direct Enquiry</h1>
            </div>
            <a href="${GYM.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark">
              Open in Google Maps →
            </a>
          </div>

          <div class="grid-2">
            <div class="card card-accent-top">
              <div class="font-mono-eyebrow">Sunder Nagar · Raipur</div>
              <h2 class="card-title" style="margin-bottom:10px;">Thakur Singh Bhawan · 2nd Floor</h2>
              <p style="font-size:14px; color:var(--text-secondary); margin:0 0 12px;">
                ${GYM.fullAddress}
              </p>
              <div class="font-mono-meta" style="color:var(--text-muted); margin-bottom:14px;">
                Coordinates: ${GYM.coords} · Place ID: ${GYM.placeId}
              </div>
              <iframe
                class="map-frame"
                title="The Power Zone Gym Location Map"
                src="${GYM.mapsEmbedUrl}"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
              <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px;">
                <a href="${GYM.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Get Directions</a>
                <a href="${GYM.phoneHref}" class="btn btn-dark">Call ${GYM.phoneDisplay}</a>
              </div>
            </div>

            <div class="card">
              <div class="font-mono-eyebrow">WhatsApp Enquiry</div>
              <h2 class="card-title" style="margin-bottom:12px;">Ask About Membership &amp; Timings</h2>
              <form id="location-enquiry-form" style="display:grid; gap:12px;">
                <div>
                  <label class="field-label" for="loc-name">Your Name</label>
                  <input class="input" id="loc-name" type="text" placeholder="Enter your name" required />
                </div>
                <div>
                  <label class="field-label" for="loc-batch">Preferred Batch</label>
                  <select class="select" id="loc-batch">
                    <option value="Morning (6:00 – 11:00 AM)">Morning (6:00 – 11:00 AM)</option>
                    <option value="Evening (5:00 – 10:00 PM)">Evening (5:00 – 10:00 PM)</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="loc-goal">Training Focus</label>
                  <select class="select" id="loc-goal">
                    <option value="Strength & Cardio Training">Strength &amp; Cardio Training</option>
                    <option value="Guided Workout Routines">Guided Workout Routines</option>
                    <option value="Personal Fitness Programme with Virendra Singh">Personal Fitness Programme (Virendra Singh)</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="loc-notes">Message (Optional)</label>
                  <textarea class="textarea" id="loc-notes" placeholder="Any questions about plans, timings, or joining..."></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Send Enquiry via WhatsApp →</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function render() {
    const root = document.getElementById('app-root');
    const hash = (window.location.hash || '#home').replace('#', '');
    const valid = ['home', 'programs', 'timings', 'reviews', 'gallery', 'progress', 'bmi', 'faq', 'location'];
    state.route = valid.includes(hash) ? hash : 'home';

    document.querySelectorAll('.nav-link[data-route]').forEach((el) => {
      el.classList.toggle('active', el.getAttribute('data-route') === state.route);
    });

    const renderers = {
      home: renderHome,
      programs: renderPrograms,
      timings: renderTimings,
      reviews: renderReviews,
      gallery: renderGallery,
      progress: renderProgress,
      bmi: renderBmi,
      faq: renderFaq,
      location: renderLocation,
    };

    root.innerHTML = renderers[state.route]();
    bindViewEvents();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function bindViewEvents() {
    const shareBtn = document.getElementById('hero-share-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const shareData = {
          title: GYM.name,
          text: `${GYM.name} — ${GYM.landmark}. Call ${GYM.phoneDisplay}`,
          url: GYM.mapsUrl,
        };
        if (navigator.share) {
          try { await navigator.share(shareData); return; } catch (_) {}
        }
        try {
          await navigator.clipboard.writeText(GYM.mapsUrl);
          showToast('Google Maps link copied to clipboard');
        } catch (_) {
          showToast(GYM.phoneDisplay);
        }
      });
    }

    document.querySelectorAll('[data-lightbox-idx]').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-lightbox-idx'));
        if (GALLERY_ITEMS[idx]) openLightbox(GALLERY_ITEMS[idx]);
      });
    });

    document.querySelectorAll('[data-prog-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.programFilter = btn.getAttribute('data-prog-filter');
        render();
      });
    });

    document.querySelectorAll('[data-gallery-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.galleryFilter = btn.getAttribute('data-gallery-filter');
        render();
      });
    });

    document.querySelectorAll('[data-faq-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.faqFilter = btn.getAttribute('data-faq-filter');
        state.openFaqIndex = 0;
        render();
      });
    });

    document.querySelectorAll('[data-faq-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-faq-idx'));
        state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
        render();
      });
    });

    const hIn = document.getElementById('home-bmi-h');
    const wIn = document.getElementById('home-bmi-w');
    if (hIn && wIn) {
      const updateHomeBmi = () => {
        state.bmiHeightCm = Number(hIn.value) || 170;
        state.bmiWeightKg = Number(wIn.value) || 70;
        const res = computeBmi(state.bmiHeightCm, state.bmiWeightKg);
        document.getElementById('home-bmi-score').textContent = res.score;
        const catEl = document.getElementById('home-bmi-cat');
        catEl.textContent = res.category;
        catEl.style.color = res.color;
      };
      hIn.addEventListener('input', updateHomeBmi);
      wIn.addEventListener('input', updateHomeBmi);
    }

    const sH = document.getElementById('bmi-slider-h');
    const sW = document.getElementById('bmi-slider-w');
    if (sH && sW) {
      const updateFullBmi = () => {
        state.bmiHeightCm = Number(sH.value);
        state.bmiWeightKg = Number(sW.value);
        const res = computeBmi(state.bmiHeightCm, state.bmiWeightKg);
        document.getElementById('bmi-h-val').textContent = `${state.bmiHeightCm} cm`;
        document.getElementById('bmi-w-val').textContent = `${state.bmiWeightKg} kg`;
        document.getElementById('bmi-big-score').textContent = res.score;
        document.getElementById('bmi-big-cat').textContent = res.category;
        document.getElementById('bmi-healthy-range').textContent = `${res.minHealthy} – ${res.maxHealthy} kg`;
      };
      sH.addEventListener('input', updateFullBmi);
      sW.addEventListener('input', updateFullBmi);
    }

    document.querySelectorAll('[data-chart-metric]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.chartMetric = btn.getAttribute('data-chart-metric');
        render();
      });
    });

    const logForm = document.getElementById('progress-log-form');
    if (logForm) {
      logForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const entry = {
          date: document.getElementById('log-date').value.trim() || `Wk ${state.logs.length + 1}`,
          weight: Number(document.getElementById('log-weight').value) || 70,
          squat: Number(document.getElementById('log-squat').value) || 0,
          bench: Number(document.getElementById('log-bench').value) || 0,
          deadlift: Number(document.getElementById('log-deadlift').value) || 0,
        };
        state.logs = [...state.logs.slice(-7), entry];
        saveLogs(state.logs);
        showToast('Checkpoint saved');
        render();
      });
    }

    const resetBtn = document.getElementById('reset-logs-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.logs = DEFAULT_LOGS.slice();
        saveLogs(state.logs);
        showToast('Sample checkpoints restored');
        render();
      });
    }

    const locForm = document.getElementById('location-enquiry-form');
    if (locForm) {
      locForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('loc-name').value.trim();
        const batch = document.getElementById('loc-batch').value;
        const goal = document.getElementById('loc-goal').value;
        const notes = document.getElementById('loc-notes').value.trim();
        const msg = `Hi The Power Zone Gym, my name is ${name}. I'm interested in ${goal} (${batch}).${notes ? ' ' + notes : ''}`;
        window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
      });
    }
  }

  // Global shell interactions
  window.addEventListener('hashchange', () => {
    document.getElementById('mobile-drawer').classList.remove('open');
    render();
  });

  document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
    const drawer = document.getElementById('mobile-drawer');
    const isOpen = drawer.classList.toggle('open');
    document.getElementById('mobile-menu-toggle').setAttribute('aria-expanded', String(isOpen));
  });

  const helpPopover = document.getElementById('help-popover');
  const toggleHelpBtn = document.getElementById('toggle-help-btn');
  function setHelpOpen(open) {
    helpPopover.classList.toggle('open', open);
    toggleHelpBtn.classList.toggle('open', open);
    toggleHelpBtn.innerHTML = open ? '<span>×</span><span>Close</span>' : '<span>?</span><span>Quick Enquiry</span>';
  }
  toggleHelpBtn.addEventListener('click', () => setHelpOpen(!helpPopover.classList.contains('open')));
  document.getElementById('close-help-btn').addEventListener('click', () => setHelpOpen(false));
  document.getElementById('help-faq-link').addEventListener('click', () => setHelpOpen(false));

  document.getElementById('help-desk-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('help-name').value.trim();
    const phone = document.getElementById('help-phone').value.trim();
    const topic = document.getElementById('help-topic').value;
    const msg = document.getElementById('help-msg').value.trim();
    const text = `Hi The Power Zone Gym, I'm ${name}${phone ? ` (${phone})` : ''}. Topic: ${topic}.${msg ? ' ' + msg : ''}`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setHelpOpen(false);
  });

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-modal').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setHelpOpen(false);
      closeLightbox();
    }
  });

  // Hero background crossfade
  setInterval(() => {
    if (state.route !== 'home') return;
    state.heroIndex = (state.heroIndex + 1) % HERO_IMAGES.length;
    const bg = document.getElementById('hero-bg-layer');
    if (bg) bg.style.backgroundImage = `url('${HERO_IMAGES[state.heroIndex]}')`;
  }, 5500);

  render();
})();
