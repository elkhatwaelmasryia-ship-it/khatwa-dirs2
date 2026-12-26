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
  question:'<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1.9-1.1 1.6v.3"/><circle cx="12" cy="17" r=".9"/>',
  send:'<path d="M4.5 12 20 4.5 15.5 20 12 13.5z"/><path d="M12 13.5 20 4.5"/>',
  spark:'<path d="M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  doc:'<path d="M7 3.5h7l4.5 4.5v12.5H7z"/><path d="M14 3.5V8h4.5"/><path d="M9.5 12.5h5M9.5 16h5"/>',
  trash:'<path d="M4.5 7h15"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l1 12.5h9L17.5 7"/>',
  shield:'<path d="M12 3.5 19 6v6c0 4.2-3 7-7 8.5-4-1.5-7-4.3-7-8.5V6z"/><path d="m9 12 2 2 4-4"/>',
  target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
  apple:'<path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09z"/>',
  google:'<path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>',
  phone:'<path d="M6 3.5h4l1.5 4-2.2 1.6a12 12 0 0 0 5.6 5.6l1.6-2.2 4 1.5v4a1.6 1.6 0 0 1-1.8 1.6C10.9 18.9 5.1 13.1 4.4 5.3A1.6 1.6 0 0 1 6 3.5z"/>',
  mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m4.5 8 7.5 5 7.5-5"/>',
  history:'<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4.5V8h3.5"/><path d="M12 8.5V12l3 1.8"/>'
};
function icon(name, size){
  const p = ICONS[name] || ICONS.question;
  const s = size || 20;
  return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
}
function solid(name, size){
  const p = ICONS[name] || ICONS.question;
  const s = size || 20;
  return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+p+'</svg>';
}

/* ---------- رسومات أغلفة الكورسات ---------- */
function art(kind){
  const common = 'class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  if(kind === 'orbit') return '<svg '+common+'><ellipse cx="100" cy="100" rx="86" ry="34" transform="rotate(-24 100 100)"/><ellipse cx="100" cy="100" rx="86" ry="34" transform="rotate(28 100 100)"/><circle cx="100" cy="100" r="17"/><circle cx="176" cy="72" r="6"/><circle cx="30" cy="132" r="4.5"/></svg>';
  if(kind === 'hex') return '<svg '+common+'><path d="M100 26 162 62v76l-62 36-62-36V62z"/><path d="M100 62 138 84v44l-38 22-38-22V84z"/><circle cx="100" cy="106" r="12"/><path d="M100 26v36M162 62l-24 22M38 62l24 22"/></svg>';
  if(kind === 'cell') return '<svg '+common+'><circle cx="100" cy="100" r="72"/><circle cx="100" cy="100" r="40"/><circle cx="106" cy="94" r="13"/><path d="M28 100c14-12 26-12 40 0s26 12 40 0 26-12 40 0"/><path d="M44 60c10-8 20-8 30 0"/></svg>';
  if(kind === 'code') return '<svg '+common+'><path d="M70 62 40 100l30 38"/><path d="M130 62l30 38-30 38"/><path d="M112 54 88 146"/><rect x="24" y="24" width="152" height="152" rx="26" opacity=".45"/></svg>';
  if(kind === 'wave') return '<svg '+common+'><path d="M20 120c14-34 28-34 42 0s28 34 42 0 28-34 42 0 28 34 34 12"/><path d="M20 78c14-30 28-30 42 0s28 30 42 0 28-30 42 0"/><circle cx="100" cy="40" r="5"/></svg>';
  if(kind === 'lang') return '<svg '+common+'><path d="M46 44h64v52H72l-18 16V96H46z"/><path d="M96 74h58v50h-16v14l-16-14H96z"/><path d="M58 62h40M58 76h26M108 90h34M108 104h22"/></svg>';
  return '<svg '+common+'><path d="M52 40h56a16 16 0 0 1 16 16v108H68a16 16 0 0 1-16-16z"/><path d="M124 56h24v108H68"/><path d="M70 74h36M70 94h36M70 114h24"/></svg>';
}

/* ---------- علامات طرق الدفع ---------- */
function payMark(kind){
  if(kind === 'visa') return '<span class="wm" style="font-style:italic;letter-spacing:-.6px">VISA</span>';
  if(kind === 'mc') return '<svg viewBox="0 0 26 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="8" r="5.4"/><circle cx="16" cy="8" r="5.4"/></svg>';
  if(kind === 'applepay') return '<svg viewBox="0 0 24 24" fill="currentColor" style="width:12px;height:12px" aria-hidden="true">'+ICONS.apple+'</svg><span class="wm" style="margin-inline-start:3px">Pay</span>';
  if(kind === 'vodafone') return '<svg viewBox="0 0 26 16" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="13" cy="8" r="6.6"/><path d="M14.7 4.6c-2.3.6-3.7 2.8-3.3 5.1.3 1.9 2 3.2 3.9 2.9" stroke-linecap="round"/></svg>';
  if(kind === 'fawry') return '<span class="wm">fawry</span>';
  if(kind === 'instapay') return '<span class="wm">instaPay</span>';
  if(kind === 'telda') return '<span class="wm" style="letter-spacing:-.5px">telda</span>';
  return '<span class="wm">'+kind+'</span>';
}
