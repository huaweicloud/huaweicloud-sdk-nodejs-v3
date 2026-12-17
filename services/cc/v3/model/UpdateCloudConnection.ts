import { CloudConnectionSyncTagValue } from './CloudConnectionSyncTagValue';
import { Description } from './Description';
import { NonRequiredName } from './NonRequiredName';


export class UpdateCloudConnection {
    public name?: string;
    public description?: string;
    private 'sync_tag'?: Array<UpdateCloudConnectionSyncTagEnum> | Array<string>;
    public constructor() { 
    }
    public withName(name: string): UpdateCloudConnection {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCloudConnection {
        this['description'] = description;
        return this;
    }
    public withSyncTag(syncTag: Array<UpdateCloudConnectionSyncTagEnum> | Array<string>): UpdateCloudConnection {
        this['sync_tag'] = syncTag;
        return this;
    }
    public set syncTag(syncTag: Array<UpdateCloudConnectionSyncTagEnum> | Array<string>  | undefined) {
        this['sync_tag'] = syncTag;
    }
    public get syncTag(): Array<UpdateCloudConnectionSyncTagEnum> | Array<string> | undefined {
        return this['sync_tag'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateCloudConnectionSyncTagEnum {
    GCB = 'gcb'
}
