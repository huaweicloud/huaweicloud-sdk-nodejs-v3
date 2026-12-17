

export class SupabaseEipConfig {
    private 'public_ip_id'?: string;
    private 'public_ip_address'?: string;
    public constructor(publicIpId?: string, publicIpAddress?: string) { 
        this['public_ip_id'] = publicIpId;
        this['public_ip_address'] = publicIpAddress;
    }
    public withPublicIpId(publicIpId: string): SupabaseEipConfig {
        this['public_ip_id'] = publicIpId;
        return this;
    }
    public set publicIpId(publicIpId: string  | undefined) {
        this['public_ip_id'] = publicIpId;
    }
    public get publicIpId(): string | undefined {
        return this['public_ip_id'];
    }
    public withPublicIpAddress(publicIpAddress: string): SupabaseEipConfig {
        this['public_ip_address'] = publicIpAddress;
        return this;
    }
    public set publicIpAddress(publicIpAddress: string  | undefined) {
        this['public_ip_address'] = publicIpAddress;
    }
    public get publicIpAddress(): string | undefined {
        return this['public_ip_address'];
    }
}