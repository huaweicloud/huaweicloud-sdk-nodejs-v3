

export class BatchDeleteMembersState {
    public id?: string;
    public address?: string;
    private 'protocol_port'?: number;
    private 'ret_status'?: string;
    public constructor(id?: string, retStatus?: string) { 
        this['id'] = id;
        this['ret_status'] = retStatus;
    }
    public withId(id: string): BatchDeleteMembersState {
        this['id'] = id;
        return this;
    }
    public withAddress(address: string): BatchDeleteMembersState {
        this['address'] = address;
        return this;
    }
    public withProtocolPort(protocolPort: number): BatchDeleteMembersState {
        this['protocol_port'] = protocolPort;
        return this;
    }
    public set protocolPort(protocolPort: number  | undefined) {
        this['protocol_port'] = protocolPort;
    }
    public get protocolPort(): number | undefined {
        return this['protocol_port'];
    }
    public withRetStatus(retStatus: string): BatchDeleteMembersState {
        this['ret_status'] = retStatus;
        return this;
    }
    public set retStatus(retStatus: string  | undefined) {
        this['ret_status'] = retStatus;
    }
    public get retStatus(): string | undefined {
        return this['ret_status'];
    }
}