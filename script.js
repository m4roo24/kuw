// Release moment: 20 January 2027 at 00:00 in Iraq (UTC+3).
const releaseAt = new Date('2027-01-19T21:00:00.000Z').getTime();
const ids = ['days', 'hours', 'minutes', 'seconds'];

function tick() {
  const remaining = releaseAt - Date.now();
  if (remaining <= 0) {
    ids.forEach((id) => {
      document.getElementById(id).textContent = id === 'days' ? '000' : '00';
    });
    document.getElementById('status').textContent = 'RELEASE DAY — DOWNLOAD DETAILS COMING SOON';
    return;
  }

  const values = [
    Math.floor(remaining / 86400000),
    Math.floor(remaining / 3600000) % 24,
    Math.floor(remaining / 60000) % 60,
    Math.floor(remaining / 1000) % 60
  ];

  ids.forEach((id, index) => {
    document.getElementById(id).textContent = String(values[index]).padStart(index === 0 ? 3 : 2, '0');
  });
}

tick();
setInterval(tick, 1000);
document.getElementById('year').textContent = new Date().getFullYear();
