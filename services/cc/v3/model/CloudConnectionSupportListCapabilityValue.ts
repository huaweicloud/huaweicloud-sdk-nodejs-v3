

export class CloudConnectionSupportListCapabilityValue {
    private 'support_list'?: Array<string>;
    public constructor(supportList?: Array<string>) { 
        this['support_list'] = supportList;
    }
    public withSupportList(supportList: Array<string>): CloudConnectionSupportListCapabilityValue {
        this['support_list'] = supportList;
        return this;
    }
    public set supportList(supportList: Array<string>  | undefined) {
        this['support_list'] = supportList;
    }
    public get supportList(): Array<string> | undefined {
        return this['support_list'];
    }
}