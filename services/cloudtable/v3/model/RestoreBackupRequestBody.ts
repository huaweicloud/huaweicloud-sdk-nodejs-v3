import { BackupDatabaseMapping } from './BackupDatabaseMapping';


export class RestoreBackupRequestBody {
    private 'cluster_id'?: string;
    private 'database_mappings'?: Array<BackupDatabaseMapping>;
    public constructor() { 
    }
    public withClusterId(clusterId: string): RestoreBackupRequestBody {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withDatabaseMappings(databaseMappings: Array<BackupDatabaseMapping>): RestoreBackupRequestBody {
        this['database_mappings'] = databaseMappings;
        return this;
    }
    public set databaseMappings(databaseMappings: Array<BackupDatabaseMapping>  | undefined) {
        this['database_mappings'] = databaseMappings;
    }
    public get databaseMappings(): Array<BackupDatabaseMapping> | undefined {
        return this['database_mappings'];
    }
}