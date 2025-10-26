class Message {
    #content;
    #timestamp;
    #isRead;
    
    constructor(content = "", timestamp = new Date(), isRead = false) {
        this.#content = content;
        this.#timestamp = timestamp;
        this.#isRead = isRead;
    }
    
    get content() {
        return this.#content;
    }
    
    get timestamp() {
        return this.#timestamp;
    }
    
    get isRead() {
        return this.#isRead;
    }
    
    set content(newContent) {
        if (typeof newContent === 'string' && newContent.length > 0) {
            this.#content = newContent;
        } else {
            console.error("Содержание сообщения должно быть непустой строкой");
        }
    }
    
    set timestamp(newTimestamp) {
        if (newTimestamp instanceof Date) {
            this.#timestamp = newTimestamp;
        } else {
            console.error("Временная метка должна быть объектом Date");
        }
    }
    
    set isRead(status) {
        if (typeof status === 'boolean') {
            this.#isRead = status;
        } else {
            console.error("Статус прочтения должен быть булевым значением");
        }
    }
    
    show() {
        console.log("Инфа о сообщении:");
        console.log(`Содержание: ${this.#content}`);
        console.log(`Время: ${this.#timestamp.toLocaleString()}`);
        console.log(`Прочитано: ${this.#isRead}`);
    }
    
    delete() {
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        Object.freeze(this);
        console.log("Сообщение удалено");
    }
    
    copy() {
        return this;
    }
    
    #encryptContent() {
        let encrypted = "";
        for (let i = 0; i < this.#content.length; i++) {
            encrypted += String.fromCharCode(this.#content.charCodeAt(i) + 1);
        }
        this.#content = encrypted;
    }
    
    encrypt() {
        this.#encryptContent();
        console.log("Сообщение зашифровано");
    }
    
    static clone(message) {
        if (message instanceof Message) {
            return new Message(message.content, new Date(message.timestamp), message.isRead);
        }
        return new Message();
    }
}

export { Message };