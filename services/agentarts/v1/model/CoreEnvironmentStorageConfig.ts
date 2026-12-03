import { CoreEnvironmentStorageConfigObsBucket } from './CoreEnvironmentStorageConfigObsBucket';
import { CoreEnvironmentStorageConfigSessionStorage } from './CoreEnvironmentStorageConfigSessionStorage';
import { CoreEnvironmentStorageConfigSfsTurbo } from './CoreEnvironmentStorageConfigSfsTurbo';


export class CoreEnvironmentStorageConfig {
    private 'sfs_turbo'?: Array<CoreEnvironmentStorageConfigSfsTurbo>;
    private 'session_storage'?: CoreEnvironmentStorageConfigSessionStorage;
    private 'obs_bucket'?: Array<CoreEnvironmentStorageConfigObsBucket>;
    public constructor() { 
    }
    public withSfsTurbo(sfsTurbo: Array<CoreEnvironmentStorageConfigSfsTurbo>): CoreEnvironmentStorageConfig {
        this['sfs_turbo'] = sfsTurbo;
        return this;
    }
    public set sfsTurbo(sfsTurbo: Array<CoreEnvironmentStorageConfigSfsTurbo>  | undefined) {
        this['sfs_turbo'] = sfsTurbo;
    }
    public get sfsTurbo(): Array<CoreEnvironmentStorageConfigSfsTurbo> | undefined {
        return this['sfs_turbo'];
    }
    public withSessionStorage(sessionStorage: CoreEnvironmentStorageConfigSessionStorage): CoreEnvironmentStorageConfig {
        this['session_storage'] = sessionStorage;
        return this;
    }
    public set sessionStorage(sessionStorage: CoreEnvironmentStorageConfigSessionStorage  | undefined) {
        this['session_storage'] = sessionStorage;
    }
    public get sessionStorage(): CoreEnvironmentStorageConfigSessionStorage | undefined {
        return this['session_storage'];
    }
    public withObsBucket(obsBucket: Array<CoreEnvironmentStorageConfigObsBucket>): CoreEnvironmentStorageConfig {
        this['obs_bucket'] = obsBucket;
        return this;
    }
    public set obsBucket(obsBucket: Array<CoreEnvironmentStorageConfigObsBucket>  | undefined) {
        this['obs_bucket'] = obsBucket;
    }
    public get obsBucket(): Array<CoreEnvironmentStorageConfigObsBucket> | undefined {
        return this['obs_bucket'];
    }
}