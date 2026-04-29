import { useState } from 'react';

const CommentForm = ({ postId, onCommentAdded }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const commentData = {
            comment: {
                body: text,         // Обязательно body (как в базе)
                post_id: 1,         // Привязываем к нашему первому посту
                user_id: 1          // Привязываем к нашему первому юзеру
            }
        };

        fetch("http://localhost:3000/api/v1/comments", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(commentData)
        })
            .then(res => {
                if (res.ok) {
                    setText("");             // Очищаем поле ввода
                    onCommentAdded();        // Обновляем список на странице
                } else {
                    alert("Ошибка при отправке. Проверь консоль Rails!");
                }
            })
            .catch(err => console.error("Ошибка сети:", err));
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
      <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Оставьте ваш комментарий..."
          rows="4"
          style={{ width: '100%', padding: '10px' }}
      />
            <button type="submit" style={{ display: 'block', marginTop: '10px' }}>
                Отправить
            </button>
        </form>
    );
};

export default CommentForm;