import { useState, useEffect } from "react";
import "./CSS/Section.css";

import TanTuy1 from '../../assets/Asset_Final/asset_Peopel/TanTuy1.webp'
import TanTuy2 from '../../assets/Asset_Final/asset_Peopel/TanTuy2.webp'
import YeuThuong1 from '../../assets/Asset_Final/asset_Peopel/YeuThuong1.webp'
import YeuThuong2 from '../../assets/Asset_Final/asset_Peopel/Yeuthuong2.webp'
import YeuThuong3 from '../../assets/Asset_Final/asset_Peopel/YeuThuong3.jpg'
import SuMenh1 from '../../assets/Asset_Final/asset_Peopel/SuMenh1.webp'
import SuMenh2 from '../../assets/Asset_Final/asset_Peopel/SuMenh2.jpg'
import SuMenh3 from '../../assets/Asset_Final/asset_Peopel/SuMenh3.jpg'
import HiSinh1 from '../../assets/Asset_Final/asset_Peopel/HiSinh1.webp'
import HiSinh2 from '../../assets/Asset_Final/asset_Peopel/HiSinh2.webp'
import HiSinh3 from '../../assets/Asset_Final/asset_Peopel/Hisinh3.jpg'
import HiSinh4 from '../../assets/Asset_Final/asset_Peopel/HiSinh4.jpg'

// --- Interface ---
interface StoryItem {
  imgSrc: string | string[];
  title: string;
  lines: string[];
}

// --- Data ---
const storyData: StoryItem[] = [
  { imgSrc: [TanTuy1, TanTuy2], title: "TẬN TỤY", lines: ["Nắn nót tương lai","Bàn tay gieo hi vọng","Vượt khó gieo chữ"] },
  { imgSrc: [YeuThuong1, YeuThuong2, YeuThuong3], title: "YÊU THƯƠNG", lines: ["Nụ cười vùng cao","Như người mẹ hiền","Ấm áp tình cô trò"] },
  { imgSrc: [SuMenh1, SuMenh2, SuMenh3], title: "SỨ MỆNH", lines: ["Gieo mầm tri thức","Mang chữ lên non","Thắp sáng ước mơ","Lặng lẽ gieo con chữ"] },
  { imgSrc: [HiSinh1, HiSinh2, HiSinh3, HiSinh4], title: "HI SINH", lines: ["Gác lại phố thị, gác lại tuổi xuân","Vượt ngàn con suối, qua bao đỉnh đèo","Đánh đổi bình yên, giữ ngọn lửa nghề"] }
];

export default function Section() {
  const [index, setIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const next = () => {
    setIndex(prev => (prev + 1) % storyData.length);
    setImageIndex(0);
  };

  const prev = () => {
    setIndex(prev => (prev - 1 + storyData.length) % storyData.length);
    setImageIndex(0);
  };

  const current: StoryItem = storyData[index];
  const images = Array.isArray(current.imgSrc) ? current.imgSrc : [current.imgSrc];

  // Auto slide ảnh
  useEffect(() => {
    if (images.length > 1) {
      const timer = setInterval(() => {
        setImageIndex(prev => (prev + 1) % images.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [images.length]);

  // Click + bàn phím
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    const handleClick = () => next();

    window.addEventListener("keydown", handleKey);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="single-screen-container">
      <div className="slide-wrapper">

        <div className="image-container">
          <img
            key={imageIndex}
            src={images[imageIndex]}
            className="bg-img"
            alt={current.title}
          />
        </div>

        <div className="overlay"></div>

        <div className="text-content">
          <h1>{current.title}</h1>
          {current.lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

      </div>
    </div>
  );
}
