document.addEventListener('DOMContentLoaded', function() {

  // -------- 3. Таймер обратного отсчёта --------

  (function () {
    const input = document.getElementById('cd-input');
    const display = document.getElementById('cd-display');
    const btnStart = document.getElementById('cd-start');
    const btnPause = document.getElementById('cd-pause');
    const btnReset = document.getElementById('cd-reset');

    let total = Number(input.value) || 0;
    let remaining = total;
    let intervalId = null;

    function format(sec) {
      const s = String(sec % 60).padStart(2, '0');
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      return m + ':' + s;
    }

    function update() {
      display.textContent = format(remaining);
    }

    input.addEventListener('change', function () {
      if (intervalId) return;
      total = Number(input.value) || 0;
      remaining = total;
      update();
    });

    btnStart.addEventListener('click', function () {
      if (intervalId || remaining <= 0) return;
      intervalId = setInterval(function () {
        remaining -= 1;
        if (remaining <= 0) {
          remaining = 0;
          clearInterval(intervalId);
          intervalId = null;
        }
        update();
      }, 1000);
    });

    btnPause.addEventListener('click', function () {
      if (!intervalId) return;
      clearInterval(intervalId);
      intervalId = null;
    });

    btnReset.addEventListener('click', function () {
      clearInterval(intervalId);
      intervalId = null;
      remaining = total = Number(input.value) || 0;
      update();
    });

    update();
  })();

  // -------- 5. Аккордеон --------

  (function () {
    const headers = document.querySelectorAll('#accordion .accordion-header');

    headers.forEach(function (header) {
      header.addEventListener('click', function () {
        const item = header.parentElement;
        const content = item.querySelector('.accordion-content');
        const isOpen = header.classList.contains('active');

        // закрываем все
        document.querySelectorAll('#accordion .accordion-header').forEach(function (h) {
          h.classList.remove('active');
        });
        document.querySelectorAll('#accordion .accordion-content').forEach(function (c) {
          c.style.maxHeight = null;
        });

        // если был закрыт — открыть
        if (!isOpen) {
          header.classList.add('active');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  })();

  // -------- 6. Модальное окно --------

  (function () {
    const openBtn = document.getElementById('open-modal');
    const backdrop = document.getElementById('modal-backdrop');
    const closeBtn = document.getElementById('modal-close');

    function openModal() {
      backdrop.classList.add('open');
    }

    function closeModal() {
      backdrop.classList.remove('open');
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal();
      }
    });
  })();

  // -------- 8. Вкладки (Tabs) --------

  (function () {
    const buttons = document.querySelectorAll('#tabs-example .tab-button');
    const panels = document.querySelectorAll('#tabs-example .tab-panel');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-tab');

        buttons.forEach(function (b) {
          b.classList.remove('active');
        });
        panels.forEach(function (p) {
          p.classList.remove('active');
        });

        btn.classList.add('active');
        const panel = document.getElementById(target);
        if (panel) {
          panel.classList.add('active');
        }
      });
    });
  })();

  // -------- 12. Toast уведомление --------

  (function () {
    const btn = document.getElementById('show-toast');
    const container = document.getElementById('toast-container');

    function showToast(message, duration) {
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = message;
      container.appendChild(toast);

      // небольшая задержка, чтобы сработала анимация
      requestAnimationFrame(function () {
        toast.classList.add('show');
      });

      setTimeout(function () {
        toast.classList.remove('show');
        setTimeout(function () {
          container.removeChild(toast);
        }, 200);
      }, duration || 3000);
    }

    btn.addEventListener('click', function () {
      showToast('Это пример toast‑уведомления', 3000);
    });
  })();

  // -------- 16. Выпадающее меню --------

  (function () {
    const toggle = document.getElementById('dropdown-toggle');
    const menu = document.getElementById('dropdown-menu');
    const selected = document.getElementById('dropdown-selected');

    function closeMenu() {
      menu.classList.remove('open');
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      menu.classList.toggle('open');
    });

    menu.addEventListener('click', function (e) {
      const item = e.target.closest('.dropdown-item');
      if (!item) return;
      const value = item.getAttribute('data-value');
      selected.textContent = 'Вы выбрали: ' + item.textContent.trim() + ' (value=' + value + ')';
      closeMenu();
    });

    document.addEventListener('click', function () {
      closeMenu();
    });
  })();

  // -------- 17. Оценка (звёздочки) --------

  (function () {
    const rating = document.getElementById('rating');
    const output = document.getElementById('rating-value');

    rating.addEventListener('change', function (e) {
      const value = rating.querySelector('input:checked')?.value || 0;
      output.textContent = 'Оценка: ' + value;
    });
  })();

}); // конец DOMContentLoaded
