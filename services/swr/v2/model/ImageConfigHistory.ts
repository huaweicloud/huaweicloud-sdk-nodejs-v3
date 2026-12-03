

export class ImageConfigHistory {
    public created?: string;
    private 'created_by'?: string;
    public constructor() { 
    }
    public withCreated(created: string): ImageConfigHistory {
        this['created'] = created;
        return this;
    }
    public withCreatedBy(createdBy: string): ImageConfigHistory {
        this['created_by'] = createdBy;
        return this;
    }
    public set createdBy(createdBy: string  | undefined) {
        this['created_by'] = createdBy;
    }
    public get createdBy(): string | undefined {
        return this['created_by'];
    }
}