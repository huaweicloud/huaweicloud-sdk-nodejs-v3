import { MigrateSubNetworkInterfaceOption } from './MigrateSubNetworkInterfaceOption';


export class MigrateSubNetworkInterfaceRequestBody {
    private 'dry_run'?: boolean;
    private 'migration_info'?: Array<MigrateSubNetworkInterfaceOption>;
    public constructor(migrationInfo?: Array<MigrateSubNetworkInterfaceOption>) { 
        this['migration_info'] = migrationInfo;
    }
    public withDryRun(dryRun: boolean): MigrateSubNetworkInterfaceRequestBody {
        this['dry_run'] = dryRun;
        return this;
    }
    public set dryRun(dryRun: boolean  | undefined) {
        this['dry_run'] = dryRun;
    }
    public get dryRun(): boolean | undefined {
        return this['dry_run'];
    }
    public withMigrationInfo(migrationInfo: Array<MigrateSubNetworkInterfaceOption>): MigrateSubNetworkInterfaceRequestBody {
        this['migration_info'] = migrationInfo;
        return this;
    }
    public set migrationInfo(migrationInfo: Array<MigrateSubNetworkInterfaceOption>  | undefined) {
        this['migration_info'] = migrationInfo;
    }
    public get migrationInfo(): Array<MigrateSubNetworkInterfaceOption> | undefined {
        return this['migration_info'];
    }
}