function getWeather() {
  const API_KEY = "8b488b0317204074be6135533252712"
  let city = document.getElementById('cityInput').value
  if (city === "") {
    alert("enter name of city")
    return;
  }
 let url = `https:api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
 fetch(url)
 .then(response => response.json())
 .then(data => {
   document.getElementById('city').innerText = `City:${data.location.name}
   Country: ${data.location.country}
   Region: ${data.location.region}`
   document.getElementById('temp').innerText = "Temperature:" + data.current.temp_c + "°C"
   document.getElementById('icon'). src = data.current.condition.icon
   document.getElementById('condition').innerText = "Condition: "+ data.current.condition.text
   document.getElementById('humidity').innerText = "Humidity: "+ data.current.humidity + "%"
 })
 .catch(() => {
   alert("city is not found")
 })
  city.value = " "
}