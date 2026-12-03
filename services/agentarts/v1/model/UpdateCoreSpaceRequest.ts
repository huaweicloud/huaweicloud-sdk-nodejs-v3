import { UpdateCoreSpaceRequestBody } from './UpdateCoreSpaceRequestBody';


export class UpdateCoreSpaceRequest {
    private 'space_id'?: string;
    public body?: UpdateCoreSpaceRequestBody;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): UpdateCoreSpaceRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withBody(body: UpdateCoreSpaceRequestBody): UpdateCoreSpaceRequest {
        this['body'] = body;
        return this;
    }
}