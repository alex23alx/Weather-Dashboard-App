let weatherData = [];  


fetch('sample.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Error fetching JSON: ' + response.statusText);
        }
        return response.json();
    })
    .then(data => {
        weatherData = data;
        console.log("Weather data loaded:", weatherData);
    })
    .catch(err => {
        console.error("Error loading JSON data:", err);
    });


function getWeather() {
    const cityInput = document.getElementById("city").value.trim().toLowerCase();
    const city = weatherData.find(item => item.cityName.toLowerCase() === cityInput);

    if (city) {
        document.getElementById("city-name").innerText = `Weather Info for: ${city.cityName}`;
        localStorage.setItem("cityData", JSON.stringify(city));  
        console.log("Stored city data:", localStorage.getItem("cityData"));
        enableNavButtons(); 
    } else {
        alert("City not found. Please try again.");
    }
}


document.getElementById("city").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

function enableNavButtons() {
    
    document.querySelectorAll('.nav-button').forEach(button => {
        button.disabled = false; 
    });
}