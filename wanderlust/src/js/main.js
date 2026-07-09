import Dashboard from "./dashboard.js";
import UI from "./ui.js";

class Main {

    constructor() {

        this.dashboard = new Dashboard();
        this.ui = new UI(this.dashboard);

    
        this.country = document.getElementById("global-country");
        this.year = document.getElementById("global-year");
        this.exploreBtn = document.getElementById("global-search-btn");
        this.city = document.getElementById("global-city");

        
        this.ui.handleSideBar();
        this.getAvailableCountries();
        const countryName=this.country.options[this.country.selectedIndex].text;
        
        this.ui.displayFlag(this.country.value);
        
        this.exploreBtn.addEventListener("click", () => {
            this.handleExplore();
        });
        this.ui.convertBtn.addEventListener("click", () => {

    this.dashboard.getCurrency(this.ui.fromSelect.value)
        .then(() => {

            this.ui.displayCurrency();
              this.ui.displayPopularCurrencies();
        });

});
this.country.addEventListener("change", async () => {

    const countryCode = this.country.value;

    await this.dashboard.getCountryInfo(countryCode);

    const capital =
        this.dashboard.flagInfo.capitals[0].name;

    this.city.innerHTML = `
        <option value="${capital}" selected>
            ${capital}
        </option>
    `;
 document.getElementById("selected-country-name").textContent =
    this.country.options[this.country.selectedIndex].text;


    document.getElementById("selected-city-name").textContent =
    `• ${capital}`;
});

this.ui.swapBtn.addEventListener("click", async () => {

    const temp = this.ui.fromSelect.value;

    this.ui.fromSelect.value = this.ui.toSelect.value;

    this.ui.toSelect.value = temp;

    await this.dashboard.getCurrency(this.ui.fromSelect.value);

    this.ui.displayCurrency();

    this.ui.displayPopularCurrencies();

});
    }




     async getAvailableCountries(){
        await this.dashboard.getCountries();
        this.ui.displayCountryInfo();
        this.country.value = "EG";

    this.ui.displayFlag("EG");

    document.getElementById("selected-country-name").textContent = "Egypt";
        
     }



    async handleExplore() {

    const country = this.country.value;
    const year = this.year.value;
    const city = this.city.value;
    

    const countryName =
        this.country.options[this.country.selectedIndex].text;

    document.getElementById("selected-country-name").textContent =
        countryName;

    if (!country || !year) {
        alert("Please select a country and year.");
        return;
    }

    // Holidays
    await this.dashboard.getHolidays(country, year);

    // Long Weekend
    await this.dashboard.getLongWeekend(year, country);

    // Flag
    this.ui.displayFlag(country);

    // Holidays UI
    this.ui.displayHolidays();

   

    // Country Info
    await this.dashboard.getCountryInfo(country);

    this.ui.displayCountryDetails();

    const lat = this.dashboard.flagInfo.coordinates.lat;
    const lon = this.dashboard.flagInfo.coordinates.lng;
this.dashboard.selectedCity =
this.dashboard.flagInfo.capitals[0].name;
    // Weather
    await this.dashboard.getWeather(lat, lon);

    this.ui.displayWeather();

    const today = new Date().toISOString().split("T")[0];

await this.dashboard.getSunTimes(
    lat,
    lon,
    today
);

this.ui.displaySunTimes();

    // Capital
    const capital = this.dashboard.flagInfo.capitals[0].name;

    document.getElementById("selected-city-name").textContent =
`• ${capital}`;

    this.city.innerHTML = `
        <option value="${capital}" selected>
            ${capital}
        </option>
    `;
    this.dashboard.selectedCity = capital;

    // Events
    await this.handleEvents();

    // Currency
    await this.dashboard.getCurrency(
        this.dashboard.flagInfo.currencies[0].code
    );

    this.ui.displayCurrencyOptions();

    this.ui.displayCurrency();

    this.ui.displayPopularCurrencies();

     // Long Weekend UI
    this.ui.displayLongWeekend();
    this.ui.displayDashboardStats();

}




    async handleEvents() {
  
    const country = this.country.value;
    const city = document.getElementById("global-city").value;

    if (!country || !city) {
        alert("Please select country and city");
        return;
    }

    

    await this.dashboard.getEvents(
    this.city.value,
    country
);
    this.ui.displayEvents();

}
}

new Main();
    



