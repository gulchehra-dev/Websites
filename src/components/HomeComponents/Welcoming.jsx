import { BackgroundImage } from '@mantine/core';
import React from 'react';
import "./Welcoming.css"

const Welcoming = () => {
  return (
    <div style={{ marginTop: "30px", display: "flex", flexDirection: "column", gap:"40px"}}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <input
          type="text"
          placeholder="Search websites..."
          style={{
            width: "1200px",
            height: "40px",
            borderRadius: "50px",
            border: "none",
            padding: "10px",
            boxShadow: "0px 5px 10px 2px rgba(34, 60, 80, 0.2)",
          }}
        />
      </div>

      <div
        style={{
          position: "relative",
          width: "1300px",
          height: "600px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          borderRadius: "30px",
        }}
      >
        <BackgroundImage
          src="https://vorsta.co.uk/wp-content/uploads/2015/12/shutterstock_84634612.jpg"
          className="animated-bg"
          style={{width:"100%", height:"100%"}}
        />
      </div>
    </div>
  );
};

export default Welcoming;
