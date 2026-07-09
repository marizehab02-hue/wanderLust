export default class Dashboard{
    constructor(country,city,year){
        this.country=country;
        this.city=city;
        this.year=year;
        this.countryInfo=[];
       this.holidaysInfo=[];
       this.eventsInfo = [];
     this.flagInfo={};
     this.weatherInfo = {};
     this.currencyInfo = {};
    }
    async getCountries(){
        const response= await fetch("https://date.nager.at/api/v3/AvailableCountries");
        const data =await response.json();
       
       this.countryInfo=data;
    }
    async getHolidays(country,year){
           try {

        this.country = country;
        this.year = year;

        const response = await fetch(
            `https://date.nager.at/api/v3/PublicHolidays/${year}/${country}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch holidays");
        }

        this.holidaysInfo = await response.json();

    } catch (error) {
        console.log(error);
    }
        
    }



savePlan(plan) {

    let plans = JSON.parse(localStorage.getItem("plans")) || [];

    const planIndex = plans.findIndex((item) => {

        if (plan.type === "holiday") {

            return item.date === plan.date &&
                   item.name === plan.name;

        }

        if (plan.type === "longWeekend") {

            return item.startDate === plan.startDate &&
                   item.endDate === plan.endDate;

        }

        return false;

    });

    if (planIndex === -1) {

        plans.push(plan);

    } else {

        plans.splice(planIndex, 1);

    }

    localStorage.setItem("plans", JSON.stringify(plans));

    return planIndex === -1;

}





getPlans() {
    return JSON.parse(localStorage.getItem("plans")) || [];
}

deletePlan(index){

    let plans = JSON.parse(localStorage.getItem("plans")) || [];

    plans.splice(index,1);

    localStorage.setItem(
        "plans",
        JSON.stringify(plans)
    );

}


clearPlans(){

    localStorage.removeItem("plans");

}


async getCountryInfo(countryCode) {

    const response = await fetch(
        `https://api.restcountries.com/countries/v5/codes.alpha_2/${countryCode}`,
        {
            headers: {
                Authorization: "rc_live_56793643b3024dc698f15af774f55c25"
            }
        }
    );

    const data = await response.json();

    

    this.flagInfo = data.data.objects[0];
   
}

async getEvents(city, countryCode) {

    const url =
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${encodeURIComponent(city)}&countryCode=${countryCode}&size=20`;

  

    const response = await fetch(url);

    const data = await response.json();

    
if (data._embedded) {

    this.eventsInfo = data._embedded.events.filter(
        (event, index, arr) =>
        index === arr.findIndex(
            e => e.id === event.id
        )
    );

} else {

    this.eventsInfo = [];

}
}



async getWeather(lat, lon) {

    const response = await fetch(
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,uv_index_max,precipitation_probability_max&timezone=auto`
    );

    const data = await response.json();

    this.weatherInfo = data;
}



async getCurrency(base) {

    const response = await fetch(
        `https://v6.exchangerate-api.com/v6/ad9e4156ebe1b6c2212fea58/latest/${base}`
    );

    const data = await response.json();

    this.currencyInfo = data;
}

async getLongWeekend(year, countryCode) {

    const response = await fetch(
        `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`
    );

    const data = await response.json();

    this.longWeekendInfo = data;

}


async getSunTimes(lat, lng, date) {

    const response = await fetch(
        `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${date}&formatted=0`
    );

    const data = await response.json();

    this.sunTimesInfo = data.results;

}

}