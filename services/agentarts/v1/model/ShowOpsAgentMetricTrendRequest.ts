import { ShowOpsAgentMetricTrendRequestBody } from './ShowOpsAgentMetricTrendRequestBody';


export class ShowOpsAgentMetricTrendRequest {
    public body?: ShowOpsAgentMetricTrendRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowOpsAgentMetricTrendRequestBody): ShowOpsAgentMetricTrendRequest {
        this['body'] = body;
        return this;
    }
}