import { Tag } from './Tag';


export class UpdateResourceTagsRequest {
    public action?: string;
    public tags?: Array<Tag>;
    public constructor(action?: string, tags?: Array<Tag>) { 
        this['action'] = action;
        this['tags'] = tags;
    }
    public withAction(action: string): UpdateResourceTagsRequest {
        this['action'] = action;
        return this;
    }
    public withTags(tags: Array<Tag>): UpdateResourceTagsRequest {
        this['tags'] = tags;
        return this;
    }
}