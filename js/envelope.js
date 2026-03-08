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

// Envelope interaction
var envelopeContainer = document.getElementById('envelope-container');
var envelope = document.getElementById('envelope');
var tapText = document.getElementById('tap-text');
var letterText = document.getElementById('letter-text');
var scene = document.getElementById('envelope-scene');
var opened = false;

envelopeContainer.addEventListener('click', function () {
  if (opened) return;
  opened = true;

  envelope.classList.add('open');
  tapText.style.opacity = '0';

  var message = 'Hi Trang Xinh, I know I’m not the only one from Study Hust who texted you. You said you make a flower for every girl on this day, so today I’m going to be the one who makes it for you. Sorry this isn’t a real flower, but I hope you like it. I hope you have a wonderful day, and I also hope this little flower can make you smile a bit. Peace!';
  var chars = Array.from(message);
  var i = 0;

  setTimeout(function () {
    function typeLetter() {
      if (i < chars.length) {
        if (chars[i] === '\n') {
          letterText.innerHTML += '<br>';
        } else {
          letterText.textContent += chars[i];
        }
        i++;
        setTimeout(typeLetter, 70);
      } else {
        // Show navigation button
        var navBtn = document.getElementById('nav-btn');
        if (navBtn) {
          setTimeout(function () {
            navBtn.classList.add('visible');
          }, 600);
        }
      }
    }
    typeLetter();
  }, 1200);
});
