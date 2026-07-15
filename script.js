const apiKey="db94167e19542a2eb0971a16d3cd4eb3";
const searchBtn=document.getElementById("searchBtn");
const cityInput=document.getElementById("cityInput");
const weatherCard=document.getElementById("weatherCard");

searchBtn.addEventListener("click",getWeather);
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather();
    }
});

async function getWeather(){
    const city=cityInput.value.trim();
    if(city==""){
        alert("Please enter a city name");
        return;
    }
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    try{
        const response=await fetch(url)
        if(!response.ok){
            throw new Error("City not Found");
            
        }
        const data=await response.json();
        document.getElementById("weatherContent").innerHTML=`
        <h2>${data.name},${data.sys.country}</h2>
        <h1>${Math.round(data.main.temp)}°C</h1>
        <p>
        ${data.weather[0].description}
        </p>
        
        <div class="weather-info">
        <p>💧Humidity:${data.main.humidity}%</p>
        <p>💨Wind:${data.wind.speed}m/s</p>
        <p>🌡️Pressure:${data.main.pressure}hPa</p>
        </div>
        `;
        const weather=data.weather[0].main;
        const animation=document.getElementById("weatherAnimation");
        animation.innerHTML="";
        if(weather=="Rain"){
            
            animation.innerHTML=`
            <div class="rain"></div>
            `;
        }
        else if(weather=="Clear"){

            animation.innerHTML=`
            <div class="sun"></div>
            `;
        }
        else if(weather=="Clouds"){
           
            animation.innerHTML=`
            <div class="cloud"></div>
            `;
        }
        else if(weather=="Snow"){
           
            animation.innerHTML=`
            <div class="snow"></div>
            `;
        }
        else if(weather=="Thunderstorm"){
          animation.innerHTML=`
        <div class="thunder">
            <div class="lightning"></div>
        </div>
    `;
}

    }
 
    catch(error){
        document.getElementById("weatherContent").innerHTML=`<p style="color:yellow;">
         City Not Found!
         </p>
         `;
         document.getElementById("weatherAnimation").innerHTML="";
    }
}
