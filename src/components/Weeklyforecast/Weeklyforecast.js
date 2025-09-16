import React from "react";
import "./Weeklyforecasst.css";
import { Col, Container, Row } from "react-bootstrap";
import { LiaCloudSolid } from "react-icons/lia";
import { FaTemperatureFull } from "react-icons/fa6";
import { CiCloud } from "react-icons/ci";
import { LuWind } from "react-icons/lu";
import { WiHumidity } from "react-icons/wi";
import { getDate } from "../../utils/DefultFunction";
import getWeatherData from "../../utils/GetWatherDtata";

export default function Weeklyforecast({ daily, units }) {
  const weeklyfor = [{}, {}, {}, {}, {}];

  const {
    time,
    weathercode,
    temperature_2m_max: temperature_max,
    temperature_2m_min: temperature_min,
  } = daily;

  const { temperature_unit } = units;

  const [weathercodes, times] = [weathercode.slice(1), time.slice(1)];

  return (
    <>
      <Container>
        <Row>
          <h3 style={{ color: "white" }}>WEEKLY FORECAST </h3>
          {weathercodes.map((item, index) => (
            <div className="weekly-main">
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h4>
                  {index === 0
                    ? "Tomorrow"
                    : getDate(new Date(times[index]), { weekday: "long" })}
                </h4>
                <div>
                  <FaTemperatureFull style={{ fontSize: 16, color: "white" }} />
                  {Math.round(temperature_max[index])}
                  <sup>{temperature_unit}</sup>
                </div>
                <div>
                  <LuWind style={{ color: "white" }} />
                  3.009m/s
                </div>
              </div>
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  {getWeatherData(item).icon.day}
                  <h4 style={{ fontSize: 18 }}>
                    {/* <LiaCloudSolid
                      style={{ color: "black", fontSize: 30, color: "white" }}
                    /> */}
                    overcast clouds
                  </h4>
                </div>
                <div>
                  <h4 style={{ fontSize: 18 }}>
                    <LiaCloudSolid
                      style={{ color: "black", fontSize: 30, color: "white" }}
                    />
                    61%
                  </h4>
                </div>
                <div>
                  <h4 style={{ fontSize: 18 }}>
                    <WiHumidity />
                    2.09m/s
                  </h4>
                </div>
              </div>

              {/* <div className="weekly-for">

             
                 
               
               
              </div> */}
            </div>
          ))}
        </Row>
      </Container>
    </>
  );
}
