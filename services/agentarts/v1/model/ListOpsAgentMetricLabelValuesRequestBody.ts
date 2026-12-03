import { MetricFilterParam } from './MetricFilterParam';


export class ListOpsAgentMetricLabelValuesRequestBody {
    private 'start_time'?: string;
    private 'end_time'?: string;
    private 'resource_id'?: string;
    private 'resource_type'?: ListOpsAgentMetricLabelValuesRequestBodyResourceTypeEnum | string;
    private 'metric_name'?: string;
    private 'label_name'?: string;
    public filter?: Array<MetricFilterParam>;
    public constructor(startTime?: string, endTime?: string, resourceId?: string, resourceType?: string, metricName?: string, labelName?: string) { 
        this['start_time'] = startTime;
        this['end_time'] = endTime;
        this['resource_id'] = resourceId;
        this['resource_type'] = resourceType;
        this['metric_name'] = metricName;
        this['label_name'] = labelName;
    }
    public withStartTime(startTime: string): ListOpsAgentMetricLabelValuesRequestBody {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): ListOpsAgentMetricLabelValuesRequestBody {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withResourceId(resourceId: string): ListOpsAgentMetricLabelValuesRequestBody {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceType(resourceType: ListOpsAgentMetricLabelValuesRequestBodyResourceTypeEnum | string): ListOpsAgentMetricLabelValuesRequestBody {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: ListOpsAgentMetricLabelValuesRequestBodyResourceTypeEnum | string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): ListOpsAgentMetricLabelValuesRequestBodyResourceTypeEnum | string | undefined {
        return this['resource_type'];
    }
    public withMetricName(metricName: string): ListOpsAgentMetricLabelValuesRequestBody {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withLabelName(labelName: string): ListOpsAgentMetricLabelValuesRequestBody {
        this['label_name'] = labelName;
        return this;
    }
    public set labelName(labelName: string  | undefined) {
        this['label_name'] = labelName;
    }
    public get labelName(): string | undefined {
        return this['label_name'];
    }
    public withFilter(filter: Array<MetricFilterParam>): ListOpsAgentMetricLabelValuesRequestBody {
        this['filter'] = filter;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsAgentMetricLabelValuesRequestBodyResourceTypeEnum {
    MULTIAGENTS = 'multiagents',
    WORKFLOW = 'workflow',
    AGENT = 'agent',
    OFFICE_ACE = 'office_ace'
}
