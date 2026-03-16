import React from "react";

const SideBar = ({
  showFirmHandler,
  showProductHandler,
  showAllProductsHandler,
  showFirmTitle
}) => {
  return (
    <div className="sideBarSection">
      <ul>
        {showFirmTitle ? <li className="px-3 py-2 m-1" id="sideoptions" onClick={showFirmHandler}>Add Firm</li> : "" }
        <li className="px-3 py-2 m-1" id="sideoptions" onClick={showProductHandler}>Add Product</li>
        <li className="px-3 py-2 m-1 " id="sideoptions" onClick={showAllProductsHandler}>All Products</li>
        <li className="px-3 py-2 m-1" id="sideoptions" >User Details</li>
      </ul>
    </div>
  );
};

export default SideBar;