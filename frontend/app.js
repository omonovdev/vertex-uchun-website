const API = 'http://127.0.0.1:8000/api';

const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function avatar(person) {
  if (person.photo) {
    return `<img src="${esc(person.photo)}" alt="${esc(person.name)}" loading="lazy">`;
  }
  const initials = person.name.split(' ').map((word) => word[0]).join('');
  return `<span class="initials" aria-hidden="true">${esc(initials)}</span>`;
}

const teacherCard = (t) => `
  <article class="teacher">
    <div class="photo">${avatar(t)}</div>
    <h3>${esc(t.name)}</h3>
    <p>${esc(t.subject)}</p>
  </article>`;

const studentCard = (s) => `
  <article class="student">
    <div class="who">${avatar(s)}<h3>${esc(s.name)}</h3></div>
    <span>${esc(s.grade)}</span>
    <span>${s.teacher ? esc(s.teacher) : 'Biriktirilmagan'}</span>
  </article>`;

async function load(name, box, card, emptyText) {
  box.innerHTML = '<p class="note">Yuklanmoqda...</p>';
  try {
    const res = await fetch(`${API}/${name}/`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = (await res.json())[name];
    box.innerHTML = items.length ? items.map(card).join('') : `<p class="note">${emptyText}</p>`;
  } catch (error) {
    console.error(error);
    box.innerHTML = `<p class="note error">Server bilan bog'lanib bo'lmadi. Backend ishlayaptimi?</p>`;
  }
}

load('teachers', document.getElementById('teacher-list'), teacherCard, `Hali o'qituvchi qo'shilmagan.`);
load('students', document.getElementById('student-list'), studentCard, `Hali o'quvchi qo'shilmagan.`);
