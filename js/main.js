onload = function () {
  var c = setTimeout(function () {
    document.body.classList.remove("not-loaded");

    // Create fireflies
    createFireflies();

    // Music toggle
    initMusic();

    // Wait for flowers to bloom, then show text
    setTimeout(function () {
      typeWriter('title', 'Happy Women\u2019s Day \uD83C\uDF38', 150, function () {
        setTimeout(function () {
          typeWriter('subtitle', 'T\u1eeb m\u1ed9t ng\u01b0\u1eddi lu\u00f4n ngh\u0129 \u0111\u1ebfn b\u1ea1n...', 80, function () {
            launchConfetti();
          });
        }, 500);
      });
    }, 4000);

    clearTimeout(c);
  }, 1000);
};

function initMusic() {
  var toggle = document.getElementById('music-toggle');
  var audio = document.getElementById('bg-music');
  var icon = document.getElementById('music-icon');
  if (!toggle || !audio) return;

  // Auto-play music on load
  audio.volume = 0.5;
  audio.play().then(function () {
    icon.textContent = '🔊';
    toggle.classList.add('playing');
  }).catch(function () {
    // Autoplay blocked by browser — wait for first user interaction
    function playOnInteraction() {
      audio.play().then(function () {
        icon.textContent = '🔊';
        toggle.classList.add('playing');
      }).catch(function () {});
      document.removeEventListener('click', playOnInteraction);
      document.removeEventListener('touchstart', playOnInteraction);
    }
    document.addEventListener('click', playOnInteraction);
    document.addEventListener('touchstart', playOnInteraction);
  });

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    if (audio.paused) {
      audio.play().then(function () {
        icon.textContent = '🔊';
        toggle.classList.add('playing');
      }).catch(function () {});
    } else {
      audio.pause();
      icon.textContent = '🔇';
      toggle.classList.remove('playing');
    }
  });
}

function typeWriter(elementId, text, speed, callback) {
  var el = document.getElementById(elementId);
  var chars = Array.from(text);
  var i = 0;
  function type() {
    if (i < chars.length) {
      el.textContent += chars[i];
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  type();
}

function createFireflies() {
  var container = document.getElementById('fireflies');
  if (!container) return;
  for (var i = 0; i < 20; i++) {
    var firefly = document.createElement('div');
    firefly.className = 'firefly';
    firefly.style.left = Math.random() * 100 + '%';
    firefly.style.top = Math.random() * 80 + '%';
    var floatDelay = (Math.random() * 5).toFixed(1);
    var glowDelay = (Math.random() * 2).toFixed(1);
    firefly.style.animationDelay = floatDelay + 's, ' + glowDelay + 's';
    var floatDuration = (5 + Math.random() * 10).toFixed(1);
    var glowDuration = (1.5 + Math.random() * 2).toFixed(1);
    firefly.style.animationDuration = floatDuration + 's, ' + glowDuration + 's';
    container.appendChild(firefly);
  }
}

function launchConfetti() {
  var canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '1000';

  var pieces = [];
  var colors = ['#ff6b9d', '#c39bd3', '#ffd700', '#ff69b4', '#ffb6c1', '#dda0dd', '#f0e68c'];

  for (var i = 0; i < 100; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 8 + 4,
      h: Math.random() * 4 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 3 + 1,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.2,
      drift: (Math.random() - 0.5) * 2,
      opacity: 1
    });
  }

  var frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var active = false;

    for (var j = 0; j < pieces.length; j++) {
      var p = pieces[j];
      if (p.opacity <= 0) continue;
      active = true;
      p.y += p.speed;
      p.x += p.drift;
      p.angle += p.spin;

      if (frame > 120) {
        p.opacity -= 0.01;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    frame++;
    if (active) {
      requestAnimationFrame(animate);
    } else {
      canvas.remove();
    }
  }
  animate();
}