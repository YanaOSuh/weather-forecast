gsap.from("h1", {
    x: 300,
    delay: 0.3,
    duration: 1.5,
    ease: "power4.out",
    opacity: 0,
}) 
gsap.from("input", {
    x:-300,
    delay: 0.3,
    duration: 1.5,
    ease: "power4.out",
    opacity: 0,
})

const api = {
    endpoint:"https://api.openweathermap.org/data/2.5/",
    key:"67b3df5fcfae46aa81abd50be773c865"
}    

const input = document.querySelector("#input");
input.addEventListener("keydown", enter);

function enter(e) {
    if (e.key === "Enter") {
        getInfo(input.value);
        headerText.style.display = "none";
        whenWhere.style.display = "flex";
        now.style.display = "flex";
    }
}

async function getInfo(data) {
    const res = await fetch(`${api.endpoint}weather?q=${data}&units=metric&appID=${api.key}`);
    const result = await res.json();
    displayResult(result);
}

function displayResult(result) {
    let city = document.querySelector("#city");
    city.textContent = `${result.name}, ${result.sys.country}`;

    getOurDate();

    let temperature = document.querySelector("#temperature");
    temperature.innerHTML = `${Math.round(result.main.temp)}<span>°</span>`;

    let feelsLike = document.querySelector("#feelsLike");
    feelsLike.innerHTML = "Feels like: " + `${Math.round(result.main.feels_like)}<span>°</span>`;

    let conditions = document.querySelector("#conditions");
    conditions.textContent = `${result.weather[0].main}`;

    bgImage(result);

    let variation = document.querySelector("#variation");
    variation.innerHTML = "Max:" + `${Math.round(result.main.temp_max)}<span>°</span>` + " Min:" + `${Math.round(result.main.temp_min)}<span>°</span>`; 

    let humidity = document.querySelector("#humidity");
    humidity.innerHTML = "Humidity: " + `${result.main.humidity}` + "%";
}

function getOurDate() {
    const myDate = new Date();
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let day = days[myDate.getDay()];
    let todayDate = myDate.getDate();
    
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    let month = months[myDate.getMonth()];
    let year = myDate.getFullYear();

    let showDate = document.querySelector("#date");
    showDate.textContent = `${day}` + " " + `${todayDate}` + " " + `${month}` + " " + `${year}`;
}

function bgImage(result) {
    let weather = result.weather[0].main;
    if (weather === "Clouds") {
        document.body.style.backgroundImage = "url('https://cdn.glitch.global/abcc2f6e-4789-4e32-9fdb-bac1f679037d/clouds.jpg?v=1689781949270')";
    }
    if (weather === "Clear") {
        document.body.style.backgroundImage = "url('https://cdn.glitch.global/abcc2f6e-4789-4e32-9fdb-bac1f679037d/clear.jpg?v=1689781945836')";
    }
    if (weather === "Rain") {
        document.body.style.backgroundImage = "url('https://cdn.glitch.global/abcc2f6e-4789-4e32-9fdb-bac1f679037d/rain.jpg?v=1689781965606')";
    }
    if (weather === "Fog" || weather === "Mist") {
        document.body.style.backgroundImage = "url('https://cdn.glitch.global/abcc2f6e-4789-4e32-9fdb-bac1f679037d/fog.jpg?v=1689781957179')";
    }
    if (weather === "Snow") {
        document.body.style.backgroundImage = "url('https://cdn.glitch.global/abcc2f6e-4789-4e32-9fdb-bac1f679037d/snow.jpg?v=1689781970303')";
    }
    if (weather === "Drizzle") {
        document.body.style.backgroundImage = "url('https://cdn.glitch.global/abcc2f6e-4789-4e32-9fdb-bac1f679037d/drizzle.jpg?v=1689781953439')";
    }
    if (weather === "Thunder") {
        document.body.style.backgroundImage = "url('https://cdn.glitch.global/abcc2f6e-4789-4e32-9fdb-bac1f679037d/thunderstorm.jpg?v=1689781973614')";
    }
}