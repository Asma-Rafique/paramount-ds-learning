import React from "react";
import Svg, { G, Path } from "react-native-svg";

const PasswordHidden = ({ color = "#838786", height = 10, width = 22 }) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 22 10" fill="none">
      <G id="elements">
        <Path
          id="Vector"
          d="M21 1C21 1 17 7 11 7C5 7 1 1 1 1"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <Path
          id="Vector_2"
          d="M14 6.5L15.5 9"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_3"
          d="M19 4L21 6"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_4"
          d="M1 6L3 4"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          id="Vector_5"
          d="M8 6.5L6.5 9"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
};

export default PasswordHidden;
