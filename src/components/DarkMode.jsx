// import React from 'react';
import LightPng from '../assets/vite.svg';
import DarkPng from '../assets/vite.svg';
const DarkMode = () => {

  return (
    <div className="dark-mode flex justify-center items-center">
      <img src={LightPng} alt="Dark mode" className="dark-mode w-12 cursor-pointer drop-shadow] transition-all duration-200 ease-in-out"
      />

        <img src={DarkPng} alt="Dark mode" className="dark-mode w-12 cursor-pointer drop-shadow] transition-all duration-200 ease-in-out"
        />


    </div>
  );
};

export default DarkMode;