const $ = (id) => document.getElementById(id);

const elemenTime = $('current-time');
const formTugas = $('task-form');
const inputTextArea = $('task-input');
const inputLevelPrioritas = $('task-priority');
const inputDeadline = $('task-deadline');
const tombolHapusSemua = $('btn-delete-all');
const wadahListToDo = $('todo-list-container');
const wadahListDone = $('done-list-container');

const optionsTanggalLengkap = { 
  weekday: 'long', 
  day: 'numeric', 
  month: 'long', 
  year: 'numeric' 
};

let semuaTugas = [];

function gambarUlangList() {
  let htmlToDo = '';
  let htmlDone = '';
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);

  for (let i = 0; i < semuaTugas.length; i++) {
    const tugas = semuaTugas[i];

    const isDone = tugas.statusSelesai;
    const isOverdue = tugas.tenggatWaktu && !isDone && tugas.tenggatWaktu < hariIni;
    
    const infoDeadline = tugas.tenggatWaktu 
      ? ` (Deadline: ${tugas.tenggatWaktu.toLocaleDateString('id-ID', optionsTanggalLengkap)})` 
      : '';
    
    const infoWaktu = tugas.waktuDibuat.toLocaleDateString('id-ID', optionsTanggalLengkap);

    let pClass = ''; 
    if (isDone) {
      pClass = 'task-text-done';
    } else if (isOverdue) {
      pClass = 'task-text-overdue';
    }
    
    const checkedAttr = isDone ? 'checked' : '';

    const itemHTML = `
      <li class="task-item">
        <input type="checkbox" data-index="${i}" ${checkedAttr}>
        <p class="${pClass}">
          ${tugas.teks} [${tugas.prioritas}] (Dibuat: ${infoWaktu})${infoDeadline}
        </p>
        <button class="btn-delete-item" data-index="${i}">Hapus</button>
      </li>
    `;

    htmlToDo += itemHTML;

    if (isDone) {
      htmlDone += itemHTML;
    }
  }

  wadahListToDo.innerHTML = htmlToDo;
  wadahListDone.innerHTML = htmlDone;
}

function saatListDiklik(event) {
  const targetKlik = event.target; 
  const indexTugas = targetKlik.dataset.index; 

  if (indexTugas === undefined) return;

  if (targetKlik.type === 'checkbox') {
    semuaTugas[indexTugas].statusSelesai = !semuaTugas[indexTugas].statusSelesai;
  }
  if (targetKlik.classList.contains('btn-delete-item')) {
    semuaTugas.splice(indexTugas, 1);
  }
  
  gambarUlangList();
}

formTugas.addEventListener('submit', (event) => {
  event.preventDefault(); 
  
  const teks = inputTextArea.value;
  const prioritas = inputLevelPrioritas.value;
  const deadlineValue = inputDeadline.value; 

  if (!teks.trim()) {
    return; 
  }

  let tenggatWaktu = null; 
  if (deadlineValue) {
    tenggatWaktu = new Date(deadlineValue);
    tenggatWaktu.setHours(0, 0, 0, 0);
  }
  
  const tugasBaru = { 
    teks, 
    prioritas, 
    statusSelesai: false, 
    waktuDibuat: new Date(), 
    tenggatWaktu 
  };

  semuaTugas.push(tugasBaru);
  formTugas.reset(); 
  gambarUlangList();
});

tombolHapusSemua.addEventListener('click', () => {
  semuaTugas = []; 
  gambarUlangList(); 
});

wadahListToDo.addEventListener('click', saatListDiklik);
wadahListDone.addEventListener('click', saatListDiklik);

const sekarang = new Date();
elemenTime.textContent = 'Waktu : ' + sekarang.toLocaleDateString('id-ID', optionsTanggalLengkap);