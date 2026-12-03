import { GenerateOpsMultimodalUploadUrlRequestBody } from './GenerateOpsMultimodalUploadUrlRequestBody';


export class GenerateOpsMultimodalUploadUrlRequest {
    public body?: GenerateOpsMultimodalUploadUrlRequestBody;
    public constructor() { 
    }
    public withBody(body: GenerateOpsMultimodalUploadUrlRequestBody): GenerateOpsMultimodalUploadUrlRequest {
        this['body'] = body;
        return this;
    }
}