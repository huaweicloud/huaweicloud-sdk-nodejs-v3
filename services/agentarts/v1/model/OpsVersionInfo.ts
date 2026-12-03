

export class OpsVersionInfo {
    public id?: string;
    public version?: string;
    public description?: string;
    private 'item_count'?: number;
    private 'created_at'?: Date;
    public constructor() { 
    }
    public withId(id: string): OpsVersionInfo {
        this['id'] = id;
        return this;
    }
    public withVersion(version: string): OpsVersionInfo {
        this['version'] = version;
        return this;
    }
    public withDescription(description: string): OpsVersionInfo {
        this['description'] = description;
        return this;
    }
    public withItemCount(itemCount: number): OpsVersionInfo {
        this['item_count'] = itemCount;
        return this;
    }
    public set itemCount(itemCount: number  | undefined) {
        this['item_count'] = itemCount;
    }
    public get itemCount(): number | undefined {
        return this['item_count'];
    }
    public withCreatedAt(createdAt: Date): OpsVersionInfo {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
}