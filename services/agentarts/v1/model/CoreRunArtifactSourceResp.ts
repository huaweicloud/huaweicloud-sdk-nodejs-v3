

export class CoreRunArtifactSourceResp {
    public url?: string;
    public commands?: Array<string>;
    private 'swr_instance_id'?: string;
    public constructor(url?: string) { 
        this['url'] = url;
    }
    public withUrl(url: string): CoreRunArtifactSourceResp {
        this['url'] = url;
        return this;
    }
    public withCommands(commands: Array<string>): CoreRunArtifactSourceResp {
        this['commands'] = commands;
        return this;
    }
    public withSwrInstanceId(swrInstanceId: string): CoreRunArtifactSourceResp {
        this['swr_instance_id'] = swrInstanceId;
        return this;
    }
    public set swrInstanceId(swrInstanceId: string  | undefined) {
        this['swr_instance_id'] = swrInstanceId;
    }
    public get swrInstanceId(): string | undefined {
        return this['swr_instance_id'];
    }
}