function registerEvent(eventName) {
  let events = JSON.parse(localStorage.getItem("registrations")) || [];
  events.push(eventName);
  localStorage.setItem("registrations", JSON.stringify(events));
  alert("Registered successfully for " + eventName);
}
