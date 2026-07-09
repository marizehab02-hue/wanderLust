export default class UI{
    constructor(dashboard){
        this.dashboard=dashboard;
        this.navItems=document.querySelectorAll(".nav-item");
      this.countrySelect=document.querySelector("#global-country");
      this.holidaysContent=document.querySelector("#holidays-content");
      this.plansContent = document.querySelector("#plans-content");
      this.clearPlansBtn =document.getElementById("clear-all-plans-btn");
       this.handleClearPlans();
       this.filterButtons =document.querySelectorAll(".plan-filter");
        this.handleFilters();
        this.eventsContent = document.querySelector("#events-content");
      this.weatherContent = document.getElementById("weather-content");
      this.amountInput = document.getElementById("currency-amount");
      this.fromSelect = document.getElementById("currency-from");
       this.toSelect = document.getElementById("currency-to");
      this.convertBtn = document.getElementById("convert-btn");
      this.swapBtn = document.getElementById("swap-currencies-btn");
    }
    handleSideBar(data){
    this.navItems.forEach((item)=>{
        item.addEventListener("click",()=>{
           document.querySelectorAll(".nav-item").forEach((e)=>{
                e.classList.remove("active");

            })
            item.classList.add("active");
            document.querySelectorAll(".view").forEach((view)=>{
                view.classList.remove("active")
            });
            let view=item.dataset.view;
            document.getElementById("page-title").innerHTML=view.charAt(0).toUpperCase()+view.slice(1);
           document.getElementById(`${view}-view`).classList.add("active");
           if (view === "my-plans") {
    this.displayPlans("all");
}
if(view==="events"){
    this.displayEvents();
}
            
        })
       })}
      
      displayCountryInfo(){
            this.dashboard.countryInfo.forEach((country)=>{
                const option=document.createElement("option");
                option.textContent=country.name;
                option.value=country.countryCode;
                this.countrySelect.appendChild(option);
            });
        }

       displayHolidays() {

    let cartona = "";

    this.dashboard.holidaysInfo.forEach((holiday) => {

        const date = new Date(holiday.date);

        const day = date.getDate();

        const month = date.toLocaleString("en-US", {
            month: "short",
        });

        const weekDay = date.toLocaleString("en-US", {
            weekday: "long",
        });

        cartona += `
        <div class="holiday-card">

            <div class="holiday-card-header">

                <div class="holiday-date-box">
                    <span class="day">${day}</span>
                    <span class="month">${month}</span>
                </div>

                <button class="holiday-action-btn">
                    <i class="fa-regular fa-heart"></i>
                </button>

            </div>

            <h3>${holiday.localName}</h3>

            <p class="holiday-name">${holiday.name}</p>

            <div class="holiday-card-footer">

                <span class="holiday-day-badge">
                    <i class="fa-regular fa-calendar"></i>
                    ${weekDay}
                </span>

                <span class="holiday-type-badge">
                    ${holiday.types[0]}
                </span>

            </div>

        </div>
        `;
    });

    this.holidaysContent.innerHTML = cartona;
    const buttons = document.querySelectorAll(".holiday-action-btn");
   
    buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
        const added = this.dashboard.savePlan({
    ...this.dashboard.holidaysInfo[index],
    type: "holiday"
});
        const icon = button.children[0];
         if (added) {
 icon.className = "fa-solid fa-heart";
    icon.style.color = "red";
} else {
icon.className = "fa-regular fa-heart";
     icon.style.color = "white";

}
      
    });

});
}
displayPlans(filter="all") {

    const plans = this.dashboard.getPlans();

let filteredPlans = plans;


if(filter !== "all"){

    filteredPlans =plans.filter(plan=>plan.type===filter);

}
    if(plans.length === 0){

        this.plansContent.innerHTML = `
        
        <div class="empty-state">

            <div class="empty-icon">
                <i class="fa-solid fa-heart-crack"></i>
            </div>

            <h3>No Saved Plans Yet</h3>

            <p>
            Start exploring and save holidays, events, or long weekends you like!
            </p>

        </div>

        `;

        return;
    }



    let cartona = "";


   filteredPlans.forEach((plan,index)=>{

    const title =
        plan.type === "longWeekend"
        ? "Long Weekend"
        : plan.localName;

    const date =
        plan.type === "longWeekend"
        ? `${plan.startDate} → ${plan.endDate}`
        : plan.date;

    const description =
        plan.type === "longWeekend"
        ? `${plan.dayCount} Days`
        : plan.name;

    cartona += `

    <div class="holiday-card">

        <div class="holiday-date-box">
            ${date}
        </div>

        <h3>${title}</h3>

        <p>${description}</p>

        <button
            class="delete-plan-btn"
            data-index="${index}">

            <i class="fa-solid fa-trash"></i>

        </button>

    </div>

    `;
});


    this.plansContent.innerHTML = cartona;
this.updatePlansCount();


    const deleteButtons =
    document.querySelectorAll(".delete-plan-btn");



    deleteButtons.forEach((button)=>{


        button.addEventListener("click",()=>{


            const index = button.dataset.index;


            this.dashboard.deletePlan(index);


            this.displayPlans();


        });


    });

}
handleClearPlans(){

    this.clearPlansBtn.addEventListener("click",()=>{


        this.dashboard.clearPlans();


        this.displayPlans();


    });

}
updatePlansCount(){

    const plans = this.dashboard.getPlans();

    const all =
    document.getElementById("filter-all-count");

    const holidays =
    document.getElementById("filter-holiday-count");

    const events =
    document.getElementById("filter-event-count");

    const longWeekend =
    document.getElementById("filter-lw-count");

    all.innerHTML = plans.length;

    holidays.innerHTML =
    plans.filter(plan => plan.type === "holiday").length;

    events.innerHTML =
    plans.filter(plan => plan.type === "event").length;

    longWeekend.innerHTML =
    plans.filter(plan => plan.type === "longWeekend").length;

}
handleFilters(){

    this.filterButtons.forEach((button)=>{


        button.addEventListener("click",()=>{


            document
            .querySelectorAll(".plan-filter")
            .forEach(btn=>{
                btn.classList.remove("active");
            });



            button.classList.add("active");



            const filter =
            button.dataset.filter;



            this.displayPlans(filter);


        });


    });

}
displayEvents() {

    let cartona = "";

    this.dashboard.eventsInfo.forEach((event) => {

        cartona += `

        <div class="event-card">

            <img src="${event.images[0].url}" alt="">

            <h3>${event.name}</h3>

            <p>
                ${event._embedded.venues[0].name}
            </p>

            <p>
                ${event.dates.start.localDate}
            </p>

            <button class="event-save-btn">
                <i class="fa-regular fa-heart"></i>
            </button>

        </div>

        `;

    });

    this.eventsContent.innerHTML = cartona;



    const buttons =
    document.querySelectorAll(".event-save-btn");



    buttons.forEach((button,index)=>{

        button.addEventListener("click",()=>{

            const event =
            this.dashboard.eventsInfo[index];

            const added =
            this.dashboard.savePlan(event);

            const icon = button.children[0];

            if(added){

                icon.style.color="red";

            }else{

                icon.style.color="white";

            }

        });

    });

}
displayFlag(countryCode){
    
   const flag=document.getElementById("selected-country-flag");
   flag.src=`https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`
}
displayCountryDetails() {

    const country = this.dashboard.flagInfo;

    const languages = country.languages
        .map(lang => lang.name)
        .join(", ");

    const currencies = country.currencies
        .map(currency => currency.name)
        .join(", ");

    const borders = country.borders
        .map(border => `<span class="extra-tag border-tag">${border}</span>`)
        .join("");
      const localTime = this.getLocalTime(country.timezones[0]);
    document.getElementById("dashboard-country-info").innerHTML = `
    
    <div class="dashboard-country-header">

        <img src="https://flagcdn.com/w160/${country.codes.alpha_2.toLowerCase()}.png"
        class="dashboard-country-flag">

        <div class="dashboard-country-title">
            <h3>${country.names.common}</h3>
            <p class="official-name">${country.names.official}</p>
            <span class="region">
                <i class="fa-solid fa-location-dot"></i>
                ${country.region} • ${country.subregion}
            </span>
        </div>

    </div>
 <div class="dashboard-local-time">
                <div class="local-time-display">
                  <i class="fa-solid fa-clock"></i>
                  <span class="local-time-value" id="country-local-time">${localTime}</span>
                  <span class="local-time-zone">${country.timezones[0]}</span>
                </div>
              </div>
    <div class="dashboard-country-grid">

        <div class="dashboard-country-detail">
            <i class="fa-solid fa-building-columns"></i>
            <span class="label">Capital</span>
            <span class="value">${country.capitals[0].name}</span>
        </div>

        <div class="dashboard-country-detail">
            <i class="fa-solid fa-users"></i>
            <span class="label">Population</span>
            <span class="value">${country.population.toLocaleString()}</span>
        </div>

        <div class="dashboard-country-detail">
            <i class="fa-solid fa-ruler-combined"></i>
            <span class="label">Area</span>
            <span class="value">${country.area.kilometers.toLocaleString()} km²</span>
        </div>

        <div class="dashboard-country-detail">
            <i class="fa-solid fa-globe"></i>
            <span class="label">Continent</span>
            <span class="value">${country.region}</span>
        </div>

        <div class="dashboard-country-detail">
            <i class="fa-solid fa-phone"></i>
            <span class="label">Calling Code</span>
            <span class="value">+${country.calling_codes[0]}</span>
        </div>

        <div class="dashboard-country-detail">
            <i class="fa-solid fa-car"></i>
            <span class="label">Driving Side</span>
            <span class="value">${country.cars.driving_side}</span>
        </div>

        <div class="dashboard-country-detail">
            <i class="fa-solid fa-calendar-week"></i>
            <span class="label">Week Starts</span>
            <span class="value">${country.date.start_of_week}</span>
        </div>

    </div>

    <div class="dashboard-country-extras">

        <div class="dashboard-country-extra">
            <h4><i class="fa-solid fa-coins"></i> Currency</h4>
            <div class="extra-tags">
                <span class="extra-tag">${currencies}</span>
            </div>
        </div>

        <div class="dashboard-country-extra">
            <h4><i class="fa-solid fa-language"></i> Languages</h4>
            <div class="extra-tags">
                <span class="extra-tag">${languages}</span>
            </div>
        </div>

        <div class="dashboard-country-extra">
            <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
            <div class="extra-tags">
                ${borders}
            </div>
        </div>

    </div>

    <div class="dashboard-country-actions">
        <a href="${country.links.google_maps}" target="_blank" class="btn-map-link">
            <i class="fa-solid fa-map"></i>
            View on Google Maps
        </a>
    </div>

    `;
}
getLocalTime(timeZone) {

    const match = timeZone.match(/UTC([+-])(\d{2}):(\d{2})/);

    if (!match) return "";

    const sign = match[1] === "+" ? 1 : -1;
    const hours = parseInt(match[2]);
    const minutes = parseInt(match[3]);

    const offset = sign * (hours * 60 + minutes);

    const now = new Date();

    const utc = now.getTime() + now.getTimezoneOffset() * 60000;

    const local = new Date(utc + offset * 60000);

    return local.toLocaleTimeString("en-US");

}
   displayWeather() {



   const current = this.dashboard.weatherInfo.current;
   const daily = this.dashboard.weatherInfo.daily;
  document.getElementById("weather-capital-city").textContent =
`• ${this.dashboard.flagInfo.capitals[0].name}`;




    document.querySelector(".weather-time").textContent =
        new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
   




    document.querySelector(".temp-value").textContent =
        Math.round(current.temperature_2m);
     document.getElementById("weather-uv").textContent =
    Math.round(daily.uv_index_max[0]);
    document.querySelector(".weather-feels").textContent =
        `Feels like ${Math.round(current.apparent_temperature)}°C`;
     document.getElementById("weather-rain").textContent =
    `${daily.precipitation_probability_max[0]}%`;
    document.querySelector(".high").innerHTML =
        `<i class="fa-solid fa-arrow-up"></i> ${Math.round(daily.temperature_2m_max[0])}°`;
    
document.querySelector(".weather-condition").textContent =
    this.getWeatherText(current.weather_code);
   


document.querySelector(".weather-time").textContent =
new Date().toLocaleDateString("en-US",{
weekday:"long",
year:"numeric",
month:"long",
day:"numeric"
});
document.querySelector(".weather-hero-icon").innerHTML =
`<i class="${this.getWeatherIcon(current.weather_code)}"></i>`;

    document.querySelector(".low").innerHTML =
        `<i class="fa-solid fa-arrow-down"></i> ${Math.round(daily.temperature_2m_min[0])}°`;
document.getElementById("weather-humidity").textContent =
    `${current.relative_humidity_2m}%`;

document.getElementById("weather-wind").textContent =
    `${Math.round(current.wind_speed_10m)} km/h`;
    const hourly = this.dashboard.weatherInfo.hourly;

let hourlyCartona = "";

for (let i = 0; i < 8; i++) {

    const hour = new Date(hourly.time[i]);

    const hourText =
        i === 0
        ? "Now"
        : hour.toLocaleTimeString("en-US", {
              hour: "numeric",
              hour12: true
          });

    hourlyCartona += `
        <div class="hourly-item ${i === 0 ? "now" : ""}">
            <span class="hourly-time">${hourText}</span>

            <div class="hourly-icon">
                <i class="${this.getWeatherIcon(hourly.weather_code[i])}"></i>
            </div>

            <span class="hourly-temp">
                ${Math.round(hourly.temperature_2m[i])}°
            </span>
        </div>
    `;
}

document.querySelector(".hourly-scroll").innerHTML = hourlyCartona;
    let forecast = "";
       const days = daily.time;
    for (let i = 0; i < days.length; i++) {

        const date = new Date(days[i]);

        const dayName =
            i === 0
            ? "Today"
            : date.toLocaleDateString("en-US", {
                weekday: "short"
            });

        const dayDate = date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short"
        });

        forecast += `
        
        <div class="forecast-day ${i===0 ? "today" : ""}">

            <div class="forecast-day-name">
                <span class="day-label">${dayName}</span>
                <span class="day-date">${dayDate}</span>
            </div>

            <div class="forecast-icon">
                <i class="${this.getWeatherIcon(daily.weather_code[i])}"></i>
            </div>

            <div class="forecast-temps">
                <span class="temp-max">${daily.temperature_2m_max[i]}°</span>
                <span class="temp-min">${daily.temperature_2m_min[i]}°</span>
            </div>

            <div class="forecast-precip">
                <i class="fa-solid fa-wind"></i>
                <span>${daily.wind_speed_10m_max[i]} km/h</span>
            </div>

        </div>

        `;

    }

    document.querySelector(".forecast-list").innerHTML = forecast;

}    
getWeatherIcon(code) {

    if (code === 0) return "fa-solid fa-sun";

    if (code <= 3) return "fa-solid fa-cloud-sun";

    if (code <= 48) return "fa-solid fa-smog";

    if (code <= 67) return "fa-solid fa-cloud-rain";

    if (code <= 77) return "fa-solid fa-snowflake";

    if (code <= 99) return "fa-solid fa-cloud-bolt";

    return "fa-solid fa-cloud";
}
getWeatherText(code) {

    if (code === 0) return "Clear Sky";

    if (code <= 3) return "Partly Cloudy";

    if (code <= 48) return "Fog";

    if (code <= 67) return "Rain";

    if (code <= 77) return "Snow";

    if (code <= 82) return "Rain Showers";

    if (code <= 86) return "Snow Showers";

    if (code <= 99) return "Thunderstorm";

    return "Unknown";

}
displayCurrency() {

    const amount = Number(this.amountInput.value);

    const from = this.fromSelect.value;

    const to = this.toSelect.value;

    const rates = this.dashboard.currencyInfo.conversion_rates;

    const result = (amount / rates[from]) * rates[to];

    document.querySelector(".conversion-from .amount").textContent =
        amount.toFixed(2);

    document.querySelector(".conversion-from .currency-code").textContent =
        from;

    document.querySelector(".conversion-to .amount").textContent =
        result.toFixed(2);

    document.querySelector(".conversion-to .currency-code").textContent =
        to;

    document.querySelector(".exchange-rate-info p").textContent =
        `1 ${from} = ${(rates[to] / rates[from]).toFixed(4)} ${to}`;

    document.querySelector(".exchange-rate-info small").textContent =
        `Last updated: ${this.dashboard.currencyInfo.time_last_update_utc}`;
}
displayCurrencyOptions() {

    const rates = this.dashboard.currencyInfo.conversion_rates;

    let options = "";

    for (const code in rates) {

        options += `
            <option value="${code}">${code}</option>
        `;

    }

    this.fromSelect.innerHTML = options;
    this.toSelect.innerHTML = options;

    this.fromSelect.value = "USD";
    this.toSelect.value = "EGP";

}
displayPopularCurrencies() {

    const rates = this.dashboard.currencyInfo.conversion_rates;

    const currencies = [
        "EUR",
        "GBP",
        "EGP",
        "AED",
        "SAR",
        "JPY",
        "CAD",
        "INR"
    ];

      let cartona = "";

    currencies.forEach(code => {

        cartona += `
        <div class="popular-currency-card">

            <div class="info">
                <div class="code">${code}</div>
            </div>

            <div class="rate">
                ${rates[code].toFixed(4)}
            </div>

        </div>
        `;

    });

    document.getElementById("popular-currencies").innerHTML = cartona;

}
displayLongWeekend() {

    document.getElementById("lw-country").textContent =
        this.dashboard.flagInfo.names.common;

    document.getElementById("lw-year").textContent =
        this.dashboard.selectedYear;

    const weekends = this.dashboard.longWeekendInfo;

    let cartona = "";

    weekends.forEach((item, index) => {

        cartona += `

        <div class="lw-card">

            <div class="lw-card-header">

                <span class="lw-badge">
                    <i class="fa-solid fa-calendar-days"></i>
                    ${item.dayCount} Days
                </span>

                <button
                    class="holiday-action-btn save-weekend-btn"
                    data-index="${index}">
                    <i class="fa-regular fa-heart"></i>
                </button>

            </div>

            <h3>Long Weekend #${index + 1}</h3>

            <div class="lw-dates">
                <i class="fa-regular fa-calendar"></i>
                ${item.startDate} - ${item.endDate}
            </div>

            <div class="lw-info-box ${item.needBridgeDay ? "warning" : "success"}">

                ${
                    item.needBridgeDay
                    ? `<i class="fa-solid fa-info-circle"></i>
                       Requires taking a bridge day off`
                    : `<i class="fa-solid fa-check-circle"></i>
                       No extra days off needed!`
                }

            </div>

        </div>

        `;

    });

    document.getElementById("lw-content").innerHTML = cartona;

    document.querySelectorAll(".save-weekend-btn").forEach((btn) => {

        btn.addEventListener("click", () => {
console.log("clicked");
            const index = btn.dataset.index;

            const weekend = this.dashboard.longWeekendInfo[index];

            const saved = this.dashboard.savePlan({

                ...weekend,

                type: "longWeekend"

            });

            const icon = btn.children[0];

            if (saved) {
 icon.style.color = "red";
                icon.className = "fa-solid fa-heart";

            } else {
icon.style.color = "";
                icon.className = "fa-regular fa-heart";

            }

        });

    });

}
displaySunTimes(){

    const sun = this.dashboard.sunTimesInfo;
    document.querySelector(".sun-location h2").innerHTML =
`
<i class="fa-solid fa-location-dot"></i>
${this.dashboard.flagInfo.capitals[0].name}
`;


const today = new Date();


document.querySelector(".sun-date-display .date").textContent =
today.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
});


document.querySelector(".sun-date-display .day").textContent =
today.toLocaleDateString("en-US", {
    weekday: "long"
});

    document.querySelector(".sunrise .time").textContent =
        new Date(sun.sunrise).toLocaleTimeString("en-US",{
            hour:"numeric",
            minute:"2-digit"
        });


    document.querySelector(".sunset .time").textContent =
        new Date(sun.sunset).toLocaleTimeString("en-US",{
            hour:"numeric",
            minute:"2-digit"
        });


    document.querySelector(".noon .time").textContent =
        new Date(sun.solar_noon).toLocaleTimeString("en-US",{
            hour:"numeric",
            minute:"2-digit"
        });


    document.querySelector(".dawn .time").textContent =
        new Date(sun.civil_twilight_begin).toLocaleTimeString("en-US",{
            hour:"numeric",
            minute:"2-digit"
        });


    document.querySelector(".dusk .time").textContent =
        new Date(sun.civil_twilight_end).toLocaleTimeString("en-US",{
            hour:"numeric",
            minute:"2-digit"
        });


    const seconds = Number(sun.day_length);

    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);


    document.querySelector(".daylight .time").textContent =
        `${hours}h ${minutes}m`;

}
displayDashboardStats(){

    document.getElementById("stat-countries").textContent =
    this.dashboard.countryInfo?.length || 0;


    document.getElementById("stat-holidays").textContent =
    this.dashboard.holidaysInfo?.length || 0;


    document.getElementById("stat-events").textContent =
    this.dashboard.eventsInfo?.length || 0;


    document.getElementById("stat-saved").textContent =
    this.dashboard.getPlans().length;

}
}
