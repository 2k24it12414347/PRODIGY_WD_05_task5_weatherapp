const apiKey = "8af5586e2d5c0ef4ec8a84890b2b3226";

async function getWeather(){

const city=document.getElementById("city").value;

if(city===""){
alert("Please enter a city name");
return;
}

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const response=await fetch(url);
const data=await response.json();

if(data.cod=="404"){
document.getElementById("weatherResult").innerHTML="City not found!";
return;
}

document.getElementById("weatherResult").innerHTML=`
<h2>${data.name}</h2>
<p>🌡 Temperature: ${data.main.temp} °C</p>
<p>☁ Weather: ${data.weather[0].main}</p>
<p>💧 Humidity: ${data.main.humidity}%</p>
<p>💨 Wind Speed: ${data.wind.speed} m/s</p>
`;

}
catch(error){
document.getElementById("weatherResult").innerHTML="Something went wrong!";
}

}