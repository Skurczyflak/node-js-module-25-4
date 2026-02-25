import React from 'react';
import { render } from 'react-dom';
import { useState, useMemo, useEffect } from 'react';

const App = () => {

  const [status, setStatus] = useState("off");
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);
  const audioElement = new Audio('./sounds/bell.wav');
  const visibleTimer = useMemo(() => formatTime(time), [time])

  function strPadLeft(string, pad, length) {
    return (new Array(length + 1).join(pad) + string).slice(-length);
  }

  function formatTime(secTime){
    const minutes = Math.floor(secTime / 60);
    const seconds = secTime - minutes * 60;
    const finalTime = strPadLeft(minutes, '0', 2) + ':' + strPadLeft(seconds, '0', 2);
    return finalTime
  }

  function startTimer(){
    setTime(1200);
    setStatus("work");
    setTimer(setInterval(() => {
      setTime(time => time - 1);
    }, 1000));
  }

  function stopTimer(){
    clearInterval(timer);
    setTime(0);
    setStatus("off");
  }

  function closeApp(){
    window.close();
  }

  useEffect(() => {
    if (status === "work" && time <= 0) {
      audioElement.play();
      setTime(20)
      setStatus("rest")
    } else if (status === "rest" && time <= 0) {
      audioElement.play();
      setTime(1200)
      setStatus("work")
    }
  }, [status, time]);

  return (
    <div>
      <header className='topbar'>
        <button className="btn btn-close" onClick={closeApp}>X</button>
      </header>
      <h1>Protect your eyes</h1>
      {status === "off" && <div className='desc'>
        <p>According to optometrists in order to save your eyes, you should follow the 20/20/20. It means you should to rest your eyes every 20 minutes for 20 seconds by looking more than 20 feet away.</p>
        <p>This app will help you track your time and inform you when it's time to rest.</p>
      </div>}
      {status === "work" && <img src="./images/work.png" />}
      {status === "rest" && <img src="./images/rest.png" />}
      {status != "off" && <div className="timer">
        {visibleTimer}
      </div>}
      {status === "off" && <button className="btn" onClick={startTimer}>Start</button>}
      {status != "off" && <button className="btn" onClick={stopTimer}>Stop</button>}
    </div>
  )
};

render(<App />, document.querySelector('#app'));
