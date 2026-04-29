import { useEffect, useState } from 'react'
import './App.css'
import CommentForm from "./CommentForm";

function App() {
    const [tanks, setTanks] = useState([])
    const [comments, setComments] = useState([]) // Состояние для отзывов

    // Функция для загрузки отзывов
    const fetchComments = () => {
        fetch("http://localhost:3000/api/v1/comments")
            .then(res => res.json())
            .then(json => setComments(json))
            .catch(err => console.error("Ошибка загрузки отзывов:", err))
    }

    useEffect(() => {
        // Загружаем танки
        fetch("http://localhost:3000/api/v1/tank_tech_specs")
            .then(res => res.json())
            .then(json => setTanks(json.data || json))
            .catch(err => console.error("Ошибка загрузки танков:", err))

        // Загружаем отзывы
        fetchComments()
    }, [])

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Ангар танков (React)</h1>

            <section style={{ marginBottom: '40px', padding: '20px', borderBottom: '2px solid #444' }}>
                <h2>Оставить отзыв</h2> {/* Исправленный заголовок */}
                <CommentForm
                    postId={1}
                    onCommentAdded={fetchComments} // Перезагружаем список при добавлении
                />
            </section>

            {/* Список отзывов */}
            <section style={{ marginBottom: '40px' }}>
                <h3>Последние отзывы:</h3>
                {comments.length === 0 ? (
                    <p>Отзывов пока нет... (Проверь консоль браузера)</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {comments.map(c => (
                            <div key={c.id} style={{ background: '#333', padding: '10px', borderRadius: '5px', textAlign: 'left' }}>
                                {/* ТАК КАК В JSON ПРИШЛО "body", ПИШЕМ c.body */}
                                <p style={{ margin: 0 }}>{c.body}</p>
                                <small style={{ color: '#888' }}>ID отзыва: {c.id}</small>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <hr />

            <div style={{ display: 'grid', gap: '20px', marginTop: '20px' }}>
                {tanks?.map(tank => (
                    <div key={tank.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
                        <h2>{tank.name}</h2>
                        <p>Класс: <strong>{tank.class}</strong> | Уровень: <strong>{tank.tier}</strong></p>
                        <p>Урон: {tank.specs?.damage} | HP: {tank.specs?.hp}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default App