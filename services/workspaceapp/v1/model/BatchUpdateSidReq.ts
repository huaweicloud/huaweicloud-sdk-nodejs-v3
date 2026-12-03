import { ServerIdSet } from './ServerIdSet';


export class BatchUpdateSidReq {
    public items?: Array<string>;
    public constructor(items?: Array<string>) { 
        this['items'] = items;
    }
    public withItems(items: Array<string>): BatchUpdateSidReq {
        this['items'] = items;
        return this;
    }
}