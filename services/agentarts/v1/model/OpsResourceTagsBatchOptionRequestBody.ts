import { OpsTmsTag } from './OpsTmsTag';


export class OpsResourceTagsBatchOptionRequestBody {
    public tags?: Array<OpsTmsTag>;
    public constructor(tags?: Array<OpsTmsTag>) { 
        this['tags'] = tags;
    }
    public withTags(tags: Array<OpsTmsTag>): OpsResourceTagsBatchOptionRequestBody {
        this['tags'] = tags;
        return this;
    }
}