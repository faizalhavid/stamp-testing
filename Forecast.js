async function fetchApi() {
  try {
    console.log("Loading ...");
    let params = '?q=Jakarta,id';
    const APIKEY =""
    const res = await fetch(`http://api.openweathermap.org/data/2.5/forecast${params}&appid=${APIKEY}`)
    if (!res.ok) {
      throw new Error(`Http Error : ${res.status}`)
    }
    const data = await res.json();
    // console.log(data)
    // console.log(data.dt_txt);
    // console.log(main)
    const dailyForecast = data.list.filter((d) => d.dt_txt.includes("12:00:00"));
    dailyForecast.forEach((d) => {
      const dateObj = new Date(d.dt * 1000);
      const weekday = dateObj.toLocaleDateString("en-GB", { weekday: "short" })
      const dayNum = dateObj.toLocaleDateString("en-GB", { day: "2-digit" })
      const month = dateObj.toLocaleDateString("en-GB", { month: "short" })
      const year = dateObj.getFullYear();
      const temp = d.main.temp.toFixed(2);
      console.log(`${weekday}, ${dayNum} ${month} ${year}: ${temp} C`)
    })
  } catch (e) {
    console.error(`Fail fetch : ${e}`)
  } finally {
    console.log("End")
  }
}



fetchApi()
