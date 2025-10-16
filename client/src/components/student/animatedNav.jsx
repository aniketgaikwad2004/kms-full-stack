import React, { useState } from "react";

const Navigation = () => {
  const Menus = [
    { name: "Home", icon: "home-outline", dis: "translate-x-0" },
    { name: "About us", icon: "person-outline", dis: "translate-x-16" },
    { name: "Contact us", icon: "chatbubble-outline", dis: "translate-x-32" },
  ];

  const [active, setActive] = useState(0);

  return (
    <div className="max-h-[4.4rem] px-2 sm:px-6 rounded-t-xl w-full flex justify-center">
      <ul className="flex relative w-full sm:w-auto justify-center">
        <span
          className={`bg-white-900/10 duration-500 ${Menus[active].dis} h-12 w-12 sm:h-16 sm:w-16 absolute
          -top-3 sm:-top-5 rounded-full`}
        >
          <span
            className="w-3.5 h-3.5 bg-transparent absolute top-3 sm:top-4 -left-[14px] 
            rounded-tr-[11px] shadow-myShadow1"
          ></span>
          <span
            className="w-3.5 h-3.5 bg-transparent absolute top-3 sm:top-4 -right-[14px] 
            rounded-tl-[11px] shadow-myShadow2"
          ></span>
        </span>

        {Menus.map((menu, i) => (
          <li key={i} className="w-12 sm:w-16 text-center">
            <a
              className="flex flex-col text-center pt-4 sm:pt-6"
              onClick={() => setActive(i)}
            >
              <span
                className={`text-lg sm:text-xl cursor-pointer duration-500 ${
                  i === active && "-mt-4 sm:-mt-6 text-black"
                }`}
              >
                <ion-icon name={menu.icon}></ion-icon>
              </span>
              <span
                className={`text-xs sm:text-sm ${
                  active === i
                    ? "translate-y-2 sm:translate-y-4 w-[3rem] sm:w-[4.5rem] duration-700 opacity-100"
                    : "opacity-0 translate-y-6 sm:translate-y-10"
                }`}
              >
                {menu.name}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navigation;
