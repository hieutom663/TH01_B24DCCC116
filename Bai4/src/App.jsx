import React, { useState } from 'react';

function StudentCard({ ten, tuoi, lop }) {
  const [xemChiTiet, setXemChiTiet] = useState(true);

  return (
    <div style={{border: '1px solid #ccc', padding: 10, margin: 10, width: 300}}>
      <h3>{ten}</h3>
      <button onClick={() => setXemChiTiet(!xemChiTiet)}>
        {xemChiTiet ? 'Ẩn chi tiết' : 'Hiện chi tiết'}
      </button>
      {xemChiTiet && (
        <div style={{marginTop: 10}}>
          <p>Tuổi: {tuoi}</p>
          <p>Lớp: {lop}</p>
        </div>
      )}
    </div>
  );
}

function App() {
  const students = [
    { id: 1, ten: 'Giap Van Hieu', tuoi: 19, lop: '12A1' },
    { id: 2, ten: 'Nguyen Viet Hoang', tuoi: 19, lop: '12A2' },
    { id: 3, ten: 'Nguyen Duc Minh', tuoi: 18, lop: '11B1' },
  ];

  return (
    <div>
      <h1>Danh sách sinh viên</h1>
      {students.map((sv) => (
        <StudentCard
          key={sv.id}
          ten={sv.ten}
          tuoi={sv.tuoi}
          lop={sv.lop}
        />
      ))}
    </div>
  );
}

export default App;
