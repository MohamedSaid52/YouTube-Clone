import React, { useState } from "react";
import searchLogo from "../../assets/Images/360_F_300389025_b5hgHpjDprTySl8loTqJRMipySb1rO0I.jpg";
import "./Search.css";
import axios from "axios";
import Data from "../Data/Data";

export default function Search() {
  const [data, setData] = useState([]);
  const [value, setValue] = useState("");
  const handleClick = async () => {
    const response = await axios.get(
      `https://www.googleapis.com/youtube/v3/search`,
      {
        params: {
          part: "snippet",
          type: "video",
          q: value,
          maxResults: 100, 
          key: `AIzaSyAO6Gyq9efnV4sCA5eArB-g8ZI8BHkwP2g`,
        },
      },
    );
    setData(response.data.items);
    console.log(response.data.items);
  };
  return (
    <>
      <div className="container">
        <div className="search">
          <div className="search__image">
            <img src={searchLogo} alt="search-logo" />
          </div>
          <div className="search__content">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => (e.key === "Enter" ? handleClick() : "")}
            />
            <button onClick={handleClick}>Search</button>
          </div>
        </div>

        {data.length > 0 ? (
          data.map((item, index) => {
            return (
              <div key={index} className="contaier">
                <Data item={item} index={index} />
              </div>
            );
          })
        ) : (
          <div className="spinner">
            <div className="rect1"></div>
            <div className="rect2"></div>
            <div className="rect3"></div>
            <div className="rect4"></div>
            <div className="rect5"></div>
          </div>
        )}
      </div>
    </>
  );
}
