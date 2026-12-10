

export class CoreRunArtifactSourceResp {
    public url?: string;
    public commands?: Array<string>;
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
}