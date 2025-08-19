import React from "react";

interface ColorBoxProps {
  color: string;
}
const ColorBox: React.FC<ColorBoxProps> = ({ color }) => {
  return (
    <div style={{ textAlign: "center", margin: "10px" }}>
      <div
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: color,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontWeight: "bold",
          margin: "0 auto",
        }}
      >
        Box
      </div>
      <p style={{ marginTop: "8px" }}>{color}</p>
    </div>
  );
};
export default ColorBox;