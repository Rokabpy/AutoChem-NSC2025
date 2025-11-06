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

  function setupTogglePassword() {
    const toggles = document.querySelectorAll('.toggle-password');
    toggles.forEach(toggle => {
      toggle.addEventListener('click', () => {
        const targetId = toggle.getAttribute('data-target');
        const pwd = document.getElementById(targetId);
        if (!pwd) return;
        const isPwd = pwd.type === 'password';
        pwd.type = isPwd ? 'text' : 'password';
        toggle.classList.toggle('fa-eye');
        toggle.classList.toggle('fa-eye-slash');
      });
    });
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
    let isMiddleMouseDown = false;

    window.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        isMouseDown = true;
      } else if (e.button === 1) {
        isMiddleMouseDown = true;
        blocks.forEach(b => b.classList.remove('hovered', 'locked'));
        e.preventDefault();
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        isMouseDown = false;
      } else if (e.button === 1) {
        isMiddleMouseDown = false;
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
          } else if (!isMouseDown && !isMiddleMouseDown) {
            block.classList.remove('locked');
            setTimeout(() => block.classList.remove('hovered'), 200);
          }
        }
      }
    });
  }

  function setupSignupButton() {
    const signupBtn = document.querySelector('.button-Sign');
    if (!signupBtn) return;

    let clickedOnce = false;
    signupBtn.addEventListener('click', () => {
      if (clickedOnce) {
        window.location.href = 'sign.html';
      } else {
        clickedOnce = true;
        signupBtn.classList.add('login-signup-active');
        setTimeout(() => {
          clickedOnce = false;
          signupBtn.classList.remove('login-signup-active');
        }, 600);
      }
    });
  }

  function setupGlowLettersHover() {
    document.querySelectorAll('.glow-letter').forEach(span => {
      span.addEventListener('mouseenter', () => {
        span.classList.add('hover-glow');
      });
      span.addEventListener('mouseleave', () => {
        span.classList.remove('hover-glow');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    typeTextEl = document.getElementById('typeText');
    createGridBlocks();
    setupMouseGridHighlight();
    window.addEventListener('resize', createGridBlocks);
    setupTogglePassword();
    setupSignupButton();
    setupLoginButton();
    typeWriter(() => {
      wrapLettersIn('#Sign-Up');
      wrapLettersIn('.Topic-purpose');
      wrapLettersIn('.button-Continue');
      wrapLettersIn('.button-Sign');
      setupGlowLettersHover();
    });
  });
})();

function setupLoginButton() {
  const loginBtn = document.querySelector('.button-Sign');
  if (!loginBtn) return;
  let clickedOnce = false;
  loginBtn.addEventListener('click', () => {
    if (clickedOnce) {
      window.location.href = 'index.html';
    } else {
      clickedOnce = true;
      loginBtn.classList.add('login-signup-active');
      setTimeout(() => {
        clickedOnce = false;
        loginBtn.classList.remove('login-signup-active');
      }, 600);
    }
  });
}

document.getElementById('text-Already').addEventListener('click', () => {
  window.location.href = 'index.html';
});