import { InternalAccess } from './InternalAccess';
import { PortConfig } from './PortConfig';
import { ServiceSecretResponse } from './ServiceSecretResponse';
import { UpgradeConfigResponse } from './UpgradeConfigResponse';


export class AdvancedConfigResponse {
    private 'deploy_timeout_minutes'?: number;
    private 'upgrade_config'?: UpgradeConfigResponse;
    private 'service_secret'?: ServiceSecretResponse;
    private 'dynamic_routing_enable'?: boolean;
    public strategy?: string;
    private 'metric_api_scheme'?: string;
    private 'metric_api_port'?: string;
    private 'metric_api_path'?: string;
    private 'ems_enable'?: boolean;
    private 'custom_metrics_path'?: string;
    private 'mooncake_enable'?: boolean;
    public port?: number;
    public protocol?: string;
    private 'network_isolation_enable'?: boolean;
    public ports?: Array<PortConfig>;
    private 'internal_access'?: InternalAccess;
    public constructor() { 
    }
    public withDeployTimeoutMinutes(deployTimeoutMinutes: number): AdvancedConfigResponse {
        this['deploy_timeout_minutes'] = deployTimeoutMinutes;
        return this;
    }
    public set deployTimeoutMinutes(deployTimeoutMinutes: number  | undefined) {
        this['deploy_timeout_minutes'] = deployTimeoutMinutes;
    }
    public get deployTimeoutMinutes(): number | undefined {
        return this['deploy_timeout_minutes'];
    }
    public withUpgradeConfig(upgradeConfig: UpgradeConfigResponse): AdvancedConfigResponse {
        this['upgrade_config'] = upgradeConfig;
        return this;
    }
    public set upgradeConfig(upgradeConfig: UpgradeConfigResponse  | undefined) {
        this['upgrade_config'] = upgradeConfig;
    }
    public get upgradeConfig(): UpgradeConfigResponse | undefined {
        return this['upgrade_config'];
    }
    public withServiceSecret(serviceSecret: ServiceSecretResponse): AdvancedConfigResponse {
        this['service_secret'] = serviceSecret;
        return this;
    }
    public set serviceSecret(serviceSecret: ServiceSecretResponse  | undefined) {
        this['service_secret'] = serviceSecret;
    }
    public get serviceSecret(): ServiceSecretResponse | undefined {
        return this['service_secret'];
    }
    public withDynamicRoutingEnable(dynamicRoutingEnable: boolean): AdvancedConfigResponse {
        this['dynamic_routing_enable'] = dynamicRoutingEnable;
        return this;
    }
    public set dynamicRoutingEnable(dynamicRoutingEnable: boolean  | undefined) {
        this['dynamic_routing_enable'] = dynamicRoutingEnable;
    }
    public get dynamicRoutingEnable(): boolean | undefined {
        return this['dynamic_routing_enable'];
    }
    public withStrategy(strategy: string): AdvancedConfigResponse {
        this['strategy'] = strategy;
        return this;
    }
    public withMetricApiScheme(metricApiScheme: string): AdvancedConfigResponse {
        this['metric_api_scheme'] = metricApiScheme;
        return this;
    }
    public set metricApiScheme(metricApiScheme: string  | undefined) {
        this['metric_api_scheme'] = metricApiScheme;
    }
    public get metricApiScheme(): string | undefined {
        return this['metric_api_scheme'];
    }
    public withMetricApiPort(metricApiPort: string): AdvancedConfigResponse {
        this['metric_api_port'] = metricApiPort;
        return this;
    }
    public set metricApiPort(metricApiPort: string  | undefined) {
        this['metric_api_port'] = metricApiPort;
    }
    public get metricApiPort(): string | undefined {
        return this['metric_api_port'];
    }
    public withMetricApiPath(metricApiPath: string): AdvancedConfigResponse {
        this['metric_api_path'] = metricApiPath;
        return this;
    }
    public set metricApiPath(metricApiPath: string  | undefined) {
        this['metric_api_path'] = metricApiPath;
    }
    public get metricApiPath(): string | undefined {
        return this['metric_api_path'];
    }
    public withEmsEnable(emsEnable: boolean): AdvancedConfigResponse {
        this['ems_enable'] = emsEnable;
        return this;
    }
    public set emsEnable(emsEnable: boolean  | undefined) {
        this['ems_enable'] = emsEnable;
    }
    public get emsEnable(): boolean | undefined {
        return this['ems_enable'];
    }
    public withCustomMetricsPath(customMetricsPath: string): AdvancedConfigResponse {
        this['custom_metrics_path'] = customMetricsPath;
        return this;
    }
    public set customMetricsPath(customMetricsPath: string  | undefined) {
        this['custom_metrics_path'] = customMetricsPath;
    }
    public get customMetricsPath(): string | undefined {
        return this['custom_metrics_path'];
    }
    public withMooncakeEnable(mooncakeEnable: boolean): AdvancedConfigResponse {
        this['mooncake_enable'] = mooncakeEnable;
        return this;
    }
    public set mooncakeEnable(mooncakeEnable: boolean  | undefined) {
        this['mooncake_enable'] = mooncakeEnable;
    }
    public get mooncakeEnable(): boolean | undefined {
        return this['mooncake_enable'];
    }
    public withPort(port: number): AdvancedConfigResponse {
        this['port'] = port;
        return this;
    }
    public withProtocol(protocol: string): AdvancedConfigResponse {
        this['protocol'] = protocol;
        return this;
    }
    public withNetworkIsolationEnable(networkIsolationEnable: boolean): AdvancedConfigResponse {
        this['network_isolation_enable'] = networkIsolationEnable;
        return this;
    }
    public set networkIsolationEnable(networkIsolationEnable: boolean  | undefined) {
        this['network_isolation_enable'] = networkIsolationEnable;
    }
    public get networkIsolationEnable(): boolean | undefined {
        return this['network_isolation_enable'];
    }
    public withPorts(ports: Array<PortConfig>): AdvancedConfigResponse {
        this['ports'] = ports;
        return this;
    }
    public withInternalAccess(internalAccess: InternalAccess): AdvancedConfigResponse {
        this['internal_access'] = internalAccess;
        return this;
    }
    public set internalAccess(internalAccess: InternalAccess  | undefined) {
        this['internal_access'] = internalAccess;
    }
    public get internalAccess(): InternalAccess | undefined {
        return this['internal_access'];
    }
}