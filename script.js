const { useState } = React;

function App() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (name.trim() && phone.trim()) {
            setIsSubmitting(true);
            
            // ЗАМЕНИТЕ ЭТОТ URL НА ВАШ WEBHOOK URL
            const webhookURL = 'https://webhook.site/1b73b5c7-950c-42b7-8d99-9a0d24c3c6f6'; // Пример URL, замените на свой

            const data = {
                name: name.trim(),
                phone: phone.trim(),
                submittedAt: new Date().toISOString()
            };

            try {
                await fetch(webhookURL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                    mode: 'no-cors' // Используем no-cors, так как webhook.site не отправляет CORS заголовки
                });
                
                // В режиме 'no-cors' мы не можем проверить статус ответа, 
                // поэтому будем считать отправку успешной, если не было сетевой ошибки.
                console.log('Webhook request sent.');
                setIsSubmitted(true);

            } catch (error) {
                console.error('Error sending webhook:', error);
                alert('Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз.');
                setIsSubmitting(false);
            }
        }
    };

    if (isSubmitted) {
        return (
            <div className="container">
                <div id="success-message">
                    <h2>Спасибо!</h2>
                    <p>Ваша заявка принята. Теперь вы можете перейти по ссылке ниже.</p>
                    <a href="https://example.com" target="_blank" className="link-button">Перейти по ссылке</a>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div id="form-container">
                <h1>Обратная связь</h1>
                <p>Пожалуйста, оставьте свои контактные данные, и мы свяжемся с вами.</p>
                <form id="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Имя:</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            placeholder="Введите ваше имя" 
                            required 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={isSubmitting}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Телефон:</label>
                        <input 
                            type="tel" 
                            id="phone" 
                            name="phone" 
                            placeholder="Введите ваш номер телефона" 
                            required 
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            disabled={isSubmitting}
                        />
                    </div>
                    <button type="submit" disabled={isSubmitting || !name || !phone}>
                        {isSubmitting ? 'Отправка...' : 'Отправить'}
                    </button>
                </form>
            </div>
        </div>
    );
}

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);