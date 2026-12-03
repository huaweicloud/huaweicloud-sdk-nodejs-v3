import { OpsOfflineConfig } from './OpsOfflineConfig';


export class OpsInputSource {
    private 'offline_config'?: OpsOfflineConfig;
    public constructor() { 
    }
    public withOfflineConfig(offlineConfig: OpsOfflineConfig): OpsInputSource {
        this['offline_config'] = offlineConfig;
        return this;
    }
    public set offlineConfig(offlineConfig: OpsOfflineConfig  | undefined) {
        this['offline_config'] = offlineConfig;
    }
    public get offlineConfig(): OpsOfflineConfig | undefined {
        return this['offline_config'];
    }
}