import { CountServerByHdaVersionReq } from './CountServerByHdaVersionReq';


export class CountServerByHdaVersionRequest {
    public body?: CountServerByHdaVersionReq;
    public constructor() { 
    }
    public withBody(body: CountServerByHdaVersionReq): CountServerByHdaVersionRequest {
        this['body'] = body;
        return this;
    }
}