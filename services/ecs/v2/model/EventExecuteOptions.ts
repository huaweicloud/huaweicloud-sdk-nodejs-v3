

export class EventExecuteOptions {
    private 'host_id'?: string;
    public device?: string;
    public wwn?: string;
    private 'serial_number'?: string;
    private 'resize_target_flavor_id'?: string;
    public executor?: EventExecuteOptionsExecutorEnum | string;
    private 'user_visible'?: boolean;
    public constructor() { 
    }
    public withHostId(hostId: string): EventExecuteOptions {
        this['host_id'] = hostId;
        return this;
    }
    public set hostId(hostId: string  | undefined) {
        this['host_id'] = hostId;
    }
    public get hostId(): string | undefined {
        return this['host_id'];
    }
    public withDevice(device: string): EventExecuteOptions {
        this['device'] = device;
        return this;
    }
    public withWwn(wwn: string): EventExecuteOptions {
        this['wwn'] = wwn;
        return this;
    }
    public withSerialNumber(serialNumber: string): EventExecuteOptions {
        this['serial_number'] = serialNumber;
        return this;
    }
    public set serialNumber(serialNumber: string  | undefined) {
        this['serial_number'] = serialNumber;
    }
    public get serialNumber(): string | undefined {
        return this['serial_number'];
    }
    public withResizeTargetFlavorId(resizeTargetFlavorId: string): EventExecuteOptions {
        this['resize_target_flavor_id'] = resizeTargetFlavorId;
        return this;
    }
    public set resizeTargetFlavorId(resizeTargetFlavorId: string  | undefined) {
        this['resize_target_flavor_id'] = resizeTargetFlavorId;
    }
    public get resizeTargetFlavorId(): string | undefined {
        return this['resize_target_flavor_id'];
    }
    public withExecutor(executor: EventExecuteOptionsExecutorEnum | string): EventExecuteOptions {
        this['executor'] = executor;
        return this;
    }
    public withUserVisible(userVisible: boolean): EventExecuteOptions {
        this['user_visible'] = userVisible;
        return this;
    }
    public set userVisible(userVisible: boolean  | undefined) {
        this['user_visible'] = userVisible;
    }
    public get userVisible(): boolean | undefined {
        return this['user_visible'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum EventExecuteOptionsExecutorEnum {
    INTERNAL = 'internal',
    EXTERNAL = 'external'
}
