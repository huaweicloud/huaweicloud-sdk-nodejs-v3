import { IdleAutoRecoveryDefaults } from './IdleAutoRecoveryDefaults';
import { OsVersion } from './OsVersion';
import { PoolScopePlugin } from './PoolScopePlugin';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOsConfigResponse extends SdkResponse {
    public networkCidrs?: Array<string>;
    public networkQuota?: number;
    public networkSubnetTypes?: Array<string>;
    public poolQuota?: number;
    public poolHighAvailable?: boolean;
    public maxPoolFlavors?: number;
    public clusterFlavorSpecs?: string;
    public licenseScopeType?: string;
    public nodeOSVersionSupport?: Array<OsVersion>;
    public volumeTypes?: Array<string>;
    public poolScopePlugins?: Array<PoolScopePlugin>;
    public liteClusterSupportCceVersions?: Array<string>;
    public autoRecoveryDefaults?: IdleAutoRecoveryDefaults;
    public constructor() { 
        super();
    }
    public withNetworkCidrs(networkCidrs: Array<string>): ShowOsConfigResponse {
        this['networkCidrs'] = networkCidrs;
        return this;
    }
    public withNetworkQuota(networkQuota: number): ShowOsConfigResponse {
        this['networkQuota'] = networkQuota;
        return this;
    }
    public withNetworkSubnetTypes(networkSubnetTypes: Array<string>): ShowOsConfigResponse {
        this['networkSubnetTypes'] = networkSubnetTypes;
        return this;
    }
    public withPoolQuota(poolQuota: number): ShowOsConfigResponse {
        this['poolQuota'] = poolQuota;
        return this;
    }
    public withPoolHighAvailable(poolHighAvailable: boolean): ShowOsConfigResponse {
        this['poolHighAvailable'] = poolHighAvailable;
        return this;
    }
    public withMaxPoolFlavors(maxPoolFlavors: number): ShowOsConfigResponse {
        this['maxPoolFlavors'] = maxPoolFlavors;
        return this;
    }
    public withClusterFlavorSpecs(clusterFlavorSpecs: string): ShowOsConfigResponse {
        this['clusterFlavorSpecs'] = clusterFlavorSpecs;
        return this;
    }
    public withLicenseScopeType(licenseScopeType: string): ShowOsConfigResponse {
        this['licenseScopeType'] = licenseScopeType;
        return this;
    }
    public withNodeOSVersionSupport(nodeOSVersionSupport: Array<OsVersion>): ShowOsConfigResponse {
        this['nodeOSVersionSupport'] = nodeOSVersionSupport;
        return this;
    }
    public withVolumeTypes(volumeTypes: Array<string>): ShowOsConfigResponse {
        this['volumeTypes'] = volumeTypes;
        return this;
    }
    public withPoolScopePlugins(poolScopePlugins: Array<PoolScopePlugin>): ShowOsConfigResponse {
        this['poolScopePlugins'] = poolScopePlugins;
        return this;
    }
    public withLiteClusterSupportCceVersions(liteClusterSupportCceVersions: Array<string>): ShowOsConfigResponse {
        this['liteClusterSupportCceVersions'] = liteClusterSupportCceVersions;
        return this;
    }
    public withAutoRecoveryDefaults(autoRecoveryDefaults: IdleAutoRecoveryDefaults): ShowOsConfigResponse {
        this['autoRecoveryDefaults'] = autoRecoveryDefaults;
        return this;
    }
}