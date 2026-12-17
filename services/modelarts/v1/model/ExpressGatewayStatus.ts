

export class ExpressGatewayStatus {
    public status?: string;
    public message?: string;
    public constructor() { 
    }
    public withStatus(status: string): ExpressGatewayStatus {
        this['status'] = status;
        return this;
    }
    public withMessage(message: string): ExpressGatewayStatus {
        this['message'] = message;
        return this;
    }
}