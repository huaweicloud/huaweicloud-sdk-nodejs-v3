import { MemorySearchReq } from './MemorySearchReq';


export class SearchCoreSpaceMemoriesRequest {
    private 'space_id'?: string;
    public body?: MemorySearchReq;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): SearchCoreSpaceMemoriesRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withBody(body: MemorySearchReq): SearchCoreSpaceMemoriesRequest {
        this['body'] = body;
        return this;
    }
}