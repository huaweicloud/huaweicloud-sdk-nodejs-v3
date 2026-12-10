import { EnvironmentStorageConfigObsBucket } from './EnvironmentStorageConfigObsBucket';
import { EnvironmentStorageConfigSessionStorage } from './EnvironmentStorageConfigSessionStorage';
import { EnvironmentStorageConfigSfsTurbo } from './EnvironmentStorageConfigSfsTurbo';


export class EnvironmentStorageConfig {
    private 'sfs_turbo'?: Array<EnvironmentStorageConfigSfsTurbo>;
    private 'session_storage'?: EnvironmentStorageConfigSessionStorage;
    private 'obs_bucket'?: Array<EnvironmentStorageConfigObsBucket>;
    public constructor() { 
    }
    public withSfsTurbo(sfsTurbo: Array<EnvironmentStorageConfigSfsTurbo>): EnvironmentStorageConfig {
        this['sfs_turbo'] = sfsTurbo;
        return this;
    }
    public set sfsTurbo(sfsTurbo: Array<EnvironmentStorageConfigSfsTurbo>  | undefined) {
        this['sfs_turbo'] = sfsTurbo;
    }
    public get sfsTurbo(): Array<EnvironmentStorageConfigSfsTurbo> | undefined {
        return this['sfs_turbo'];
    }
    public withSessionStorage(sessionStorage: EnvironmentStorageConfigSessionStorage): EnvironmentStorageConfig {
        this['session_storage'] = sessionStorage;
        return this;
    }
    public set sessionStorage(sessionStorage: EnvironmentStorageConfigSessionStorage  | undefined) {
        this['session_storage'] = sessionStorage;
    }
    public get sessionStorage(): EnvironmentStorageConfigSessionStorage | undefined {
        return this['session_storage'];
    }
    public withObsBucket(obsBucket: Array<EnvironmentStorageConfigObsBucket>): EnvironmentStorageConfig {
        this['obs_bucket'] = obsBucket;
        return this;
    }
    public set obsBucket(obsBucket: Array<EnvironmentStorageConfigObsBucket>  | undefined) {
        this['obs_bucket'] = obsBucket;
    }
    public get obsBucket(): Array<EnvironmentStorageConfigObsBucket> | undefined {
        return this['obs_bucket'];
    }
}