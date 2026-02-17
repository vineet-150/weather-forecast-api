const apiKey="8359e8b892ab26ece694747cc8e5fa93";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchBox=document.querySelector(".search input");
const searchBtn= document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon");
const weatherAqi=document.querySelector(".aqi");


async function checkWeather(city){
    const response= await fetch(apiUrl +city+`&appid=${apiKey}`);
    

    
    





    if(response.status==404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";


    }

    
    else{

    let data= await response.json();
    searchBox.value="";

    console.log(data);

    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=`${Math.round(data.main.temp)}°c`;
    document.querySelector(".humidity").innerHTML=`${data.main.humidity}%`;
    document.querySelector(".wind").innerHTML=`${data.wind.speed} km/hr`;

    if(data.weather[0].main=="Clouds"){
        weatherIcon.src="cld.png";


    }

    else if(data.weather[0].main=="Clear"){
        weatherIcon.src="sun.png";


    }


    else if(data.weather[0].main=="Rain"){
        weatherIcon.src="rain.png";


    }
    else if(data.weather[0].main=="Drizzle"){
        weatherIcon.src="Driz.png";


    }

      else if(data.weather[0].main=="Mist"){
        weatherIcon.src="misty.png";


    }

    document.querySelector(".weather").style.display="block";
    const lat = data.coord.lat;
const lon = data.coord.lon;
    const aqiRes = await fetch(
    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`
  );
     
    const aqiData = await aqiRes.json();

    const aqi = aqiData.list[0].main.aqi;
    let aqistr="";

  if(aqi === 1) aqistr="Good 😊";
  if(aqi === 2) aqistr= "Fair 🙂";
  if(aqi === 3) aqistr="Moderate 😐";
  if(aqi === 4) aqistr= "Poor 😷";
  if(aqi === 5) aqistr= "Very Poor ☠️";



    



    weatherAqi.innerHTML=`<p>AQI:-${aqi}
                              ${aqistr}</p>`
    


    }

}

searchBtn.addEventListener("click",()=>{

    checkWeather(searchBox.value);


})


