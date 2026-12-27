export default function WeatherForm({ city, setCity , fetchWeather }){
    function handlechange(e){
        setCity(e.target.value);
    };

    function handleSubmit(e){
        e.preventDefault();
        // this function will make the API call to fetch the weather data
        fetchWeather();
        setCity("");
    }

    return (
        <form className="weather-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={city}
                onChange={handlechange}
                placeholder="Enter city name"
            />
            <button type="submit">Get Weather</button>
        </form>
    )




}