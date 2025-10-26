import { EmailMessage } from './EmailMessage.js';

const messages = [
    new EmailMessage(
        "Привет! Напоминаю о встрече завтра в 10:00 в конференц-зале.",
        new Date('2024-01-15T14:30:00'),
        true,
        "ivanov@company.com"
    ),
    new EmailMessage(
        "Отправляю вам отчет по итогам квартала. Все показатели выполнены.",
        new Date('2024-01-16T09:15:00'),
        false,
        "petrova@company.com"
    )
];

console.log("Вызов метода show() из main.js");
messages.forEach(message => {
    message.show();
});

export { messages };