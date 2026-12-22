import { useState, useEffect, useRef } from "react";
import Image1 from "../Assets/Image1.webp";
import Image2 from "../Assets/Image2.webp";
import Image3 from "../Assets/Image3.webp";
import Image4 from "../Assets/Image4.webp";
import ChevronLeft from "../Icons/ChevronLeft";
import ChevronRight from "../Icons/ChevronRight";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext/Theme";
import { Link } from "react-router-dom";

let imagesArray = [
  { uri: Image1, slug: "groceries" },
  { uri: Image2, slug: "beauty" },
  { uri: Image3, slug: "mens-shirts" },
  { uri: Image4, slug: "smartphones" },
];

const Carousel = () => {
  const { isLightTheme } = useContext(ThemeContext);
  const [index, setIndex] = useState(0);

  const timerId = useRef(null);

  const handleRightButton = () => {
    setIndex((preIndex) => {
      if (preIndex == imagesArray.length - 1) {
        return 0;
      } else {
        return preIndex + 1;
      }
    });
    startInterval();
  };

  const handleLeftButton = () => {
    setIndex((preIndex) => {
      if (preIndex == 0) {
        return imagesArray.length - 1;
      } else {
        return preIndex - 1;
      }
    });
    startInterval();
  };

  const handleIndicatorButton = (idx) => {
    setIndex(() => idx);
    startInterval();
  };

  function startInterval() {
    if (timerId.current) {
      // console.log("old Timer removed", timerId.current);
      clearInterval(timerId.current);
    }
    // console.log("Timer start");
    timerId.current = setInterval(function () {
      setIndex((preIndex) => {
        if (preIndex == imagesArray.length - 1) {
          return 0;
        } else {
          return preIndex + 1;
        }
      });
    }, 3000);
  }

  function handleMouseEnter() {
    if (timerId.current) {
      clearInterval(timerId.current);
    }
  }

  function handleMouseLeave() {
    startInterval();
  }

  useEffect(() => {
    startInterval();
  }, []);

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-screen h-[50vh] relative"
    >
      <Link to={`/category/${imagesArray[index].slug}`}>
        <img className="h-full w-full" src={imagesArray[index].uri} alt="" />
      </Link>
      <div
        onClick={handleLeftButton}
        className={`absolute top-[50%] ${isLightTheme() ? "bg-white" : "bg-black"} p-2 rounded-md`}
      >
        <ChevronLeft fill={isLightTheme() ? "black" : "white"} />
      </div>
      <div
        onClick={handleRightButton}
        className={`absolute top-[50%] right-0 ${isLightTheme() ? "bg-white" : "bg-black"} p-2 rounded-md`}
      >
        <ChevronRight fill={isLightTheme() ? "black" : "white"} />
      </div>
      <div
        style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
        className="absolute bottom-[5%] right-[50%] p-1 rounded-xl flex "
      >
        {imagesArray.map(function (imageObj, idx) {
          const notSelected =
            "h-3 w-3 border-[0.5px] border-white m-1 rounded-2xl";
          const selected =
            "h-3 w-3 border-[0.5px]  border-white m-1 rounded-2xl bg-white";
          return (
            <div
              key={imageObj.uri}
              onClick={() => {
                handleIndicatorButton(idx);
              }}
              className={index == idx ? selected : notSelected}
            ></div>
          );
        })}
      </div>
    </div>
  );
};

export default Carousel;
