

export class PodSpecResp {
    private 'privilege_version'?: string;
    public constructor() { 
    }
    public withPrivilegeVersion(privilegeVersion: string): PodSpecResp {
        this['privilege_version'] = privilegeVersion;
        return this;
    }
    public set privilegeVersion(privilegeVersion: string  | undefined) {
        this['privilege_version'] = privilegeVersion;
    }
    public get privilegeVersion(): string | undefined {
        return this['privilege_version'];
    }
}