

export class RestartInstanceRequestBody {
    private 'instance_name'?: string;
    public constructor(instanceName?: string) { 
        this['instance_name'] = instanceName;
    }
    public withInstanceName(instanceName: string): RestartInstanceRequestBody {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
}