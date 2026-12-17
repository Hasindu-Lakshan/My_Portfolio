const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];

$('#year').textContent = new Date().getFullYear();

const projects = [
  [
    'NearHelp',
    'Web app / In progress',
    'Find and book nearby services in English or Sinhala.',
    'NearHelp connects people with local mechanics, electricians, plumbers and drivers. I am building provider profiles and distance-based sorting using geolocation, with Supabase for authentication and PostgreSQL for data storage.',
    'JavaScript · Supabase · PostgreSQL · Geolocation',
    'web',
    'map-pinned',
    '#113432',
    '#8cf7c7',
    '⌖',
    null,
    'https://github.com/Hasindu-Lakshan/NearHelp'
  ],
  [
    'Smart Dustbin',
    'IoT prototype',
    'A hands-free lid, fill-level indicator and automatic bag sealing.',
    'I built a sensor-controlled bin to reduce contact with waste. A microcontroller coordinates opening the lid, indicating when the bin is full and sealing the bag.',
    'Sensors · Microcontroller · Automation',
    'iot',
    'trash-2',
    '#172e4b',
    '#95caff',
    '♲',
    'smart-dustbin-demo.mp4',
    'https://github.com/Hasindu-Lakshan/Smart-Bin'
  ],
  [
    'WALL·E-inspired robot',
    'Robotics',
    'A handmade model exploring proportion and movement.',
    'I used a familiar robot design to study how mechanical parts, proportions and movement can make a model look expressive. The build combines hands-on construction with a video demonstration.',
    'Mechanical design · DIY robotics',
    'iot',
    'bot',
    '#33284a',
    '#dbb9ff',
    '⚙',
    'wall-e-robot-demo.mp4',
    'https://github.com/Hasindu-Lakshan/WALL---E'
  ],
  [
    'Shop Billing & POS System',
    'Web app / Retail management',
    'A point-of-sale system for billing, stock control and daily business tracking.',
    'A shop management application designed to make checkout and business monitoring easier. Cashiers can scan product barcodes, view item prices, apply available discounts and generate printable customer bills. The system also helps the shop owner manage product stock, track sales and review daily business performance and profit.',
    'JavaScript · Barcode Scanning · Inventory · POS · Sales Reports',
    'web',
    'scan-line',
    '#123344',
    '#7eeaff',
    '▤',
    null,
    'https://github.com/Hasindu-Lakshan/smart-shop'
  ]
];

const dialog = $('dialog');
const video = $('video');

const repoLink = document.createElement('a');
repoLink.id = 'repo-link';
repoLink.className = 'repo-link';
repoLink.textContent = 'View on GitHub ↗';
repoLink.target = '_blank';
repoLink.rel = 'noopener noreferrer';
repoLink.hidden = true;
$('#tags').after(repoLink);

projects.forEach(
  (
    [
      name,
      type,
      summary,
      description,
      tags,
      kind,
      icon,
      bg,
      ink,
      fallback,
      src,
      github
    ],
    i
  ) => {
    const card = document.createElement('button');

    card.className = 'work';
    card.dataset.kind = kind;
    card.setAttribute('aria-haspopup', 'dialog');

    card.innerHTML = `
      <span
        class="art"
        data-index="0${i + 1} / 04"
        style="--bg:${bg};--ink:${ink}"
      >
        <i data-lucide="${icon}" style="font-size:60px">
          ${fallback}
        </i>
      </span>
      <span class="info">
        <i class="arrow" data-lucide="arrow-up-right">↗</i>
        <small>${type}</small>
        <strong>${name}</strong>
        <span>${summary}</span>
      </span>
    `;

    card.onclick = () => {
      $('#category').textContent = type;
      $('#title').textContent = name;
      $('#details').textContent = description;
      $('#tags').textContent = tags;

      const repoLink = $('#repo-link');
      repoLink.href = github;
      repoLink.hidden = !github;

      video.hidden = true;

      if (src) {
        video.onloadedmetadata = () => {
          video.hidden = false;
        };

        video.onerror = () => {
          video.hidden = true;
        };

        video.src = src;
        video.preload = 'metadata';
      }

      dialog.showModal();
    };

    $('.works').append(card);
  }
);

dialog.onclick = (e) => {
  if (e.target === dialog && e.clientX !== 0) {
    const r = dialog.getBoundingClientRect();

    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    ) {
      dialog.close();
    }
  }
};

$('dialog button').onclick = () => {
  dialog.close();
};

dialog.onclose = () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
};

all('.filters button').forEach((b) => {
  b.onclick = () => {
    all('.filters button').forEach((f) => {
      f.setAttribute('aria-pressed', String(f === b));
    });

    all('.work').forEach((c) => {
      c.hidden =
        b.dataset.kind !== 'all' &&
        b.dataset.kind !== c.dataset.kind;
    });
  };
});

const menu = $('#menu');
const nav = $('nav');

function toggle(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}

menu.onclick = () => {
  toggle(!nav.classList.contains('open'));
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    toggle(false);
  }
});

document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) {
    toggle(false);
  }
});

all('a[href^="#"]').forEach((a) => {
  a.onclick = (e) => {
    e.preventDefault();
    $(a.hash).scrollIntoView();
  };
});

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const sections = all('section');
const links = all('nav a');

function update() {
  let current =
    sections
      .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.4)
      .pop() || sections[0];

  if (
    innerHeight + scrollY >=
    document.documentElement.scrollHeight - 3
  ) {
    current = sections.at(-1);
  }

  links.forEach((a) => {
    a.classList.toggle('active', a.hash === '#' + current.id);
  });

  $('.portrait').style.setProperty(
    '--offset',
    reduce.matches ? '0px' : Math.min(38, scrollY * 0.085) + 'px'
  );
}

addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);

update();

if ('IntersectionObserver' in window && !reduce.matches) {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('enter');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  all('.reveal').forEach((el) => {
    obs.observe(el);
  });
}

addEventListener('DOMContentLoaded', () => {
  window.lucide?.createIcons();
});

// A single-page ASCII PDF using the standard built-in Helvetica fonts.
$('#cv').onclick = () => {
  let stream = '0.04 0.11 0.17 rg 0 698 595 144 re f\n';

  function line(
    y,
    t,
    size = 11,
    bold = false,
    color = '0.12 0.18 0.24'
  ) {
    stream +=
      `BT /F${bold ? 2 : 1} ${size} Tf ` +
      `${color} rg 48 ${y} Td (${t}) Tj ET\n`;
  }

  line(783, 'Hasindu Eranda', 30, true, '1 1 1');

  line(
    757,
    'ICT STUDENT    /    WEB DEVELOPMENT & ROBOTICS    /    SRI LANKA',
    11,
    true,
    '0.48 0.95 0.87'
  );

  line(
    730,
    'hasindulakshan73@gmail.com     |     github.com/Hasindu-Lakshan',
    11,
    false,
    '1 1 1'
  );

  line(
    712,
    'linkedin.com/in/hasindu-lakshan-460684366/',
    10,
    false,
    '1 1 1'
  );

  const head = (y, t) => {
    line(y, t, 13, true, '0 0.4 0.4');
  };

  head(657, 'PROFILE');

  line(
    634,
    'ICT student at the University of Vavuniya interested in accessible web interfaces,'
  );

  line(
    617,
    'sensor-based automation and hands-on prototyping. Open to collaborative projects'
  );

  line(600, 'and early-career opportunities.');

  head(558, 'EDUCATION');

  line(
    534,
    'University of Vavuniya  |  Current',
    12,
    true
  );

  line(
    516,
    'Faculty of Technological Studies, Department of ICT'
  );

  line(
    490,
    'G.C.E. Advanced Level  |  Information and Communication Technology stream'
  );

  head(448, 'TECHNICAL SKILLS');

  line(
    424,
    'Web: HTML5, CSS3, JavaScript, responsive interface design'
  );

  line(
    406,
    'Programming: Java, C, C++, C#, object-oriented programming'
  );

  line(
    388,
    'Data: SQL, PostgreSQL, Supabase, row-level security'
  );

  line(
    370,
    'Hardware and media: sensors, microcontrollers, robotics, video demonstrations'
  );

  head(327, 'SELECTED PROJECTS');

  line(
    302,
    'NearHelp  |  Web application in development',
    12,
    true
  );

  line(
    283,
    'Building a bilingual service finder with provider profiles, bookings and distance sorting.'
  );

  line(
    266,
    'Using JavaScript, browser geolocation, Supabase and PostgreSQL.'
  );

  line(
    232,
    'Smart Dustbin  |  IoT prototype',
    12,
    true
  );

  line(
    213,
    'Built a sensor-operated lid, full-bin indicator and automated bag-sealing mechanism.'
  );

  line(
    178,
    'WALL-E-inspired robot  |  Mechanical model',
    12,
    true
  );

  line(
    159,
    'Constructed a physical robot model to explore proportions and movement concepts.'
  );

  line(
    124,
    'Shop Billing & POS System  |  Retail application',
    12,
    true
  );

  line(
    105,
    'Created a POS app for barcode billing, discounts, stock, sales and daily profit reports.'
  );

  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',

    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',

    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ' +
      '/Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> ' +
      '/Contents 6 0 R >>',

    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',

    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',

    `<< /Length ${stream.length} >>\nstream\n${stream}endstream`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [];

  objects.forEach((obj, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });

  const at = pdf.length;

  pdf +=
    'xref\n0 7\n0000000000 65535 f \n' +
    offsets
      .map((offset) => {
        return String(offset).padStart(10, '0') + ' 00000 n \n';
      })
      .join('') +
    `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${at}\n%%EOF`;

  const link = document.createElement('a');

  link.href = URL.createObjectURL(
    new Blob([pdf], { type: 'application/pdf' })
  );

  link.download = 'Hasindu-Eranda-CV.pdf';

  document.body.append(link);
  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(link.href);
  }, 30000);
};

// Ambient background: floating particles, flowing waves
// and gentle pointer response.
(() => {
  const canvas = document.createElement('canvas');

  canvas.id = 'ambient-bg';
  canvas.setAttribute('aria-hidden', 'true');

  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return;
  }

  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  const mobile = () => {
    return window.matchMedia('(max-width: 650px)').matches;
  };

  let w = 0;
  let h = 0;
  let dpr = 1;
  let particles = [];

  const pointer = {
    x: -1000,
    y: -1000,
    tx: -1000,
    ty: -1000
  };

  let frame = 0;
  let last = 0;
  let raf = 0;

  function resize() {
    dpr = Math.min(
      window.devicePixelRatio || 1,
      mobile() ? 1.25 : 1.7
    );

    w = window.innerWidth;
    h = window.innerHeight;

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = mobile()
      ? Math.min(22, Math.floor(w / 19))
      : Math.min(58, Math.floor(w / 23));

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.45,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.22 + 0.07),
      phase: Math.random() * Math.PI * 2,
      glow: Math.random() * 0.5 + 0.35
    }));
  }

  function pointerMove(e) {
    pointer.tx = e.clientX;
    pointer.ty = e.clientY;
  }

  window.addEventListener('pointermove', pointerMove, {
    passive: true
  });

  window.addEventListener(
    'pointerleave',
    () => {
      pointer.tx = -1000;
      pointer.ty = -1000;
    },
    { passive: true }
  );

  window.addEventListener('resize', resize, {
    passive: true
  });

  resize();

  function draw(t) {
    if (reduced.matches) {
      ctx.clearRect(0, 0, w, h);
      return;
    }

    const step = mobile() ? 34 : 16;

    if (t - last < step) {
      raf = requestAnimationFrame(draw);
      return;
    }

    const dt = Math.min(2, (t - last || 16) / 16);

    last = t;
    frame += 0.008 * dt;

    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    ctx.clearRect(0, 0, w, h);

    // Soft, flowing blue and cyan wave lines.
    const waveCount = mobile() ? 3 : 5;

    for (let n = 0; n < waveCount; n++) {
      const base = h * (0.43 + n * 0.105);

      ctx.beginPath();

      for (let x = 0; x <= w + 12; x += mobile() ? 18 : 12) {
        const y =
          base +
          Math.sin(
            x * 0.006 + frame * (0.72 + n * 0.07) + n
          ) *
            (mobile() ? 13 : 20) +
          Math.sin(x * 0.012 - frame * 0.55 + n * 1.7) *
            (mobile() ? 5 : 9);

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.strokeStyle =
        n % 2 === 0
          ? 'rgba(35,150,255,.105)'
          : 'rgba(42,235,220,.09)';

      ctx.lineWidth = n === 0 ? 1.35 : 1;

      ctx.stroke();
    }

    // Small glowing particles gently drift and react to the pointer.
    for (const p of particles) {
      p.phase += 0.012 * dt;

      p.x += p.vx * dt + Math.sin(p.phase) * 0.12 * dt;
      p.y += p.vy * dt;

      if (p.y < -8) {
        p.y = h + 8;
        p.x = Math.random() * w;
      }

      if (p.x < -8) {
        p.x = w + 8;
      }

      if (p.x > w + 8) {
        p.x = -8;
      }

      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 125 && dist > 1) {
        const force = (1 - dist / 125) * 0.22 * dt;

        p.x += (dx / dist) * force * 8;
        p.y += (dy / dist) * force * 8;
      }

      const alpha =
        p.glow * (0.35 + 0.35 * Math.sin(p.phase * 1.8));

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(104,224,255,${alpha})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(45,177,255,${alpha * 0.075})`;
      ctx.fill();
    }

    // Subtle cyan halo follows the mouse on larger screens.
    if (!mobile() && pointer.x > -100) {
      const g = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        155
      );

      g.addColorStop(0, 'rgba(37,190,255,.075)');
      g.addColorStop(1, 'rgba(37,190,255,0)');

      ctx.fillStyle = g;

      ctx.fillRect(
        pointer.x - 155,
        pointer.y - 155,
        310,
        310
      );
    }

    raf = requestAnimationFrame(draw);
  }

  if (!reduced.matches) {
    raf = requestAnimationFrame(draw);
  }

  reduced.addEventListener?.('change', () => {
    cancelAnimationFrame(raf);

    if (!reduced.matches) {
      last = 0;
      raf = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
  });
})();
