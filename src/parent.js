import { useState } from "react";

export function Parent() {
  const [count, setCount] = useState(0);
  return (
    <div>
      {/* <button
        onClick={() => {
          setCount(count + 1);
        }}
      ></button> */}
      {/* Hello parent
      {console.log("parent re render")} */}
      <Child />
    </div>
  );
}
// function handleClick() {
//   setCounter(counter + 1);
// }
function Child() {
  const [counter, setCounter] = useState(0);
  return (
    <button
      onClick={() => {
        setCounter(counter + 1);
      }}
    >
      click me {console.log("child render")}{" "}
    </button>
  );
}
