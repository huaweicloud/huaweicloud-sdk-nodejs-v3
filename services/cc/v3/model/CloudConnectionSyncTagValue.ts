

export class CloudConnectionSyncTagValue {
    private 'sync_tag'?: Array<CloudConnectionSyncTagValueSyncTagEnum> | Array<string>;
    public constructor() { 
    }
    public withSyncTag(syncTag: Array<CloudConnectionSyncTagValueSyncTagEnum> | Array<string>): CloudConnectionSyncTagValue {
        this['sync_tag'] = syncTag;
        return this;
    }
    public set syncTag(syncTag: Array<CloudConnectionSyncTagValueSyncTagEnum> | Array<string>  | undefined) {
        this['sync_tag'] = syncTag;
    }
    public get syncTag(): Array<CloudConnectionSyncTagValueSyncTagEnum> | Array<string> | undefined {
        return this['sync_tag'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CloudConnectionSyncTagValueSyncTagEnum {
    GCB = 'gcb'
}
