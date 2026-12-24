

export class NodeExtendParam {
    private 'ecs:performancetype'?: string;
    public orderID?: string;
    public productID?: string;
    public maxPods?: number;
    public periodType?: string;
    public periodNum?: number;
    public isAutoRenew?: string;
    public isAutoPay?: string;
    private 'DockerLVMConfigOverride'?: string;
    public dockerBaseSize?: number;
    public containerBaseSize?: number;
    public publicKey?: string;
    private 'alpha.cce/preInstall'?: string;
    private 'alpha.cce/postInstall'?: string;
    private 'alpha.cce/NodeImageID'?: string;
    public enabledCESMonitoring?: boolean;
    public chargingMode?: number;
    public marketType?: NodeExtendParamMarketTypeEnum | string;
    public spotPrice?: string;
    private 'agency_name'?: string;
    public kubeReservedMem?: number;
    public systemReservedMem?: number;
    public kubeReservedCpu?: number;
    public systemReservedCpu?: number;
    public kubeReservedPid?: number;
    public systemReservedPid?: number;
    public kubeReservedStorage?: number;
    public systemReservedStorage?: number;
    private 'init-node-password'?: string;
    public securityReinforcementType?: NodeExtendParamSecurityReinforcementTypeEnum | string;
    public serverMetadataHttpTokens?: string;
    public constructor() { 
    }
    public withEcsPerformancetype(ecsPerformancetype: string): NodeExtendParam {
        this['ecs:performancetype'] = ecsPerformancetype;
        return this;
    }
    public set ecsPerformancetype(ecsPerformancetype: string  | undefined) {
        this['ecs:performancetype'] = ecsPerformancetype;
    }
    public get ecsPerformancetype(): string | undefined {
        return this['ecs:performancetype'];
    }
    public withOrderID(orderID: string): NodeExtendParam {
        this['orderID'] = orderID;
        return this;
    }
    public withProductID(productID: string): NodeExtendParam {
        this['productID'] = productID;
        return this;
    }
    public withMaxPods(maxPods: number): NodeExtendParam {
        this['maxPods'] = maxPods;
        return this;
    }
    public withPeriodType(periodType: string): NodeExtendParam {
        this['periodType'] = periodType;
        return this;
    }
    public withPeriodNum(periodNum: number): NodeExtendParam {
        this['periodNum'] = periodNum;
        return this;
    }
    public withIsAutoRenew(isAutoRenew: string): NodeExtendParam {
        this['isAutoRenew'] = isAutoRenew;
        return this;
    }
    public withIsAutoPay(isAutoPay: string): NodeExtendParam {
        this['isAutoPay'] = isAutoPay;
        return this;
    }
    public withDockerLVMConfigOverride(dockerLVMConfigOverride: string): NodeExtendParam {
        this['DockerLVMConfigOverride'] = dockerLVMConfigOverride;
        return this;
    }
    public set dockerLVMConfigOverride(dockerLVMConfigOverride: string  | undefined) {
        this['DockerLVMConfigOverride'] = dockerLVMConfigOverride;
    }
    public get dockerLVMConfigOverride(): string | undefined {
        return this['DockerLVMConfigOverride'];
    }
    public withDockerBaseSize(dockerBaseSize: number): NodeExtendParam {
        this['dockerBaseSize'] = dockerBaseSize;
        return this;
    }
    public withContainerBaseSize(containerBaseSize: number): NodeExtendParam {
        this['containerBaseSize'] = containerBaseSize;
        return this;
    }
    public withPublicKey(publicKey: string): NodeExtendParam {
        this['publicKey'] = publicKey;
        return this;
    }
    public withAlphaCcePreInstall(alphaCcePreInstall: string): NodeExtendParam {
        this['alpha.cce/preInstall'] = alphaCcePreInstall;
        return this;
    }
    public set alphaCcePreInstall(alphaCcePreInstall: string  | undefined) {
        this['alpha.cce/preInstall'] = alphaCcePreInstall;
    }
    public get alphaCcePreInstall(): string | undefined {
        return this['alpha.cce/preInstall'];
    }
    public withAlphaCcePostInstall(alphaCcePostInstall: string): NodeExtendParam {
        this['alpha.cce/postInstall'] = alphaCcePostInstall;
        return this;
    }
    public set alphaCcePostInstall(alphaCcePostInstall: string  | undefined) {
        this['alpha.cce/postInstall'] = alphaCcePostInstall;
    }
    public get alphaCcePostInstall(): string | undefined {
        return this['alpha.cce/postInstall'];
    }
    public withAlphaCceNodeImageID(alphaCceNodeImageID: string): NodeExtendParam {
        this['alpha.cce/NodeImageID'] = alphaCceNodeImageID;
        return this;
    }
    public set alphaCceNodeImageID(alphaCceNodeImageID: string  | undefined) {
        this['alpha.cce/NodeImageID'] = alphaCceNodeImageID;
    }
    public get alphaCceNodeImageID(): string | undefined {
        return this['alpha.cce/NodeImageID'];
    }
    public withEnabledCESMonitoring(enabledCESMonitoring: boolean): NodeExtendParam {
        this['enabledCESMonitoring'] = enabledCESMonitoring;
        return this;
    }
    public withChargingMode(chargingMode: number): NodeExtendParam {
        this['chargingMode'] = chargingMode;
        return this;
    }
    public withMarketType(marketType: NodeExtendParamMarketTypeEnum | string): NodeExtendParam {
        this['marketType'] = marketType;
        return this;
    }
    public withSpotPrice(spotPrice: string): NodeExtendParam {
        this['spotPrice'] = spotPrice;
        return this;
    }
    public withAgencyName(agencyName: string): NodeExtendParam {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withKubeReservedMem(kubeReservedMem: number): NodeExtendParam {
        this['kubeReservedMem'] = kubeReservedMem;
        return this;
    }
    public withSystemReservedMem(systemReservedMem: number): NodeExtendParam {
        this['systemReservedMem'] = systemReservedMem;
        return this;
    }
    public withKubeReservedCpu(kubeReservedCpu: number): NodeExtendParam {
        this['kubeReservedCpu'] = kubeReservedCpu;
        return this;
    }
    public withSystemReservedCpu(systemReservedCpu: number): NodeExtendParam {
        this['systemReservedCpu'] = systemReservedCpu;
        return this;
    }
    public withKubeReservedPid(kubeReservedPid: number): NodeExtendParam {
        this['kubeReservedPid'] = kubeReservedPid;
        return this;
    }
    public withSystemReservedPid(systemReservedPid: number): NodeExtendParam {
        this['systemReservedPid'] = systemReservedPid;
        return this;
    }
    public withKubeReservedStorage(kubeReservedStorage: number): NodeExtendParam {
        this['kubeReservedStorage'] = kubeReservedStorage;
        return this;
    }
    public withSystemReservedStorage(systemReservedStorage: number): NodeExtendParam {
        this['systemReservedStorage'] = systemReservedStorage;
        return this;
    }
    public withInitNodePassword(initNodePassword: string): NodeExtendParam {
        this['init-node-password'] = initNodePassword;
        return this;
    }
    public set initNodePassword(initNodePassword: string  | undefined) {
        this['init-node-password'] = initNodePassword;
    }
    public get initNodePassword(): string | undefined {
        return this['init-node-password'];
    }
    public withSecurityReinforcementType(securityReinforcementType: NodeExtendParamSecurityReinforcementTypeEnum | string): NodeExtendParam {
        this['securityReinforcementType'] = securityReinforcementType;
        return this;
    }
    public withServerMetadataHttpTokens(serverMetadataHttpTokens: string): NodeExtendParam {
        this['serverMetadataHttpTokens'] = serverMetadataHttpTokens;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum NodeExtendParamMarketTypeEnum {
    SPOT = 'spot'
}
/**
    * @export
    * @enum {string}
    */
export enum NodeExtendParamSecurityReinforcementTypeEnum {
    NULL = 'null',
    CYBERSECURITY = 'cybersecurity'
}
