import { Message } from './Message.js';

class EmailMessage extends Message {
    #recipient;
    
    constructor(content = "", timestamp = new Date(), isRead = false, recipient = "") {
        super(content, timestamp, isRead);
        this.#recipient = recipient;
    }
    
    get recipient() {
        return this.#recipient;
    }
    
    set recipient(newRecipient) {
        if (typeof newRecipient === 'string' && newRecipient.length > 0) {
            if (newRecipient.includes('@')) {
                this.#recipient = newRecipient;
            } else {
                console.error("Email получателя должен содержать символ @");
            }
        } else {
            console.error("Email получателя должен быть непустой строкой");
        }
    }
    
    
    show() {
        console.log("Электронное сообщение:");
        console.log(`Содержание: ${this.content}`);
        console.log(`Время: ${this.timestamp.toLocaleString()}`);
        console.log(`Прочитано: ${this.isRead}`);
        console.log(`Получатель: ${this.#recipient}`);
    }
    
    delete() {
        const messageInfo = `Сообщение для "${this.#recipient}"`;
        
        Object.getOwnPropertyNames(this).forEach(key => {
            if (key !== '#recipient') {
                try {
                    delete this[key];
                } catch (e) {
                }
            }
        });
        
        this.content = "СООБЩЕНИЕ УДАЛЕНО";
        this.timestamp = new Date(0);
        this.isRead = false;
        
        console.log(`${messageInfo} было безопасно удалено`);
        
        Object.freeze(this);
    }
    
    copy() {
        return new EmailMessage(this.content, new Date(this.timestamp), this.isRead, this.#recipient);
    }
    
    send() {
        console.log(`Отправка сообщения на email: ${this.#recipient}`);
        console.log(`Тема: ${this.content.substring(0, 50)}${this.content.length > 50 ? '...' : ''}`);
        this.timestamp = new Date();
        console.log("Сообщение отправлено");
    }
    
    static clone(message) {
        if (message instanceof EmailMessage) {
            return new EmailMessage(message.content, new Date(message.timestamp), message.isRead, message.recipient);
        } else if (message instanceof Message) {
            return new EmailMessage(message.content, new Date(message.timestamp), message.isRead, "unknown@example.com");
        }
        return new EmailMessage();
    }
    
    static fromMessage(message, recipient = "unknown@example.com") {
        if (message instanceof Message) {
            return new EmailMessage(message.content, new Date(message.timestamp), message.isRead, recipient);
        }
        return new EmailMessage();
    }
}

export { EmailMessage };