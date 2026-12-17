

export class SetConfigurationRequestBody {
    private 'default_backup_method'?: string;
    private 'enable_standby_backup'?: boolean;
    public constructor() { 
    }
    public withDefaultBackupMethod(defaultBackupMethod: string): SetConfigurationRequestBody {
        this['default_backup_method'] = defaultBackupMethod;
        return this;
    }
    public set defaultBackupMethod(defaultBackupMethod: string  | undefined) {
        this['default_backup_method'] = defaultBackupMethod;
    }
    public get defaultBackupMethod(): string | undefined {
        return this['default_backup_method'];
    }
    public withEnableStandbyBackup(enableStandbyBackup: boolean): SetConfigurationRequestBody {
        this['enable_standby_backup'] = enableStandbyBackup;
        return this;
    }
    public set enableStandbyBackup(enableStandbyBackup: boolean  | undefined) {
        this['enable_standby_backup'] = enableStandbyBackup;
    }
    public get enableStandbyBackup(): boolean | undefined {
        return this['enable_standby_backup'];
    }
}