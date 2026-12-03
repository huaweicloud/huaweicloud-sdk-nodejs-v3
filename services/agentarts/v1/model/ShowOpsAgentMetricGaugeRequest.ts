import { ShowOpsAgentMetricTypeRequestBody } from './ShowOpsAgentMetricTypeRequestBody';


export class ShowOpsAgentMetricGaugeRequest {
    public body?: ShowOpsAgentMetricTypeRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowOpsAgentMetricTypeRequestBody): ShowOpsAgentMetricGaugeRequest {
        this['body'] = body;
        return this;
    }
}