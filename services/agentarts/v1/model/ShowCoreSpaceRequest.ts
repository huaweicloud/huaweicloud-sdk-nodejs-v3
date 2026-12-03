

export class ShowCoreSpaceRequest {
    private 'space_id'?: string;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): ShowCoreSpaceRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
}