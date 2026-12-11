document.addEventListener('DOMContentLoaded', () => {
  // Event catalog mapped to the exact assets and titles from your main Nelli website
  const EVENTS_DATA = {
    'sarasavi-sirasa': {
      id: 1,
      slug: 'sarasavi-sirasa',
      title: 'Sarasavi Sirasa',
      category: 'LIVE ENTERTAINMENT',
      poster: 'assets/event-1(Sarasavi Sirasa).png',
      desc: 'An electrifying night of live music, university talent, and unforgettable stage performances presented by Sirasa.',
      date: 'Dec 27, 2026 · 6:30 PM',
      venue: 'Sugathadasa Indoor Stadium, Colombo',
      organizer: 'Sirasa / Capital Maharaja Group',
      seatsLeft: '142 Tickets Left',
      earlyBirdDiscount: 0.10,
      tiers: [
        { name: 'Bronze', tag: 'STARTER', colorClass: 'pkg-tier-1', label: 'General Pass', price: 2000, desc: 'Standard arena standing access & event wristband' },
        { name: 'Silver', tag: 'PLUS', colorClass: 'pkg-tier-2', label: 'Silver Tier', price: 3500, desc: 'Lower bowl reserved seating & welcome drink' },
        { name: 'Gold', tag: 'PREMIUM', colorClass: 'pkg-tier-3', label: 'Gold Circle', price: 5500, desc: 'Front-arena enclosure & fast-track gate entry' },
        { name: 'VIP Platinum', tag: 'TOP TIER', colorClass: 'pkg-tier-4', label: 'VIP Platinum', price: 8500, desc: 'Front-row stage access, VIP lounge & artist meet' }
      ]
    },
    'pepsi-street-kala': {
      id: 2,
      slug: 'pepsi-street-kala',
      title: 'Pepsi Street Kala 2.0',
      category: 'STREET CULTURE',
      poster: 'assets/event-2(Pepsi Street Kala 2.0).png',
      desc: 'Colombo’s biggest street culture festival featuring urban beats, street food pop-ups, dance battles, and live DJs.',
      date: 'Jan 09, 2027 · 4:00 PM',
      venue: 'Viharamahadevi Open Air Arena, Colombo',
      organizer: 'Nelli & Pepsi Sri Lanka',
      seatsLeft: '210 Tickets Left',
      earlyBirdDiscount: 0.10,
      tiers: [
        { name: 'Street Pass', tag: 'ENTRY', colorClass: 'pkg-tier-1', label: 'Street Pass', price: 1500, desc: 'Full-day festival grounds & main stage access' },
        { name: 'Vibe Plus', tag: 'PLUS', colorClass: 'pkg-tier-2', label: 'Vibe Plus', price: 2800, desc: 'Festival access + Pepsi refreshment voucher' },
        { name: 'Crew Gold', tag: 'PREMIUM', colorClass: 'pkg-tier-3', label: 'Crew Gold', price: 4500, desc: 'Elevated viewing deck & limited-edition merch kit' },
        { name: 'All-Access VIP', tag: 'TOP TIER', colorClass: 'pkg-tier-4', label: 'All-Access VIP', price: 7000, desc: 'Backstage lounge, front pit & priority express lane' }
      ]
    },
    'bankers-night': {
      id: 3,
      slug: 'bankers-night',
      title: "Banker's Night",
      category: 'YES FM EVENT',
      poster: 'assets/event-3(Bankers Night).png',
      desc: 'YES FM presents Colombo’s premier corporate social and live band night for banking and finance professionals.',
      date: 'Jan 16, 2027 · 7:30 PM',
      venue: 'Cinnamon Grand Ballroom, Colombo',
      organizer: 'YES FM / Capital Maharaja Group',
      seatsLeft: '88 Tickets Left',
      earlyBirdDiscount: 0.10,
      tiers: [
        { name: 'Associate', tag: 'STANDARD', colorClass: 'pkg-tier-1', label: 'Associate Pass', price: 3500, desc: 'Main ballroom entry & welcome cocktail' },
        { name: 'Executive', tag: 'PLUS', colorClass: 'pkg-tier-2', label: 'Executive Pass', price: 5500, desc: 'Reserved lounge seating & gala buffet access' },
        { name: 'Director Gold', tag: 'PREMIUM', colorClass: 'pkg-tier-3', label: 'Director Gold', price: 8000, desc: 'Stage-side table seating, dinner & table service' },
        { name: 'Platinum Suite', tag: 'TOP TIER', colorClass: 'pkg-tier-4', label: 'Platinum Suite', price: 12000, desc: 'Front-row VIP table, premium hospitality & valet' }
      ]
    },
    'y-relax-party': {
      id: 4,
      slug: 'y-relax-party',
      title: 'Y Relax Party',
      category: 'Y FM EVENT',
      poster: 'assets/event-4(Y-Relax Party).png',
      desc: 'Unwind with Y FM’s signature chill-out concert, acoustic sessions, and late-night party vibes in the heart of Colombo.',
      date: 'Jan 23, 2027 · 7:00 PM',
      venue: 'Port City Beach Park, Colombo',
      organizer: 'Y FM / Capital Maharaja Group',
      seatsLeft: '175 Tickets Left',
      earlyBirdDiscount: 0.10,
      tiers: [
        { name: 'Sunset Pass', tag: 'BEACH', colorClass: 'pkg-tier-1', label: 'Sunset Pass', price: 2000, desc: 'General beach zone & acoustic stage access' },
        { name: 'Wave Plus', tag: 'PLUS', colorClass: 'pkg-tier-2', label: 'Wave Plus', price: 3500, desc: 'Beanbag chill zone & complimentary mocktail' },
        { name: 'Horizon Gold', tag: 'PREMIUM', colorClass: 'pkg-tier-3', label: 'Horizon Gold', price: 5500, desc: 'Deck seating, priority bar & late-night snack' },
        { name: 'Cabana VIP', tag: 'TOP TIER', colorClass: 'pkg-tier-4', label: 'Cabana VIP', price: 9000, desc: 'Private oceanfront cabana lounge & host service' }
      ]
    },
    'days-of-90s': {
      id: 5,
      slug: 'days-of-90s',
      title: "Days of 90's",
      category: '90S MUSIC EXPERIENCE',
      poster: 'assets/event-5-days-of-90s.png',
      desc: 'Relive the golden era of 90s hits, retro anthems, and classic Sri Lankan & international throwbacks all night long.',
      date: 'Jan 30, 2027 · 7:00 PM',
      venue: 'BMICH Open Grounds, Colombo',
      organizer: 'Nelli Originals & MBC Radio',
      seatsLeft: '96 Tickets Left',
      earlyBirdDiscount: 0.10,
      tiers: [
        { name: 'Retro Pass', tag: 'CLASSIC', colorClass: 'pkg-tier-1', label: 'Retro Pass', price: 2500, desc: 'General lawn zone & neon glow wristband' },
        { name: 'Cassette Plus', tag: 'PLUS', colorClass: 'pkg-tier-2', label: 'Cassette Plus', price: 4200, desc: 'Mid-arena reserved zone & retro pin badge' },
        { name: 'Golden Era', tag: 'PREMIUM', colorClass: 'pkg-tier-3', label: 'Golden Era', price: 6500, desc: 'Front-of-stage circle & dedicated express gate' },
        { name: 'Legend VIP', tag: 'TOP TIER', colorClass: 'pkg-tier-4', label: 'Legend VIP', price: 10000, desc: 'VIP hospitality deck, front pit & Nelli merch' }
      ]
    }
  };

  let currentEvent = EVENTS_DATA['sarasavi-sirasa'];
  let selectedTierIndex = null;
  let quantity = 0;

  const formatLKR = (num) => 'LKR ' + Number(num).toLocaleString('en-US');
  const escapeHtml = (str) => String(str ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));

  // Elements
  const tierGrid = document.getElementById('tierGrid');
  const qtyStepper = document.getElementById('qtyStepper');
  const qtyFieldHint = document.getElementById('qtyFieldHint');
  const qtyInput = document.getElementById('ticketQty');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const bookingForm = document.getElementById('ticketBookingForm');
  const backendAlert = document.getElementById('backendAlert');

  function syncQtyControlsState() {
    const hasPackage = selectedTierIndex !== null && Boolean(currentEvent.tiers[selectedTierIndex]);
    if (qtyMinus) qtyMinus.disabled = !hasPackage || quantity <= 0;
    if (qtyPlus) qtyPlus.disabled = !hasPackage || quantity >= 5;
    if (qtyStepper) qtyStepper.classList.toggle('is-disabled', !hasPackage);
    if (qtyFieldHint) {
      qtyFieldHint.textContent = hasPackage
        ? 'Maximum 5 tickets per booking'
        : 'Select a ticket package first (Max 5 tickets)';
    }
  }

  function clearStepHighlights() {
    document.querySelectorAll('.booking-sub-box').forEach((box) => box.classList.remove('has-error'));
  }

  function updateSummary() {
    const hasTier = selectedTierIndex !== null && currentEvent.tiers[selectedTierIndex];
    const tier = hasTier ? currentEvent.tiers[selectedTierIndex] : null;
    const unitPrice = tier ? tier.price : 0;
    const subtotal = unitPrice * quantity;
    const discount = subtotal > 0 ? Math.round(subtotal * currentEvent.earlyBirdDiscount) : 0;
    const total = subtotal - discount;

    const labelPrefix = tier ? tier.label : 'No package selected';
    document.getElementById('summaryTierLabel').textContent = `${labelPrefix} × ${quantity}`;
    document.getElementById('summarySubtotal').textContent = formatLKR(subtotal);
    document.getElementById('summaryDiscount').textContent = `− ${formatLKR(discount)}`;
    document.getElementById('summaryTotal').textContent = formatLKR(total);

    // Sync hidden inputs for PHP/MySQL backend POST submission
    document.getElementById('inputUnitPrice').value = unitPrice;
    document.getElementById('inputDiscountAmount').value = discount;
    document.getElementById('inputTotalAmount').value = total;
  }

  function renderTiers() {
    tierGrid.innerHTML = currentEvent.tiers.map((tier, idx) => `
      <label class="tier-card ${escapeHtml(tier.colorClass)} ${idx === selectedTierIndex ? 'active' : ''}">
        <input type="radio" name="ticket_tier" value="${escapeHtml(tier.name)}" data-price="${Number(tier.price) || 0}" ${idx === selectedTierIndex ? 'checked' : ''}/>
        <span class="tier-badge-tag">${escapeHtml(tier.tag)}</span>
        <div class="tier-top">
          <strong>${escapeHtml(tier.label)}</strong>
          <span class="tier-price">${escapeHtml(formatLKR(tier.price))}</span>
        </div>
        <small>${escapeHtml(tier.desc)}</small>
      </label>
    `).join('');

    tierGrid.querySelectorAll('.tier-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        selectedTierIndex = idx;
        tierGrid.querySelectorAll('.tier-card').forEach((c, i) => c.classList.toggle('active', i === idx));
        card.querySelector('input').checked = true;
        card.closest('.booking-sub-box')?.classList.remove('has-error');
        if (quantity === 0) {
          quantity = 1;
          if (qtyInput) qtyInput.value = 1;
        }
        syncQtyControlsState();
        updateSummary();
      });
    });
  }

  function loadEvent(slug) {
    const safeSlug = Object.prototype.hasOwnProperty.call(EVENTS_DATA, slug) ? slug : 'sarasavi-sirasa';
    const ev = EVENTS_DATA[safeSlug];
    currentEvent = ev;
    selectedTierIndex = null;
    quantity = 0;
    if (qtyInput) qtyInput.value = 0;
    clearStepHighlights();

    // Update URL query without reload
    const url = new URL(window.location);
    url.searchParams.set('event', ev.slug);
    window.history.replaceState({}, '', url);

    document.title = `Book ${ev.title} Tickets — Nelli Events`;
    document.getElementById('crumbEventName').textContent = ev.title;
    document.getElementById('bookingCategoryBadge').textContent = ev.category;

    // Sync poster carousel slides and pagination dots
    const slugKeys = Object.keys(EVENTS_DATA);
    const activeIdx = Math.max(0, slugKeys.indexOf(ev.slug));
    document.querySelectorAll('.booking-slide').forEach((slide, idx) => {
      slide.classList.toggle('active', idx === activeIdx);
    });
    document.querySelectorAll('#bookingEventDots .event-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIdx);
    });
    document.getElementById('bookingEventTitle').textContent = ev.title;
    document.getElementById('bookingEventDesc').textContent = ev.desc;
    document.getElementById('bookingEventDate').textContent = ev.date;
    document.getElementById('bookingEventVenue').textContent = ev.venue;
    document.getElementById('bookingEventOrganizer').textContent = ev.organizer;
    document.getElementById('bookingSeatsLeft').textContent = ev.seatsLeft;

    // Update hidden PHP/MySQL fields
    document.getElementById('inputEventId').value = ev.id;
    document.getElementById('inputEventSlug').value = ev.slug;

    backendAlert.hidden = true;

    renderTiers();
    syncQtyControlsState();
    updateSummary();
  }

  // Build poster carousel pagination dots & wire prev/next arrows + drag
  const slugList = Object.keys(EVENTS_DATA);
  const posterStage = document.getElementById('bookingPosterCarousel');
  const bookingDotsWrap = document.getElementById('bookingEventDots');
  const bookingPrevBtn = document.getElementById('bookingEventPrev');
  const bookingNextBtn = document.getElementById('bookingEventNext');

  if (bookingDotsWrap) {
    slugList.forEach((slug, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `event-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Switch to ${EVENTS_DATA[slug].title}`);
      dot.addEventListener('click', () => loadEvent(slug));
      bookingDotsWrap.appendChild(dot);
    });
  }

  function stepEvent(delta) {
    const currentIdx = Math.max(0, slugList.indexOf(currentEvent.slug));
    const nextIdx = (currentIdx + delta + slugList.length) % slugList.length;
    loadEvent(slugList[nextIdx]);
  }

  bookingPrevBtn?.addEventListener('click', () => stepEvent(-1));
  bookingNextBtn?.addEventListener('click', () => stepEvent(1));

  // Pointer drag / touch swipe on the event poster carousel
  if (posterStage) {
    let dragStartX = 0;
    let isDragging = false;
    const slidesBox = posterStage.querySelector('.booking-slides');

    posterStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.event-arrow') || e.target.closest('.event-dot')) return;
      isDragging = true;
      dragStartX = e.clientX;
      posterStage.setPointerCapture?.(e.pointerId);
      slidesBox?.classList.add('is-dragging');
    });

    posterStage.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      slidesBox?.classList.remove('is-dragging');
      const delta = e.clientX - dragStartX;
      if (Math.abs(delta) > 50) {
        stepEvent(delta < 0 ? 1 : -1);
      }
    });

    posterStage.addEventListener('pointercancel', () => {
      isDragging = false;
      slidesBox?.classList.remove('is-dragging');
    });
  }

  // Initialize from ?event=slug query param
  const params = new URLSearchParams(window.location.search);
  const initialSlug = params.get('event') || 'sarasavi-sirasa';
  loadEvent(initialSlug);

  // Quantity stepper (locked until a package is selected)
  qtyMinus?.addEventListener('click', () => {
    if (selectedTierIndex === null) return;
    if (quantity > 0) {
      quantity--;
      qtyInput.value = quantity;
      syncQtyControlsState();
      updateSummary();
    }
  });

  qtyPlus?.addEventListener('click', () => {
    if (selectedTierIndex === null) return;
    if (quantity < 5) {
      quantity++;
      qtyInput.value = quantity;
      qtyInput.closest('.booking-sub-box')?.classList.remove('has-error');
      syncQtyControlsState();
      updateSummary();
    }
  });

  // Attendee Field Validators
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('emailAddress');
  const phoneInput = document.getElementById('phoneNumber');
  const idNumInput = document.getElementById('nicOrId');

  function setFieldError(inputEl, errElId, message) {
    const errEl = document.getElementById(errElId);
    if (message) {
      inputEl.classList.add('is-invalid');
      if (errEl) errEl.textContent = message;
      return false;
    } else {
      inputEl.classList.remove('is-invalid');
      if (errEl) errEl.textContent = '';
      return true;
    }
  }

  function validateFullName() {
    const val = fullNameInput.value.trim();
    if (!val) return setFieldError(fullNameInput, 'errFullName', 'Full name is required.');
    if (val.length < 3) return setFieldError(fullNameInput, 'errFullName', 'Enter at least 3 characters.');
    if (!/^[A-Za-z\s.'-]+$/.test(val)) {
      return setFieldError(fullNameInput, 'errFullName', 'Name can only contain letters, spaces, dots, or hyphens.');
    }
    return setFieldError(fullNameInput, 'errFullName', '');
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) return setFieldError(emailInput, 'errEmailAddress', 'Email address is required.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
      return setFieldError(emailInput, 'errEmailAddress', 'Enter a valid email address (e.g. name@example.com).');
    }
    return setFieldError(emailInput, 'errEmailAddress', '');
  }

  function validatePhone() {
    const raw = phoneInput.value.trim();
    const cleaned = raw.replace(/[\s()-]/g, '');
    if (!raw) return setFieldError(phoneInput, 'errPhoneNumber', 'Mobile number is required.');
    // Accepts Sri Lankan formats (0771234567, +94771234567, 94771234567) or valid international 9-15 digit numbers
    if (!/^(\+?94|0)?7\d{8}$/.test(cleaned) && !/^\+?[1-9]\d{8,14}$/.test(cleaned)) {
      return setFieldError(phoneInput, 'errPhoneNumber', 'Enter a valid mobile number (e.g. 077 123 4567 or +94 77 123 4567).');
    }
    return setFieldError(phoneInput, 'errPhoneNumber', '');
  }

  function isValidSriLankanNIC(nic) {
    if (/^\d{9}[VX]$/.test(nic)) {
      const day = parseInt(nic.slice(2, 5), 10);
      return (day >= 1 && day <= 366) || (day >= 501 && day <= 866);
    }
    if (/^\d{12}$/.test(nic)) {
      const year = parseInt(nic.slice(0, 4), 10);
      const day = parseInt(nic.slice(4, 7), 10);
      return year >= 1900 && year <= 2026 && ((day >= 1 && day <= 366) || (day >= 501 && day <= 866));
    }
    return false;
  }

  function validateIdNumber() {
    const val = idNumInput.value.trim().toUpperCase();
    if (!val) return setFieldError(idNumInput, 'errNicOrId', 'NIC number is required.');
    if (!isValidSriLankanNIC(val)) {
      return setFieldError(idNumInput, 'errNicOrId', 'Enter a valid Sri Lankan NIC number (e.g. 981234567V or 199812345678).');
    }
    return setFieldError(idNumInput, 'errNicOrId', '');
  }

  // Real-time validation on blur & re-validation on input while invalid
  fullNameInput?.addEventListener('blur', validateFullName);
  fullNameInput?.addEventListener('input', () => {
    if (fullNameInput.classList.contains('is-invalid')) validateFullName();
  });

  emailInput?.addEventListener('blur', validateEmail);
  emailInput?.addEventListener('input', () => {
    if (emailInput.classList.contains('is-invalid')) validateEmail();
  });

  phoneInput?.addEventListener('blur', validatePhone);
  phoneInput?.addEventListener('input', () => {
    if (phoneInput.classList.contains('is-invalid')) validatePhone();
  });

  idNumInput?.addEventListener('blur', validateIdNumber);
  idNumInput?.addEventListener('input', () => {
    if (idNumInput.classList.contains('is-invalid')) validateIdNumber();
  });

  // Frontend validation & interactive preview (ready to connect to process-booking.php via fetch or standard POST)
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    backendAlert.hidden = true;
    clearStepHighlights();

    const errors = [];

    // Step 1 check: package selected
    const tierSelected = selectedTierIndex !== null && Boolean(currentEvent.tiers[selectedTierIndex]);
    if (!tierSelected) {
      tierGrid.closest('.booking-sub-box')?.classList.add('has-error');
      errors.push('Select a ticket package in Step 1.');
    }

    // Step 2 check: quantity >= 1
    if (quantity < 1 || quantity > 5) {
      qtyInput.closest('.booking-sub-box')?.classList.add('has-error');
      errors.push('Choose at least 1 ticket in Step 2.');
    }

    // Step 3 check: all attendee fields
    const okName = validateFullName();
    const okEmail = validateEmail();
    const okPhone = validatePhone();
    const okId = validateIdNumber();
    if (!okName || !okEmail || !okPhone || !okId) {
      document.querySelector('.attendee-details-box')?.classList.add('has-error');
      errors.push('Complete all attendee details in Step 3 with valid information.');
    }

    if (errors.length > 0) {
      backendAlert.textContent = errors[0];
      backendAlert.hidden = false;
      const firstInvalid = bookingForm.querySelector('.has-error, .is-invalid');
      firstInvalid?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // BACKEND HANDOFF HOOK (PHP / MySQL):
    // When backend endpoints are ready, submit directly to process-booking.php via POST or Fetch
    // so PHP validates inputs, verifies CSRF, recalculates pricing against MySQL, and creates the order.
    const tier = currentEvent.tiers[selectedTierIndex];
    const subtotalVal = tier.price * quantity;
    const discountVal = Math.round(subtotalVal * currentEvent.earlyBirdDiscount);
    const totalVal = subtotalVal - discountVal;

    const checkoutDraft = {
      eventId: currentEvent.id,
      eventSlug: currentEvent.slug,
      eventTitle: currentEvent.title,
      eventDate: currentEvent.date,
      eventVenue: currentEvent.venue,
      eventPoster: currentEvent.poster,
      tierName: tier.name,
      tierLabel: tier.label,
      unitPrice: tier.price,
      quantity,
      subtotal: subtotalVal,
      discount: discountVal,
      total: totalVal,
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      idNumber: idNumInput.value.trim().toUpperCase()
    };

    try {
      sessionStorage.setItem('nelli_checkout_draft', JSON.stringify(checkoutDraft));
    } catch (_) {}

    const payUrl = new URL('payment.html', window.location.href);
    payUrl.searchParams.set('event', currentEvent.slug);
    window.location.href = payUrl.toString();
  });

  // Mobile nav toggle (same as main site)
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.querySelector('.nav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const open = !mobileNav.classList.contains('mobile-open');
      mobileNav.classList.toggle('mobile-open', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
  }
});
