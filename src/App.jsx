import { useState } from "react";
import "./App.css";

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);

  const [noPosition, setNoPosition] = useState({
    top: null,
    left: null,
  });

  const moveNoButton = () => {
    setNoCount((currentCount) => {
      const nextCount = currentCount + 1;

      // On the 7th attempt, NO goes on top of YES
      if (nextCount === 7) {
        setNoPosition({
          top: "50%",
          left: "50%",
        });
      } else {
        // Move randomly for attempts 1–6
        const x = Math.random() * 70 + 15;
        const y = Math.random() * 65 + 20;

        setNoPosition({
          left: `${x}%`,
          top: `${y}%`,
        });
      }

      return nextCount;
    });
  };

  const handleNoTouch = (event) => {
    event.preventDefault();

    // If this is the 7th attempt,
    // accept immediately because NO is now on YES
    if (noCount >= 6) {
      setNoCount(7);

      setNoPosition({
        top: "50%",
        left: "50%",
      });

      return;
    }

    moveNoButton();
  };

  const handleNoClick = () => {
    // On the 7th attempt, NO acts like YES
    if (noCount >= 7) {
      setAccepted(true);
    } else {
      moveNoButton();
    }
  };

  return (
    <div className="page">

      {!accepted ? (
        <div className="card">

          <div className="lab-icon">
            LAB REQUEST
          </div>

          <h1>Dear Sir,</h1>

          <p className="question">
            We have one very important request...
          </p>

          <p className="main-request">
            Can you please let us leave
            <br />
            the lab early today?
          </p>

          <div className="buttons">

            {/* YES BUTTON */}

            <div className="yes-wrapper">

              <button
                className="yes-button"
                onClick={() => setAccepted(true)}
              >
                YES
              </button>

              {/* 7TH ATTEMPT:
                  NO IS PLACED DIRECTLY ON YES */}

              {noCount >= 7 && (
                <button
                  className="no-button no-on-yes"
                  onClick={handleNoClick}
                  onTouchEnd={(event) => {
                    event.preventDefault();
                    setAccepted(true);
                  }}
                >
                  NO
                </button>
              )}

            </div>


            {/* NORMAL NO BUTTON */}

            {noCount < 7 && (
              <button
                className="no-button"
                onMouseEnter={moveNoButton}
                onTouchStart={handleNoTouch}
                onClick={handleNoClick}
                style={
                  noPosition.top
                    ? {
                        position: "fixed",
                        left: noPosition.left,
                        top: noPosition.top,
                      }
                    : {}
                }
              >
                NO
              </button>
            )}

          </div>


          {/* MESSAGE AFTER 6 ATTEMPTS */}

          {noCount >= 6 && (
            <p className="thinking-message">
              Sir... please think about your students.
            </p>
          )}

        </div>
      ) : (

        /* SUCCESS SCREEN */

        <div className="card success">

          <div className="success-title">
            SO THATS A YES!!!!
          </div>

          <p className="reason">
            Thank you Sir!!
            We will remember this moment
            for the rest of our academic journey.
          </p>

          <p className="plea">
            You are officially the best sir ever.
          </p>

        </div>
      )}

    </div>
  );
}

export default App;