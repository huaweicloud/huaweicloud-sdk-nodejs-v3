import { BackupObject } from './BackupObject';


export class BackupDatabaseObject {
    private 'database_name'?: string;
    public objects?: Array<BackupObject>;
    public constructor(databaseName?: string) { 
        this['database_name'] = databaseName;
    }
    public withDatabaseName(databaseName: string): BackupDatabaseObject {
        this['database_name'] = databaseName;
        return this;
    }
    public set databaseName(databaseName: string  | undefined) {
        this['database_name'] = databaseName;
    }
    public get databaseName(): string | undefined {
        return this['database_name'];
    }
    public withObjects(objects: Array<BackupObject>): BackupDatabaseObject {
        this['objects'] = objects;
        return this;
    }
}