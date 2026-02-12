const form = document.getElementById("form");
form.addEventListener("submit", (event)=>{
    console.log("inside form")
    // prevents auto refresh
event.preventDefault();})
const eventForm = document.getElementById("eventForm"); 
eventTitle = document.getElementById("eventTitle");
eventDate = document.getElementById("eventDate");
eventCategory = document.getElementById("eventCategory");
eventDescription = document.getElementById("eventDescription");
const eventList = document.getElementById("eventList");
const eventName = document.getElementById("eventName");

// json format 
const sampleEvents = [
    {
        title: "Web dev",
        date: "4-5-2026",
        category: "html",
        description: "usd ius sijnjns j jskdfh"

    }
]
}