import { useEffect, useState } from "react";
import "./App.css";
import timesUpSfx from "./sounds/timesUp.mp3";
import startSfx from "./sounds/startTimer.mp3";
import pauseSfx from "./sounds/pauseTimer.mp3";
import useSound from "use-sound";
import clickSfx from "./sounds/slide.mp3";
function App() {
  const [pomoLength, setPomoLength] = useState(25);
  const [shortLength, setShortLength] = useState(3);
  const [longLength, setLongLength] = useState(15);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [timerMode, setTimerMode] = useState("pomo");
  const [isActive, setIsActive] = useState(false);
  const [buttonText, setButtonText] = useState("START");
  const [font, setFont] = useState("kumbh");
  const [accentColor, setAccentColor] = useState("red");
  const [secondsLeft, setSecondsLeft] = useState(pomoLength * 60);
  const [volume, setVolume] = useState(1);
  const [timesUp] = useSound(timesUpSfx, {
    volume: volume,
  });

  const [playSfx] = useSound(clickSfx, { volume: volume });
  const [play] = useSound(startSfx, { interrupt: true, volume: volume });
  const [pause] = useSound(pauseSfx, { interrupt: true, volume: volume });

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setSecondsLeft((secondsLeft) => secondsLeft - 1);
      }, 1000);
      if (secondsLeft === 0) {
        clearInterval(interval);
        setIsActive(false);
        setButtonText("START");
        timesUp();
      }
      return () => clearInterval(interval);
    }
  }, [isActive, secondsLeft]);

  // 時間の計算
  const formatTimeLeft = (seconds) => {
    return `${Math.floor(seconds / 60)}:${
      seconds % 60 > 9 ? seconds % 60 : "0" + (seconds % 60)
    }`;
  };

  const handleClick = (event) => {
    if (formatTimeLeft(secondsLeft) === "0:00") {
      return null;
    }
    if (isActive) {
      pause();
    } else {
      play();
    }
    setIsActive(!isActive);
    setButtonText(
      buttonText === "START" || buttonText === "RESUME" ? "PAUSE" : "RESUME",
    );
  };

  const handleModeChange = (event) => {
    setTimerMode(event.target.id);
    setIsActive(false);
    setButtonText("START");
    switch (event.target.id) {
      case "short":
        setSecondsLeft(shortLength * 60);
        break;
      case "long":
        setSecondsLeft(longLength * 60);
        break;
      default:
        setSecondsLeft(pomoLength * 60);
        break;
    }
  };

  const applySettings = (event) => {
    event.preventDefault();

    setPomoLength(event.target.pomo.value);
    setShortLength(event.target.short.value);
    setLongLength(event.target.long.value);
    setAccentColor(event.target.color.value);
    setFont(event.target.font.value);
    setSettingsVisible(!settingsVisible);

    switch (timerMode) {
      case "short":
        setSecondsLeft(event.target.short.value * 60);
        break;
      case "long":
        setSecondsLeft(event.target.long.value * 60);
        break;
      default:
        setSecondsLeft(event.target.pomo.value * 60);
    }
  };
  const formattedTime = formatTimeLeft(secondsLeft);
  let timesUpMsg =
    timerMode === "pomo" ? "休憩にしましょう！" : "仕事を再開しましょう！";

  let timeText = formattedTime === "0:00" ? timesUpMsg : formattedTime;

  return (
    <>
      <div className="main-area">
        {/* function area */}
        <div
          className={`function-area ${settingsVisible ? "disabled" : ""} ${accentColor === "red" ? "red" : ""} ${accentColor === "blue" ? "blue" : ""} ${accentColor === "purple" ? "purple" : ""}
          ${font === "kumbh" ? "kumbh" : ""}${font === "roboto" ? "roboto" : ""}${font === "space" ? "space" : ""}`}
        >
          <div className="mode-select-area">
            {/* mode elector */}
            <form className="mode">
              <input
                type="radio"
                name="mode"
                id="pomo"
                defaultChecked="true"
                onChange={handleModeChange}
                onClick={playSfx}
              />
              <label htmlFor="pomo" className="mode-label">
                pomo
              </label>
              <input
                type="radio"
                name="mode"
                id="short"
                onChange={handleModeChange}
                onClick={playSfx}
              />
              <label htmlFor="short" className="mode-label">
                short
              </label>
              <input
                type="radio"
                name="mode"
                id="long"
                onChange={handleModeChange}
                onClick={playSfx}
              />
              <label htmlFor="long" className="mode-label">
                long
              </label>
            </form>

            {/* timer display */}
            <div
              className={`timer-display ${formattedTime === "0:00" ? "fs20" : ""}`}
            >
              {timeText}
            </div>

            {/* mute-button */}
            <button
              className="mute-btn"
              onClick={() => setVolume(volume === 0 ? 1 : 0)}
            >
              {volume === 0 ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                    clipRule="evenodd"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                  />
                </svg>
              )}
            </button>

            {/* start button */}
            {formattedTime !== "0:00" ? (
              <button className="start-btn" onClick={handleClick}>
                {buttonText}
              </button>
            ) : null}
            <button
              className="setting-btn"
              onClick={() => setSettingsVisible(!settingsVisible)}
              disabled={settingsVisible}
            >
              設定
            </button>
          </div>
        </div>

        {/* setting area*/}
        <div className={`setting-area ${settingsVisible ? "visible" : ""}`}>
          <h2>Settings</h2>
          {/* <button
            className="close-btn"
            onClick={() => setSettingsVisible(!settingsVisible)}
          >
            ×
          </button> */}
          <form onSubmit={applySettings} className="setting">
            <h3>TIME(MINUTES)</h3>
            <div className="time-setting-area">
              <div className="time-setting">
                <label htmlFor="pomo">pomo</label>
                <input
                  type="number"
                  name="pomo"
                  id="pomo"
                  defaultValue={pomoLength}
                  max="90"
                  min="15"
                />
              </div>
              <div className="time-setting">
                <label htmlFor="short">short</label>
                <input
                  type="number"
                  name="short"
                  id="short"
                  defaultValue={shortLength}
                  max="15"
                  min="1"
                />
              </div>
              <div className="time-setting">
                <label htmlFor="long">long</label>
                <input
                  type="number"
                  name="logn"
                  id="long"
                  defaultValue={longLength}
                  max="30"
                  min="15"
                />
              </div>
            </div>
            <div className="font-selector">
              <p>Font</p>
              <div className="fonts">
                <input
                  type="radio"
                  name="font"
                  id="kumbh"
                  value="kumbh"
                  defaultChecked={font === "kumbh"}
                />
                <label htmlFor="kumbh" className="select-btn">
                  Aa
                </label>
                <input
                  type="radio"
                  name="font"
                  id="roboto"
                  value="roboto"
                  defaultChecked={font === "roboto"}
                />
                <label htmlFor="roboto" className="select-btn">
                  Aa
                </label>
                <input
                  type="radio"
                  name="font"
                  id="space"
                  value="space"
                  defaultChecked={font === "space"}
                />
                <label htmlFor="space" className="select-btn">
                  Aa
                </label>
              </div>
            </div>
            <div className="color-selector">
              <p>Color</p>
              <div className="colors">
                <input
                  type="radio"
                  name="color"
                  id="red"
                  value="red"
                  defaultChecked="true"
                />
                <label htmlFor="red" className="select-btn">
                  red
                </label>
                <input type="radio" name="color" id="blue" value="blue" />
                <label htmlFor="blue" className="select-btn">
                  blue
                </label>
                <input type="radio" name="color" id="purple" value="purple" />
                <label htmlFor="purple" className="select-btn">
                  purple
                </label>
              </div>
            </div>
            <button type="apply" className="apply-btn">
              適用
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
