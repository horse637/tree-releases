// names and explanations are the ones from the real menu
const MODULES = {
  Combat: [
    ['Aim Assist', "Helps your crosshair follow the person you're fighting", 1],
    ['Kill Aura', 'Attacks people around you by itself'],
    ['Auto Clicker', 'Clicks for you while you hold attack', 1],
    ['Velocity', 'Makes you take less knockback', 1],
    ['Auto Block', 'Blocks with your sword for you'],
    ['Backtrack', 'Lets you hit people where they were a moment ago', 1],
    ['Displacement', 'Turns your hits so people fly into the void, or back to you'],
    ['Reach', 'Lets you hit from further away'],
    ['Hit Select', "Skips clicks that wouldn't do damage so you keep your sprint"],
    ['Anti Fireball', 'Hits fireballs away before they reach you, your ping is counted in', 1],
    ['Auto Rod', 'Rods people who run at you, then goes right back to your sword'],
    ['Auto Bow', "Aims your bow for you and takes it out when it's worth it"],
  ],
  Movement: [
    ['Sprint', 'Always sprints for you', 1],
    ['Scaffold', 'Places blocks under you as you walk'],
    ['Legit Scaffold', 'Shifts at the edge for you while you speed bridge', 1],
    ['Clutch', 'Places blocks under you when you get knocked off', 1],
    ['Safe Walk', 'Stops you from walking off edges'],
    ['Stasis', 'Freezes you in the air'],
    ['Inventory Move', 'Walk while a chest or your inventory is open'],
    ['No Slowdown', 'No slowdown while you eat or block'],
  ],
  Player: [
    ['Shop Loadouts', 'Buys a whole set of things in the Bed Wars shop with one click', 1],
    ['Instant Shop', 'Buys the moment you click in the Bed Wars shop, no waiting for your ping', 1],
    ['Auto Block In', 'Surrounds you with blocks'],
    ['Bed Defender', 'Builds your bed defense with one key and repairs it after a fireball'],
    ['Auto Tool', "Swaps to the best tool in your hotbar for the block you're mining", 1],
    ['Fast Mine', 'Breaks blocks faster'],
    ['Fast Place', 'Places blocks faster while you hold right click'],
    ['Block Swap', 'Switches to your next stack of blocks when one runs out', 1],
  ],
  Render: [
    ['ESP', 'See players through walls', 1],
    ['Bed Plates', "Shows what's built around every bed and how far away it is", 1],
    ['Name Tags', 'Bigger name tags with more info', 1],
    ['Trade Indicator', 'Your health minus theirs, while you look at someone'],
    ['Trajectories', 'Shows where your shot will land'],
    ['Free Look', 'Look around without turning your head', 1],
    ['Fullbright', 'See in the dark', 1],
    ['No Hurt Cam', 'Less screen shake when you get hit'],
  ],
  Utility: [
    ['Player Stats', "Shows how good everyone is in the game you're playing", 1],
    ['Denicker', 'Finds out who nicked players really are', 1],
    ['Incoming Alerts', 'Warns you when enemies come to your bed', 1],
    ['Item Alerts', 'Tells you what enemies have in Bed Wars'],
    ['Cheater Detector', "Tells you when someone looks like they're cheating"],
    ['Game Timers', 'Seconds until the next diamonds and emeralds in Bed Wars', 1],
    ['Auto Queue', "Queues the same mode again when your game ends, and leaves maps you don't like"],
    ['Shortcuts', 'Short commands for long ones, like /2s to queue doubles', 1],
  ],
  Scripts: [
    ['Classic Duels', 'Queues and plays Classic Duels until you turn it off'],
    ['Bed Rush', 'Queues and plays Bed Rush Duels until you turn it off'],
  ],
};

const $ = id => document.getElementById(id);
const on = new Set(Object.values(MODULES).flat().filter(m => m[2]).map(m => m[0]));
let tab = 'Combat';

function el(tag, text, children = []) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  e.append(...children);
  return e;
}

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#i-' + name);
  svg.append(use);
  return svg;
}

const tabs = Object.keys(MODULES).map(name => {
  const b = el('button', '', [icon(name), name, el('small')]);
  b.type = 'button';
  b.onclick = () => { tab = name; $('search').value = ''; show(); $('rows').scrollTop = 0; };
  $('tabs').append(b);
  return b;
});

function counts() {
  Object.values(MODULES).forEach((list, i) => tabs[i].lastChild.textContent = list.filter(m => on.has(m[0])).length || '');
}

function show() {
  const find = $('search').value.trim().toLowerCase().replaceAll(' ', '');
  const list = find ? Object.values(MODULES).flat().filter(m => m[0].toLowerCase().replaceAll(' ', '').includes(find)) : MODULES[tab];
  $('title').textContent = find ? 'Search' : tab;
  const count = () => $('count').textContent = list.length ? `${list.filter(m => on.has(m[0])).length} of ${list.length} on` : '';
  tabs.forEach((b, i) => b.setAttribute('aria-pressed', !find && Object.keys(MODULES)[i] === tab));
  $('rows').replaceChildren(...list.map(([name, text]) => {
    const row = el('button', '', [el('div', '', [el('b', name), el('span', text)]), el('i')]);
    row.type = 'button';
    row.setAttribute('role', 'switch');
    row.setAttribute('aria-checked', on.has(name));
    row.onclick = () => {
      on.has(name) ? on.delete(name) : on.add(name);
      row.setAttribute('aria-checked', on.has(name));
      count();
      counts();
    };
    return row;
  }));
  if (!list.length) $('rows').append(el('p', 'Nothing here with that name'));
  count();
  counts();
}
$('search').oninput = show;
show();

// the big button is the file for this computer
const agent = navigator.userAgent;
const os = /iPhone|iPad|Android|CrOS/.test(agent) ? '' : /Mac/.test(agent) ? 'mac' : /Windows/.test(agent) ? 'windows' : /Linux/.test(agent) ? 'linux' : '';
const mine = document.querySelector(`[data-os="${os}"]`);
if (mine) {
  mine.className = 'yours';
  $('get').href = mine.href;
  $('get').textContent = 'Download for ' + mine.querySelector('b').textContent;
}

fetch('https://raw.githubusercontent.com/horse637/tree-releases/main/latest/index').then(r => r.ok ? r.text() : '').then(text => {
  const v = /^tree-lunar-([\d.]+)\.jar /m.exec(text);
  if (!v) return;
  $('version').textContent = 'Version ' + v[1];
  $('mv').textContent = v[1];
}).catch(() => {});

// a night forest made of blocks, always the same one
function forest() {
  const canvas = $('forest'), SIZE = 6;
  const w = canvas.width = Math.ceil(canvas.clientWidth / SIZE), h = canvas.height = Math.ceil(canvas.clientHeight / SIZE);
  const c = canvas.getContext('2d');
  let seed = 7;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const left = (w - 960 / SIZE) / 2 - 2;
  for (let i = 0; i < 230; i++) {
    const x = random() * 420 | 0, y = random() * 52 | 0;
    c.fillStyle = `rgba(205,220,255,${0.12 + random() * 0.5})`;
    // not behind the text
    if (y < 9 || y > 62 || x < left || x > left + 122) c.fillRect(x, y, 1, 1);
  }
  const spruce = (x, y, tall) => {
    c.fillRect(x, y - tall, 1, tall);
    for (let i = 1; i < tall - 1; i++) {
      const r = Math.min(1 + (i % 3) + (i / 5 | 0), 5);
      c.fillRect(x - r, y - tall + i, r * 2 + 1, 1);
    }
  };
  [['#2c3d68', 78, 4, 9, 8], ['#1c294a', 92, 5, 13, 11], ['#10182b', 108, 4, 17, 14]].forEach(([color, base, bumps, tall, gap], layer) => {
    c.fillStyle = color;
    let next = 0;
    for (let x = 0; x < Math.max(w, 420); x++) {
      const top = Math.round(base + Math.sin(x / (23 + layer * 9) + layer * 2) * bumps + Math.sin(x / 9 + layer) * 1.5);
      c.fillRect(x, top, 1, h);
      if (x >= next) {
        spruce(x, top, tall + (random() * 7 | 0));
        next = x + gap * (0.5 + random());
      }
    }
  });
  const fade = c.createLinearGradient(0, h - 34, 0, h);
  fade.addColorStop(0, '#11121500');
  fade.addColorStop(1, '#111215');
  c.fillStyle = fade;
  c.fillRect(0, h - 34, w, 34);
}
forest();
let last = innerWidth;
addEventListener('resize', () => { if (innerWidth !== last) { last = innerWidth; forest(); } });
