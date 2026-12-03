

export class CoreToolsLogsConfig {
    public enabled?: boolean;
    private 'group_id'?: string;
    private 'stream_id'?: string;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): CoreToolsLogsConfig {
        this['enabled'] = enabled;
        return this;
    }
    public withGroupId(groupId: string): CoreToolsLogsConfig {
        this['group_id'] = groupId;
        return this;
    }
    public set groupId(groupId: string  | undefined) {
        this['group_id'] = groupId;
    }
    public get groupId(): string | undefined {
        return this['group_id'];
    }
    public withStreamId(streamId: string): CoreToolsLogsConfig {
        this['stream_id'] = streamId;
        return this;
    }
    public set streamId(streamId: string  | undefined) {
        this['stream_id'] = streamId;
    }
    public get streamId(): string | undefined {
        return this['stream_id'];
    }
}