import { BackupObjectMapping } from './BackupObjectMapping';


export class BackupDatabaseMapping {
    private 'database_name'?: string;
    private 'target_database'?: string;
    public objects?: Array<BackupObjectMapping>;
    public constructor(databaseName?: string) { 
        this['database_name'] = databaseName;
    }
    public withDatabaseName(databaseName: string): BackupDatabaseMapping {
        this['database_name'] = databaseName;
        return this;
    }
    public set databaseName(databaseName: string  | undefined) {
        this['database_name'] = databaseName;
    }
    public get databaseName(): string | undefined {
        return this['database_name'];
    }
    public withTargetDatabase(targetDatabase: string): BackupDatabaseMapping {
        this['target_database'] = targetDatabase;
        return this;
    }
    public set targetDatabase(targetDatabase: string  | undefined) {
        this['target_database'] = targetDatabase;
    }
    public get targetDatabase(): string | undefined {
        return this['target_database'];
    }
    public withObjects(objects: Array<BackupObjectMapping>): BackupDatabaseMapping {
        this['objects'] = objects;
        return this;
    }
}