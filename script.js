(function () {
  'use strict';

  const names = [
    'Ana Clara', 'Beatriz', 'Camila', 'Daniela', 'Eduarda',
    'Fernanda', 'Gabriela', 'Heloísa', 'Isabela', 'Júlia',
    'Larissa', 'Letícia', 'Luiza', 'Manuela', 'Marina',
    'Natália', 'Rafaela', 'Sofia', 'Valentina', 'Vitória',
    'Alice', 'Eloá', 'Lara', 'Cecília', 'Lorena',
    'Giovanna', 'Maria Clara', 'Bianca', 'Isis', 'Maitê',
    'Antônia', 'Maya', 'Sarah', 'Lavínia', 'Ayla'
  ];

  const verbs = [
    'entrou no grupo',
    'acabou de entrar',
    'entrou agora',
    'está dentro',
    'entrou na comunidade'
  ];

  const counterEl = document.getElementById('liveCounter');
  const toastContainer = document.getElementById('toastContainer');

  const seed = Math.floor(Math.random() * 60) + 98;
  let count = seed;

  counterEl.textContent = count;

  let toastTimer = null;
  let isToastVisible = false;

  function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function getRandomInterval() {
    return Math.floor(Math.random() * 12000) + 8000;
  }

  function createToast() {
    if (isToastVisible) return;

    const name = getRandomItem(names);
    const verb = getRandomItem(verbs);
    const initial = name.charAt(0);

    const toast = document.createElement('div');
    toast.className = 'toast';

    toast.innerHTML =
      '<div class="toast-avatar">' + initial + '</div>' +
      '<div class="toast-info">' +
        '<span class="toast-name">' + name + '</span>' +
        '<span class="toast-action">' + verb + '</span>' +
      '</div>';

    toastContainer.appendChild(toast);
    isToastVisible = true;

    count++;
    counterEl.textContent = count;

    toastTimer = setTimeout(function () {
      toast.classList.add('exit');
      toast.addEventListener('animationend', function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
        isToastVisible = false;
        scheduleNext();
      });
    }, 4000);
  }

  function scheduleNext() {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    var delay = getRandomInterval();
    toastTimer = setTimeout(createToast, delay);
  }

  var initialDelay = Math.floor(Math.random() * 5000) + 3000;
  toastTimer = setTimeout(createToast, initialDelay);
})();
