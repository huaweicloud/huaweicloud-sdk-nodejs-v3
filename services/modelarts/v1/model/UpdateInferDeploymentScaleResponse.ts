import { AdvancedConfigResponse } from './AdvancedConfigResponse';
import { DeploymentTaskLimit } from './DeploymentTaskLimit';
import { FrozenInfo } from './FrozenInfo';
import { GroupModel } from './GroupModel';
import { UnitConfig } from './UnitConfig';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateInferDeploymentScaleResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    private 'deployment_name'?: string;
    private 'infer_name'?: string;
    public description?: string;
    private 'pool_id'?: string;
    public framework?: string;
    public version?: string;
    private 'version_id'?: string;
    private 'version_count'?: number;
    public count?: number;
    public weight?: number;
    public priority?: number;
    private 'secret_type'?: string;
    private 'secret_name'?: string;
    public status?: string;
    private 'deploy_type'?: string;
    private 'workload_type'?: string;
    private 'high_avail_switch'?: boolean;
    private 'system_log_dump_enable'?: boolean;
    private 'schedule_strategy'?: string;
    private 'unit_configs'?: Array<UnitConfig>;
    public model?: GroupModel;
    private 'advanced_config'?: AdvancedConfigResponse;
    private 'mirror_traffic_enable'?: boolean;
    private 'mirror_traffic_weight'?: number;
    private 'user_name'?: string;
    private 'agency_name'?: string;
    private 'last_used_time'?: Date;
    private 'deployment_task_limit'?: DeploymentTaskLimit;
    private 'frozen_infos'?: Array<FrozenInfo>;
    private 'create_at'?: number;
    private 'update_at'?: number;
    private 'async_scheduling'?: boolean;
    private 'scheduler_order'?: string;
    public constructor() { 
        super();
    }
    public withId(id: string): UpdateInferDeploymentScaleResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): UpdateInferDeploymentScaleResponse {
        this['name'] = name;
        return this;
    }
    public withDeploymentName(deploymentName: string): UpdateInferDeploymentScaleResponse {
        this['deployment_name'] = deploymentName;
        return this;
    }
    public set deploymentName(deploymentName: string  | undefined) {
        this['deployment_name'] = deploymentName;
    }
    public get deploymentName(): string | undefined {
        return this['deployment_name'];
    }
    public withInferName(inferName: string): UpdateInferDeploymentScaleResponse {
        this['infer_name'] = inferName;
        return this;
    }
    public set inferName(inferName: string  | undefined) {
        this['infer_name'] = inferName;
    }
    public get inferName(): string | undefined {
        return this['infer_name'];
    }
    public withDescription(description: string): UpdateInferDeploymentScaleResponse {
        this['description'] = description;
        return this;
    }
    public withPoolId(poolId: string): UpdateInferDeploymentScaleResponse {
        this['pool_id'] = poolId;
        return this;
    }
    public set poolId(poolId: string  | undefined) {
        this['pool_id'] = poolId;
    }
    public get poolId(): string | undefined {
        return this['pool_id'];
    }
    public withFramework(framework: string): UpdateInferDeploymentScaleResponse {
        this['framework'] = framework;
        return this;
    }
    public withVersion(version: string): UpdateInferDeploymentScaleResponse {
        this['version'] = version;
        return this;
    }
    public withVersionId(versionId: string): UpdateInferDeploymentScaleResponse {
        this['version_id'] = versionId;
        return this;
    }
    public set versionId(versionId: string  | undefined) {
        this['version_id'] = versionId;
    }
    public get versionId(): string | undefined {
        return this['version_id'];
    }
    public withVersionCount(versionCount: number): UpdateInferDeploymentScaleResponse {
        this['version_count'] = versionCount;
        return this;
    }
    public set versionCount(versionCount: number  | undefined) {
        this['version_count'] = versionCount;
    }
    public get versionCount(): number | undefined {
        return this['version_count'];
    }
    public withCount(count: number): UpdateInferDeploymentScaleResponse {
        this['count'] = count;
        return this;
    }
    public withWeight(weight: number): UpdateInferDeploymentScaleResponse {
        this['weight'] = weight;
        return this;
    }
    public withPriority(priority: number): UpdateInferDeploymentScaleResponse {
        this['priority'] = priority;
        return this;
    }
    public withSecretType(secretType: string): UpdateInferDeploymentScaleResponse {
        this['secret_type'] = secretType;
        return this;
    }
    public set secretType(secretType: string  | undefined) {
        this['secret_type'] = secretType;
    }
    public get secretType(): string | undefined {
        return this['secret_type'];
    }
    public withSecretName(secretName: string): UpdateInferDeploymentScaleResponse {
        this['secret_name'] = secretName;
        return this;
    }
    public set secretName(secretName: string  | undefined) {
        this['secret_name'] = secretName;
    }
    public get secretName(): string | undefined {
        return this['secret_name'];
    }
    public withStatus(status: string): UpdateInferDeploymentScaleResponse {
        this['status'] = status;
        return this;
    }
    public withDeployType(deployType: string): UpdateInferDeploymentScaleResponse {
        this['deploy_type'] = deployType;
        return this;
    }
    public set deployType(deployType: string  | undefined) {
        this['deploy_type'] = deployType;
    }
    public get deployType(): string | undefined {
        return this['deploy_type'];
    }
    public withWorkloadType(workloadType: string): UpdateInferDeploymentScaleResponse {
        this['workload_type'] = workloadType;
        return this;
    }
    public set workloadType(workloadType: string  | undefined) {
        this['workload_type'] = workloadType;
    }
    public get workloadType(): string | undefined {
        return this['workload_type'];
    }
    public withHighAvailSwitch(highAvailSwitch: boolean): UpdateInferDeploymentScaleResponse {
        this['high_avail_switch'] = highAvailSwitch;
        return this;
    }
    public set highAvailSwitch(highAvailSwitch: boolean  | undefined) {
        this['high_avail_switch'] = highAvailSwitch;
    }
    public get highAvailSwitch(): boolean | undefined {
        return this['high_avail_switch'];
    }
    public withSystemLogDumpEnable(systemLogDumpEnable: boolean): UpdateInferDeploymentScaleResponse {
        this['system_log_dump_enable'] = systemLogDumpEnable;
        return this;
    }
    public set systemLogDumpEnable(systemLogDumpEnable: boolean  | undefined) {
        this['system_log_dump_enable'] = systemLogDumpEnable;
    }
    public get systemLogDumpEnable(): boolean | undefined {
        return this['system_log_dump_enable'];
    }
    public withScheduleStrategy(scheduleStrategy: string): UpdateInferDeploymentScaleResponse {
        this['schedule_strategy'] = scheduleStrategy;
        return this;
    }
    public set scheduleStrategy(scheduleStrategy: string  | undefined) {
        this['schedule_strategy'] = scheduleStrategy;
    }
    public get scheduleStrategy(): string | undefined {
        return this['schedule_strategy'];
    }
    public withUnitConfigs(unitConfigs: Array<UnitConfig>): UpdateInferDeploymentScaleResponse {
        this['unit_configs'] = unitConfigs;
        return this;
    }
    public set unitConfigs(unitConfigs: Array<UnitConfig>  | undefined) {
        this['unit_configs'] = unitConfigs;
    }
    public get unitConfigs(): Array<UnitConfig> | undefined {
        return this['unit_configs'];
    }
    public withModel(model: GroupModel): UpdateInferDeploymentScaleResponse {
        this['model'] = model;
        return this;
    }
    public withAdvancedConfig(advancedConfig: AdvancedConfigResponse): UpdateInferDeploymentScaleResponse {
        this['advanced_config'] = advancedConfig;
        return this;
    }
    public set advancedConfig(advancedConfig: AdvancedConfigResponse  | undefined) {
        this['advanced_config'] = advancedConfig;
    }
    public get advancedConfig(): AdvancedConfigResponse | undefined {
        return this['advanced_config'];
    }
    public withMirrorTrafficEnable(mirrorTrafficEnable: boolean): UpdateInferDeploymentScaleResponse {
        this['mirror_traffic_enable'] = mirrorTrafficEnable;
        return this;
    }
    public set mirrorTrafficEnable(mirrorTrafficEnable: boolean  | undefined) {
        this['mirror_traffic_enable'] = mirrorTrafficEnable;
    }
    public get mirrorTrafficEnable(): boolean | undefined {
        return this['mirror_traffic_enable'];
    }
    public withMirrorTrafficWeight(mirrorTrafficWeight: number): UpdateInferDeploymentScaleResponse {
        this['mirror_traffic_weight'] = mirrorTrafficWeight;
        return this;
    }
    public set mirrorTrafficWeight(mirrorTrafficWeight: number  | undefined) {
        this['mirror_traffic_weight'] = mirrorTrafficWeight;
    }
    public get mirrorTrafficWeight(): number | undefined {
        return this['mirror_traffic_weight'];
    }
    public withUserName(userName: string): UpdateInferDeploymentScaleResponse {
        this['user_name'] = userName;
        return this;
    }
    public set userName(userName: string  | undefined) {
        this['user_name'] = userName;
    }
    public get userName(): string | undefined {
        return this['user_name'];
    }
    public withAgencyName(agencyName: string): UpdateInferDeploymentScaleResponse {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withLastUsedTime(lastUsedTime: Date): UpdateInferDeploymentScaleResponse {
        this['last_used_time'] = lastUsedTime;
        return this;
    }
    public set lastUsedTime(lastUsedTime: Date  | undefined) {
        this['last_used_time'] = lastUsedTime;
    }
    public get lastUsedTime(): Date | undefined {
        return this['last_used_time'];
    }
    public withDeploymentTaskLimit(deploymentTaskLimit: DeploymentTaskLimit): UpdateInferDeploymentScaleResponse {
        this['deployment_task_limit'] = deploymentTaskLimit;
        return this;
    }
    public set deploymentTaskLimit(deploymentTaskLimit: DeploymentTaskLimit  | undefined) {
        this['deployment_task_limit'] = deploymentTaskLimit;
    }
    public get deploymentTaskLimit(): DeploymentTaskLimit | undefined {
        return this['deployment_task_limit'];
    }
    public withFrozenInfos(frozenInfos: Array<FrozenInfo>): UpdateInferDeploymentScaleResponse {
        this['frozen_infos'] = frozenInfos;
        return this;
    }
    public set frozenInfos(frozenInfos: Array<FrozenInfo>  | undefined) {
        this['frozen_infos'] = frozenInfos;
    }
    public get frozenInfos(): Array<FrozenInfo> | undefined {
        return this['frozen_infos'];
    }
    public withCreateAt(createAt: number): UpdateInferDeploymentScaleResponse {
        this['create_at'] = createAt;
        return this;
    }
    public set createAt(createAt: number  | undefined) {
        this['create_at'] = createAt;
    }
    public get createAt(): number | undefined {
        return this['create_at'];
    }
    public withUpdateAt(updateAt: number): UpdateInferDeploymentScaleResponse {
        this['update_at'] = updateAt;
        return this;
    }
    public set updateAt(updateAt: number  | undefined) {
        this['update_at'] = updateAt;
    }
    public get updateAt(): number | undefined {
        return this['update_at'];
    }
    public withAsyncScheduling(asyncScheduling: boolean): UpdateInferDeploymentScaleResponse {
        this['async_scheduling'] = asyncScheduling;
        return this;
    }
    public set asyncScheduling(asyncScheduling: boolean  | undefined) {
        this['async_scheduling'] = asyncScheduling;
    }
    public get asyncScheduling(): boolean | undefined {
        return this['async_scheduling'];
    }
    public withSchedulerOrder(schedulerOrder: string): UpdateInferDeploymentScaleResponse {
        this['scheduler_order'] = schedulerOrder;
        return this;
    }
    public set schedulerOrder(schedulerOrder: string  | undefined) {
        this['scheduler_order'] = schedulerOrder;
    }
    public get schedulerOrder(): string | undefined {
        return this['scheduler_order'];
    }
}