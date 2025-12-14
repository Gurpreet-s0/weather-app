async function getweather(city){
    
        let apikey = `da108558bd64172d5f6b01bedcfe9aca`
    let raw = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`
    )
    let data = await raw.json()
    let temp = Math.floor(Math.abs(273 - data.main.temp))
    let vibe = data.weather[0].main
    let speed = data.wind.speed
    let feellike = Math.floor(Math.abs(273 - data.main.feels_like))
    let humidity = data.main.humidity
    let pressure = data.main.pressure

    let temp2 = document.querySelector(".temp")
    let vibe2 = document.querySelector(".vibe")
    let speed2 = document.querySelector(".speed")
    let feel = document.querySelector(".feel")
    let humidity2 = document.querySelector(".humid")
    let pressure2 = document.querySelector(".pressure")
    let icon = document.querySelector(".icon")
    temp2.innerHTML = `${temp}&deg`
    vibe2.innerHTML = vibe
    speed2.innerHTML = ` - ${speed}`
    humidity2.innerHTML = `Humidity - ${humidity}`
    pressure2.innerHTML = `Pressure - ${pressure}`
    feel.innerHTML = `feels like - ${feellike}&deg`
    
    if(vibe == "Fog"){
        icon.innerHTML = `<i class="ri-foggy-line"></i>`
    }
    else if (vibe == "Rain"){
        icon.innerHTML=`<i class="ri-heavy-showers-line"></i>`
    }
    else if (vibe == "Clouds"){
        icon.innerHTML = `<i class="ri-sun-cloudy-line" ></i>`
    }
    else if (vibe == "Haze"){
        icon.innerHTML = `<i class="ri-haze-line"></i>`
    }
    else if (vibe == "Mist"){
        icon.innerHTML = `<i class="ri-mist-line"></i>`
    }
    else if (vibe == "Smoke"){
        icon.innerHTML = `<i class="ri-mist-line"></i>`

    }
    else{
       icon.innerHTML= `<i class="ri-sun-line"></i>`
    }
}


let city = document.querySelector("input")
let theme = document.querySelector(".theme")

let button = document.querySelector("button")
button.addEventListener("click",function(){
    getweather(city.value)
})

let body = document.querySelector("body")
let center = document.querySelector(".center")
let dark = false

theme.addEventListener("click",function(){
   if (dark == false){
    theme.style.color = "var(--bg-primary-color)"
    body.style.backgroundColor = "var(--bg-secondary-color)"
    center.style.color = "var(--bg-primary-color)"
    button.style.backgroundColor = "var(--bg-primary-color)"
    button.style.color = "var(--bg-secondary-color)"
    dark = true
    }
    else{
        theme.style.color = "var(--bg-secondary-color)"
    body.style.backgroundColor = "var(--bg-primary-color)"
    center.style.color = "var(--bg-secondary-color)"
    button.style.backgroundColor = "var(--bg-secondary-color)"
    button.style.color = "var(--bg-primary-color)"
    dark = false
    }
})
