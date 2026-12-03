import { LtsLogStream } from './LtsLogStream';


export class SubscribeLtsRes {
    private 'log_group_id'?: string;
    private 'log_group_name'?: string;
    private 'log_stream_list'?: Array<LtsLogStream>;
    public constructor() { 
    }
    public withLogGroupId(logGroupId: string): SubscribeLtsRes {
        this['log_group_id'] = logGroupId;
        return this;
    }
    public set logGroupId(logGroupId: string  | undefined) {
        this['log_group_id'] = logGroupId;
    }
    public get logGroupId(): string | undefined {
        return this['log_group_id'];
    }
    public withLogGroupName(logGroupName: string): SubscribeLtsRes {
        this['log_group_name'] = logGroupName;
        return this;
    }
    public set logGroupName(logGroupName: string  | undefined) {
        this['log_group_name'] = logGroupName;
    }
    public get logGroupName(): string | undefined {
        return this['log_group_name'];
    }
    public withLogStreamList(logStreamList: Array<LtsLogStream>): SubscribeLtsRes {
        this['log_stream_list'] = logStreamList;
        return this;
    }
    public set logStreamList(logStreamList: Array<LtsLogStream>  | undefined) {
        this['log_stream_list'] = logStreamList;
    }
    public get logStreamList(): Array<LtsLogStream> | undefined {
        return this['log_stream_list'];
    }
}