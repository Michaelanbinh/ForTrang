// Create twinkling stars
var starsContainer = document.getElementById('stars');
for (var i = 0; i < 80; i++) {
  var star = document.createElement('div');
  star.className = 'star';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = (Math.random() * 3).toFixed(1) + 's';
  star.style.animationDuration = (2 + Math.random() * 3).toFixed(1) + 's';
  var size = (Math.random() * 2.5 + 0.5).toFixed(1);
  star.style.width = size + 'px';
  star.style.height = size + 'px';
  starsContainer.appendChild(star);
}

// Create floating hearts
var heartsContainer = document.getElementById('floating-hearts');
var heartEmojis = ['\u2764\uFE0F', '\uD83D\uDC95', '\uD83C\uDF38', '\uD83C\uDF3A', '\uD83C\uDF37', '\u2728'];
function spawnHeart() {
  var heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left = Math.random() * 100 + '%';
  heart.style.animationDuration = (4 + Math.random() * 4).toFixed(1) + 's';
  heart.style.fontSize = (0.8 + Math.random() * 1.2).toFixed(1) + 'rem';
  heartsContainer.appendChild(heart);
  setTimeout(function () { heart.remove(); }, 8000);
}
setInterval(spawnHeart, 800);

// Typewriter for greeting
var titleEl = document.getElementById('greeting-title');
var fromEl = document.getElementById('greeting-from');
var btn = document.getElementById('greeting-btn');
var container = document.getElementById('greeting-container');

var titleText = 'Happy International\nWomen\u2019s Day \uD83C\uDF38';
var fromText = 'From Khoa An \u2014 a friend you just know';

function typeText(element, text, speed, callback) {
  var chars = Array.from(text);
  var i = 0;
  function type() {
    if (i < chars.length) {
      if (chars[i] === '\n') {
        element.innerHTML += '<br>';
      } else {
        element.innerHTML += chars[i];
      }
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  type();
}

// Start typing after a brief pause
setTimeout(function () {
  typeText(titleEl, titleText, 80, function () {
    setTimeout(function () {
      fromEl.classList.add('visible');
      typeText(fromEl, fromText, 50, function () {
        setTimeout(function () {
          btn.classList.add('visible');
        }, 400);
      });
    }, 500);
  });
}, 800);

// Button click - navigate to envelope
btn.addEventListener('click', function () {
  container.classList.add('fade-out');
  setTimeout(function () {
    window.location.href = 'envelope.html';
  }, 1000);
});