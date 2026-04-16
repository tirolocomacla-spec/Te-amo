
  let iBtn = 0;
  let flowerCreated = false;
  
  window.addEventListener('DOMContentLoaded', function() {
  var doc = document;
  var mainContent = document.getElementById('main-content');
  if (mainContent) mainContent.style.display = '';
  // Efecto typing en el botón al inicio
  var startBtn = document.getElementById('start-btn');
  var btnText = 'Presióname';
  if (startBtn) {
    startBtn.disabled = true;
    startBtn.textContent = '';
    function typeBtn() {
      if (iBtn < btnText.length) {
        startBtn.textContent += btnText.charAt(iBtn);
        iBtn++;
        setTimeout(typeBtn, 90);
      } else {
        startBtn.disabled = false;
      }
    }
    typeBtn();
  }
  const messages = [
    'Esta flor es para ti, mi amor.',
    'Te quiero mucho',
    'solecito tierno',
    'eres divina',
    'eres magnífica',
    'amo tu hermosa carita',
    'el verte me deja sin aliento',
    'mi only love',
    'my galaxy',
    'mi linda fresita',
    'por ti sonrío todos los días',
    'me haces feliz',
    'eres perfecta para mí',
    'quiero cuidar de tu corazón',
    'te amo con toda mi alma ELY',
    'eres mi sol de día',
    'y mi luna de noche',
    'no sé qué haría sin ti',
    'te amo y más',
    'Eres de las personas más importantes en mi vida',
    'Te amo con todo mi corazón',
    'eres la más hermosa del mundo',
    'Eres mi sol en los días nublados',
    'eres tan maravillosa como una flor',
    'te amo mucho mucho, mi sauce llorón',
    'eres una lindura',
    'eres la más bella del universo',
    'gracias por ser parte de mi vida',
    '¡Eres mi pochomcha hermosa!',
    '¡Te Amo!'
  ];
  
  var wrapper = document.querySelector('.wrapper');
  var msg = document.querySelector('.flower-message');
  var musicBtn = document.getElementById('music-btn');
  var bgMusic = document.getElementById('bg-music');
  
  if (bgMusic) {
    bgMusic.volume = 1;
  }
  
  if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', function() {
      if (bgMusic.paused) {
        bgMusic.currentTime = 0;
        var playPromise = bgMusic.play();
        if (playPromise !== undefined) {
          playPromise.then(function() {
            musicBtn.textContent = '⏸ Pausar música';
          }).catch(function() {
            console.error('Error al reproducir:', arguments);
            alert('Toca de nuevo o revisa el archivo de música.');
          });
        } else {
          musicBtn.textContent = '⏸ Pausar música';
        }
      } else {
        bgMusic.pause();
        musicBtn.textContent = '♫ Reproducir música';
      }
    });
    
    bgMusic.addEventListener('ended', function() {
      musicBtn.textContent = '♫ Reproducir música';
    });
  }
  
  // Centra el contenedor con JS
  const el = document.getElementById('start-btn-container');
  el.style.position = 'fixed';
  el.style.top = '50%';
  el.style.left = '50%';
  el.style.transform = 'translate(-50%, -50%)';
  el.style.zIndex = '100';
  
  // Function to create the flower
  function createFlowerStructure() {
    if (flowerCreated) return;
    flowerCreated = true;
    
    var flower = doc.querySelector('.flower');
    var maxParts = 20;
    var maxPetals = 6;
    var partsFontStep = 25 / maxParts;
    var angle = 360 / maxPetals;
    
    function createBox(box, pos) {
      var fontSize = partsFontStep * (maxParts - pos) + 'vmin';
      var half = maxParts / 2;
      var bright = '50';
      if (pos < half + 1) {
        fontSize = partsFontStep * pos + 'vmin';
      } else {
        bright = 10 + 40 / half * (maxParts - pos);
      }
      var baseHue = 320;
      var hueVariation = 30;
      var saturation = 70 + (20 * pos / maxParts);
      var color = 'hsl(' + (baseHue + (hueVariation * pos / maxParts)) + ', ' + saturation + '%, ' + bright + '%)';
      
      var newShape = doc.createElement('div');
      newShape.classList.add('shape');
      var newBox = doc.createElement('div');
      newBox.classList.add('box');
      newBox.setAttribute('style', 'color: ' + color + ';font-size: ' + fontSize);
      if (box) newBox.appendChild(box);
      newBox.appendChild(newShape);
      return newBox;
    }
    
    function createPetal() {
      var box = createBox(null, 0);
      var petal = doc.createElement('div');
      petal.classList.add('petal');
      for (var i = 1; i <= maxParts; i++) {
        box = createBox(box, i);
      }
      petal.appendChild(box);
      return petal;
    }
    
    for (var i = 0; i < maxPetals; i++) {
      var petal = createPetal();
      var currAngle = angle * i + 'deg';
      var transform = 'transform: rotateY(' + currAngle + ') rotateX(-30deg) translateZ(9vmin)';
      petal.setAttribute('style', transform);
      flower.appendChild(petal);
    }
  }

  startBtn.addEventListener('click', function() {
    // Detect mobile (screen width <= 600px)
    var isMobile = window.innerWidth <= 600;
    
    // Create the flower structure
    createFlowerStructure();
    
    // Eliminado loader móvil
    el.style.display = 'none';
    wrapper.style.display = '';
    // Reproducir música
    var music = document.getElementById('bg-music');
    if (music) {
      music.currentTime = 0;
      music.volume = 1;
      var playPromise = music.play();
      if (playPromise !== undefined) {
        playPromise.then(function() {
          if (musicBtn) musicBtn.textContent = '⏸ Pausar música';
        }).catch(function(error) {
          console.error('Error reproduciendo música:', error);
        });
      } else {
        if (musicBtn) musicBtn.textContent = '⏸ Pausar música';
      }
    }
    // Mostrar el canvas de galaxia después de 2 segundos
    setTimeout(function() {
      var galaxyCanvas = document.getElementById('galaxy-canvas');
      galaxyCanvas.style.display = '';
      galaxyCanvas.width = window.innerWidth;
      galaxyCanvas.height = window.innerHeight;
      var ctx = galaxyCanvas.getContext('2d');
        var numDots = isMobile ? 3 : 60;
      var dots = [];
      var dotsToAdd = 0;
      var minDotSize = isMobile ? 0.5 : 0.7;
      var maxDotSize = isMobile ? 1.1 : 1.7;

      function addDot() {
        if (dotsToAdd < numDots) {
          let angle = Math.random() * 2 * Math.PI;
          let radius = Math.random() * (galaxyCanvas.width/2.2);
          let x = galaxyCanvas.width/2 + Math.cos(angle) * radius;
          let y = galaxyCanvas.height/2 + Math.sin(angle) * radius;
          let speed = 0.2 + Math.random() * 0.7;
          let dir = Math.random() * 2 * Math.PI;
          let dotSize = minDotSize + Math.random() * (maxDotSize - minDotSize);
          dots.push({x, y, r: dotSize, dx: Math.cos(dir)*speed, dy: Math.sin(dir)*speed, alpha: 0.5+Math.random()*0.5});
          dotsToAdd++;
          setTimeout(addDot, 10); // speed of appearance optimizada
        }
      }
      addDot();
      function animateGalaxy() {
        ctx.clearRect(0, 0, galaxyCanvas.width, galaxyCanvas.height);
        let hue = 55; // amarillo
        let speedFactor = 1.2;
        
        for (let dot of dots) {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.r, 0, 2*Math.PI);
          ctx.fillStyle = `hsla(${hue}, 80%, 70%, ${dot.alpha})`;
          ctx.shadowColor = `hsla(${hue},80%,70%,0.5)`;
          ctx.shadowBlur = 1; // Menos blur para mejor rendimiento
          ctx.fill();
          dot.x += dot.dx * speedFactor;
          dot.y += dot.dy * speedFactor;
          if (dot.x < 0) dot.x = galaxyCanvas.width;
          if (dot.x > galaxyCanvas.width) dot.x = 0;
          if (dot.y < 0) dot.y = galaxyCanvas.height;
          if (dot.y > galaxyCanvas.height) dot.y = 0;
        }
        requestAnimationFrame(animateGalaxy);
      }
      setTimeout(function() {
        galaxyCanvas.style.opacity = '1';
      }, 50);
      animateGalaxy();
    }, 2000);

    if (isMobile) {
      // En móvil, mostrar loader hasta que todo esté listo
      msg.style.display = '';
      msg.style.opacity = 0;
      setTimeout(function() {
        msg.style.opacity = 1;
        let current = 0;
        function typeText(text, cb) {
          msg.textContent = '';
          let i = 0;
          function type() {
            if (i < text.length) {
              msg.textContent += text.charAt(i);
              i++;
              setTimeout(type, 90);
            } else if (cb) {
              setTimeout(cb, 1000);
            }
          }
          type();
        }
        function showNext() {
          if (current < messages.length) {
            typeText(messages[current], function() {
              current++;
              showNext();
            });
          } else {
            if (typeof animateHeart === 'function') animateHeart();
          }
        }
        showNext();
        function animateHeart() {
          var heartCenterX = galaxyCanvas.width / 2;
          var heartCenterY = msg.getBoundingClientRect().bottom - galaxyCanvas.getBoundingClientRect().top + 80;
          var heartSize = Math.min(galaxyCanvas.width, galaxyCanvas.height) / 7;
          var heartPositions = [];
          for (let i = 0; i < dots.length; i++) {
            let t = Math.PI * 2 * (i / dots.length);
            let x = heartCenterX + heartSize * 16 * Math.pow(Math.sin(t), 3);
            let y = heartCenterY - heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            heartPositions.push({x, y});
          }
          let steps = 14;
          let step = 0;
          function moveDotsToHeart() {
            for (let i = 0; i < dots.length; i++) {
              let dot = dots[i];
              let target = heartPositions[i];
              dot.x += (target.x - dot.x) / (steps - step + 1);
              dot.y += (target.y - dot.y) / (steps - step + 1);
            }
            step++;
            if (step < steps) {
              requestAnimationFrame(moveDotsToHeart);
            }
          }
          moveDotsToHeart();
        }
        // Ocultar loader cuando todo esté listo
        // mobileLoader no está definido en el HTML actual.
      }, 1200); // Espera antes de mostrar el texto y ocultar loader
    } else {
      // Desktop: mostrar flor y texto juntos
      msg.style.display = '';
      msg.style.opacity = 1;
      let current = 0;
      function typeText(text, cb) {
        msg.textContent = '';
        let i = 0;
        function type() {
          if (i < text.length) {
            msg.textContent += text.charAt(i);
            i++;
            setTimeout(type, 90);
          } else if (cb) {
            setTimeout(cb, 1000);
          }
        }
        type();
      }
      function showNext() {
        if (current < messages.length) {
          typeText(messages[current], function() {
            current++;
            showNext();
          });
        } else {
          if (typeof animateHeart === 'function') animateHeart();
        }
      }
      showNext();
      function animateHeart() {
        var heartCenterX = galaxyCanvas.width / 2;
        var heartCenterY = msg.getBoundingClientRect().bottom - galaxyCanvas.getBoundingClientRect().top + 80;
        var heartSize = Math.min(galaxyCanvas.width, galaxyCanvas.height) / 7;
        var heartPositions = [];
        for (let i = 0; i < dots.length; i++) {
          let t = Math.PI * 2 * (i / dots.length);
          let x = heartCenterX + heartSize * 16 * Math.pow(Math.sin(t), 3);
          let y = heartCenterY - heartSize * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          heartPositions.push({x, y});
        }
        let steps = 14;
        let step = 0;
        function moveDotsToHeart() {
          for (let i = 0; i < dots.length; i++) {
            let dot = dots[i];
            let target = heartPositions[i];
            dot.x += (target.x - dot.x) / (steps - step + 1);
            dot.y += (target.y - dot.y) / (steps - step + 1);
          }
          step++;
          if (step < steps) {
            requestAnimationFrame(moveDotsToHeart);
          }
        }
        moveDotsToHeart();
      }
    }
  });
});
