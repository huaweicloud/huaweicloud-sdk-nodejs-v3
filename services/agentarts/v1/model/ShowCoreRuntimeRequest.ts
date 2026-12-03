

export class ShowCoreRuntimeRequest {
    private 'runtime_id'?: string;
    public version?: string;
    public constructor(runtimeId?: string) { 
        this['runtime_id'] = runtimeId;
    }
    public withRuntimeId(runtimeId: string): ShowCoreRuntimeRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withVersion(version: string): ShowCoreRuntimeRequest {
        this['version'] = version;
        return this;
    }
}