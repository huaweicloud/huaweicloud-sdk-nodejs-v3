

export class ChangeRelatedDnsReq {
    private 'source_dn_ids'?: Array<string>;
    private 'destination_dn_ids'?: Array<string>;
    public constructor(sourceDnIds?: Array<string>, destinationDnIds?: Array<string>) { 
        this['source_dn_ids'] = sourceDnIds;
        this['destination_dn_ids'] = destinationDnIds;
    }
    public withSourceDnIds(sourceDnIds: Array<string>): ChangeRelatedDnsReq {
        this['source_dn_ids'] = sourceDnIds;
        return this;
    }
    public set sourceDnIds(sourceDnIds: Array<string>  | undefined) {
        this['source_dn_ids'] = sourceDnIds;
    }
    public get sourceDnIds(): Array<string> | undefined {
        return this['source_dn_ids'];
    }
    public withDestinationDnIds(destinationDnIds: Array<string>): ChangeRelatedDnsReq {
        this['destination_dn_ids'] = destinationDnIds;
        return this;
    }
    public set destinationDnIds(destinationDnIds: Array<string>  | undefined) {
        this['destination_dn_ids'] = destinationDnIds;
    }
    public get destinationDnIds(): Array<string> | undefined {
        return this['destination_dn_ids'];
    }
}