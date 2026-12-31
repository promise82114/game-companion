const shapes = {
  all:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  coin:'<circle cx="12" cy="12" r="8"/><path d="M9 9h6v6H9z"/>',
  'peace-level':'<path d="M4 20V15h5v-4h5V7h6v13zM7 9V4m-2 2 2-2 2 2"/>',
  'peace-reward':'<path d="M4 10h16v4H4zm2 4v6h12v-6m-6-4v10m0-10C5 10 5 4 8 4c2 0 4 6 4 6Zm0 0c7 0 7-6 4-6-2 0-4 6-4 6Z"/>',
  waymark:'<path d="M12 3 8 8v10h8V8zm-7 17h14m-7-12v6"/>',
  exchange:'<path d="M3 8h18l-9-5zM6 8v10m12-10v10M3 21h18M8 14h8m-6-2-2 2 2 2m4-4 2 2-2 2"/>',
  officer:'<circle cx="12" cy="7.5" r="3"/><path d="M4 20v-2.5a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5V20zM9 17h6"/>',
  bond:'<path d="M3 5h12v8H8l-4 3v-3H3zm15 4h3v8h-2v3l-4-3h-4m-5-8h6"/>',
  letter:'<path d="M3 6h18v12H3zm1 1 8 6 8-6"/>',
  request:'<path d="M6 3h12v18H6zm3 5h6m-6 4h4m-4 4 2 2 4-4"/>',
  training:'<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="m11 13 8-8m-4 0h4v4"/>',
  weapon:'<path d="m4 20 6-6m-3-3 6 6m-4-4 8-9 4-1-1 4-9 8"/>',
  art:'<path d="m4 20 5-5m-2-2 4 4m-2-2 8-8 3 3-7 7m3-14v2m4-1 1-1m-1 4h2"/>',
  accessory:'<path d="m12 7 5 4-5 8-5-8zm-2-1a2 2 0 1 1 4 0m-7 5h10"/>',
  mount:'<path d="M7 20v-4l3-3-3 1-3-2 6-7V3l3 2c5 0 7 3 7 7v8zM7 17h13m-8-8h.1"/>',
  tactic:'<path d="M4 6h4v4H4zm12 0h4v4h-4zM4 15h4v4H4zm12 0h4v4h-4zM8 8h8m-8 9h8m-4-9v9"/>',
  companion:'<circle cx="8" cy="8" r="3"/><path d="M2.5 20v-2a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v2M15 5a3 3 0 0 1 0 6m1 3h1a4 4 0 0 1 4 4v2"/>',
  'weapon-win':'<path d="m3 20 5-5m-2-2 4 4m-2-2 8-10 4-1-1 4-5 6m0 4 2 2 5-5"/>',
  record:'<path d="M3 5h6l3 2 3-2h6v14h-6l-3 2-3-2H3zm9 2v14m-6-11h2m8 0h2m-12 4h2m8 0h2"/>',
  music:'<path d="M9 17V6l11-2v11M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
  mission:'<path d="M5 21V4h13l-3 4 3 4H5m-2 9h5"/>',
  'training-ground':'<path d="M3 20h18M5 20v-8m14 8v-8M3 12h18l-9-7zm6 8v-4h6v4"/>',
  secret:'<path d="M3 12c3-4 6-6 9-6s6 2 9 6c-3 4-6 6-9 6s-6-2-9-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  outfit:'<path d="m8 4-5 4 3 5 2-2v9h8v-9l2 2 3-5-5-4-4 4z"/>',
  challenge:'<path d="M3 20 11 5l3 6 2-3 5 12zm6-1 2-4 2 4"/>',
  trophy:'<path d="M8 4h8v7a4 4 0 0 1-8 0zm0 2H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 2v5m-4 0h8"/>',
  battle:'<path d="m4 20 7-7m-3-2 5 5m-3-3 7-8 4-1-1 4-7 7m0-5 4 4m-1 2 3 3M7 10 4 7 3 3l4 1 3 3"/>',
  fate:'<path d="M12 21v-7a5 5 0 0 0-5-5H4m3-3L4 9l3 3m5 3a6 6 0 0 1 6-6h2m-3-3 3 3-3 3"/>'
};

const trophyMarks = {
  platinum:'<path d="m12 6 2.4 3-2.4 3-2.4-3z" fill="currentColor" stroke="none"/>',
  gold:'<path d="m12 6 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill="currentColor" stroke="none"/>',
  silver:'<path d="M10.5 8h3m-3 2.5h3" stroke-width="1.25"/>',
  bronze:'<circle cx="12" cy="9.5" r="1.4" fill="currentColor" stroke="none"/>'
};

export const hasKindIcon = kind => Object.hasOwn(shapes,kind);
export function kindIcon(kind,label='',tier='') {
  if (!hasKindIcon(kind)) return '';
  const graded=kind==='trophy'&&Object.hasOwn(trophyMarks,tier);
  return '<svg class="kind-icon" data-kind-icon="'+kind+'"'+(graded?' data-trophy-tier="'+tier+'"':'')+
    ' viewBox="0 0 24 24" fill="none" stroke="currentColor" '+
    'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false" '+
    (label?'role="img"><title>'+label+'</title>':'aria-hidden="true">')+shapes[kind]+(graded?trophyMarks[tier]:'')+'</svg>';
}
