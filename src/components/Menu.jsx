import React from "react";
import MenuItem from "./MenuItem";

const Menu = (props) => {
  const { menu } = props;
  return (
    <div className="section-center">
      {menu.map((item) => {
        return <MenuItem {...item} key={item.id} />;
      })}
    </div>
  );
};

export default Menu;
