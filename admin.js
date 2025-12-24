function addEvent() {
  let title = document.getElementById("title").value;
  let date = document.getElementById("date").value;

  let events = JSON.parse(localStorage.getItem("events")) || [];
  events.push({ title, date });

  localStorage.setItem("events", JSON.stringify(events));
  alert("Event Added Successfully");
}
