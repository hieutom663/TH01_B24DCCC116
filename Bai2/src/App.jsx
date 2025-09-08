import { useState } from 'react';
import './App.css';

function CongViec({ tenCongViec }) {
  return <li>{tenCongViec}</li>;
}

function App() {
  const [nhap, setNhap] = useState('');
  const [danhSachCongViec, setDanhSachCongViec] = useState([]);

  const themCongViec = () => {
    setDanhSachCongViec([...danhSachCongViec, nhap]);
  };

  return (
    <>
      <input
        type="text"
        placeholder="Nhập công việc"
        value={nhap}
        onChange={(e) => setNhap(e.target.value)}
      />
      <button onClick={themCongViec}>Thêm</button>

      <ul>
        {danhSachCongViec.map((congViec, index) => (
          <CongViec key={index} tenCongViec={congViec} />
        ))}
      </ul>
    </>
  );
}

export default App;
