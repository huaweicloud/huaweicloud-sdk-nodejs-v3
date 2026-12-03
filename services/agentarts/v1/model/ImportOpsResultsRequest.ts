import { ImportOpsResultsRequestBody } from './ImportOpsResultsRequestBody';


export class ImportOpsResultsRequest {
    public body?: ImportOpsResultsRequestBody;
    public constructor() { 
    }
    public withBody(body: ImportOpsResultsRequestBody): ImportOpsResultsRequest {
        this['body'] = body;
        return this;
    }
}