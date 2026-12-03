

export class CheckKerberosPasswordRsp {
    private 'user_name'?: string;
    private 'pwd_last_set_time'?: string;
    private 'pwd_never_expired'?: boolean;
    private 'pwd_valid_days'?: number;
    private 'pwd_valid'?: boolean;
    private 'account_never_expired'?: boolean;
    private 'account_expired_time'?: string;
    public constructor() { 
    }
    public withUserName(userName: string): CheckKerberosPasswordRsp {
        this['user_name'] = userName;
        return this;
    }
    public set userName(userName: string  | undefined) {
        this['user_name'] = userName;
    }
    public get userName(): string | undefined {
        return this['user_name'];
    }
    public withPwdLastSetTime(pwdLastSetTime: string): CheckKerberosPasswordRsp {
        this['pwd_last_set_time'] = pwdLastSetTime;
        return this;
    }
    public set pwdLastSetTime(pwdLastSetTime: string  | undefined) {
        this['pwd_last_set_time'] = pwdLastSetTime;
    }
    public get pwdLastSetTime(): string | undefined {
        return this['pwd_last_set_time'];
    }
    public withPwdNeverExpired(pwdNeverExpired: boolean): CheckKerberosPasswordRsp {
        this['pwd_never_expired'] = pwdNeverExpired;
        return this;
    }
    public set pwdNeverExpired(pwdNeverExpired: boolean  | undefined) {
        this['pwd_never_expired'] = pwdNeverExpired;
    }
    public get pwdNeverExpired(): boolean | undefined {
        return this['pwd_never_expired'];
    }
    public withPwdValidDays(pwdValidDays: number): CheckKerberosPasswordRsp {
        this['pwd_valid_days'] = pwdValidDays;
        return this;
    }
    public set pwdValidDays(pwdValidDays: number  | undefined) {
        this['pwd_valid_days'] = pwdValidDays;
    }
    public get pwdValidDays(): number | undefined {
        return this['pwd_valid_days'];
    }
    public withPwdValid(pwdValid: boolean): CheckKerberosPasswordRsp {
        this['pwd_valid'] = pwdValid;
        return this;
    }
    public set pwdValid(pwdValid: boolean  | undefined) {
        this['pwd_valid'] = pwdValid;
    }
    public get pwdValid(): boolean | undefined {
        return this['pwd_valid'];
    }
    public withAccountNeverExpired(accountNeverExpired: boolean): CheckKerberosPasswordRsp {
        this['account_never_expired'] = accountNeverExpired;
        return this;
    }
    public set accountNeverExpired(accountNeverExpired: boolean  | undefined) {
        this['account_never_expired'] = accountNeverExpired;
    }
    public get accountNeverExpired(): boolean | undefined {
        return this['account_never_expired'];
    }
    public withAccountExpiredTime(accountExpiredTime: string): CheckKerberosPasswordRsp {
        this['account_expired_time'] = accountExpiredTime;
        return this;
    }
    public set accountExpiredTime(accountExpiredTime: string  | undefined) {
        this['account_expired_time'] = accountExpiredTime;
    }
    public get accountExpiredTime(): string | undefined {
        return this['account_expired_time'];
    }
}