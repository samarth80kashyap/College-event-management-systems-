function countdown(eventDate, elementId) {
  let interval = setInterval(() => {
    let now = new Date().getTime();
    let distance = new Date(eventDate) - now;

    if (distance < 0) {
      clearInterval(interval);
      document.getElementById(elementId).innerHTML = "Event Started";
    }
  }, 1000);
}
