import React from 'react'
const Calculation: React.FC = () =>{
    const sum = (a: number, b: number): number => a+b;
    const minus = (a: number, b: number): number => a-b;
    const multiply = (a: number, b: number): number => a*b;
     const divide = (a: number, b: number): number => (b !== 0 ? a / b : NaN);
    const a = 10;
    const b = 5;
    
  return (
    <div>
      <h2>Danh sách kết quả:</h2>
      <li>${a} + ${b} = ${sum(a,b)}</li>
      <li>${a} - ${b} = ${minus(a,b)}</li>
      <li>${a} * ${b} = ${multiply(a,b)}</li>
      <li>${a} / ${b} = ${divide(a,b)}</li>
    </div>
  )
}

export default Calculation;