

export class AttachableQuantityVO {
    public ports?: number;
    public constructor() { 
    }
    public withPorts(ports: number): AttachableQuantityVO {
        this['ports'] = ports;
        return this;
    }
}