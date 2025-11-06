(() => {
  'use strict';
  const text =
    'ได้รับทุนอุดหนุนจากโครงการการแข่งขันพัฒนาโปรแกรมคอมพิวเตอร์แห่งประเทศไทย ครั้งที่ 27 จากสำนักงานพัฒนาวิทยาศาสตร์และเทคโนโลยีแห่งชาติ';
  let index = 0;
  let typeTextEl;

  function typeWriter(done) {
    if (index < text.length) {
      const ch = text.charAt(index);
      typeTextEl.innerHTML +=
        ch === '\n' ? '<br>&nbsp;&nbsp;&nbsp;&nbsp;' : ch;
      index++;
      setTimeout(() => typeWriter(done), 60);
    } else if (done) {
      done();
    }
  }

  function wrapLettersIn(selector) {
    document.querySelectorAll(selector).forEach((el) => {
      const chars = [...el.textContent];
      el.textContent = '';
      chars.forEach((c) => {
        const span = document.createElement('span');
        span.classList.add('glow-letter');
        span.textContent = c;
        el.appendChild(span);
      });
    });
  }

  const backgroundGrid = document.querySelector('.background-grid');
  const blockSize = 25;
  const gapSize = 1;
  let cols, rows, blocks = [];

  function createGridBlocks() {
    if (!backgroundGrid) return;
    cols = Math.ceil(window.innerWidth / (blockSize + gapSize));
    rows = Math.ceil(window.innerHeight / (blockSize + gapSize));
    backgroundGrid.style.gridTemplateColumns = `repeat(${cols}, ${blockSize}px)`;
    backgroundGrid.style.gridAutoRows = `${blockSize}px`;
    backgroundGrid.innerHTML = '';
    blocks = [];

    for (let i = 0; i < cols * rows; i++) {
      const block = document.createElement('div');
      block.classList.add('block');
      backgroundGrid.appendChild(block);
      blocks.push(block);
    }
  }

  function setupMouseGridHighlight() {
    let isMouseDown = false;

    window.addEventListener('mousedown', (e) => {
      if (e.button === 1) {
        e.preventDefault();
        blocks.forEach((b) => b.classList.remove('hovered', 'locked'));
      } else if (e.button === 0) {
        isMouseDown = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        isMouseDown = false;
      }
    });

    window.addEventListener('mousemove', (e) => {
      const col = Math.floor(e.clientX / (blockSize + gapSize));
      const row = Math.floor(e.clientY / (blockSize + gapSize));
      for (let r = row; r <= row + 1; r++) {
        for (let c = col; c <= col + 1; c++) {
          if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
          const i = r * cols + c;
          const block = blocks[i];
          if (!block) continue;
          block.classList.add('hovered');

          if (isMouseDown) {
            block.classList.add('locked');
          } else {
            setTimeout(() => block.classList.remove('hovered'), 200);
          }
        }
      }
    });
  }

  function setupGlowLettersHover() {
    window.addEventListener('mousemove', (e) => {
      const { clientX: mx, clientY: my } = e;
      const radius = 10;
      document.querySelectorAll('.glow-letter').forEach((span) => {
        const rect = span.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mx - cx, my - cy);
        span.classList.toggle('hover-glow', dist <= radius);
      });
    });
  }

  function setupTogglePassword() {
    const toggle = document.getElementById('togglePassword');
    if (!toggle) return;

    const pwd = document.getElementById('Password');
    toggle.addEventListener('click', () => {
      if (!pwd) return;
      const isPwd = pwd.type === 'password';
      pwd.type = isPwd ? 'text' : 'password';
      toggle.classList.toggle('fa-eye');
      toggle.classList.toggle('fa-eye-slash');
    });
  }

  function setupSignupButton() {
    const signupBtn = document.querySelector('.button-Sign');
    if (!signupBtn) return;

    let clickedOnce = false;
    let timeoutId = null;

    signupBtn.addEventListener('click', function () {
      if (!clickedOnce) {
        clickedOnce = true;
        signupBtn.classList.add('login-signup-active');
        timeoutId = setTimeout(() => {
          signupBtn.classList.remove('login-signup-active');
          void signupBtn.offsetWidth;

          clickedOnce = false;
          timeoutId = null;
        }, 5000);

      } else {
        if (timeoutId) {
          clearTimeout(timeoutId);
          timeoutId = null;
          window.location.href = 'sign.html';
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    typeTextEl = document.getElementById('typeText');

    createGridBlocks();
    setupMouseGridHighlight();
    window.addEventListener('resize', createGridBlocks);

    setupTogglePassword();
    setupGlowLettersHover();
    setupSignupButton();

    typeWriter(() => {
      wrapLettersIn('#Login');
      wrapLettersIn('.Topic-purpose');
      wrapLettersIn('#loginBtn');
      wrapLettersIn('.button-Sign');
    });
  });
})();
