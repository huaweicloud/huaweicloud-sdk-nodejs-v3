

export class CoreRunArtifactSource {
    public url?: string;
    public commands?: Array<string>;
    public constructor(url?: string) { 
        this['url'] = url;
    }
    public withUrl(url: string): CoreRunArtifactSource {
        this['url'] = url;
        return this;
    }
    public withCommands(commands: Array<string>): CoreRunArtifactSource {
        this['commands'] = commands;
        return this;
    }
}