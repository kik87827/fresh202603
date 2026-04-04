"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

import food0 from "/public/food0.png";

export default function List() {
  let product = ["Tomatoes", "Pasta", "Coconut"];
  let [count, setCount] = useState([]);

  useEffect(() => {
    setCount(new Array(product.length).fill(0));
  }, []);

  const countControl = (listIndex, direction = "up") => {
    let copyCount = [...count];

    copyCount[listIndex] = copyCount[listIndex] + (direction === "up" ? 1 : -1);
    setCount(copyCount);
  };
  return (
    <div>
      <h4 className="title">상품목록</h4>
      {product.map((item, index) => (
        <div className="food" key={index}>
          <img src={`/food${index}.png`} className="food-img" />
          {/* <Image src={food0} /> */}
          <h5>{item} $40</h5>
          <span> {count[index]} </span>
          <button
            onClick={() => {
              countControl(index, "up");
            }}
          >
            +
          </button>
          <button onClick={() => countControl(index, "down")}>-</button>
        </div>
      ))}
    </div>
  );
}
