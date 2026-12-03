import { ShowOpsAgentMetricTopNRequestBody } from './ShowOpsAgentMetricTopNRequestBody';


export class ShowOpsAgentMetricTopNRequest {
    public body?: ShowOpsAgentMetricTopNRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowOpsAgentMetricTopNRequestBody): ShowOpsAgentMetricTopNRequest {
        this['body'] = body;
        return this;
    }
}