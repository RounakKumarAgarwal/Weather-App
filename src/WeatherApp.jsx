import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Kurseong",
        temp: 24.76,
        tempMin: 24.76,
        tempMax: 24.76,
        humidity: 84,
        feelslike: 25.48,
        weather: "heavy intensity rain"
    });
    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div style={{ textAlign: "center" }}>
            <h2>Weather App by Delta</h2>
            <br />
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    )
}