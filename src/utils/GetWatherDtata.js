// * Setting up the weather data according to

import { BsClouds, BsMoonStars } from "react-icons/bs";
import { FaCloudSun } from "react-icons/fa";
import { IoMdRainy, IoMdSnow } from "react-icons/io";
import { IoRainy, IoRainySharp, IoSunnySharp } from "react-icons/io5";
import { LiaCloudMoonSolid } from "react-icons/lia";
import { MdSnowing } from "react-icons/md";
import { RiMoonFoggyFill, RiSnowyLine } from "react-icons/ri";
import { TbDroplets } from "react-icons/tb";
import {
  WiDaySnowThunderstorm,
  WiNightAltSnowThunderstorm,
} from "react-icons/wi";

// * WMO Weather interpretation codes (WW)
const getWeatherData = (weathercode) => {
  switch (weathercode) {
    case 0:
      return {
        icon: {
          day: <IoSunnySharp />,
          night: <BsMoonStars />,
        },
        forecast: "Clear Sky",
        forecast_short: "Clear",
      };

    case 1:
      return {
        icon: {
          day: <IoSunnySharp />,
          night: <BsMoonStars />,
        },
        forecast: "Mainly Clear",
        forecast_short: "Clear",
      };

    case 2:
      return {
        icon: {
          day: <FaCloudSun />,
          night: <LiaCloudMoonSolid />,
        },
        forecast: "Partly Cloudy",
        forecast_short: "Partly",
      };

    case 3:
      return {
        icon: {
          day: <BsClouds />,
          night: <BsClouds />,
        },
        forecast: "Coludy",
        forecast_short: "Cloudy",
      };

    case 45:
    case 48:
      return {
        icon: {
          day: <RiMoonFoggyFill />,
          night: <RiMoonFoggyFill />,
        },
        forecast: "Fog",
        forecast_short: "Fog",
      };

    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return {
        icon: {
          day: <TbDroplets />,
          night: <TbDroplets />,
        },
        forecast: "Dirizzle",
        forecast_short: "Drizzle",
      };

    case 61:
    case 63:
    case 65:
      return {
        icon: {
          day: <IoMdRainy />,
          night: <IoMdRainy />,
        },
        forecast: "Slight Rain",
        forecast_short: "Slight",
      };

    case 66:
    case 67:
      return {
        icon: {
          day: <IoRainy />,
          night: <IoRainy />,
        },
        forecast: "Rainy",
        forecast_short: "Rainy",
      };

    case 71:
    case 73:
    case 75:
      return {
        icon: {
          day: <IoMdSnow />,
          night: <IoMdSnow />,
        },
        forecast: "Slight Snow",
        forecast_short: "Slight",
      };

    case 77:
      return {
        icon: {
          day: <RiSnowyLine />,
          night: <RiSnowyLine />,
        },
        forecast: "Snowy",
        forecast_short: "Snowy",
      };

    case 80:
    case 81:
    case 82:
      return {
        icon: {
          day: <IoRainySharp />,
          night: <IoRainySharp />,
        },
        forecast: "Heavy Rain",
        forecast_short: "Heavy",
      };

    case 85:
    case 86:
      return {
        icon: {
          day: <MdSnowing />,
          night: <MdSnowing />,
        },
        forecast: "Snow Showers",
        forecast_short: "Snow",
      };

    case 95:
    case 96:
    case 99:
      return {
        icon: {
          day: <WiDaySnowThunderstorm />,
          night: <WiNightAltSnowThunderstorm />,
        },
        forecast: "Thunderstorm",
        forecast_short: "Thunderstorm",
      };

    default: {
      return {
        icon: null,
        forecast: null,
        forecast_short: null,
      };
    }
  }
};

export default getWeatherData;
