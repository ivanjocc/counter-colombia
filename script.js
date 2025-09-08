const countdown = () => {
  const travelDate = new Date("2025-06-12T00:00:00");
  const now = new Date();
  const diff = travelDate - now;

  if (diff <= 0) {
    document.body.innerHTML = `
      <header>
        <h1>'Tamos en Colombia</h1>
      </header>
      <section>
        <p>¡Que este viaje te llene de historias inolvidables!</p>
      </section>
      <footer>
        <p>Creado por el tigre 🐯 (Ivan)</p>
      </footer>
    `;
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, '0');
  document.getElementById("hours").textContent = String(hours).padStart(2, '0');
  document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
  document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
};

setInterval(countdown, 1000);