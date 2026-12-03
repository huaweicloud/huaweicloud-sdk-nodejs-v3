

export class ListCoreRuntimeTagsRequest {
    private 'runtime_id'?: string;
    public constructor(runtimeId?: string) { 
        this['runtime_id'] = runtimeId;
    }
    public withRuntimeId(runtimeId: string): ListCoreRuntimeTagsRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
}