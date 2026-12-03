import { ListOpsSessionRequestBody } from './ListOpsSessionRequestBody';


export class ListOpsSessionRequest {
    public body?: ListOpsSessionRequestBody;
    public constructor() { 
    }
    public withBody(body: ListOpsSessionRequestBody): ListOpsSessionRequest {
        this['body'] = body;
        return this;
    }
}