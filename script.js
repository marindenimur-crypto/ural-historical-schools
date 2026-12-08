const modalData = {
  state: {
    title: "Государственная школа",
    body: `<p>В российской историографии XIX века государственно-правовое направление подчёркивало значение государства, политических институтов и права в историческом развитии общества.</p><p><b>Среди представителей:</b> Сергей Михайлович Соловьёв, Константин Дмитриевич Кавелин, Борис Николаевич Чичерин. Их взгляды не были полностью одинаковыми, поэтому термин «государственная школа» обозначает близкую исследовательскую традицию, а не единое формальное объединение.</p><ul><li>История государственных институтов.</li><li>Роль права и политической организации.</li><li>Связь государства и общественного развития.</li></ul>`
  },
  culture: {
    title: "Историко-культурный подход",
    body: `<p>Историки, использовавшие широкий историко-культурный подход, стремились объяснить прошлое через совокупность факторов: природно-географические условия, хозяйство, культуру, социальную структуру и деятельность людей.</p><p><b>Василий Осипович Ключевский</b> уделял большое внимание географии, колонизации, хозяйственной деятельности и социальным отношениям. <b>Павел Николаевич Милюков</b> исследовал историческое развитие России с учётом социальных и культурных процессов.</p><p>Не следует считать этих авторов представителями одной строго оформленной школы: здесь речь идёт прежде всего о близких проблемных и методологических подходах.</p>`
  },
  marx: {
    title: "Марксистская историография",
    body: `<p>Марксистский подход объяснял исторические изменения через развитие материального производства, социальные отношения и борьбу общественных классов. В советский период марксизм-ленинизм стал официальной методологической основой исторической науки.</p><p><b>Михаил Николаевич Покровский</b> и <b>Борис Дмитриевич Греков</b> — заметные представители советской историографии, однако их научные взгляды и исследовательские практики различались.</p><p>При изучении советской историографии важно учитывать не только научные достижения, но и идеологические ограничения эпохи.</p>`
  }
};

const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll("[data-modal]").forEach(button => {
  button.addEventListener("click", () => {
    const data = modalData[button.dataset.modal];
    if (!data) return;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.body;
    modalBackdrop.hidden = false;
    modalClose.focus();
  });
});
function closeModal(){ modalBackdrop.hidden = true; }
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", e => { if(e.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const search = document.getElementById("sourceSearch");
const sourceItems = [...document.querySelectorAll(".source-item")];
const sourceCount = document.getElementById("sourceCount");
function filterSources(){
  const q = search.value.trim().toLocaleLowerCase("ru");
  let shown = 0;
  sourceItems.forEach(item => {
    const match = item.textContent.toLocaleLowerCase("ru").includes(q);
    item.classList.toggle("hidden", !match);
    if(match) shown++;
  });
  sourceCount.textContent = `Показано: ${shown} из ${sourceItems.length}`;
}
search.addEventListener("input", filterSources);
filterSources();
