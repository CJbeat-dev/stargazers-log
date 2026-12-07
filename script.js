fetch("events.json")
.then(response => response.json())
.then((events) => {
    const list = document.querySelector("#starred");
    events.forEach((event) => {
        const listItem = document.createElement("li");
        listItem.textContent = `${event.name} - Starred on ${event.starred}`;
        list.appendChild(listItem);
    });
});