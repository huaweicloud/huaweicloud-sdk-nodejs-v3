

export class CoreAgentVersionItem {
    public version?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    private 'updated_by'?: string;
    public name?: string;
    public description?: string;
    private 'environment_id'?: string;
    public constructor(version?: string, createdAt?: Date, updatedAt?: Date, updatedBy?: string) { 
        this['version'] = version;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
        this['updated_by'] = updatedBy;
    }
    public withVersion(version: string): CoreAgentVersionItem {
        this['version'] = version;
        return this;
    }
    public withCreatedAt(createdAt: Date): CoreAgentVersionItem {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreAgentVersionItem {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withUpdatedBy(updatedBy: string): CoreAgentVersionItem {
        this['updated_by'] = updatedBy;
        return this;
    }
    public set updatedBy(updatedBy: string  | undefined) {
        this['updated_by'] = updatedBy;
    }
    public get updatedBy(): string | undefined {
        return this['updated_by'];
    }
    public withName(name: string): CoreAgentVersionItem {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CoreAgentVersionItem {
        this['description'] = description;
        return this;
    }
    public withEnvironmentId(environmentId: string): CoreAgentVersionItem {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
}