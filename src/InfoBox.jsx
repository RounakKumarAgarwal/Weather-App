import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import CloudIcon from '@mui/icons-material/Cloud';

export default function InfoBox({ info }) {
    // const INIT_URL = "https://images.unsplash.com/photo-1619260584294-8a4e63f5ade5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT_URL = "https://images.unsplash.com/photo-1447601932606-2b63e2e64331?q=80&w=679&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL = "https://plus.unsplash.com/premium_photo-1669990950563-8b31d8ed237b?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL = "https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbnxlbnwwfHwwfHx8MA%3D%3D";
    const MOD_URL = "https://images.unsplash.com/photo-1591639124894-0769d3624d62?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const weather = (info.weather || "").toLowerCase();
    return (
        <div className="InfoBox">
            {/* <h1>Weather Info-{info.weather}</h1> */}
            <br />
            <br />
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={
                            weather.includes("rain")
                                ? RAIN_URL
                                : weather.includes("cloud")
                                    ? MOD_URL
                                    : info.temp > 25
                                        ? HOT_URL
                                        : COLD_URL
                        }
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}{
                                weather.includes("rain") ? (
                                    <ThunderstormIcon />
                                ) : weather.includes("cloud") ? (
                                    <CloudIcon />
                                ) : info.temp <= 15 ? (
                                    <AcUnitIcon />
                                ) : (
                                    <SunnyIcon />
                                )
                            }
                        </Typography>
                        <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
                            <p>Temperature={info.temp}&deg;C</p><br />
                            <p>Humidity={info.humidity}</p><br />
                            <p>Min Temp:{info.tempMin}</p><br />
                            <p>Max Temp:{info.tempMax}</p><br />
                            <p>The Weather can be described as <i>{info.weather} </i> and feels like:{info.feelslike}&deg;C</p> <br />
                        </Typography>
                    </CardContent>

                </Card>
            </div>
        </div>
    )
}