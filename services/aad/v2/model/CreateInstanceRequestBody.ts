

export class CreateInstanceRequestBody {
    private 'ip_type'?: number;
    private 'resource_region'?: string;
    private 'basic_bandwidth'?: number;
    private 'elastic_bandwidth'?: number;
    private 'protection_package'?: string;
    private 'instance_access_type'?: string;
    private 'protected_domain'?: number;
    private 'forwarding_rule'?: number;
    private 'basic_qps'?: number;
    public duration?: number;
    public amount?: number;
    private 'instance_name'?: string;
    private 'service_bandwidth'?: number;
    private 'period_type'?: number;
    private 'enterprise_project_id'?: string;
    private 'elastic_service_bandwidth_type'?: number;
    private 'elastic_service_bandwidth'?: number;
    public constructor(ipType?: number, resourceRegion?: string, instanceAccessType?: string, duration?: number, amount?: number, instanceName?: string, serviceBandwidth?: number, periodType?: number) { 
        this['ip_type'] = ipType;
        this['resource_region'] = resourceRegion;
        this['instance_access_type'] = instanceAccessType;
        this['duration'] = duration;
        this['amount'] = amount;
        this['instance_name'] = instanceName;
        this['service_bandwidth'] = serviceBandwidth;
        this['period_type'] = periodType;
    }
    public withIpType(ipType: number): CreateInstanceRequestBody {
        this['ip_type'] = ipType;
        return this;
    }
    public set ipType(ipType: number  | undefined) {
        this['ip_type'] = ipType;
    }
    public get ipType(): number | undefined {
        return this['ip_type'];
    }
    public withResourceRegion(resourceRegion: string): CreateInstanceRequestBody {
        this['resource_region'] = resourceRegion;
        return this;
    }
    public set resourceRegion(resourceRegion: string  | undefined) {
        this['resource_region'] = resourceRegion;
    }
    public get resourceRegion(): string | undefined {
        return this['resource_region'];
    }
    public withBasicBandwidth(basicBandwidth: number): CreateInstanceRequestBody {
        this['basic_bandwidth'] = basicBandwidth;
        return this;
    }
    public set basicBandwidth(basicBandwidth: number  | undefined) {
        this['basic_bandwidth'] = basicBandwidth;
    }
    public get basicBandwidth(): number | undefined {
        return this['basic_bandwidth'];
    }
    public withElasticBandwidth(elasticBandwidth: number): CreateInstanceRequestBody {
        this['elastic_bandwidth'] = elasticBandwidth;
        return this;
    }
    public set elasticBandwidth(elasticBandwidth: number  | undefined) {
        this['elastic_bandwidth'] = elasticBandwidth;
    }
    public get elasticBandwidth(): number | undefined {
        return this['elastic_bandwidth'];
    }
    public withProtectionPackage(protectionPackage: string): CreateInstanceRequestBody {
        this['protection_package'] = protectionPackage;
        return this;
    }
    public set protectionPackage(protectionPackage: string  | undefined) {
        this['protection_package'] = protectionPackage;
    }
    public get protectionPackage(): string | undefined {
        return this['protection_package'];
    }
    public withInstanceAccessType(instanceAccessType: string): CreateInstanceRequestBody {
        this['instance_access_type'] = instanceAccessType;
        return this;
    }
    public set instanceAccessType(instanceAccessType: string  | undefined) {
        this['instance_access_type'] = instanceAccessType;
    }
    public get instanceAccessType(): string | undefined {
        return this['instance_access_type'];
    }
    public withProtectedDomain(protectedDomain: number): CreateInstanceRequestBody {
        this['protected_domain'] = protectedDomain;
        return this;
    }
    public set protectedDomain(protectedDomain: number  | undefined) {
        this['protected_domain'] = protectedDomain;
    }
    public get protectedDomain(): number | undefined {
        return this['protected_domain'];
    }
    public withForwardingRule(forwardingRule: number): CreateInstanceRequestBody {
        this['forwarding_rule'] = forwardingRule;
        return this;
    }
    public set forwardingRule(forwardingRule: number  | undefined) {
        this['forwarding_rule'] = forwardingRule;
    }
    public get forwardingRule(): number | undefined {
        return this['forwarding_rule'];
    }
    public withBasicQps(basicQps: number): CreateInstanceRequestBody {
        this['basic_qps'] = basicQps;
        return this;
    }
    public set basicQps(basicQps: number  | undefined) {
        this['basic_qps'] = basicQps;
    }
    public get basicQps(): number | undefined {
        return this['basic_qps'];
    }
    public withDuration(duration: number): CreateInstanceRequestBody {
        this['duration'] = duration;
        return this;
    }
    public withAmount(amount: number): CreateInstanceRequestBody {
        this['amount'] = amount;
        return this;
    }
    public withInstanceName(instanceName: string): CreateInstanceRequestBody {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withServiceBandwidth(serviceBandwidth: number): CreateInstanceRequestBody {
        this['service_bandwidth'] = serviceBandwidth;
        return this;
    }
    public set serviceBandwidth(serviceBandwidth: number  | undefined) {
        this['service_bandwidth'] = serviceBandwidth;
    }
    public get serviceBandwidth(): number | undefined {
        return this['service_bandwidth'];
    }
    public withPeriodType(periodType: number): CreateInstanceRequestBody {
        this['period_type'] = periodType;
        return this;
    }
    public set periodType(periodType: number  | undefined) {
        this['period_type'] = periodType;
    }
    public get periodType(): number | undefined {
        return this['period_type'];
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): CreateInstanceRequestBody {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withElasticServiceBandwidthType(elasticServiceBandwidthType: number): CreateInstanceRequestBody {
        this['elastic_service_bandwidth_type'] = elasticServiceBandwidthType;
        return this;
    }
    public set elasticServiceBandwidthType(elasticServiceBandwidthType: number  | undefined) {
        this['elastic_service_bandwidth_type'] = elasticServiceBandwidthType;
    }
    public get elasticServiceBandwidthType(): number | undefined {
        return this['elastic_service_bandwidth_type'];
    }
    public withElasticServiceBandwidth(elasticServiceBandwidth: number): CreateInstanceRequestBody {
        this['elastic_service_bandwidth'] = elasticServiceBandwidth;
        return this;
    }
    public set elasticServiceBandwidth(elasticServiceBandwidth: number  | undefined) {
        this['elastic_service_bandwidth'] = elasticServiceBandwidth;
    }
    public get elasticServiceBandwidth(): number | undefined {
        return this['elastic_service_bandwidth'];
    }
}