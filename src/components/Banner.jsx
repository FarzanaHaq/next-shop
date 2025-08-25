import React from "react";

const Banner = () => {
  return (
    <div className="max-w-6xl mx-auto mt-10">
      <div className="carousel w-full h-120">
        <div id="item1" className="carousel-item w-full">
          <img
            src="https://i.ibb.co.com/HTMVB9Fm/photo-1441986300917-64674bd600d8-mark-https-images-unsplash-com-opengraph-logo-png-mark-w-64-mark-al.jpg"
            className="w-full"
          />
        </div>
        <div id="item2" className="carousel-item w-full">
          <img
            src="https://i.ibb.co.com/LzJJBk0h/photo-1556741533-411cf82e4e2d-mark-https-images-unsplash-com-opengraph-logo-png-mark-w-64-mark-align.jpg"
            className="w-full"
          />
        </div>
        <div id="item3" className="carousel-item w-full">
          <img
            src="https://i.ibb.co.com/SX7FGtv8/photo-1472851294608-062f824d29cc-mark-https-images-unsplash-com-opengraph-logo-png-mark-w-64-mark-al.jpg"
            className="w-full"
          />
        </div>
      </div>
      <div className="flex w-full justify-center gap-2 py-2">
        <a href="#item1" className="btn btn-xs">
          1
        </a>
        <a href="#item2" className="btn btn-xs">
          2
        </a>
        <a href="#item3" className="btn btn-xs">
          3
        </a>
      </div>
    </div>
  );
};

export default Banner;
