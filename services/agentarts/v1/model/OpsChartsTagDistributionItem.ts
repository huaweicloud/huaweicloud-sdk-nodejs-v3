import { OpsChartsTagValueCount } from './OpsChartsTagValueCount';


export class OpsChartsTagDistributionItem {
    private 'tag_id'?: string;
    private 'tag_name'?: string;
    private 'tag_type'?: string;
    private 'item_list'?: Array<OpsChartsTagValueCount>;
    public constructor() { 
    }
    public withTagId(tagId: string): OpsChartsTagDistributionItem {
        this['tag_id'] = tagId;
        return this;
    }
    public set tagId(tagId: string  | undefined) {
        this['tag_id'] = tagId;
    }
    public get tagId(): string | undefined {
        return this['tag_id'];
    }
    public withTagName(tagName: string): OpsChartsTagDistributionItem {
        this['tag_name'] = tagName;
        return this;
    }
    public set tagName(tagName: string  | undefined) {
        this['tag_name'] = tagName;
    }
    public get tagName(): string | undefined {
        return this['tag_name'];
    }
    public withTagType(tagType: string): OpsChartsTagDistributionItem {
        this['tag_type'] = tagType;
        return this;
    }
    public set tagType(tagType: string  | undefined) {
        this['tag_type'] = tagType;
    }
    public get tagType(): string | undefined {
        return this['tag_type'];
    }
    public withItemList(itemList: Array<OpsChartsTagValueCount>): OpsChartsTagDistributionItem {
        this['item_list'] = itemList;
        return this;
    }
    public set itemList(itemList: Array<OpsChartsTagValueCount>  | undefined) {
        this['item_list'] = itemList;
    }
    public get itemList(): Array<OpsChartsTagValueCount> | undefined {
        return this['item_list'];
    }
}