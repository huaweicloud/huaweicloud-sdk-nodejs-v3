import { MetricFilterParam } from './MetricFilterParam';
import { ShowOpsAgentMetricTypeRequestBody } from './ShowOpsAgentMetricTypeRequestBody';


export class ShowOpsAgentMetricTrendRequestBody {
    private 'group_by'?: Array<string>;
    private 'start_time'?: string;
    private 'end_time'?: string;
    private 'metric_name'?: string;
    private 'resource_id'?: string;
    private 'resource_type'?: ShowOpsAgentMetricTrendRequestBodyResourceTypeEnum | string;
    private 'user_id'?: string;
    public filter?: Array<MetricFilterParam>;
    private 'top_number'?: number;
    public constructor(startTime?: string, endTime?: string, metricName?: string) { 
        this['start_time'] = startTime;
        this['end_time'] = endTime;
        this['metric_name'] = metricName;
    }
    public withGroupBy(groupBy: Array<string>): ShowOpsAgentMetricTrendRequestBody {
        this['group_by'] = groupBy;
        return this;
    }
    public set groupBy(groupBy: Array<string>  | undefined) {
        this['group_by'] = groupBy;
    }
    public get groupBy(): Array<string> | undefined {
        return this['group_by'];
    }
    public withStartTime(startTime: string): ShowOpsAgentMetricTrendRequestBody {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): ShowOpsAgentMetricTrendRequestBody {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withMetricName(metricName: string): ShowOpsAgentMetricTrendRequestBody {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withResourceId(resourceId: string): ShowOpsAgentMetricTrendRequestBody {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceType(resourceType: ShowOpsAgentMetricTrendRequestBodyResourceTypeEnum | string): ShowOpsAgentMetricTrendRequestBody {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: ShowOpsAgentMetricTrendRequestBodyResourceTypeEnum | string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): ShowOpsAgentMetricTrendRequestBodyResourceTypeEnum | string | undefined {
        return this['resource_type'];
    }
    public withUserId(userId: string): ShowOpsAgentMetricTrendRequestBody {
        this['user_id'] = userId;
        return this;
    }
    public set userId(userId: string  | undefined) {
        this['user_id'] = userId;
    }
    public get userId(): string | undefined {
        return this['user_id'];
    }
    public withFilter(filter: Array<MetricFilterParam>): ShowOpsAgentMetricTrendRequestBody {
        this['filter'] = filter;
        return this;
    }
    public withTopNumber(topNumber: number): ShowOpsAgentMetricTrendRequestBody {
        this['top_number'] = topNumber;
        return this;
    }
    public set topNumber(topNumber: number  | undefined) {
        this['top_number'] = topNumber;
    }
    public get topNumber(): number | undefined {
        return this['top_number'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowOpsAgentMetricTrendRequestBodyResourceTypeEnum {
    MULTIAGENTS = 'multiagents',
    WORKFLOW = 'workflow',
    AGENT = 'agent',
    OFFICE_ACE = 'office_ace'
}
