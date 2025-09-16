import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./Screen/Home/Home";
import { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";
import { weatherLoader } from "./utils/DefultFunction";

const SplashPage = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "20%",
      }}
    >
      <div>
        <Spinner animation="grow" variant="info" />
      </div>

      <h1 style={{ color: "white" }}>Allow the location</h1>
    </div>
  );
};

function App() {
  const [location, setLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getCurrentLocationWeather = async () => {
    const response = await weatherLoader();
    setLocation(response.location);
    setWeatherData(response.data);
  };

  useEffect(() => {
    getCurrentLocationWeather();
  }, []);

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "20%",
        }}
      >
        <div>
          <Spinner animation="grow" variant="info" />
        </div>
      </div>
    );

  if (!location && !loading) return <SplashPage />;

  return (
    <>
      <div className="App">
        <Home weatherData={weatherData} location={location} />
      </div>
      ;
    </>
  );
}

export default App;
