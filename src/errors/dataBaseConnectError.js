export default class DatabaseConnectionError extends Error {
    constructor(message,options) {
        super(message);
        this.name = 'DatabaseConnectionError';
        this.cause = options.cause;
        this.service = 'MongoDB';
        this.status = 500; //TODO: change status code or delete
    }
}