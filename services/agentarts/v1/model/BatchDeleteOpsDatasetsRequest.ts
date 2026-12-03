import { BatchDeleteOpsDatasetsRequestBody } from './BatchDeleteOpsDatasetsRequestBody';


export class BatchDeleteOpsDatasetsRequest {
    public body?: BatchDeleteOpsDatasetsRequestBody;
    public constructor() { 
    }
    public withBody(body: BatchDeleteOpsDatasetsRequestBody): BatchDeleteOpsDatasetsRequest {
        this['body'] = body;
        return this;
    }
}