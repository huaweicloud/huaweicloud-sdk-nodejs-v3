import { ListOpsAgentMetricLabelValuesRequestBody } from './ListOpsAgentMetricLabelValuesRequestBody';


export class ListOpsAgentMetricLabelValuesRequest {
    public body?: ListOpsAgentMetricLabelValuesRequestBody;
    public constructor() { 
    }
    public withBody(body: ListOpsAgentMetricLabelValuesRequestBody): ListOpsAgentMetricLabelValuesRequest {
        this['body'] = body;
        return this;
    }
}