import { TagReq } from './TagReq';


export class BatchHandTags {
    public tags?: Array<TagReq>;
    public action?: string;
    public constructor(tags?: Array<TagReq>, action?: string) { 
        this['tags'] = tags;
        this['action'] = action;
    }
    public withTags(tags: Array<TagReq>): BatchHandTags {
        this['tags'] = tags;
        return this;
    }
    public withAction(action: string): BatchHandTags {
        this['action'] = action;
        return this;
    }
}