
  /* ============ TRANSICIÓN: PORTADA <-> CARTA ============ */
  const landing = document.getElementById('landing');
  const letterScene = document.getElementById('letterScene');
  const warp = document.getElementById('warp');
  const song = document.getElementById('song');
  const letterCard = document.getElementById('letterCard');

  document.getElementById('enterBtn').addEventListener('click', () => {
    landing.classList.add('leaving');
    warp.classList.add('play');
    setTimeout(() => {
      letterScene.classList.add('active');
    }, 500);
    setTimeout(() => {
      landing.style.display = 'none';
      warp.classList.remove('play');
    }, 1300);
  });

  document.getElementById('backBtn').addEventListener('click', () => {
    letterCard.classList.remove('show'); // cierra la carta si estaba abierta
    song.pause();                        // se quita la música hasta que vuelva a abrir el sobre
    warp.classList.add('play');
    letterScene.classList.remove('active');

    landing.style.display = 'flex';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => landing.classList.remove('leaving'));
    });
    setTimeout(() => warp.classList.remove('play'), 1150);
  });

  /* ============ SOBRE: ABRIR / VOLVER A VER LA CARTA ============ */
  const fridaOpen = document.getElementById('fridaOpen');
  const hotspot = document.getElementById('envelopeHotspot');
  const envHint = document.getElementById('envHint');
  let hasOpened = false; // el sobre, una vez abierto, se queda abierto

  hotspot.addEventListener('click', () => {
    const firstTime = !hasOpened;
    if (firstTime) {
      fridaOpen.classList.add('show'); // pasa a la foto con el sobre abierto, para siempre
      envHint.classList.add('hide');
      hasOpened = true;
    }

    song.currentTime = 0;
    song.play().catch(() => { /* el navegador puede bloquear el autoplay hasta otro clic */ });

    setTimeout(() => {
      letterCard.classList.add('show'); // muestra la carta (de nuevo, si ya se había leído)
    }, firstTime ? 750 : 150);
  });

  document.getElementById('closeCard').addEventListener('click', () => {
    letterCard.classList.remove('show'); // solo cierra la carta, el sobre sigue abierto y la música sigue sonando
  });