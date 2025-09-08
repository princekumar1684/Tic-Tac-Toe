import React, { useRef, useState } from "react";
import circle_icon from "../../assets/circle.png";
import cross_icon from "../../assets/cross.png";

let data = ["", "", "", "", "", "", "", "", ""];

const TicTacToe = () => {
  let [Count, setCount] = useState(0);
  let [Lock, setLock] = useState(false);

  let headingRef = useRef(null);
  let box1 = useRef(null);
  let box2 = useRef(null);
  let box3 = useRef(null);
  let box4 = useRef(null);
  let box5 = useRef(null);
  let box6 = useRef(null);
  let box7 = useRef(null);
  let box8 = useRef(null);
  let box9 = useRef(null);

  let box_array = [box1, box2, box3, box4, box5, box6, box7, box8, box9];

  const toggle = (e, num) => {
    if (data[num] !== "") {
      return;
    }

    if (Lock) {
      return 0;
    }
    if (Count % 2 === 0) {
      e.target.innerHTML = `<img src= "${cross_icon}"/>`;
      data[num] = "x";
      setCount((prev) => prev + 1);
    } else {
      e.target.innerHTML = `<img src= "${circle_icon}"/>`;
      data[num] = "o";
      setCount((prev) => prev + 1);
    }

    checkWin();
  };

  const won = (winner) => {
    setLock(true);
    if (winner === "x") {
      headingRef.current.innerHTML = `🎉 Congratulations : <img className="h-10 w-10" src = "${cross_icon}"/> Wins `;
    } else {
      headingRef.current.innerHTML = `Congratulations : <img src = "${circle_icon}"/> Wins`;
    }
  };

  const checkWin = () => {
    if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
      won(data[2]);
    } else if (data[3] === data[4] && data[4] === data[5] && data[5] !== "") {
      won(data[5]);
    } else if (data[6] === data[7] && data[7] === data[8] && data[8] !== "") {
      won(data[8]);
    } else if (data[0] === data[3] && data[3] === data[6] && data[6] !== "") {
      won(data[6]);
    } else if (data[1] === data[4] && data[4] === data[7] && data[7] !== "") {
      won(data[7]);
    } else if (data[2] === data[5] && data[5] === data[8] && data[8] !== "") {
      won(data[8]);
    } else if (data[0] === data[4] && data[4] === data[8] && data[8] !== "") {
      won(data[8]);
    } else if (data[6] === data[4] && data[4] === data[2] && data[2] !== "") {
      won(data[2]);
    }
  };

  const reset = () => {
    setLock(false);
    data = ["", "", "", "", "", "", "", "", ""];
    headingRef.current.innerHTML = `Tic Tac Toe by <span>Prince</span>`;
    box_array.map((e) => {
      e.current.innerHTML = "";
    });
  };

  return (
    // Main Container
    <div className="p-4 sm:p-6 md:p-8 text-center">
      <h1
        ref={headingRef}
        className=" Title  text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
      >
        Tic Tac Toe by <span className="text-[#26ffcb]"> Prince</span>{" "}
      </h1>
      <p className="text-lg sm:text-2xl text-gray-300 mt-2">
        {Count % 2 === 0 ? "Player X's Turn " : "Player O's Turn "}
      </p>

      {/* Board Wrapper */}
      <div className="flex justify-center items-center min-h-[60vh] sm:min-h-[75vh]">
        {/* Board  */}
        <div className="grid grid-cols-3 gap-3 w-[90vw] max-w-[500px] aspect-square grid-rows-3">
          {/* Boxes */}
          <div
            ref={box1}
            onClick={(e) => toggle(e, 0)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
          <div
            ref={box2}
            onClick={(e) => toggle(e, 1)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
          <div
            ref={box3}
            onClick={(e) => toggle(e, 2)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
          <div
            ref={box4}
            onClick={(e) => toggle(e, 3)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
          <div
            ref={box5}
            onClick={(e) => toggle(e, 4)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
          <div
            ref={box6}
            onClick={(e) => toggle(e, 5)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
          <div
            ref={box7}
            onClick={(e) => toggle(e, 6)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
          <div
            ref={box8}
            onClick={(e) => toggle(e, 7)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
          <div
            ref={box9}
            onClick={(e) => toggle(e, 8)}
            className="bg-[#1f3540] rounded-2xl cursor-pointer flex justify-center items-center hover:scale-105 hover:shadow-lg transition duration-200"
          ></div>
        </div>
      </div>

      {/* Rest Buttotn */}
      <button
        onClick={() => reset()}
        className="bg-[#1f3540] text-[#26ffcb] text-lg sm:text-xl md:text-2xl px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-3xl font-bold cursor-pointer mb-5 transition-all duration-300 hover:bg-[#26ffcb] hover:text-[#1f3540] hover:shadow-[0_0_25px_#26ffcb] active:scale-95"
      >
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;
