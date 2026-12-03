

export class ListCoreRuntimeVersionsRequest {
    private 'runtime_id'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(runtimeId?: string) { 
        this['runtime_id'] = runtimeId;
    }
    public withRuntimeId(runtimeId: string): ListCoreRuntimeVersionsRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withOffset(offset: number): ListCoreRuntimeVersionsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreRuntimeVersionsRequest {
        this['limit'] = limit;
        return this;
    }
}