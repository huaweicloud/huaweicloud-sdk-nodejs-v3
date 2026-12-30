

export class ListFactorySupplementDataDaysRequest {
    public workspace?: string;
    private 'X-Project-Id'?: string;
    private 'instance_name'?: string;
    public page?: number;
    public size?: number;
    public constructor(workspace?: string, instanceName?: string) { 
        this['workspace'] = workspace;
        this['instance_name'] = instanceName;
    }
    public withWorkspace(workspace: string): ListFactorySupplementDataDaysRequest {
        this['workspace'] = workspace;
        return this;
    }
    public withXProjectId(xProjectId: string): ListFactorySupplementDataDaysRequest {
        this['X-Project-Id'] = xProjectId;
        return this;
    }
    public set xProjectId(xProjectId: string  | undefined) {
        this['X-Project-Id'] = xProjectId;
    }
    public get xProjectId(): string | undefined {
        return this['X-Project-Id'];
    }
    public withInstanceName(instanceName: string): ListFactorySupplementDataDaysRequest {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withPage(page: number): ListFactorySupplementDataDaysRequest {
        this['page'] = page;
        return this;
    }
    public withSize(size: number): ListFactorySupplementDataDaysRequest {
        this['size'] = size;
        return this;
    }
}