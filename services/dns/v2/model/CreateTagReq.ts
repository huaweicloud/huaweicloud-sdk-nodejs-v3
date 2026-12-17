import { TagReq } from './TagReq';


export class CreateTagReq {
    public tag?: TagReq;
    public constructor(tag?: TagReq) { 
        this['tag'] = tag;
    }
    public withTag(tag: TagReq): CreateTagReq {
        this['tag'] = tag;
        return this;
    }
}