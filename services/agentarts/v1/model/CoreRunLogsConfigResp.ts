

export class CoreRunLogsConfigResp {
    public enabled?: boolean;
    private 'group_id'?: string;
    private 'stream_id'?: string;
    private 'project_id'?: string;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): CoreRunLogsConfigResp {
        this['enabled'] = enabled;
        return this;
    }
    public withGroupId(groupId: string): CoreRunLogsConfigResp {
        this['group_id'] = groupId;
        return this;
    }
    public set groupId(groupId: string  | undefined) {
        this['group_id'] = groupId;
    }
    public get groupId(): string | undefined {
        return this['group_id'];
    }
    public withStreamId(streamId: string): CoreRunLogsConfigResp {
        this['stream_id'] = streamId;
        return this;
    }
    public set streamId(streamId: string  | undefined) {
        this['stream_id'] = streamId;
    }
    public get streamId(): string | undefined {
        return this['stream_id'];
    }
    public withProjectId(projectId: string): CoreRunLogsConfigResp {
        this['project_id'] = projectId;
        return this;
    }
    public set projectId(projectId: string  | undefined) {
        this['project_id'] = projectId;
    }
    public get projectId(): string | undefined {
        return this['project_id'];
    }
}