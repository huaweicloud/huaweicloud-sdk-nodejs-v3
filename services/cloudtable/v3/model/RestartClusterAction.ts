

export class RestartClusterAction {
    private 'restart_mode'?: RestartClusterActionRestartModeEnum | string;
    private 'instance_type'?: RestartClusterActionInstanceTypeEnum | string;
    public constructor() { 
    }
    public withRestartMode(restartMode: RestartClusterActionRestartModeEnum | string): RestartClusterAction {
        this['restart_mode'] = restartMode;
        return this;
    }
    public set restartMode(restartMode: RestartClusterActionRestartModeEnum | string  | undefined) {
        this['restart_mode'] = restartMode;
    }
    public get restartMode(): RestartClusterActionRestartModeEnum | string | undefined {
        return this['restart_mode'];
    }
    public withInstanceType(instanceType: RestartClusterActionInstanceTypeEnum | string): RestartClusterAction {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: RestartClusterActionInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): RestartClusterActionInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum RestartClusterActionRestartModeEnum {
    FULL_RESTART = 'full_restart',
    ROLLING_RESTART = 'rolling_restart'
}
/**
    * @export
    * @enum {string}
    */
export enum RestartClusterActionInstanceTypeEnum {
    HMASTER = 'hmaster',
    REGIONSERVER = 'regionserver',
    FRONTEND = 'frontend',
    BACKEND = 'backend',
    SERVER = 'server',
    ZOOKEEPER = 'zookeeper'
}
