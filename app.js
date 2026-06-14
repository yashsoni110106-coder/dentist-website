/* ===========================
   DENTIS CLINIC — APP.JS
   =========================== */

'use strict';

// ============================================================
// 1. NAVBAR — scroll behavior & mobile toggle
// ============================================================
(function initNavbar() {
  const navbar  = document.getElementById('navbar');
  const hamburger = document.getElementById('navHamburger');
  const navLinks  = document.getElementById('navLinks');
  let menuOpen = false;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  });

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    navLinks.classList.toggle('open', menuOpen);
    hamburger.setAttribute('aria-expanded', menuOpen);
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      navLinks.classList.remove('open');
    });
  });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY  = window.scrollY + 100;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }
})();

// ============================================================
// 2. SCROLL REVEAL
// ============================================================
(function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.service-card, .doctor-card, .stat-card, .testimonial-card, .contact-card, .hours-card, .before-after-section'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => observer.observe(el));
})();

// ============================================================
// 3. STATS COUNTER ANIMATION
// ============================================================
(function initStatsCounter() {
  const statCards = document.querySelectorAll('.stat-card');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      statCards.forEach((card, index) => {
        const target = parseInt(card.dataset.count, 10);
        const suffix = card.dataset.suffix || '';
        const el     = card.querySelector('.stat-number');
        if (!el) return;
        animateCounter(el, 0, target, suffix, 1800 + index * 200);
      });
    }
  }, { threshold: 0.4 });

  const statsSection = document.getElementById('stats');
  if (statsSection) observer.observe(statsSection);

  function animateCounter(el, start, end, suffix, duration) {
    const startTime = performance.now();
    const range = end - start;

    function step(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutQuart(progress);
      const value    = Math.floor(start + range * eased);

      if (suffix === ' Yrs') {
        el.textContent = value + ' Yrs';
      } else if (suffix === '%') {
        el.textContent = value + '%';
      } else if (end >= 1000) {
        el.textContent = value.toLocaleString() + suffix;
      } else {
        el.textContent = value + suffix;
      }

      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }
})();

// ============================================================
// 4. CLINIC HOURS — highlight today
// ============================================================
(function initClinicHours() {
  const today = new Date().getDay(); // 0=Sun, 1=Mon,..., 6=Sat
  const rows  = document.querySelectorAll('#hoursTable tr');
  rows.forEach(row => {
    const day = parseInt(row.dataset.day, 10);
    if (day === today) {
      row.classList.add('today-row');
    }
  });
})();

// ============================================================
// 5. TESTIMONIALS CAROUSEL
// ============================================================
(function initTestimonials() {
  const reviews = [
    {
      name: 'Emily Hartman',
      initial: 'E',
      service: 'Teeth Whitening',
      rating: 5,
      text: '"Absolutely blown away by the results! My teeth went from dull yellow to brilliant white in just one session. Dr. Mitchell was professional and made me feel so comfortable. Best dental experience I\'ve ever had."',
      date: '3 days ago',
      color: '#4DBDB1'
    },
    {
      name: 'Marcus Thompson',
      initial: 'M',
      service: 'Dental Implants',
      rating: 5,
      text: '"After years of hiding my smile, Dr. Rahman gave me a completely new set of implants that look completely natural. The whole team was incredibly supportive throughout the process. Life-changing!"',
      date: '1 week ago',
      color: '#1B3C6B'
    },
    {
      name: 'Sophia Patel',
      initial: 'S',
      service: 'Invisalign',
      rating: 5,
      text: '"I was skeptical about aligners but Dentis Clinic walked me through every step. 14 months later and my smile is perfect. Nobody even knew I was wearing them! Highly recommend Dr. Rahman."',
      date: '2 weeks ago',
      color: '#8e44ad'
    },
    {
      name: 'David Okafor',
      initial: 'D',
      service: 'Root Canal',
      rating: 5,
      text: '"Root canals used to terrify me. Dr. Chen made the whole procedure completely painless. I didn\'t feel a thing! The clinic is pristine, the staff is kind, and the results speak for themselves."',
      date: '3 weeks ago',
      color: '#e74c3c'
    },
    {
      name: 'Jasmine Liu',
      initial: 'J',
      service: 'Kids Dentistry',
      rating: 5,
      text: '"My 6-year-old actually looks forward to going to the dentist now, thanks to Dr. Priya! The kids area is so fun and welcoming. She\'s patient, gentle, and fantastic with children. 5 stars!"',
      date: '1 month ago',
      color: '#f39c12'
    },
    {
      name: 'Ryan O\'Brien',
      initial: 'R',
      service: 'Cosmetic Dentistry',
      rating: 5,
      text: '"Got 8 porcelain veneers done by Dr. Mitchell and I\'m obsessed. The attention to detail is unmatched — she matched the shade perfectly to my natural teeth. Worth every penny and then some!"',
      date: '1 month ago',
      color: '#2ecc71'
    },
    {
      name: 'Aisha Bakr',
      initial: 'A',
      service: 'General Checkup',
      rating: 5,
      text: '"From the moment I walked in, I felt like a VIP. The reception team is warm, the clinic is immaculate, and my hygienist was incredibly thorough. This is how dental care should feel. I won\'t go anywhere else."',
      date: '2 months ago',
      color: '#3498db'
    },
  ];

  const track   = document.getElementById('testimonialsTrack');
  const dotsEl  = document.getElementById('tcDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');

  if (!track) return;

  let currentIndex = 0;
  let autoPlayTimer;
  const visibleCount = getVisibleCount();

  // Build cards
  reviews.forEach(r => {
    const card = document.createElement('div');
    card.className = 'testimonial-card reveal';
    card.innerHTML = `
      <div class="testi-header">
        <div class="testi-avatar" style="background:${r.color}">${r.initial}</div>
        <div>
          <div class="testi-name">${r.name}</div>
          <div class="testi-service">${r.service}</div>
        </div>
      </div>
      <div class="testi-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      <div class="testi-text">${r.text}</div>
      <div class="testi-date"><span class="verified-icon">✓</span> Verified Patient · ${r.date}</div>
    `;
    track.appendChild(card);
  });

  // Build dots
  const totalSlides = Math.ceil(reviews.length / getVisibleCount());
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.className = `tc-dot${i === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Testimonial page ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
  }

  function getVisibleCount() {
    return window.innerWidth < 600 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  }

  function goToSlide(index) {
    const count = getVisibleCount();
    const max   = Math.max(0, reviews.length - count);
    currentIndex = Math.max(0, Math.min(index, Math.ceil(max / count)));

    const cardWidth  = track.querySelector('.testimonial-card')?.offsetWidth || 350;
    const gap        = 24;
    const offset     = currentIndex * (cardWidth + gap) * count;
    track.style.transform = `translateX(-${offset}px)`;

    dotsEl.querySelectorAll('.tc-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  function next() {
    const count = getVisibleCount();
    const maxIndex = Math.ceil(Math.max(0, reviews.length - count) / count);
    goToSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }

  function prev() {
    const count     = getVisibleCount();
    const maxIndex  = Math.ceil(Math.max(0, reviews.length - count) / count);
    goToSlide(currentIndex <= 0 ? maxIndex : currentIndex - 1);
  }

  nextBtn.addEventListener('click', () => { clearTimeout(autoPlayTimer); next(); startAutoPlay(); });
  prevBtn.addEventListener('click', () => { clearTimeout(autoPlayTimer); prev(); startAutoPlay(); });

  function startAutoPlay() {
    clearTimeout(autoPlayTimer);
    autoPlayTimer = setTimeout(() => { next(); startAutoPlay(); }, 5000);
  }

  startAutoPlay();
})();

// ============================================================
// 6. BEFORE / AFTER TABS
// ============================================================
(function initBeforeAfterTabs() {
  const tabs     = document.querySelectorAll('.ba-tab');
  const sliders  = document.querySelectorAll('.slider-container');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.dataset.target;
      sliders.forEach(s => {
        s.classList.toggle('hidden', s.id !== target);
      });
    });
  });
})();

// ============================================================
// 7. MULTI-STEP BOOKING FORM
// ============================================================
const bookingData = {
  service: '',
  doctor: '',
  date: '',
  time: '',
  patient: {}
};

let currentStep = 1;

function nextStep(from) {
  // Validate current step before proceeding
  if (!validateStep(from)) return;

  // Collect data
  collectStepData(from);

  const next = from + 1;
  showStep(next);
}

function prevStep(from) {
  showStep(from - 1);
}

function showStep(stepNum) {
  document.querySelectorAll('.booking-step-content').forEach(el => {
    el.classList.remove('active');
  });

  const stepEl = document.getElementById(`step${stepNum}`);
  if (stepEl) {
    stepEl.classList.add('active');
    stepEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  currentStep = stepNum;
  updateStepIndicators(stepNum);
}

function updateStepIndicators(current) {
  const indicators = document.querySelectorAll('.step-indicator');
  const lines = document.querySelectorAll('.step-line');

  indicators.forEach((ind, i) => {
    const step = i + 1;
    ind.classList.remove('active', 'completed');
    if (step < current) ind.classList.add('completed');
    if (step === current) ind.classList.add('active');
  });

  lines.forEach((line, i) => {
    line.classList.toggle('completed', i + 1 < current);
  });
}

function validateStep(step) {
  if (step === 1) {
    const selected = document.querySelector('input[name="bookService"]:checked');
    if (!selected) {
      showToast('⚠️ Please select a service to continue');
      return false;
    }
  }
  if (step === 2) {
    const selected = document.querySelector('input[name="bookDoctor"]:checked');
    if (!selected) {
      showToast('⚠️ Please choose a doctor to continue');
      return false;
    }
  }
  if (step === 3) {
    if (!bookingData.date) {
      showToast('⚠️ Please select a date');
      return false;
    }
    if (!bookingData.time) {
      showToast('⚠️ Please select a time slot');
      return false;
    }
  }
  return true;
}

function collectStepData(step) {
  if (step === 1) {
    const sel = document.querySelector('input[name="bookService"]:checked');
    if (sel) bookingData.service = sel.value;
  }
  if (step === 2) {
    const sel = document.querySelector('input[name="bookDoctor"]:checked');
    if (sel) bookingData.doctor = sel.value;
  }
}

function submitBooking() {
  const firstName = document.getElementById('patFirstName').value.trim();
  const lastName  = document.getElementById('patLastName').value.trim();
  const email     = document.getElementById('patEmail').value.trim();
  const phone     = document.getElementById('patPhone2').value.trim();
  const consent   = document.getElementById('consentCheck').checked;

  if (!firstName || !lastName) { showToast('⚠️ Please enter your full name'); return; }
  if (!email || !email.includes('@')) { showToast('⚠️ Please enter a valid email address'); return; }
  if (!phone) { showToast('⚠️ Please enter your phone number'); return; }
  if (!consent) { showToast('⚠️ Please accept the terms to proceed'); return; }

  bookingData.patient = { firstName, lastName, email, phone };

  // Show confirmation
  buildConfirmationScreen();
  showStep('Confirm');
  updateStepIndicators(5); // all done
}

function buildConfirmationScreen() {
  const summary = document.getElementById('bookingSummary');
  const refNum  = 'DC-' + Math.random().toString(36).substr(2, 7).toUpperCase();

  summary.innerHTML = `
    <h4>📋 Booking Summary</h4>
    <div class="summary-row">
      <span class="s-label">Reference #</span>
      <span class="s-value">${refNum}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Service</span>
      <span class="s-value">${bookingData.service}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Doctor</span>
      <span class="s-value">${bookingData.doctor}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Date</span>
      <span class="s-value">${bookingData.date}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Time</span>
      <span class="s-value">${bookingData.time}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Patient</span>
      <span class="s-value">${bookingData.patient.firstName} ${bookingData.patient.lastName}</span>
    </div>
    <div class="summary-row">
      <span class="s-label">Email</span>
      <span class="s-value">${bookingData.patient.email}</span>
    </div>
  `;
}

function addToCalendar() {
  showToast('📅 Calendar event created successfully!');
}

function resetBooking() {
  bookingData.service = '';
  bookingData.doctor  = '';
  bookingData.date    = '';
  bookingData.time    = '';
  bookingData.patient = {};
  document.querySelectorAll('input[name="bookService"]').forEach(i => i.checked = false);
  document.querySelectorAll('input[name="bookDoctor"]').forEach(i => i.checked = false);
  document.getElementById('patFirstName').value = '';
  document.getElementById('patLastName').value  = '';
  document.getElementById('patEmail').value      = '';
  document.getElementById('patPhone2').value     = '';
  document.getElementById('patNotes').value      = '';
  document.getElementById('consentCheck').checked = false;
  showStep(1);
}

// ============================================================
// 8. CALENDAR
// ============================================================
(function initCalendar() {
  const grid       = document.getElementById('calendarGrid');
  const titleEl    = document.getElementById('calTitle');
  const prevBtn    = document.getElementById('prevMonth');
  const nextBtn    = document.getElementById('nextMonth');

  const now = new Date();
  let viewYear  = now.getFullYear();
  let viewMonth = now.getMonth();

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  // Pre-booked dates (for demo)
  const bookedDates = generateBookedDates(viewYear, viewMonth);

  function generateBookedDates(year, month) {
    const booked = new Set();
    const seed   = [3, 8, 14, 19, 22, 27];
    seed.forEach(d => booked.add(`${year}-${month+1}-${d}`));
    return booked;
  }

  function renderCalendar(year, month) {
    grid.innerHTML = '';
    titleEl.textContent = `${monthNames[month]} ${year}`;

    const firstDay   = new Date(year, month, 1).getDay();
    const daysInMonth= new Date(year, month + 1, 0).getDate();
    const booked     = generateBookedDates(year, month);

    // Empty cells
    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement('div');
      empty.className = 'cal-day empty';
      grid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dayEl   = document.createElement('div');
      const dateKey = `${year}-${month+1}-${d}`;
      const date    = new Date(year, month, d);
      const isToday = date.toDateString() === now.toDateString();
      const isPast  = date < new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const isSun   = date.getDay() === 0;

      dayEl.className = 'cal-day';
      if (isToday) dayEl.classList.add('today');
      if (isPast || isSun) {
        dayEl.classList.add('disabled');
      }

      dayEl.textContent = d;

      if (!isPast && !isSun) {
        dayEl.addEventListener('click', () => {
          document.querySelectorAll('.cal-day.selected').forEach(el => el.classList.remove('selected'));
          dayEl.classList.add('selected');

          const dateObj   = new Date(year, month, d);
          const formatted = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
          bookingData.date = formatted;
          bookingData.time = '';

          document.getElementById('selectedDateDisplay').textContent = `— ${dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
          renderTimeSlots(booked.has(dateKey));
        });
      }

      grid.appendChild(dayEl);
    }
  }

  function renderTimeSlots(hasBookings) {
    const timeGrid   = document.getElementById('timeGrid');
    timeGrid.innerHTML = '';

    const times = [
      '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
      '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
      '2:00 PM',  '2:30 PM',  '3:00 PM',  '3:30 PM',
      '4:00 PM',  '4:30 PM',  '5:00 PM',  '5:30 PM',
      '6:00 PM',  '6:30 PM'
    ];

    // Randomly book some slots for demo
    const bookedSlots = new Set(
      hasBookings
        ? [1, 4, 7, 10, 13]
        : [2, 5, 9]
    );

    times.forEach((time, i) => {
      const slot = document.createElement('div');
      slot.className = 'time-slot';

      if (bookedSlots.has(i)) {
        slot.classList.add('booked');
        slot.textContent = time;
      } else {
        slot.classList.add('available');
        slot.textContent = time;
        slot.addEventListener('click', () => {
          if (slot.classList.contains('booked')) return;
          document.querySelectorAll('.time-slot.selected-time').forEach(s => {
            s.classList.remove('selected-time');
            s.classList.add('available');
          });
          slot.classList.remove('available');
          slot.classList.add('selected-time');
          bookingData.time = time;
        });
      }

      timeGrid.appendChild(slot);
    });
  }

  prevBtn.addEventListener('click', () => {
    viewMonth--;
    if (viewMonth < 0) { viewMonth = 11; viewYear--; }
    renderCalendar(viewYear, viewMonth);
  });

  nextBtn.addEventListener('click', () => {
    viewMonth++;
    if (viewMonth > 11) { viewMonth = 0; viewYear++; }
    renderCalendar(viewYear, viewMonth);
  });

  renderCalendar(viewYear, viewMonth);
})();

// ============================================================
// 9. DOCTOR MODAL
// ============================================================
const doctorData = {
  doctor1: {
    name: 'Dr. Sarah Mitchell',
    spec: 'Cosmetic & General Dentistry',
    img: 'C:\\Users\\Yash Soni\\.gemini\\antigravity\\brain\\6a0fbf29-7c16-42fe-a082-7402807d6e9d\\doctor_1_1781476121652.png',
    rating: '4.9 / 5.0',
    patients: '2,840 Patients',
    experience: '12 Years',
    education: 'Columbia University College of Dental Medicine',
    available: 'Available Today',
    bio: 'Dr. Sarah Mitchell is a double-board-certified cosmetic and general dentist with over 12 years of experience transforming smiles. She completed her residency at New York-Presbyterian Hospital and has advanced training in porcelain veneers, teeth whitening, and smile design. Dr. Mitchell believes that a beautiful smile is a gateway to confidence and well-being. She is known for her gentle approach, meticulous attention to detail, and ability to put even the most anxious patients at ease.',
    expertise: ['Porcelain Veneers', 'Teeth Whitening', 'Dental Bonding', 'Smile Makeovers', 'Gum Contouring', 'Preventive Care']
  },
  doctor2: {
    name: 'Dr. James Rahman',
    spec: 'Orthodontics & Implants',
    img: 'C:\\Users\\Yash Soni\\.gemini\\antigravity\\brain\\6a0fbf29-7c16-42fe-a082-7402807d6e9d\\doctor_2_1781476134876.png',
    rating: '4.8 / 5.0',
    patients: '3,120 Patients',
    experience: '15 Years',
    education: 'University of Pennsylvania School of Dental Medicine',
    available: 'Available Today',
    bio: 'Dr. James Rahman is a leading orthodontist and implant specialist with 15 years of dedicated practice. He is a certified Invisalign Elite provider and has placed over 1,500 dental implants. His passion for straightening smiles and replacing missing teeth has helped thousands of patients regain their confidence. Dr. Rahman stays at the forefront of dental technology, regularly attending international conferences and incorporating the latest techniques into his practice.',
    expertise: ['Dental Implants', 'Invisalign', 'Traditional Braces', 'Clear Aligners', 'Bone Grafting', 'Sinus Lift']
  },
  doctor3: {
    name: 'Dr. Robert Chen',
    spec: 'Oral Surgery & Endodontics',
    img: 'C:\\Users\\Yash Soni\\.gemini\\antigravity\\brain\\6a0fbf29-7c16-42fe-a082-7402807d6e9d\\doctor_3_1781476147488.png',
    rating: '4.7 / 5.0',
    patients: '4,250 Patients',
    experience: '20 Years',
    education: 'Harvard School of Dental Medicine',
    available: 'Next Available: Tuesday',
    bio: 'Dr. Robert Chen is our most senior specialist with over 20 years of experience in oral surgery and endodontics. A graduate of Harvard School of Dental Medicine, he has performed thousands of root canals and surgical extractions with an exceptional success rate. Dr. Chen is known for his calm demeanor, precision, and his ability to handle complex cases that other dentists refer out. He has been recognized by the American Association of Endodontists for his contributions to the field.',
    expertise: ['Root Canal Therapy', 'Wisdom Tooth Extraction', 'Apicoectomy', 'Trauma Treatment', 'Complex Extractions', 'Sedation Dentistry']
  },
  doctor4: {
    name: 'Dr. Priya Nair',
    spec: 'Pediatric Dentistry',
    img: 'C:\\Users\\Yash Soni\\.gemini\\antigravity\\brain\\6a0fbf29-7c16-42fe-a082-7402807d6e9d\\doctor_4_1781476161687.png',
    rating: '5.0 / 5.0',
    patients: '1,980 Patients',
    experience: '8 Years',
    education: 'NYU College of Dentistry',
    available: 'Available Today',
    bio: 'Dr. Priya Nair is our beloved pediatric dentist, specializing in creating positive and fear-free dental experiences for children of all ages. With a perfect 5.0 rating from every patient family she has served, Dr. Nair\'s gentle approach and warm personality make kids actually look forward to their dental appointments. She is certified in pediatric conscious sedation and has special training in child psychology to handle anxious young patients with care and compassion.',
    expertise: ['Children\'s Checkups', 'Dental Sealants', 'Fluoride Treatment', 'Baby Teeth Care', 'Child Orthodontics', 'Pediatric Emergencies']
  }
};

function openDoctorModal(doctorId) {
  const doc     = doctorData[doctorId];
  if (!doc) return;

  const modal   = document.getElementById('doctorModal');
  const body    = document.getElementById('modalBody');

  body.innerHTML = `
    <div class="modal-doctor-header">
      <img src="${doc.img}" alt="${doc.name}" class="modal-doctor-photo" />
      <div>
        <div class="modal-doctor-name">${doc.name}</div>
        <div class="modal-doctor-spec">${doc.spec}</div>
        <div class="ds-stars" style="color:#f59e0b;margin:0.5rem 0">★★★★★ ${doc.rating}</div>
        <div class="modal-doctor-meta">
          <span class="modal-meta-item">👥 ${doc.patients}</span>
          <span class="modal-meta-item">🎓 ${doc.experience}</span>
          <span class="modal-meta-item">✅ ${doc.available}</span>
        </div>
      </div>
    </div>

    <div class="modal-section-title">Education</div>
    <p class="modal-bio">🎓 ${doc.education}</p>

    <div class="modal-section-title">About</div>
    <p class="modal-bio">${doc.bio}</p>

    <div class="modal-section-title">Areas of Expertise</div>
    <div class="modal-expertise-list">
      ${doc.expertise.map(e => `<span class="modal-expertise-tag">${e}</span>`).join('')}
    </div>

    <a href="#booking" class="modal-book-btn" onclick="closeDoctorModal()">
      Book Appointment with ${doc.name.split(' ')[1]} →
    </a>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDoctorModal() {
  document.getElementById('doctorModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on backdrop click
document.getElementById('doctorModal').addEventListener('click', function(e) {
  if (e.target === this) closeDoctorModal();
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDoctorModal();
});

// ============================================================
// 10. QUICK BOOK FORM (Hero)
// ============================================================
(function initQuickBook() {
  const form = document.getElementById('quickBookForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const service = document.getElementById('quickService').value;
    const name    = document.getElementById('quickName').value.trim();
    const phone   = document.getElementById('quickPhone').value.trim();

    if (!service)  { showToast('⚠️ Please select a service'); return; }
    if (!name)     { showToast('⚠️ Please enter your name'); return; }
    if (!phone)    { showToast('⚠️ Please enter your phone number'); return; }

    showToast(`✅ Request sent! We'll call ${name} shortly.`);
    form.reset();
  });
})();

// ============================================================
// 11. TOAST NOTIFICATIONS
// ============================================================
let toastTimer;
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  clearTimeout(toastTimer);
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

// ============================================================
// 12. SMOOTH SCROLL for anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================================
// 13. HERO — booking card floating animation
// ============================================================
(function initHeroFloatEffect() {
  const card = document.querySelector('.hero-booking-card');
  if (!card) return;

  let startY = 0;
  card.style.transition = 'transform 6s ease-in-out';

  function floatCard() {
    const direction = startY === 0 ? -12 : 0;
    card.style.transform = `translateY(${direction}px)`;
    startY = direction;
    setTimeout(floatCard, 3000);
  }

  setTimeout(floatCard, 2000);
})();

// ============================================================
// 14. NAVBAR — step click handler
// ============================================================
document.querySelectorAll('.step-indicator').forEach(ind => {
  ind.addEventListener('click', () => {
    const step = parseInt(ind.dataset.step, 10);
    if (step < currentStep) showStep(step);
  });
});

console.log('🦷 Dentis Clinic — Website loaded successfully!');
