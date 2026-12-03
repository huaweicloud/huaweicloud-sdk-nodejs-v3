import { CoreRunObsBucketStorageConfig } from './CoreRunObsBucketStorageConfig';
import { CoreRunSessionStorageConfig } from './CoreRunSessionStorageConfig';
import { CoreRunSfsTurboStorageConfig } from './CoreRunSfsTurboStorageConfig';


export class CoreRunStorageConfig {
    private 'sfs_turbo'?: Array<CoreRunSfsTurboStorageConfig>;
    private 'obs_bucket'?: Array<CoreRunObsBucketStorageConfig>;
    private 'session_storage'?: CoreRunSessionStorageConfig;
    public constructor() { 
    }
    public withSfsTurbo(sfsTurbo: Array<CoreRunSfsTurboStorageConfig>): CoreRunStorageConfig {
        this['sfs_turbo'] = sfsTurbo;
        return this;
    }
    public set sfsTurbo(sfsTurbo: Array<CoreRunSfsTurboStorageConfig>  | undefined) {
        this['sfs_turbo'] = sfsTurbo;
    }
    public get sfsTurbo(): Array<CoreRunSfsTurboStorageConfig> | undefined {
        return this['sfs_turbo'];
    }
    public withObsBucket(obsBucket: Array<CoreRunObsBucketStorageConfig>): CoreRunStorageConfig {
        this['obs_bucket'] = obsBucket;
        return this;
    }
    public set obsBucket(obsBucket: Array<CoreRunObsBucketStorageConfig>  | undefined) {
        this['obs_bucket'] = obsBucket;
    }
    public get obsBucket(): Array<CoreRunObsBucketStorageConfig> | undefined {
        return this['obs_bucket'];
    }
    public withSessionStorage(sessionStorage: CoreRunSessionStorageConfig): CoreRunStorageConfig {
        this['session_storage'] = sessionStorage;
        return this;
    }
    public set sessionStorage(sessionStorage: CoreRunSessionStorageConfig  | undefined) {
        this['session_storage'] = sessionStorage;
    }
    public get sessionStorage(): CoreRunSessionStorageConfig | undefined {
        return this['session_storage'];
    }
}