document.addEventListener("DOMContentLoaded", () => {

// now grab elements
const cityInput= document.getElementById("city-input");
const getWeatherBtn = document.getElementById("get-weather-btn");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const errorMsg = document.getElementById("error-message");
const weatherInfo = document.getElementById("weather-info");

const API_KEY = "aeef413eabe2dac341cc3c7545aa4427";  // env variables


getWeatherBtn.addEventListener('click', async () => {
  const city = cityInput.value.trim();
  if(!city) return;
 
  // while connecting to a server, it might throw some error
  // server/ database is always in some other continent so it takes time

  try {
   const weatherData = await fetchWeatherData(city);
   displayWeatherData(weatherData);
  } catch (error) {
    showError();
  }





})

async function fetchWeatherData (city){
   // fetch data

   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
   const response = await fetch(url);
   console.log(typeof response);
   console.log("RESPONSE",response);

   if (!response.ok){
    throw new Error("city not found!")
   }

   const data = await response.json()
   return data;
   
   
}

function displayWeatherData (data){
  // display data
 console.log(data);
 const {name, main, weather} = data;
 cityName.textContent = name;
 temperature.textContent = `Temperature: ${main.temp}`;
 description.textContent = `Weather: ${weather[0].description}`
 
 // unlock the display: remove hidden class
 weatherInfo.classList.remove("hidden");
 errorMsg.classList.add("hidden");
 

}

function showError(){
  weatherInfo.classList.add("hidden");
 errorMsg.classList.remove("hidden");
}





})