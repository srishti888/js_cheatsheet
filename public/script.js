//public folder has frontend files


//getElementById = Accessing HTML elements ie searching for html id where it is
//innerHTML = get or set the HTML content within a specified element 
async function getWeather(){

    const city = document.getElementById("locationInput").value

    const response = await fetch(`/weather?city=${city}`)

    const data = await response.json()

    const temp = data.current.temp_c

    document.getElementById("result").innerHTML =
    `
    <h3>${data.location.name}</h3>
    <p>Temperature: ${temp}°C</p>
    `
}