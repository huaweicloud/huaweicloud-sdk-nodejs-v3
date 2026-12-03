

export class CheckStatusRequest {
    private 'check_type'?: string;
    public constructor(checkType?: string) { 
        this['check_type'] = checkType;
    }
    public withCheckType(checkType: string): CheckStatusRequest {
        this['check_type'] = checkType;
        return this;
    }
    public set checkType(checkType: string  | undefined) {
        this['check_type'] = checkType;
    }
    public get checkType(): string | undefined {
        return this['check_type'];
    }
}