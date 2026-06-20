import { useMemo, useState } from "react";
import "./App.css";

export default function App() {
  const [code, setCode] = useState("");
  const [openPage, setOpenPage] = useState(false);
  const [error, setError] = useState("");
  const [noStyle, setNoStyle] = useState({});

  const hearts = useMemo(() => {
    return Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 6 + Math.random() * 14,
      delay: Math.random() * 10,
      size: 14 + Math.random() * 34,
      drift: -250 + Math.random() * 500,
      start: Math.random()
    }));
  }, []);

  const submit = () => {
    if (code === "24052026") {
      setOpenPage(true);
      setError("");
    } else {
      setError("Wrong date ❤️");
    }
  };

  const moveNo = () => {
    setNoStyle({
      transform: `translate(
        ${Math.random() * 260 - 130}px,
        ${Math.random() * 180 - 90}px
      )`
    });
  };

  return (
    <div className={openPage ? "page2" : "page1"}>

      <div className="hearts">
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="heart"
            style={{
              left: `${heart.left}%`,
              fontSize: `${heart.size}px`,
              animationDuration: `${heart.duration}s`,
              animationDelay: `-${heart.delay}s`,
              "--drift": `${heart.drift}px`,
              "--start": heart.start
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      {!openPage ? (
        <div className="card">

          <div className="emoji">💕</div>

          <h2>
            Enter the date when we started dating
          </h2>

          <input
            type="password"
            maxLength={8}
            placeholder="DDMMYYYY"
            value={code}
            onChange={(e) => {
              setCode(
                e.target.value.replace(/\D/g, "")
              );
              setError("");
            }}
          />

          {error && (
            <p className="error">
              {error}
            </p>
          )}

          <button onClick={submit}>
            Open ❤️
          </button>

        </div>
      ) : (

        <div className="contentBox">

          <h1>
            💖 My Favorite Person 💖
          </h1>

          <p>
            Every day with you feels special ✨
            <br />
            Thank you for being here ❤️
          </p>

          <div className="love-box">
            Forever Us 💕
          </div>

          <div className="proposal">

            <h2>
              Will u marry me babee 💍
            </h2>

            <div className="buttons">

              <button
                className="yesBtn"
                onClick={() => {
                  window.location.href =
                    "tel:+917894609776";
                }}
              >
                YES ❤️
              </button>

              <button
                className="noBtn"
                style={noStyle}
                onMouseEnter={moveNo}
                onClick={moveNo}
              >
                NO 🙈
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}