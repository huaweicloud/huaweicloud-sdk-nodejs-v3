import { ImageCountByAgentVersionReq } from './ImageCountByAgentVersionReq';


export class CountImagesByAgentVersionAndOsTypeRequest {
    public body?: ImageCountByAgentVersionReq;
    public constructor() { 
    }
    public withBody(body: ImageCountByAgentVersionReq): CountImagesByAgentVersionAndOsTypeRequest {
        this['body'] = body;
        return this;
    }
}