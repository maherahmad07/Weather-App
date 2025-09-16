import React from "react";
import "./Current.css";
import { Col, Container, Row } from "react-bootstrap";
import { LiaCloudSolid } from "react-icons/lia";
import { CiTempHigh } from "react-icons/ci";
import { RiH4 } from "react-icons/ri";
import { TbWind } from "react-icons/tb";
import { PiCloudLight } from "react-icons/pi";
import { WiHumidity } from "react-icons/wi";
import Forecast from "../Forecast/Forecast";
import Weeklyforecast from "../Weeklyforecast/Weeklyforecast";
export default function Current({ weatherData, location }) {
  const { daily, daily_units, hourly, current_weather } = weatherData;
  const { temperature, windspeed } = current_weather;

  const {
    temperature_2m_max: temperature_unit,
    windspeed_10m_max: windspeed_unit,
  } = daily_units;

  return (
    <>
      <Container>
        <Row>
          <Col md={6}>
            <h3 style={{ color: "white", fontSize: 23 }}>CURRENT WEATHER </h3>
            <div className="current-weather">
              <h4 style={{ color: "whitesmoke", fontSize: 17 }}>
                {location.address.district} <br />{" "}
                <span style={{ fontSize: 16 }}>
                  {location.address.subdistrict}
                </span>
              </h4>
              <h4 style={{ color: "white", fontSize: 17 }}>
                {Math.round(temperature)} {temperature_unit} <br />
                <span style={{ fontSize: 13 }}>Broken clouds </span>
              </h4>
              <LiaCloudSolid style={{ color: "white", fontSize: 60 }} />
            </div>
            <h3 style={{ color: "white", marginTop: 40, fontSize: 23 }}>
              AIR CONDITIONS
            </h3>
            <div className="current-weather">
              <h4 style={{ color: "white", fontSize: 20 }}>
                <CiTempHigh style={{ fontSize: 30, fontSize: 17 }} /> Real Feel{" "}
                <br />
                <span style={{ fontSize: 20 }}>
                  {Math.round(temperature)} {temperature_unit}{" "}
                </span>
              </h4>
              <h4 style={{ color: "white", fontSize: 17 }}>
                <TbWind /> Wind <br />
                {windspeed.hasOwnProperty("max") ? (
                  <span className="fs-4">
                    {Math.round(
                      (Math.round(windspeed.max) - Math.round(windspeed.min)) /
                        2
                    )}
                  </span>
                ) : (
                  <span className="fs-4">{Math.round(windspeed)}</span>
                )}
                <span className="fs-6">{windspeed_unit}</span>
              </h4>
              <h4 style={{ color: "white", fontSize: 17 }}>
                <PiCloudLight /> clouds <br />
                <span style={{ fontSize: 20 }}>75%</span>
              </h4>
              <h4 style={{ color: "white", fontSize: 17 }}>
                <WiHumidity /> Humiidity <br />
                <span style={{ fontSize: 20 }}>75%</span>
              </h4>
            </div>

            {/* Forecast */}
            <Forecast hourly={hourly} />
          </Col>
          <Col md={6}>
            <Weeklyforecast
              daily={daily}
              units={{ temperature_unit, windspeed_unit }}
            />
          </Col>
        </Row>
      </Container>
    </>
  );
}
