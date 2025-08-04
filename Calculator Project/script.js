let activeInput = null;

function showPad(inputId) {
  activeInput = document.getElementById(inputId);
  document.getElementById('pad').style.display = 'grid';
}

function createPad() {
  const pad = document.getElementById('pad');
  const buttons = [
    { val: '1', letters: '' }, { val: '2', letters: 'ABC' }, { val: '3', letters: 'DEF' }, { val: '-', icon: true },
    { val: '4', letters: 'GHI' }, { val: '5', letters: 'JKL' }, { val: '6', letters: 'MNO' }, { val: '↵', icon: true },
    { val: '7', letters: 'PQRS' }, { val: '8', letters: 'TUV' }, { val: '9', letters: 'WXYZ' }, { val: '⌫', icon: true },
    { val: '*#' }, { val: '0', letters: '' }, { val: '.', letters: '' }, { val: '→', special: true }
  ];

  buttons.forEach(btn => {
    const button = document.createElement('button');
    button.className = 'dialer-btn';
    if (btn.icon) button.classList.add('icon');
    if (btn.special) button.classList.add('special');
    button.innerHTML = btn.icon ? btn.val : `${btn.val}${btn.letters ? `<span class="letters">${btn.letters}</span>` : ''}`;

    button.onclick = () => {
      if (!activeInput) return;
      if (btn.val === '⌫') {
        activeInput.value = activeInput.value.slice(0, -1);
      } else if (btn.val === '→') {
        document.getElementById('pad').style.display = 'none';
      } else if (!btn.icon && !btn.special) {
        activeInput.value += btn.val;
      }
    };

    pad.appendChild(button);
  });
}

function operate(type) {
  const a = parseFloat(document.getElementById('num1').value);
  const b = parseFloat(document.getElementById('num2').value);
  let result = 0;

  if (isNaN(a) || isNaN(b)) {
    result = 'Invalid';
  } else {
    switch (type) {
      case 'add': result = a + b; break;
      case 'diff': result = a - b; break;
      case 'mul': result = a * b; break;
      case 'div': result = b !== 0 ? a / b : 'Err'; break;
      case 'mod': result = b !== 0 ? a % b : 'Err'; break;
    }
  }

  document.getElementById('result').innerText = result;
}
createPad();