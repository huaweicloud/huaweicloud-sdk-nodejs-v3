import { CheckKerberosPasswordRsp } from './CheckKerberosPasswordRsp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CheckStatusResponse extends SdkResponse {
    private 'check_kerberos_password_rsp'?: CheckKerberosPasswordRsp;
    private 'invalid_code'?: string;
    private 'invalid_msg'?: string;
    public constructor() { 
        super();
    }
    public withCheckKerberosPasswordRsp(checkKerberosPasswordRsp: CheckKerberosPasswordRsp): CheckStatusResponse {
        this['check_kerberos_password_rsp'] = checkKerberosPasswordRsp;
        return this;
    }
    public set checkKerberosPasswordRsp(checkKerberosPasswordRsp: CheckKerberosPasswordRsp  | undefined) {
        this['check_kerberos_password_rsp'] = checkKerberosPasswordRsp;
    }
    public get checkKerberosPasswordRsp(): CheckKerberosPasswordRsp | undefined {
        return this['check_kerberos_password_rsp'];
    }
    public withInvalidCode(invalidCode: string): CheckStatusResponse {
        this['invalid_code'] = invalidCode;
        return this;
    }
    public set invalidCode(invalidCode: string  | undefined) {
        this['invalid_code'] = invalidCode;
    }
    public get invalidCode(): string | undefined {
        return this['invalid_code'];
    }
    public withInvalidMsg(invalidMsg: string): CheckStatusResponse {
        this['invalid_msg'] = invalidMsg;
        return this;
    }
    public set invalidMsg(invalidMsg: string  | undefined) {
        this['invalid_msg'] = invalidMsg;
    }
    public get invalidMsg(): string | undefined {
        return this['invalid_msg'];
    }
}