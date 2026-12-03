

export class ListOpsDatasetsRequest {
    public name?: string;
    private 'updated_by'?: string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withName(name: string): ListOpsDatasetsRequest {
        this['name'] = name;
        return this;
    }
    public withUpdatedBy(updatedBy: string): ListOpsDatasetsRequest {
        this['updated_by'] = updatedBy;
        return this;
    }
    public set updatedBy(updatedBy: string  | undefined) {
        this['updated_by'] = updatedBy;
    }
    public get updatedBy(): string | undefined {
        return this['updated_by'];
    }
    public withOffset(offset: number): ListOpsDatasetsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsDatasetsRequest {
        this['limit'] = limit;
        return this;
    }
}