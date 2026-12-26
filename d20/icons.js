/* أيقونات خطية — SVG مضمّنة */
const ICONS = {
  home:'<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
  book:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5z"/>',
  layers:'<path d="m12 3 8 4.5-8 4.5-8-4.5z"/><path d="m4 12 8 4.5 8-4.5"/><path d="m4 16.5 8 4.5 8-4.5"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.2 2.5-5.2 5.5-5.2s5.5 2 5.5 5.2"/><path d="M16 5.5a3 3 0 0 1 0 5.8"/><path d="M17.5 14.9c1.9.5 3 2.2 3 4.4"/>',
  user:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.4 3.1-5.6 7-5.6s7 2.2 7 5.6"/>',
  bell:'<path d="M6.5 9.5a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5s1.5-1.5 1.5-5.5"/><path d="M10 19a2.2 2.2 0 0 0 4 0"/>',
  search:'<circle cx="11" cy="11" r="6.2"/><path d="m16 16 4 4"/>',
  chev:'<path d="m14 6-6 6 6 6"/>',
  chevDown:'<path d="m6 10 6 6 6-6"/>',
  lock:'<rect x="5" y="10.5" width="14" height="9.5" rx="2.4"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  play:'<path d="M8 5.5v13l11-6.5z"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
  star:'<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.7l5.4-.8z"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
  fire:'<path d="M12 3s5 4 5 8a5 5 0 0 1-10 0c0-1.5.6-2.6 1.4-3.6.4 1.6 1.3 2.4 2.1 2.4 1 0 1.6-.9 1.6-2 0-1.6-.6-3-1.1-4.8z"/>',
  award:'<circle cx="12" cy="9" r="5.2"/><path d="m8.5 13.5-1 7 4.5-2.4 4.5 2.4-1-7"/>',
  wallet:'<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M3.5 10h17"/><circle cx="16.5" cy="14.5" r="1.2"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M4.9 7.8l1.7 1M17.4 15.2l1.7 1M4.9 16.2l1.7-1M17.4 8.8l1.7-1"/>',
  headset:'<path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"/><rect x="3" y="13.5" width="3.5" height="6" rx="1.6"/><rect x="17.5" y="13.5" width="3.5" height="6" rx="1.6"/><path d="M19 19.5v.5a2.5 2.5 0 0 1-2.5 2.5H13"/>',
  cart:'<path d="M3.5 5h2.2l2 9.5h9.6l2-6.5H7"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
  plus:'<path d="M12 5.5v13M5.5 12h13"/>',
  arrow:'<path d="M20 12H4"/><path d="m10 6-6 6 6 6"/>',
  arrowR:'<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
  download:'<path d="M12 4v10"/><path d="m7.5 10.5 4.5 4 4.5-4"/><path d="M4.5 19.5h15"/>',
  moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
  wifi:'<path d="M4.5 9.5a11 11 0 0 1 15 0"/><path d="M7.5 13a7 7 0 0 1 9 0"/><circle cx="12" cy="17" r="1.3"/>',
  logout:'<path d="M14 5.5H6.5a1.5 1.5 0 0 0-1.5 1.5v10a1.5 1.5 0 0 0 1.5 1.5H14"/><path d="M17 12H9.5"/><path d="m14.5 8.5 3.5 3.5-3.5 3.5"/>',
  edit:'<path d="M4.5 19.5h4l10-10-4-4-10 10z"/><path d="m14.5 5.5 4 4"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  list:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  filter:'<path d="M4 6h16"/><path d="M7 12h10"/><path d="M10 18h4"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  chart:'<path d="M4 19.5V13M10 19.5V7M16 19.5v-8M22 19.5H2"/>',
  medal:'<path d="m8 3 2 5M16 3l-2 5"/><circle cx="12" cy="14" r="5.5"/>',
  pin:'<path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"/><circle cx="12" cy="11" r="2.2"/>',
  card:'<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M3 10h18"/>',
  share:'<path d="M12 16V4"/><path d="m8 7.5 4-3.5 4 3.5"/><path d="M5 14v5.5h14V14"/>',
  question:'<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1.9-1.1 1.6v.3"/><circle cx="12" cy="17" r=".9"/>'
};
function icon(name, size){
  const p = ICONS[name] || ICONS.question;
  const s = size || 20;
  return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
}
function art(kind){
  const common = 'class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  if(kind === 'orbit') return '<svg '+common+'><ellipse cx="100" cy="100" rx="86" ry="34" transform="rotate(-24 100 100)"/><ellipse cx="100" cy="100" rx="86" ry="34" transform="rotate(28 100 100)"/><circle cx="100" cy="100" r="17"/><circle cx="176" cy="72" r="6"/><circle cx="30" cy="132" r="4.5"/></svg>';
  if(kind === 'hex') return '<svg '+common+'><path d="M100 26 162 62v76l-62 36-62-36V62z"/><path d="M100 62 138 84v44l-38 22-38-22V84z"/><circle cx="100" cy="106" r="12"/><path d="M100 26v36M162 62l-24 22M38 62l24 22"/></svg>';
  if(kind === 'cell') return '<svg '+common+'><circle cx="100" cy="100" r="72"/><circle cx="100" cy="100" r="40"/><circle cx="106" cy="94" r="13"/><path d="M28 100c14-12 26-12 40 0s26 12 40 0 26-12 40 0"/><path d="M44 60c10-8 20-8 30 0"/></svg>';
  if(kind === 'code') return '<svg '+common+'><path d="M70 62 40 100l30 38"/><path d="M130 62l30 38-30 38"/><path d="M112 54 88 146"/><rect x="24" y="24" width="152" height="152" rx="26" opacity=".45"/></svg>';
  if(kind === 'wave') return '<svg '+common+'><path d="M20 120c14-34 28-34 42 0s28 34 42 0 28-34 42 0 28 34 34 12"/><path d="M20 78c14-30 28-30 42 0s28 30 42 0 28-30 42 0"/><circle cx="100" cy="40" r="5"/></svg>';
  return '<svg '+common+'><path d="M52 40h56a16 16 0 0 1 16 16v108H68a16 16 0 0 1-16-16z"/><path d="M124 56h24v108H68"/><path d="M70 74h36M70 94h36M70 114h24"/></svg>';
}
