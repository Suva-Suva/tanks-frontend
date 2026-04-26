import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [tanks, setTanks] = useState([])

  useEffect(() => {
    // Делаем запрос к твоему Rails API
    fetch("http://localhost:3000/api/v1/tank_tech_specs")
        .then(res => res.json())
        .then(json => {
          setTanks(json.data) // Сохраняем танки в "память" компонента
        })
        .catch(err => console.error("Ошибка загрузки:", err))
  }, [])

  return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <h1>Ангар танков (React)</h1>
        <div style={{ display: 'grid', gap: '20px' }}>
          {tanks.map(tank => (
              <div key={tank.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
                <h2>{tank.name}</h2>
                <p>Класс: <strong>{tank.class}</strong> | Уровень: <strong>{tank.tier}</strong></p>
                <p>Урон: {tank.specs.damage} | HP: {tank.specs.hp}</p>
              </div>
          ))}
        </div>
      </div>
  )
}

export default App