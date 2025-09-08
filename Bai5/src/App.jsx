import React, { useState, useEffect } from 'react';

function HienThiThoiGian({time}) {
  return (
    <div>
      <h2>Giờ hiện tại:</h2>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  );
}

function App() {
  const [thoiGian, setThoiGian] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setThoiGian(new Date());
    }, 1000);
  }, []);

  return <HienThiThoiGian time={thoiGian} />;
}

export default App;
