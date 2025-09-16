import React, { useEffect, useState } from "react";
import "./Home.css";
import Background from "../../assets/jose-reyes-istPaADgnmM-unsplash.jpg";
import useWindowDimensions from "../../utils/screenDimensionsHook";
import { Container } from "react-bootstrap";
import { FaGithub } from "react-icons/fa";
import Current from "../../components/Currentwather/Current";
import { searchLocationLangLatitude } from "../../utils/searchbar";

import Modal from "react-modal";
import { IoSearchSharp } from "react-icons/io5";
import { getLocationWeatherData } from "../../utils/DefultFunction";

Modal.setAppElement("#root");

export default function Home({ weatherData, location }) {
  const { height, width } = useWindowDimensions();
  const [text, setText] = useState("");
  const [selectedLocationData, setSelectedLocationData] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [searchList, setSearchList] = useState([]);

  const onChange = async (value) => {
    setText(value);
    if (value == "") return setSearchList([]);
    const response = await searchLocationLangLatitude(value);
    if (response?.results?.length > 0) {
      setSearchList(response?.results);
    }
  };

  const onSelectLocation = async (item) => {
    const response = await getLocationWeatherData(
      item?.latitude,
      item?.longitude
    );
    setSelectedLocationData(response?.data);
    setSelectedLocation(response?.location);
    setModalIsOpen(false);
  };

  return (
    <>
      <div>
        <Container>
          {/* nav box  */}
          <div className="nav-box">
            <h3 style={{ fontSize: 16 }}>
              The WEATHER <br /> FORECASTING
            </h3>
            <text>2023-2-13 2:03GMT</text>
            <FaGithub style={{ fontSize: 30 }} />
          </div>
          {/* search icon */}
          <div>
            <IoSearchSharp
              onClick={() => {
                setModalIsOpen(true);
              }}
              style={{ fontSize: 40, color: "white" }}
            />
          </div>

          <Current
            weatherData={
              selectedLocationData ? selectedLocationData : weatherData
            }
            location={selectedLocation ? selectedLocation : location}
          />
        </Container>

        <Modal
          isOpen={modalIsOpen}
          onRequestClose={() => setModalIsOpen(false)}
          style={{
            overlay: {
              backgroundColor: "rgba(0, 0, 0, 0.7)", // Change the backdrop color
            },
            content: {
              // width: "50%",
              // margin: "auto",
              // borderRadius: "10px",
              // backgroundColor: " rgb(0, 0, 0)",
              // color: "white",

              width: "50%",
              maxWidth: "600px", // Optional: Prevents modal from getting too wide
              height: "auto", // Adapts to content height
              maxHeight: "90vh", // Prevents overflow
              overflowY: "auto", // Allows scrolling if content is too long
              margin: "auto",
              padding: "20px",
              borderRadius: "10px",
              backgroundColor: "rgb(0, 0, 0)",
              color: "white",
              position: "relative",
            },
          }}
        >
          <div style={{ position: "relative" }}>
            <h3>Search City </h3>
            <input
              placeholder="Sreach City "
              value={text}
              onChange={(e) => onChange(e.target.value)}
              className="search-bar"
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {searchList.map((item) => (
                <text onClick={() => onSelectLocation(item)}>{item?.name}</text>
              ))}
            </div>
          </div>
        </Modal>
      </div>
    </>
  );
}
