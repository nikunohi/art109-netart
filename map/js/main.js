let hpWarning = document.querySelector("#hp-warning");
const meadowAudio = document.getElementById("meadowAudio");




const rat = document.createElement('div');
rat.id = 'drag-rat';
rat.textContent = '🐀';
rat.setAttribute('draggable', 'true');

Object.assign(rat.style, {
  position: 'fixed',
  left: '50%',
  bottom: '24px',
  transform: 'translateX(-50%)',
  width: '72px',
  height: '72px',
  borderRadius: '9999px',
  display: 'grid',
  placeItems: 'center',
  fontSize: '36px',
  background: 'white',
  border: '2px solid #888',
  boxShadow: '0 6px 20px rgba(0, 0, 0, .2)',
  cursor: 'grab',
  userSelect: 'none',
  zIndex: '9999'
});

document.body.appendChild(rat);

const dropTarget = document.querySelector('.square');

rat.addEventListener('dragstart', (e) => {
  e.dataTransfer.setData('text/plain', rat.id);
  e.dataTransfer.effectAllowed = 'move';
  rat.style.opacity = '.7';
  rat.style.cursor = 'grabbing';
});

rat.addEventListener('dragend' , () => {
  rat.style.opacity = '1';
  rat.style.cursor = 'grab';
});

['dragenter', 'dragover'].forEach(type => {
  dropTarget.addEventListener(type, (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    dropTarget.style.outline = '6px dashed purple';
    dropTarget.style.outlineOffset = '8px';
  });
});

['dragleave', 'drop'].forEach(type => {
  dropTarget.addEventListener(type, () => {
    dropTarget.style.outline = 'none';
  });
});

dropTarget.addEventListener('drop', (e) => {
  e.preventDefault();
  const id = e.dataTransfer.getData('text/plain');
  if (id === 'drag-rat') {
    dropTarget.appendChild(rat);
    Object.assign(rat.style, {
      position: 'static',
      width: '64px',
      height: '64px',
      fontSize: '32px',
      boxShadow: 'none',
      border: 'none',
      background: 'transparent',
      cursor: 'default'
    });
    window.location.href = '../../animal-bonanza/index.html';
  }
});


hpWarning.addEventListener("click", function () {
  alert("Loud sounds may play! Make sure to keep your volume down!")
});



window.addEventListener("load", function () {
  playBackgroundAudio();
});


function playBackgroundAudio() {
  meadowAudio.volume = 0.5;
  meadowAudio.loop = true;

  meadowAudio.play().catch(err => {
    console.log("Autoplay blocked:", err);
  });
}

document.body.addEventListener("mousedown", function () {
  playBackgroundAudio();
}, { once: true });

