

export class ListFactorySupplementDataDayInstancesRequest {
    public workspace?: string;
    private 'X-Project-Id'?: string;
    private 'instance_name'?: string;
    public day?: number;
    private 'zone_string'?: string;
    public status?: string;
    private 'job_name'?: string;
    public page?: number;
    public size?: number;
    public constructor(workspace?: string, instanceName?: string, day?: number, zoneString?: string) { 
        this['workspace'] = workspace;
        this['instance_name'] = instanceName;
        this['day'] = day;
        this['zone_string'] = zoneString;
    }
    public withWorkspace(workspace: string): ListFactorySupplementDataDayInstancesRequest {
        this['workspace'] = workspace;
        return this;
    }
    public withXProjectId(xProjectId: string): ListFactorySupplementDataDayInstancesRequest {
        this['X-Project-Id'] = xProjectId;
        return this;
    }
    public set xProjectId(xProjectId: string  | undefined) {
        this['X-Project-Id'] = xProjectId;
    }
    public get xProjectId(): string | undefined {
        return this['X-Project-Id'];
    }
    public withInstanceName(instanceName: string): ListFactorySupplementDataDayInstancesRequest {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withDay(day: number): ListFactorySupplementDataDayInstancesRequest {
        this['day'] = day;
        return this;
    }
    public withZoneString(zoneString: string): ListFactorySupplementDataDayInstancesRequest {
        this['zone_string'] = zoneString;
        return this;
    }
    public set zoneString(zoneString: string  | undefined) {
        this['zone_string'] = zoneString;
    }
    public get zoneString(): string | undefined {
        return this['zone_string'];
    }
    public withStatus(status: string): ListFactorySupplementDataDayInstancesRequest {
        this['status'] = status;
        return this;
    }
    public withJobName(jobName: string): ListFactorySupplementDataDayInstancesRequest {
        this['job_name'] = jobName;
        return this;
    }
    public set jobName(jobName: string  | undefined) {
        this['job_name'] = jobName;
    }
    public get jobName(): string | undefined {
        return this['job_name'];
    }
    public withPage(page: number): ListFactorySupplementDataDayInstancesRequest {
        this['page'] = page;
        return this;
    }
    public withSize(size: number): ListFactorySupplementDataDayInstancesRequest {
        this['size'] = size;
        return this;
    }
}