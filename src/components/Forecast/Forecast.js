import React from "react";
import "./Forecast.css";
import { Col, Container, Row } from "react-bootstrap";
import { LiaCloudSolid } from "react-icons/lia";
import getWeatherData from "../../utils/GetWatherDtata";
import { getDate } from "../../utils/DefultFunction";
export default function Forecast({ hourly }) {
  const {
    weathercode: hourlyWeatherCodes,
    time: hourlyTimes,
    temperature_2m: hourlyTemperatures,
  } = hourly;

  const [date, currentHour] = [
    "Today ".concat(
      getDate(new Date(), { hour: "numeric", minute: "numeric" })
    ),
    Number(getDate(new Date(), { hour: "numeric", hourCycle: "h23" })),
  ];

  const index = hourlyTimes.findIndex(
    (hourlyTime) =>
      Number(hourlyTime.split("T").at(1).split(":").at(0)) === currentHour
  );

  const slicedHours = hourlyTimes.slice(index, index + 13);
  const slicedWeatherCodes = hourlyWeatherCodes.slice(index, index + 13);
  const slicedTemperatures = hourlyTemperatures.slice(index, index + 13);

  const hourlyWeathers = {
    hours: slicedHours,
    codes: slicedWeatherCodes,
    temperatures: slicedTemperatures,
  };

  const { codes, hours, temperatures } = hourlyWeathers;

  const data = hours.map((hour, index) => {
    return {
      code: codes[index],
      hour: hour.split("T").at(1),
      temperature: temperatures[index],
    };
  });

  return (
    <>
      <Container>
        <Row>
          <h4 style={{ color: "white", marginTop: 30, fontSize: 22 }}>
            TODAY FORECAST
          </h4>
          {data.slice(0, 4).map((item, index) => (
            <Col md={3}>
              <div className="forecast-main-box">
                <div className="forecast-box">
                  <text>{item?.hour}</text>
                  <LiaCloudSolid style={{ color: "white", fontSize: 60 }} />
                  <h4>{Math.round(item.temperature)} °C </h4>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}
