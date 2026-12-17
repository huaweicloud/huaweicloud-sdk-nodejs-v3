

export class ListSourceIpRequest {
    private 'overseas_type'?: number;
    public constructor() { 
    }
    public withOverseasType(overseasType: number): ListSourceIpRequest {
        this['overseas_type'] = overseasType;
        return this;
    }
    public set overseasType(overseasType: number  | undefined) {
        this['overseas_type'] = overseasType;
    }
    public get overseasType(): number | undefined {
        return this['overseas_type'];
    }
}