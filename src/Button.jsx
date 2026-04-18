function handleClick(event) {
  console.log("Hello!");
  console.log(event);
}

function handleMouseOver() {
  console.log("Bye!");
}

function handleDblClick() {
  console.log("you double clicked!");
}

export default function Button() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <button onClick={handleClick}>Click me!</button>
      <br />
      <p onMouseOver={handleMouseOver}>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut nisi
        exercitationem necessitatibus iste eveniet non cupiditate corrupti et
        harum vel, at beatae nulla delectus. Perferendis cum sunt unde maiores
        iste?
      </p>
      <button onDoubleClick={handleDblClick}>double click me!</button>
    </div>
  );
}
