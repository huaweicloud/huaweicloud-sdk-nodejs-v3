import { ReinstallVolumeSpec } from './ReinstallVolumeSpec';
import { UserTag } from './UserTag';


export class ReinstallServerConfig {
    public userTags?: Array<UserTag>;
    public enabledCESMonitoring?: boolean;
    public rootVolume?: ReinstallVolumeSpec;
    public constructor() { 
    }
    public withUserTags(userTags: Array<UserTag>): ReinstallServerConfig {
        this['userTags'] = userTags;
        return this;
    }
    public withEnabledCESMonitoring(enabledCESMonitoring: boolean): ReinstallServerConfig {
        this['enabledCESMonitoring'] = enabledCESMonitoring;
        return this;
    }
    public withRootVolume(rootVolume: ReinstallVolumeSpec): ReinstallServerConfig {
        this['rootVolume'] = rootVolume;
        return this;
    }
}