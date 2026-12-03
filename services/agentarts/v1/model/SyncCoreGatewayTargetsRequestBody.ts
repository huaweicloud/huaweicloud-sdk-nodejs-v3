

export class SyncCoreGatewayTargetsRequestBody {
    private 'target_list'?: Array<string>;
    public constructor(targetList?: Array<string>) { 
        this['target_list'] = targetList;
    }
    public withTargetList(targetList: Array<string>): SyncCoreGatewayTargetsRequestBody {
        this['target_list'] = targetList;
        return this;
    }
    public set targetList(targetList: Array<string>  | undefined) {
        this['target_list'] = targetList;
    }
    public get targetList(): Array<string> | undefined {
        return this['target_list'];
    }
}