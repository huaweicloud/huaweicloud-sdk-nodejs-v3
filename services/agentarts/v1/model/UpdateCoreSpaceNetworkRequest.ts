import { UpdateCoreSpaceNetworkRequestBody } from './UpdateCoreSpaceNetworkRequestBody';


export class UpdateCoreSpaceNetworkRequest {
    private 'space_id'?: string;
    public body?: UpdateCoreSpaceNetworkRequestBody;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): UpdateCoreSpaceNetworkRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withBody(body: UpdateCoreSpaceNetworkRequestBody): UpdateCoreSpaceNetworkRequest {
        this['body'] = body;
        return this;
    }
}