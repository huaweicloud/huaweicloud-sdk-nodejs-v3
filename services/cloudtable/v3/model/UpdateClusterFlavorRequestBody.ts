

export class UpdateClusterFlavorRequestBody {
    private 'target_flavor'?: string;
    private 'restart_mode'?: UpdateClusterFlavorRequestBodyRestartModeEnum | string;
    public constructor(targetFlavor?: string) { 
        this['target_flavor'] = targetFlavor;
    }
    public withTargetFlavor(targetFlavor: string): UpdateClusterFlavorRequestBody {
        this['target_flavor'] = targetFlavor;
        return this;
    }
    public set targetFlavor(targetFlavor: string  | undefined) {
        this['target_flavor'] = targetFlavor;
    }
    public get targetFlavor(): string | undefined {
        return this['target_flavor'];
    }
    public withRestartMode(restartMode: UpdateClusterFlavorRequestBodyRestartModeEnum | string): UpdateClusterFlavorRequestBody {
        this['restart_mode'] = restartMode;
        return this;
    }
    public set restartMode(restartMode: UpdateClusterFlavorRequestBodyRestartModeEnum | string  | undefined) {
        this['restart_mode'] = restartMode;
    }
    public get restartMode(): UpdateClusterFlavorRequestBodyRestartModeEnum | string | undefined {
        return this['restart_mode'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateClusterFlavorRequestBodyRestartModeEnum {
    ROLLING_RESTART = 'rolling_restart',
    FULL_RESTART = 'full_restart'
}
