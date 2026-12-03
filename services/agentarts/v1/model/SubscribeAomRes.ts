

export class SubscribeAomRes {
    private 'prom_id'?: string;
    private 'prom_name'?: string;
    private 'access_code'?: string;
    private 'access_code_id'?: string;
    public constructor() { 
    }
    public withPromId(promId: string): SubscribeAomRes {
        this['prom_id'] = promId;
        return this;
    }
    public set promId(promId: string  | undefined) {
        this['prom_id'] = promId;
    }
    public get promId(): string | undefined {
        return this['prom_id'];
    }
    public withPromName(promName: string): SubscribeAomRes {
        this['prom_name'] = promName;
        return this;
    }
    public set promName(promName: string  | undefined) {
        this['prom_name'] = promName;
    }
    public get promName(): string | undefined {
        return this['prom_name'];
    }
    public withAccessCode(accessCode: string): SubscribeAomRes {
        this['access_code'] = accessCode;
        return this;
    }
    public set accessCode(accessCode: string  | undefined) {
        this['access_code'] = accessCode;
    }
    public get accessCode(): string | undefined {
        return this['access_code'];
    }
    public withAccessCodeId(accessCodeId: string): SubscribeAomRes {
        this['access_code_id'] = accessCodeId;
        return this;
    }
    public set accessCodeId(accessCodeId: string  | undefined) {
        this['access_code_id'] = accessCodeId;
    }
    public get accessCodeId(): string | undefined {
        return this['access_code_id'];
    }
}