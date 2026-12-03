import { CreateCoreGatewayRequestBody } from './CreateCoreGatewayRequestBody';


export class CreateCoreGatewayRequest {
    public body?: CreateCoreGatewayRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreGatewayRequestBody): CreateCoreGatewayRequest {
        this['body'] = body;
        return this;
    }
}