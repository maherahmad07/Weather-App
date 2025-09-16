import { weather_api_key } from "./appVariables";

export const searchLocationLangLatitude = async (name) => {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${name}&key=${weather_api_key}`
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
