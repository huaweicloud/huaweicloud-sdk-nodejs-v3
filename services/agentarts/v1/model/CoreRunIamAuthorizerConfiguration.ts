

export class CoreRunIamAuthorizerConfiguration {
    private 'is_permission_check'?: boolean;
    public constructor() { 
    }
    public withIsPermissionCheck(isPermissionCheck: boolean): CoreRunIamAuthorizerConfiguration {
        this['is_permission_check'] = isPermissionCheck;
        return this;
    }
    public set isPermissionCheck(isPermissionCheck: boolean  | undefined) {
        this['is_permission_check'] = isPermissionCheck;
    }
    public get isPermissionCheck(): boolean | undefined {
        return this['is_permission_check'];
    }
}