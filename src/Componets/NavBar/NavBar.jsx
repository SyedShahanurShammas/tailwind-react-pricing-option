import React from "react";
import Links from "./Links";
const routes = [
  { id: 1, name: "Home", path: "/home" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Contact", path: "/contact" },
  { id: 5, name: "Profile", path: "/profile" },
];

const NavBar = () => {
  return (
    <div>
      <ul className="flex justify-center">
        {routes.map((route) => (
          <Links key={route.id} route={route}></Links>
        ))}
      </ul>
      {/* {routes.map((route) => {
        return (
          <li>
            <a href={route.path}>{route.name}</a>
          </li>
        );
      })} */}
      {/* <ul className="flex gap-4">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/blog">Blog</a>
        </li>
        <li>
          <a href="/tem">tem</a>
        </li>
        <li>
          <a href="/arekta">arekta</a>
        </li>
      </ul> */}
    </div>
  );
};

export default NavBar;
