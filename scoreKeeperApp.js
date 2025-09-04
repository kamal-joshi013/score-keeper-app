let score = 0;
let wicket = 0;
let over = 0;
let countBall = 0;
const button = [0, 1, 2, 3, 4, 5, 6, "wicket"];
let ballResult = [];
let comentry = [];
let hit ='';
let inputRef = React.createRef();
function handelScore(run) {
  if (over > 1) {
    return;
  }
  if (run === "wicket" || wicket === 10) {
    return;
  }
  hit = run;
  // score += run;
  scoreApp.render(<App />);
}

function handelWicket(out) {
  if (over > 1) {
    return;
  }
  if (out === "wicket" && wicket < 10) {
    hit = out;
    // wicket++;
    scoreApp.render(<App />);
  }
}

function handelOver() {
  if (over > 1) {
    return;
  }
  if (countBall < 5) {
    countBall += 1;
  } else {
    over += 1;
    countBall = 0;
  }
}

function DisplayBallResult() {
  return (
    <>
      {ballResult.map((res, index) => {
        console.log(res.props.children);
        let content;

        if (res.props.children.startsWith("w")) {
          content = (
            <p key={index} style={{ color: "red" }}>
              {res}
            </p>
          );
        } else if (res.props.children.startsWith("0")) {
          content = <p key={index}>*:no run</p>;
        } else {
          content = <p key={index}>{res}</p>;
        }
        return (
          <React.Fragment key={index}>
            {content}
            {index % 6 === 5 && <br />}
          </React.Fragment>
        );
      })}
    </>
  );
}

const handleSubmit = (e) => {
  e.preventDefault();
  if (hit === "") {
    return;
  } 
  ballResult.unshift(<span>{`${hit}:${inputRef.current.value}`}</span>);
  if (typeof hit === "number") {
    score += hit;
    handelOver();
  }
  if (typeof hit === "string") {
    wicket++;
    handelOver();
  }
  hit = "";
  inputRef.current.value=""
  scoreApp.render(<App />);
};

const From = () => (
  <>
    <form onSubmit={handleSubmit}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <input
          style={{ marginRight: "10px", height: "30px" }}
          value={hit}
          readOnly
        />
        <textarea
          style={{ resize: "none", fontSize: "1.2em", height: "30px" }} ref={inputRef}
        ></textarea>
      </div>
      <button
        style={{
          marginTop: "10px",
          width: "auto",
          height: "30px",
          borderRadius: "10px",
          backgroundColor: "blue",
          color: "white",
          cursor: "pointer",
          marginRight: "10px",
          border: "none",
        }}
      >
        submit
      </button>
    </form>
    ;
  </>
);

function App() {
  return (
    <>
      <h1>SCORE KEEPER</h1>
      <h4>
        {score}-{wicket} ({over}.{countBall} Ovs)
      </h4>
      {button.map((run, index) => (
        <button
          key={index}
          onClick={() =>
            run === "wicket" ? handelWicket(run) : handelScore(run)
          }
        >
          {run}
        </button>
      ))}
      <br />
      <br />
      <From />
      <br />
      <br />
      <hr />
      <DisplayBallResult />
    </>
  );
}
const scoreApp = ReactDOM.createRoot(document.getElementById("root"));
scoreApp.render(<App />);
