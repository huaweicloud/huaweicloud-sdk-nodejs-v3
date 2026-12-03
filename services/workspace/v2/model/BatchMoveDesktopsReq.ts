

export class BatchMoveDesktopsReq {
    private 'desktop_ids'?: Array<string>;
    private 'target_pool_id'?: string;
    public constructor(desktopIds?: Array<string>, targetPoolId?: string) { 
        this['desktop_ids'] = desktopIds;
        this['target_pool_id'] = targetPoolId;
    }
    public withDesktopIds(desktopIds: Array<string>): BatchMoveDesktopsReq {
        this['desktop_ids'] = desktopIds;
        return this;
    }
    public set desktopIds(desktopIds: Array<string>  | undefined) {
        this['desktop_ids'] = desktopIds;
    }
    public get desktopIds(): Array<string> | undefined {
        return this['desktop_ids'];
    }
    public withTargetPoolId(targetPoolId: string): BatchMoveDesktopsReq {
        this['target_pool_id'] = targetPoolId;
        return this;
    }
    public set targetPoolId(targetPoolId: string  | undefined) {
        this['target_pool_id'] = targetPoolId;
    }
    public get targetPoolId(): string | undefined {
        return this['target_pool_id'];
    }
}