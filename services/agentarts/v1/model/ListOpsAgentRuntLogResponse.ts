import { AgentLogContent } from './AgentLogContent';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAgentRuntLogResponse extends SdkResponse {
    public count?: number;
    private 'is_query_complete'?: boolean;
    public logs?: Array<AgentLogContent>;
    private 'scroll_id'?: string;
    public constructor() { 
        super();
    }
    public withCount(count: number): ListOpsAgentRuntLogResponse {
        this['count'] = count;
        return this;
    }
    public withIsQueryComplete(isQueryComplete: boolean): ListOpsAgentRuntLogResponse {
        this['is_query_complete'] = isQueryComplete;
        return this;
    }
    public set isQueryComplete(isQueryComplete: boolean  | undefined) {
        this['is_query_complete'] = isQueryComplete;
    }
    public get isQueryComplete(): boolean | undefined {
        return this['is_query_complete'];
    }
    public withLogs(logs: Array<AgentLogContent>): ListOpsAgentRuntLogResponse {
        this['logs'] = logs;
        return this;
    }
    public withScrollId(scrollId: string): ListOpsAgentRuntLogResponse {
        this['scroll_id'] = scrollId;
        return this;
    }
    public set scrollId(scrollId: string  | undefined) {
        this['scroll_id'] = scrollId;
    }
    public get scrollId(): string | undefined {
        return this['scroll_id'];
    }
}