import { HcClient } from "@huaweicloud/huaweicloud-sdk-core/HcClient";
import { ClientBuilder } from "@huaweicloud/huaweicloud-sdk-core/ClientBuilder";
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

import { ActionInfo } from './model/ActionInfo';
import { AdminUserInfoReq } from './model/AdminUserInfoReq';
import { ApiVersion } from './model/ApiVersion';
import { ApplicableInstance } from './model/ApplicableInstance';
import { ApplyHistory } from './model/ApplyHistory';
import { AvailableDnInstance } from './model/AvailableDnInstance';
import { AvailableZone } from './model/AvailableZone';
import { BackupInfo } from './model/BackupInfo';
import { BatchDeleteNodesRequest } from './model/BatchDeleteNodesRequest';
import { BatchDeleteNodesResponse } from './model/BatchDeleteNodesResponse';
import { BatchModifyReadAndWriteStrategyRequest } from './model/BatchModifyReadAndWriteStrategyRequest';
import { BatchModifyReadWriteStrategyRequest } from './model/BatchModifyReadWriteStrategyRequest';
import { BatchModifyReadWriteStrategyResponse } from './model/BatchModifyReadWriteStrategyResponse';
import { BindEipOpenRequest } from './model/BindEipOpenRequest';
import { BindEipRequest } from './model/BindEipRequest';
import { BindEipResponse } from './model/BindEipResponse';
import { CancelMigrationRequest } from './model/CancelMigrationRequest';
import { CancelMigrationResponse } from './model/CancelMigrationResponse';
import { ChangeDatabaseVersionRequest } from './model/ChangeDatabaseVersionRequest';
import { ChangeDatabaseVersionResponse } from './model/ChangeDatabaseVersionResponse';
import { ChangeRelatedDnsReq } from './model/ChangeRelatedDnsReq';
import { ChangeRelatedDnsRequest } from './model/ChangeRelatedDnsRequest';
import { ChangeRelatedDnsResponse } from './model/ChangeRelatedDnsResponse';
import { ChangeStrategyRequest } from './model/ChangeStrategyRequest';
import { ChangeStrategyResponse } from './model/ChangeStrategyResponse';
import { ChargeInfo } from './model/ChargeInfo';
import { CheckDataNodeConnectionRequest } from './model/CheckDataNodeConnectionRequest';
import { CheckDataNodeConnectionResponse } from './model/CheckDataNodeConnectionResponse';
import { CheckMigrateLogicDbRequest } from './model/CheckMigrateLogicDbRequest';
import { CheckMigrateLogicDbResponse } from './model/CheckMigrateLogicDbResponse';
import { CheckPreliminaryResultsRequest } from './model/CheckPreliminaryResultsRequest';
import { CheckPreliminaryResultsResponse } from './model/CheckPreliminaryResultsResponse';
import { CheckRdsConnectionResqVO } from './model/CheckRdsConnectionResqVO';
import { CleanMigrationRequest } from './model/CleanMigrationRequest';
import { CleanMigrationResponse } from './model/CleanMigrationResponse';
import { CompareParameterGroupsRequest } from './model/CompareParameterGroupsRequest';
import { CompareParameterGroupsResponse } from './model/CompareParameterGroupsResponse';
import { ComputeFlavorGroupsInfo } from './model/ComputeFlavorGroupsInfo';
import { ComputeFlavors } from './model/ComputeFlavors';
import { ConfigSqlBlacklistReqV3VO } from './model/ConfigSqlBlacklistReqV3VO';
import { ConfigurationCopyReqV3 } from './model/ConfigurationCopyReqV3';
import { ConfigurationDiffReqV3 } from './model/ConfigurationDiffReqV3';
import { ConfigurationInfo } from './model/ConfigurationInfo';
import { ConfigurationParameter } from './model/ConfigurationParameter';
import { ConfigurationParameterList } from './model/ConfigurationParameterList';
import { ConfigurationUpdateReqV3 } from './model/ConfigurationUpdateReqV3';
import { CopyConfigurationRequest } from './model/CopyConfigurationRequest';
import { CopyConfigurationResponse } from './model/CopyConfigurationResponse';
import { CreateConfigurationRequest } from './model/CreateConfigurationRequest';
import { CreateDatabaseDetail } from './model/CreateDatabaseDetail';
import { CreateDatabaseDetailResponses } from './model/CreateDatabaseDetailResponses';
import { CreateDatabaseReq } from './model/CreateDatabaseReq';
import { CreateDatabaseRequest } from './model/CreateDatabaseRequest';
import { CreateDatabaseResponse } from './model/CreateDatabaseResponse';
import { CreateDdmConfigurationsRequest } from './model/CreateDdmConfigurationsRequest';
import { CreateDdmConfigurationsResponse } from './model/CreateDdmConfigurationsResponse';
import { CreateDdmDatabaseRequest } from './model/CreateDdmDatabaseRequest';
import { CreateDdmDatabaseRequestBody } from './model/CreateDdmDatabaseRequestBody';
import { CreateDdmDatabaseResponse } from './model/CreateDdmDatabaseResponse';
import { CreateDdmInstanceReq } from './model/CreateDdmInstanceReq';
import { CreateDdmInstanceRequest } from './model/CreateDdmInstanceRequest';
import { CreateDdmInstanceResponse } from './model/CreateDdmInstanceResponse';
import { CreateDdmUserRequest } from './model/CreateDdmUserRequest';
import { CreateDdmUserResponse } from './model/CreateDdmUserResponse';
import { CreateGroupRequest } from './model/CreateGroupRequest';
import { CreateGroupRequestBody } from './model/CreateGroupRequestBody';
import { CreateGroupResponse } from './model/CreateGroupResponse';
import { CreateInstanceDetail } from './model/CreateInstanceDetail';
import { CreateInstanceExtendParam } from './model/CreateInstanceExtendParam';
import { CreateInstanceReq } from './model/CreateInstanceReq';
import { CreateInstanceRequest } from './model/CreateInstanceRequest';
import { CreateInstanceResponse } from './model/CreateInstanceResponse';
import { CreateUserRelatedLogicDbV3 } from './model/CreateUserRelatedLogicDbV3';
import { CreateUserRequestV3 } from './model/CreateUserRequestV3';
import { CreateUsersDatabases } from './model/CreateUsersDatabases';
import { CreateUsersDetailResponses } from './model/CreateUsersDetailResponses';
import { CreateUsersInfo } from './model/CreateUsersInfo';
import { CreateUsersReq } from './model/CreateUsersReq';
import { CreateUsersRequest } from './model/CreateUsersRequest';
import { CreateUsersResponse } from './model/CreateUsersResponse';
import { CustomerInstanceVO } from './model/CustomerInstanceVO';
import { DDMInstance4Restore } from './model/DDMInstance4Restore';
import { DNInstance } from './model/DNInstance';
import { DataNode } from './model/DataNode';
import { DataNodeRelation } from './model/DataNodeRelation';
import { DataNodes } from './model/DataNodes';
import { DatabaseDnInstances } from './model/DatabaseDnInstances';
import { DatabaseInstabcesParam } from './model/DatabaseInstabcesParam';
import { DatabaseVersionRequest } from './model/DatabaseVersionRequest';
import { DdmGroupInfo } from './model/DdmGroupInfo';
import { DdmNodeInfo } from './model/DdmNodeInfo';
import { DeleteBackupRequest } from './model/DeleteBackupRequest';
import { DeleteBackupResponse } from './model/DeleteBackupResponse';
import { DeleteConfigurationRequest } from './model/DeleteConfigurationRequest';
import { DeleteConfigurationResponse } from './model/DeleteConfigurationResponse';
import { DeleteDatabaseRequest } from './model/DeleteDatabaseRequest';
import { DeleteDatabaseResponse } from './model/DeleteDatabaseResponse';
import { DeleteDdmDatabaseRequest } from './model/DeleteDdmDatabaseRequest';
import { DeleteDdmDatabaseResponse } from './model/DeleteDdmDatabaseResponse';
import { DeleteDdmInstanceRequest } from './model/DeleteDdmInstanceRequest';
import { DeleteDdmInstanceResponse } from './model/DeleteDdmInstanceResponse';
import { DeleteDdmUserRequest } from './model/DeleteDdmUserRequest';
import { DeleteDdmUserResponse } from './model/DeleteDdmUserResponse';
import { DeleteGroupRequest } from './model/DeleteGroupRequest';
import { DeleteGroupResponse } from './model/DeleteGroupResponse';
import { DeleteInstanceRequest } from './model/DeleteInstanceRequest';
import { DeleteInstanceResponse } from './model/DeleteInstanceResponse';
import { DeleteNodesRequest } from './model/DeleteNodesRequest';
import { DeleteNodesResponse } from './model/DeleteNodesResponse';
import { DeleteUserRequest } from './model/DeleteUserRequest';
import { DeleteUserResponse } from './model/DeleteUserResponse';
import { DnInstanceInfo } from './model/DnInstanceInfo';
import { DownloadSchemaMetadataRequest } from './model/DownloadSchemaMetadataRequest';
import { DownloadSchemaMetadataResponse } from './model/DownloadSchemaMetadataResponse';
import { ESDBSlowSqlTemplateItem } from './model/ESDBSlowSqlTemplateItem';
import { ElbIpGroupOpsReq } from './model/ElbIpGroupOpsReq';
import { EngineGroupInfo } from './model/EngineGroupInfo';
import { EngineGroupsInfo } from './model/EngineGroupsInfo';
import { EnlargeNodeInfo } from './model/EnlargeNodeInfo';
import { EnlargeRequest } from './model/EnlargeRequest';
import { ErrorResponse } from './model/ErrorResponse';
import { EsdbCheckRdsConnectionRequestV3 } from './model/EsdbCheckRdsConnectionRequestV3';
import { EsdbCheckRdsConnectionsRequestV3 } from './model/EsdbCheckRdsConnectionsRequestV3';
import { ExecuteKillLogicalProcessesRequest } from './model/ExecuteKillLogicalProcessesRequest';
import { ExecuteKillLogicalProcessesResponse } from './model/ExecuteKillLogicalProcessesResponse';
import { ExecuteKillPhysicalProcessesRequest } from './model/ExecuteKillPhysicalProcessesRequest';
import { ExecuteKillPhysicalProcessesResponse } from './model/ExecuteKillPhysicalProcessesResponse';
import { ExpandDdmInstanceNodesRequest } from './model/ExpandDdmInstanceNodesRequest';
import { ExpandDdmInstanceNodesRequestBody } from './model/ExpandDdmInstanceNodesRequestBody';
import { ExpandDdmInstanceNodesResponse } from './model/ExpandDdmInstanceNodesResponse';
import { ExpandInstanceNodesRequest } from './model/ExpandInstanceNodesRequest';
import { ExpandInstanceNodesResponse } from './model/ExpandInstanceNodesResponse';
import { Flavor } from './model/Flavor';
import { FlavorGroupInfo } from './model/FlavorGroupInfo';
import { GetDatabaseInfo } from './model/GetDatabaseInfo';
import { GetDatabaseResponseBean } from './model/GetDatabaseResponseBean';
import { GetDatabaseUsedRds } from './model/GetDatabaseUsedRds';
import { GetDatabases } from './model/GetDatabases';
import { GetDetailfNodesInfo } from './model/GetDetailfNodesInfo';
import { GetUsersListDetailResponses } from './model/GetUsersListDetailResponses';
import { GetUsersListDetailResponsesV3 } from './model/GetUsersListDetailResponsesV3';
import { GetUsersListdatabase } from './model/GetUsersListdatabase';
import { GetUsersListdatabaseV3 } from './model/GetUsersListdatabaseV3';
import { GroupInfo } from './model/GroupInfo';
import { GroupNodeInfo } from './model/GroupNodeInfo';
import { Instance } from './model/Instance';
import { InstanceDetail } from './model/InstanceDetail';
import { IpGroupItem } from './model/IpGroupItem';
import { JobInfo } from './model/JobInfo';
import { JobItem } from './model/JobItem';
import { KillProcessesOpenRequest } from './model/KillProcessesOpenRequest';
import { LinkInfo } from './model/LinkInfo';
import { ListApiVersionRequest } from './model/ListApiVersionRequest';
import { ListApiVersionResponse } from './model/ListApiVersionResponse';
import { ListAvailableRdsForMigrateRequest } from './model/ListAvailableRdsForMigrateRequest';
import { ListAvailableRdsForMigrateResponse } from './model/ListAvailableRdsForMigrateResponse';
import { ListAvailableRdsListRequest } from './model/ListAvailableRdsListRequest';
import { ListAvailableRdsListResponse } from './model/ListAvailableRdsListResponse';
import { ListAvailableRdsRequest } from './model/ListAvailableRdsRequest';
import { ListAvailableRdsResponse } from './model/ListAvailableRdsResponse';
import { ListBackupsRequest } from './model/ListBackupsRequest';
import { ListBackupsResponse } from './model/ListBackupsResponse';
import { ListConfigurationApplyHistoriesRequest } from './model/ListConfigurationApplyHistoriesRequest';
import { ListConfigurationApplyHistoriesResponse } from './model/ListConfigurationApplyHistoriesResponse';
import { ListDatabaseAvailableVersionsRequest } from './model/ListDatabaseAvailableVersionsRequest';
import { ListDatabaseAvailableVersionsResponse } from './model/ListDatabaseAvailableVersionsResponse';
import { ListDatabasesRequest } from './model/ListDatabasesRequest';
import { ListDatabasesResponse } from './model/ListDatabasesResponse';
import { ListDdmConfigurationsRequest } from './model/ListDdmConfigurationsRequest';
import { ListDdmConfigurationsResponse } from './model/ListDdmConfigurationsResponse';
import { ListDdmEnginesRequest } from './model/ListDdmEnginesRequest';
import { ListDdmEnginesResponse } from './model/ListDdmEnginesResponse';
import { ListDdmFlavorsRequest } from './model/ListDdmFlavorsRequest';
import { ListDdmFlavorsResponse } from './model/ListDdmFlavorsResponse';
import { ListDdmUsersRequest } from './model/ListDdmUsersRequest';
import { ListDdmUsersResponse } from './model/ListDdmUsersResponse';
import { ListDdmsRequest } from './model/ListDdmsRequest';
import { ListDdmsResponse } from './model/ListDdmsResponse';
import { ListEnginesRequest } from './model/ListEnginesRequest';
import { ListEnginesResponse } from './model/ListEnginesResponse';
import { ListFlavorsRequest } from './model/ListFlavorsRequest';
import { ListFlavorsResponse } from './model/ListFlavorsResponse';
import { ListGroupRequest } from './model/ListGroupRequest';
import { ListGroupResponse } from './model/ListGroupResponse';
import { ListInstancesConfigurationsRequest } from './model/ListInstancesConfigurationsRequest';
import { ListInstancesConfigurationsResponse } from './model/ListInstancesConfigurationsResponse';
import { ListInstancesRequest } from './model/ListInstancesRequest';
import { ListInstancesResponse } from './model/ListInstancesResponse';
import { ListNodesRequest } from './model/ListNodesRequest';
import { ListNodesResponse } from './model/ListNodesResponse';
import { ListReadWriteRatioRequest } from './model/ListReadWriteRatioRequest';
import { ListReadWriteRatioResponse } from './model/ListReadWriteRatioResponse';
import { ListSlowLogAnalysisRequest } from './model/ListSlowLogAnalysisRequest';
import { ListSlowLogAnalysisResponse } from './model/ListSlowLogAnalysisResponse';
import { ListSlowLogRequest } from './model/ListSlowLogRequest';
import { ListSlowLogResponse } from './model/ListSlowLogResponse';
import { ListSlowLogsRequest } from './model/ListSlowLogsRequest';
import { ListSlowLogsResponse } from './model/ListSlowLogsResponse';
import { ListSqlBlackRequest } from './model/ListSqlBlackRequest';
import { ListSqlBlackResponse } from './model/ListSqlBlackResponse';
import { ListTasksRequest } from './model/ListTasksRequest';
import { ListTasksResponse } from './model/ListTasksResponse';
import { ListUsersRequest } from './model/ListUsersRequest';
import { ListUsersResponse } from './model/ListUsersResponse';
import { LoadSchemaMetadataReq } from './model/LoadSchemaMetadataReq';
import { LogicalProcessInfo } from './model/LogicalProcessInfo';
import { MigrateDnInfoOpenResponse } from './model/MigrateDnInfoOpenResponse';
import { MigrateLogicDbOpenReq } from './model/MigrateLogicDbOpenReq';
import { MigrateLogicDbRequest } from './model/MigrateLogicDbRequest';
import { MigrateLogicDbResponse } from './model/MigrateLogicDbResponse';
import { MigrateResultsRequest } from './model/MigrateResultsRequest';
import { MigrateResultsResponse } from './model/MigrateResultsResponse';
import { MigrateRouteSwitchReqVO } from './model/MigrateRouteSwitchReqVO';
import { ModifyConfigurationRequest } from './model/ModifyConfigurationRequest';
import { ModifyConfigurationResponse } from './model/ModifyConfigurationResponse';
import { ModifyEipRequest } from './model/ModifyEipRequest';
import { ModifyEipResponse } from './model/ModifyEipResponse';
import { ModifyElbVipOpenReq } from './model/ModifyElbVipOpenReq';
import { ModifyInstanceNameReq } from './model/ModifyInstanceNameReq';
import { ModifyInstanceSecurityGroupReq } from './model/ModifyInstanceSecurityGroupReq';
import { ModifyReadAndWriteStrategyReq } from './model/ModifyReadAndWriteStrategyReq';
import { ModifySqlBlackListRequest } from './model/ModifySqlBlackListRequest';
import { ModifySqlBlackListResponse } from './model/ModifySqlBlackListResponse';
import { MoveTmlogFilesRequest } from './model/MoveTmlogFilesRequest';
import { MoveTmlogFilesResponse } from './model/MoveTmlogFilesResponse';
import { MoveTmlogsRequest } from './model/MoveTmlogsRequest';
import { NodeInfo } from './model/NodeInfo';
import { NodeList } from './model/NodeList';
import { ParaGroupUpdate } from './model/ParaGroupUpdate';
import { ParamGroupParameterDiffV3 } from './model/ParamGroupParameterDiffV3';
import { PhysicalProcessInfo } from './model/PhysicalProcessInfo';
import { PreCheckResult } from './model/PreCheckResult';
import { PublicIpInfo } from './model/PublicIpInfo';
import { QueryAvailableRdsList } from './model/QueryAvailableRdsList';
import { ReadOnlySwitchReq } from './model/ReadOnlySwitchReq';
import { ReadWriteRatioList } from './model/ReadWriteRatioList';
import { RebuildConfigRequest } from './model/RebuildConfigRequest';
import { RebuildConfigResponse } from './model/RebuildConfigResponse';
import { RebuildDdmConfigRequest } from './model/RebuildDdmConfigRequest';
import { RebuildDdmConfigResponse } from './model/RebuildDdmConfigResponse';
import { ReduceNodeOpenRequest } from './model/ReduceNodeOpenRequest';
import { ReduceRequest } from './model/ReduceRequest';
import { RelatedDn } from './model/RelatedDn';
import { RelatedDnVO } from './model/RelatedDnVO';
import { ResetAdministratorRequest } from './model/ResetAdministratorRequest';
import { ResetAdministratorResponse } from './model/ResetAdministratorResponse';
import { ResetDdmUserPasswordRequest } from './model/ResetDdmUserPasswordRequest';
import { ResetDdmUserPasswordResponse } from './model/ResetDdmUserPasswordResponse';
import { ResetParameterGroupRequest } from './model/ResetParameterGroupRequest';
import { ResetParameterGroupResponse } from './model/ResetParameterGroupResponse';
import { ResetUserPasswordReq } from './model/ResetUserPasswordReq';
import { ResetUserPasswordRequest } from './model/ResetUserPasswordRequest';
import { ResetUserPasswordResponse } from './model/ResetUserPasswordResponse';
import { ResetUserPasswordV3RequestBody } from './model/ResetUserPasswordV3RequestBody';
import { ResizeFlavorReq } from './model/ResizeFlavorReq';
import { ResizeFlavorRequest } from './model/ResizeFlavorRequest';
import { ResizeFlavorResponse } from './model/ResizeFlavorResponse';
import { RestarInstanceInfo } from './model/RestarInstanceInfo';
import { RestartDdmInstanceRequest } from './model/RestartDdmInstanceRequest';
import { RestartDdmInstanceResponse } from './model/RestartDdmInstanceResponse';
import { RestartInstanceReq } from './model/RestartInstanceReq';
import { RestartInstanceRequest } from './model/RestartInstanceRequest';
import { RestartInstanceResponse } from './model/RestartInstanceResponse';
import { RestartNodeRequest } from './model/RestartNodeRequest';
import { RestartNodeResponse } from './model/RestartNodeResponse';
import { Restore2ExistRequest } from './model/Restore2ExistRequest';
import { Restore2ExistResponse } from './model/Restore2ExistResponse';
import { RestoreInst2ExistReq } from './model/RestoreInst2ExistReq';
import { RestoreInstSource } from './model/RestoreInstSource';
import { RestoreInstTarget } from './model/RestoreInstTarget';
import { RestoreMetaData2ExistReq } from './model/RestoreMetaData2ExistReq';
import { RestoreMetaDataSource } from './model/RestoreMetaDataSource';
import { RestoreMetaDataTarget } from './model/RestoreMetaDataTarget';
import { RestoreMetadataRequest } from './model/RestoreMetadataRequest';
import { RestoreMetadataResponse } from './model/RestoreMetadataResponse';
import { RestoreTimeInterval } from './model/RestoreTimeInterval';
import { RetryMigrationRequest } from './model/RetryMigrationRequest';
import { RetryMigrationResponse } from './model/RetryMigrationResponse';
import { Risks } from './model/Risks';
import { RollBackDatabaseVersionRequest } from './model/RollBackDatabaseVersionRequest';
import { RollBackDatabaseVersionResponse } from './model/RollBackDatabaseVersionResponse';
import { RollbackMigrationRequest } from './model/RollbackMigrationRequest';
import { RollbackMigrationResponse } from './model/RollbackMigrationResponse';
import { SetReadOnlyStatusRequest } from './model/SetReadOnlyStatusRequest';
import { SetReadOnlyStatusResponse } from './model/SetReadOnlyStatusResponse';
import { Shards } from './model/Shards';
import { ShowAvalibleDdmsRequest } from './model/ShowAvalibleDdmsRequest';
import { ShowAvalibleDdmsResponse } from './model/ShowAvalibleDdmsResponse';
import { ShowAvalibleRdsRequest } from './model/ShowAvalibleRdsRequest';
import { ShowAvalibleRdsResponse } from './model/ShowAvalibleRdsResponse';
import { ShowAvalibleTimeRequest } from './model/ShowAvalibleTimeRequest';
import { ShowAvalibleTimeResponse } from './model/ShowAvalibleTimeResponse';
import { ShowBackupRequest } from './model/ShowBackupRequest';
import { ShowBackupResponse } from './model/ShowBackupResponse';
import { ShowConfigurationRequest } from './model/ShowConfigurationRequest';
import { ShowConfigurationResponse } from './model/ShowConfigurationResponse';
import { ShowDatabaseRequest } from './model/ShowDatabaseRequest';
import { ShowDatabaseResponse } from './model/ShowDatabaseResponse';
import { ShowDdmDetailRequest } from './model/ShowDdmDetailRequest';
import { ShowDdmDetailResponse } from './model/ShowDdmDetailResponse';
import { ShowDdmJobResultRequest } from './model/ShowDdmJobResultRequest';
import { ShowDdmJobResultResponse } from './model/ShowDdmJobResultResponse';
import { ShowDdmNodeDetailRequest } from './model/ShowDdmNodeDetailRequest';
import { ShowDdmNodeDetailResponse } from './model/ShowDdmNodeDetailResponse';
import { ShowInstanceBeanResponse } from './model/ShowInstanceBeanResponse';
import { ShowInstanceDatabaseRequest } from './model/ShowInstanceDatabaseRequest';
import { ShowInstanceDatabaseResponse } from './model/ShowInstanceDatabaseResponse';
import { ShowInstanceParamRequest } from './model/ShowInstanceParamRequest';
import { ShowInstanceParamResponse } from './model/ShowInstanceParamResponse';
import { ShowInstanceRequest } from './model/ShowInstanceRequest';
import { ShowInstanceResponse } from './model/ShowInstanceResponse';
import { ShowIpGroupRequest } from './model/ShowIpGroupRequest';
import { ShowIpGroupResponse } from './model/ShowIpGroupResponse';
import { ShowLogicalProcessesRequest } from './model/ShowLogicalProcessesRequest';
import { ShowLogicalProcessesResponse } from './model/ShowLogicalProcessesResponse';
import { ShowMigrationLogRequest } from './model/ShowMigrationLogRequest';
import { ShowMigrationLogResponse } from './model/ShowMigrationLogResponse';
import { ShowNodeRequest } from './model/ShowNodeRequest';
import { ShowNodeResponse } from './model/ShowNodeResponse';
import { ShowPhysicalProcessesRequest } from './model/ShowPhysicalProcessesRequest';
import { ShowPhysicalProcessesResponse } from './model/ShowPhysicalProcessesResponse';
import { ShowProcessesAuditLogRequest } from './model/ShowProcessesAuditLogRequest';
import { ShowProcessesAuditLogResponse } from './model/ShowProcessesAuditLogResponse';
import { ShowPublicIpRequest } from './model/ShowPublicIpRequest';
import { ShowPublicIpResponse } from './model/ShowPublicIpResponse';
import { ShowRelatedDnsRequest } from './model/ShowRelatedDnsRequest';
import { ShowRelatedDnsResponse } from './model/ShowRelatedDnsResponse';
import { ShowRiskInfoRequest } from './model/ShowRiskInfoRequest';
import { ShowRiskInfoResponse } from './model/ShowRiskInfoResponse';
import { ShowTmlogInfosRequest } from './model/ShowTmlogInfosRequest';
import { ShowTmlogInfosResponse } from './model/ShowTmlogInfosResponse';
import { ShrinkInstanceNodesRequest } from './model/ShrinkInstanceNodesRequest';
import { ShrinkInstanceNodesResponse } from './model/ShrinkInstanceNodesResponse';
import { SlowLogList } from './model/SlowLogList';
import { SlowLogs } from './model/SlowLogs';
import { SupportAzsInfo } from './model/SupportAzsInfo';
import { SwitchIpGroupRequest } from './model/SwitchIpGroupRequest';
import { SwitchIpGroupResponse } from './model/SwitchIpGroupResponse';
import { SwitchRouteRequest } from './model/SwitchRouteRequest';
import { SwitchRouteResponse } from './model/SwitchRouteResponse';
import { SwitchSslOpenRequest } from './model/SwitchSslOpenRequest';
import { SwitchSslRequest } from './model/SwitchSslRequest';
import { SwitchSslResponse } from './model/SwitchSslResponse';
import { SyncDnInformationRequest } from './model/SyncDnInformationRequest';
import { SyncDnInformationResponse } from './model/SyncDnInformationResponse';
import { Tags } from './model/Tags';
import { TargetDn4Restore } from './model/TargetDn4Restore';
import { TaskLogsVO } from './model/TaskLogsVO';
import { TmlogInfo } from './model/TmlogInfo';
import { UnbindEipRequest } from './model/UnbindEipRequest';
import { UnbindEipResponse } from './model/UnbindEipResponse';
import { UnbindLogicDbRequest } from './model/UnbindLogicDbRequest';
import { UnbindLogicDbResponse } from './model/UnbindLogicDbResponse';
import { UpdateDatabaseInfoRequest } from './model/UpdateDatabaseInfoRequest';
import { UpdateDatabaseInfoResponse } from './model/UpdateDatabaseInfoResponse';
import { UpdateDdmInstanceNameRequest } from './model/UpdateDdmInstanceNameRequest';
import { UpdateDdmInstanceNameRequestBody } from './model/UpdateDdmInstanceNameRequestBody';
import { UpdateDdmInstanceNameResponse } from './model/UpdateDdmInstanceNameResponse';
import { UpdateDdmInstanceSecurityGroupRequest } from './model/UpdateDdmInstanceSecurityGroupRequest';
import { UpdateDdmInstanceSecurityGroupResponse } from './model/UpdateDdmInstanceSecurityGroupResponse';
import { UpdateDdmUserRequest } from './model/UpdateDdmUserRequest';
import { UpdateDdmUserResponse } from './model/UpdateDdmUserResponse';
import { UpdateInstanceNameRequest } from './model/UpdateInstanceNameRequest';
import { UpdateInstanceNameResponse } from './model/UpdateInstanceNameResponse';
import { UpdateInstanceParamRequest } from './model/UpdateInstanceParamRequest';
import { UpdateInstanceParamResponse } from './model/UpdateInstanceParamResponse';
import { UpdateInstancePortRequest } from './model/UpdateInstancePortRequest';
import { UpdateInstancePortResponse } from './model/UpdateInstancePortResponse';
import { UpdateInstanceSecurityGroupRequest } from './model/UpdateInstanceSecurityGroupRequest';
import { UpdateInstanceSecurityGroupResponse } from './model/UpdateInstanceSecurityGroupResponse';
import { UpdateInstanceSecurityGroupV3RequestBody } from './model/UpdateInstanceSecurityGroupV3RequestBody';
import { UpdateParametersReq } from './model/UpdateParametersReq';
import { UpdateParametersReqValues } from './model/UpdateParametersReqValues';
import { UpdatePortRequest } from './model/UpdatePortRequest';
import { UpdateReadAndWriteStrategyRequest } from './model/UpdateReadAndWriteStrategyRequest';
import { UpdateReadAndWriteStrategyResponse } from './model/UpdateReadAndWriteStrategyResponse';
import { UpdateUserDetailReq } from './model/UpdateUserDetailReq';
import { UpdateUserRelatedLogicDbV3 } from './model/UpdateUserRelatedLogicDbV3';
import { UpdateUserReq } from './model/UpdateUserReq';
import { UpdateUserRequest } from './model/UpdateUserRequest';
import { UpdateUserResponse } from './model/UpdateUserResponse';
import { UpdateUserV3RequestBody } from './model/UpdateUserV3RequestBody';
import { UpdateUsersDatabases } from './model/UpdateUsersDatabases';
import { UploadSchemaMetadataRequest } from './model/UploadSchemaMetadataRequest';
import { UploadSchemaMetadataResponse } from './model/UploadSchemaMetadataResponse';
import { UserProcessAuditLog } from './model/UserProcessAuditLog';
import { ValidateWeakPasswordRequest } from './model/ValidateWeakPasswordRequest';
import { ValidateWeakPasswordResponse } from './model/ValidateWeakPasswordResponse';
import { WeakPasswordReq } from './model/WeakPasswordReq';

export class DdmClient {
    public static newBuilder(): ClientBuilder<DdmClient> {
            let client = new ClientBuilder<DdmClient>(newClient);
            return client;
    }

    private hcClient: HcClient;
    public constructor(client: HcClient) {
        this.hcClient = client;
    }

    public getPath() {
        return __dirname;
    }


    /**
     * 变更内核版本
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 变更内核版本
     * @param {string} instanceId DDM实例ID。
     * @param {DatabaseVersionRequest} changeDatabaseVersionRequestBody 变更内核版本请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public changeDatabaseVersion(changeDatabaseVersionRequest?: ChangeDatabaseVersionRequest): Promise<ChangeDatabaseVersionResponse> {
        const options = ParamCreater().changeDatabaseVersion(changeDatabaseVersionRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建参数组
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建参数组
     * @param {CreateConfigurationRequest} createDdmConfigurationsRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createDdmConfigurations(createDdmConfigurationsRequest?: CreateDdmConfigurationsRequest): Promise<CreateDdmConfigurationsResponse> {
        const options = ParamCreater().createDdmConfigurations(createDdmConfigurationsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除参数组
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除参数组
     * @param {string} configId 参数组 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteConfiguration(deleteConfigurationRequest?: DeleteConfigurationRequest): Promise<DeleteConfigurationResponse> {
        const options = ParamCreater().deleteConfiguration(deleteConfigurationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询可变更内核版本
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询可变更内核版本
     * @param {string} instanceId DDM实例ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listDatabaseAvailableVersions(listDatabaseAvailableVersionsRequest?: ListDatabaseAvailableVersionsRequest): Promise<ListDatabaseAvailableVersionsResponse> {
        const options = ParamCreater().listDatabaseAvailableVersions(listDatabaseAvailableVersionsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 获取参数模板列表，包括所有DDM的默认参数模板和用户创建的参数模板。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 获取参数模板列表
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 查询个数上限值。取值范围：1~128。不传该参数时，默认值为10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listDdmConfigurations(listDdmConfigurationsRequest?: ListDdmConfigurationsRequest): Promise<ListDdmConfigurationsResponse> {
        const options = ParamCreater().listDdmConfigurations(listDdmConfigurationsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改实例参数
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改实例参数
     * @param {string} instanceId 实例 ID。
     * @param {ParaGroupUpdate} modifyConfigurationRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public modifyConfiguration(modifyConfigurationRequest?: ModifyConfigurationRequest): Promise<ModifyConfigurationResponse> {
        const options = ParamCreater().modifyConfiguration(modifyConfigurationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 回滚内核版本
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 回滚内核版本
     * @param {string} instanceId DDM实例ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public rollBackDatabaseVersion(rollBackDatabaseVersionRequest?: RollBackDatabaseVersionRequest): Promise<RollBackDatabaseVersionResponse> {
        const options = ParamCreater().rollBackDatabaseVersion(rollBackDatabaseVersionRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 获取指定参数模板的参数
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 获取指定参数模板的参数
     * @param {string} configId 参数模板ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showConfiguration(showConfigurationRequest?: ShowConfigurationRequest): Promise<ShowConfigurationResponse> {
        const options = ParamCreater().showConfiguration(showConfigurationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 内核版本风险提醒
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 内核版本风险提醒
     * @param {string} instanceId DDM实例ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showRiskInfo(showRiskInfoRequest?: ShowRiskInfoRequest): Promise<ShowRiskInfoResponse> {
        const options = ParamCreater().showRiskInfo(showRiskInfoRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询API版本列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询API版本列表
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listApiVersion(listApiVersionRequest?: ListApiVersionRequest): Promise<ListApiVersionResponse> {
        const options = ParamCreater().listApiVersion();

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 批量删除实例的节点
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 批量删除实例的节点
     * @param {string} instanceId 实例 ID。
     * @param {ReduceNodeOpenRequest} batchDeleteNodesRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public batchDeleteNodes(batchDeleteNodesRequest?: BatchDeleteNodesRequest): Promise<BatchDeleteNodesResponse> {
        const options = ParamCreater().batchDeleteNodes(batchDeleteNodesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 绑定弹性公网IP
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 绑定弹性公网IP
     * @param {string} instanceId 实例 ID。
     * @param {BindEipOpenRequest} bindEipRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public bindEip(bindEipRequest?: BindEipRequest): Promise<BindEipResponse> {
        const options = ParamCreater().bindEip(bindEipRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 取消分片变更
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 取消分片变更
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {string} jobId 任务流id
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public cancelMigration(cancelMigrationRequest?: CancelMigrationRequest): Promise<CancelMigrationResponse> {
        const options = ParamCreater().cancelMigration(cancelMigrationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改切换路由策略
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改切换路由策略
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {string} jobId 任务流id
     * @param {MigrateRouteSwitchReqVO} [changeStrategyRequestBody] 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public changeStrategy(changeStrategyRequest?: ChangeStrategyRequest): Promise<ChangeStrategyResponse> {
        const options = ParamCreater().changeStrategy(changeStrategyRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 分片变更预校验
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 分片变更预校验
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {MigrateLogicDbOpenReq} checkMigrateLogicDbRequestBody 预校验请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public checkMigrateLogicDb(checkMigrateLogicDbRequest?: CheckMigrateLogicDbRequest): Promise<CheckMigrateLogicDbResponse> {
        const options = ParamCreater().checkMigrateLogicDb(checkMigrateLogicDbRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询分片变更预校验异步结果
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询分片变更预校验异步结果
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {string} jobId 工作流名称
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public checkPreliminaryResults(checkPreliminaryResultsRequest?: CheckPreliminaryResultsRequest): Promise<CheckPreliminaryResultsResponse> {
        const options = ParamCreater().checkPreliminaryResults(checkPreliminaryResultsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 清理分片变更
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 清理分片变更
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {string} jobId 任务流id
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public cleanMigration(cleanMigrationRequest?: CleanMigrationRequest): Promise<CleanMigrationResponse> {
        const options = ParamCreater().cleanMigration(cleanMigrationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建DDM逻辑库。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建DDM逻辑库
     * @param {string} instanceId DDM实例ID
     * @param {CreateDatabaseReq} createDatabaseReq This is a auto create Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createDatabase(createDatabaseRequest?: CreateDatabaseRequest): Promise<CreateDatabaseResponse> {
        const options = ParamCreater().createDatabase(createDatabaseRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建DDM逻辑库。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建DDM逻辑库
     * @param {string} instanceId DDM实例ID
     * @param {CreateDdmDatabaseRequestBody} [createDdmDatabaseRequestBody] 创建逻辑库请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createDdmDatabase(createDdmDatabaseRequest?: CreateDdmDatabaseRequest): Promise<CreateDdmDatabaseResponse> {
        const options = ParamCreater().createDdmDatabase(createDdmDatabaseRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 购买创建DDM实例
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 购买创建DDM实例
     * @param {CreateDdmInstanceReq} createDdmInstanceRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createDdmInstance(createDdmInstanceRequest?: CreateDdmInstanceRequest): Promise<CreateDdmInstanceResponse> {
        const options = ParamCreater().createDdmInstance(createDdmInstanceRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 账号用于连接和管理逻辑库。一个DDM账号可以关联多个逻辑库。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建账号
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {CreateUserRequestV3} createDdmUserRequestBody **参数解释**：  创建账号的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createDdmUser(createDdmUserRequest?: CreateDdmUserRequest): Promise<CreateDdmUserResponse> {
        const options = ParamCreater().createDdmUser(createDdmUserRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建组
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建组
     * @param {string} instanceId DDM实例ID
     * @param {CreateGroupRequestBody} createGroupRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createGroup(createGroupRequest?: CreateGroupRequest): Promise<CreateGroupResponse> {
        const options = ParamCreater().createGroup(createGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建一个DDM实例。
     * 
     * DDM运行于虚拟私有云。申请DDM实例前，需保证有可用的虚拟私有云，并且已配置好子网与安全组。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 购买DDM实例
     * @param {CreateInstanceReq} createInstanceReq This is a auto create Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createInstance(createInstanceRequest?: CreateInstanceRequest): Promise<CreateInstanceResponse> {
        const options = ParamCreater().createInstance(createInstanceRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * DDM帐号用于连接和管理逻辑库。一个DDM实例最多能创建100个DDM帐号，一个DDM帐号可以关联多个逻辑库。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建DDM帐号
     * @param {string} instanceId DDM实例ID。
     * @param {CreateUsersReq} createUsersReq This is a auto create Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createUsers(createUsersRequest?: CreateUsersRequest): Promise<CreateUsersResponse> {
        const options = ParamCreater().createUsers(createUsersRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除备份
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除备份
     * @param {string} backupId 备份 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteBackup(deleteBackupRequest?: DeleteBackupRequest): Promise<DeleteBackupResponse> {
        const options = ParamCreater().deleteBackup(deleteBackupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除指定的逻辑库，释放该逻辑库的所有资源。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除DDM逻辑库
     * @param {string} instanceId DDM实例ID。
     * @param {string} ddmDbname 需要查询的逻辑库名称，不区分大小写。
     * @param {'true' | 'false'} [deleteRdsData] 是否同时删除关联后端数据库实例上存储的数据。 - 取值为“true”：删除。 - 取值为空或“false”：不删除。 默认值为空。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteDatabase(deleteDatabaseRequest?: DeleteDatabaseRequest): Promise<DeleteDatabaseResponse> {
        const options = ParamCreater().deleteDatabase(deleteDatabaseRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除指定的逻辑库。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除逻辑库
     * @param {string} instanceId DDM实例ID。
     * @param {string} databaseName 逻辑库名称。
     * @param {boolean} deleteDnData 是否同时删除关联后端数据库实例上存储的数据。 - 取值为true：删除。 - 取值为false：不删除。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteDdmDatabase(deleteDdmDatabaseRequest?: DeleteDdmDatabaseRequest): Promise<DeleteDdmDatabaseResponse> {
        const options = ParamCreater().deleteDdmDatabase(deleteDdmDatabaseRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除指定的DDM实例，释放该实例的所有资源。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除DDM实例
     * @param {string} instanceId DDM实例ID。
     * @param {boolean} [deleteDnData] 是否同时删除关联后端数据库实例上存储的数据。  - 取值true：删除。 - 取值为空或false：不删除。 默认值为空。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteDdmInstance(deleteDdmInstanceRequest?: DeleteDdmInstanceRequest): Promise<DeleteDdmInstanceResponse> {
        const options = ParamCreater().deleteDdmInstance(deleteDdmInstanceRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除账号。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除账号
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {string} username **参数解释**：  需要删除的账号名称。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteDdmUser(deleteDdmUserRequest?: DeleteDdmUserRequest): Promise<DeleteDdmUserResponse> {
        const options = ParamCreater().deleteDdmUser(deleteDdmUserRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除实例组
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除实例组
     * @param {string} instanceId 实例 ID。
     * @param {string} groupId 组 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteGroup(deleteGroupRequest?: DeleteGroupRequest): Promise<DeleteGroupResponse> {
        const options = ParamCreater().deleteGroup(deleteGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除指定的DDM实例，释放该实例的所有资源。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除DDM实例
     * @param {string} instanceId DDM实例ID。
     * @param {'true' | 'false'} [deleteRdsData] 是否同时删除关联后端数据库实例上存储的数据。  - 取值为空或“true”：删除。 - 取值为“false”：不删除。 默认值为空。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteInstance(deleteInstanceRequest?: DeleteInstanceRequest): Promise<DeleteInstanceResponse> {
        const options = ParamCreater().deleteInstance(deleteInstanceRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除实例的节点。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除实例的节点
     * @param {string} instanceId DDM实例ID
     * @param {ReduceNodeOpenRequest} deleteNodesRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteNodes(deleteNodesRequest?: DeleteNodesRequest): Promise<DeleteNodesResponse> {
        const options = ParamCreater().deleteNodes(deleteNodesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除指定的DDM实例帐号，如果帐号关联了逻辑库，则对应的关联关系也会删除。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除DDM帐号
     * @param {string} instanceId DDM实例ID。
     * @param {string} username 要删除的DDM帐号名称。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteUser(deleteUserRequest?: DeleteUserRequest): Promise<DeleteUserResponse> {
        const options = ParamCreater().deleteUser(deleteUserRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 导出所有逻辑库物理分片在数据节点上的分布关系
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 导出逻辑库元数据
     * @param {string} instanceId DDM实例ID
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public downloadSchemaMetadata(downloadSchemaMetadataRequest?: DownloadSchemaMetadataRequest): Promise<DownloadSchemaMetadataResponse> {
        const options = ParamCreater().downloadSchemaMetadata(downloadSchemaMetadataRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * kill逻辑会话
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary kill逻辑会话
     * @param {string} instanceId DDM实例ID。
     * @param {KillProcessesOpenRequest} executeKillLogicalProcessesRequestBody kill逻辑会话请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public executeKillLogicalProcesses(executeKillLogicalProcessesRequest?: ExecuteKillLogicalProcessesRequest): Promise<ExecuteKillLogicalProcessesResponse> {
        const options = ParamCreater().executeKillLogicalProcesses(executeKillLogicalProcessesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * kill物理会话
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary kill物理会话
     * @param {string} instanceId 关联RDS的ID。
     * @param {KillProcessesOpenRequest} executeKillPhysicalProcessesRequestBody DemoInfo object that needs to be created
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public executeKillPhysicalProcesses(executeKillPhysicalProcessesRequest?: ExecuteKillPhysicalProcessesRequest): Promise<ExecuteKillPhysicalProcessesResponse> {
        const options = ParamCreater().executeKillPhysicalProcesses(executeKillPhysicalProcessesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 对指定的DDM实例的节点个数进行扩容，支持按需实例与包周期实例。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary DDM实例节点扩容
     * @param {string} instanceId DDM实例ID
     * @param {ExpandDdmInstanceNodesRequestBody} expandDdmInstanceNodesRequestBody This is a auto enlarge Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public expandDdmInstanceNodes(expandDdmInstanceNodesRequest?: ExpandDdmInstanceNodesRequest): Promise<ExpandDdmInstanceNodesResponse> {
        const options = ParamCreater().expandDdmInstanceNodes(expandDdmInstanceNodesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 对指定的DDM实例的节点个数进行扩容，支持按需实例与包周期实例。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary DDM实例节点扩容
     * @param {string} instanceId DDM实例ID
     * @param {EnlargeRequest} enlargeRequest This is a auto enlarge Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public expandInstanceNodes(expandInstanceNodesRequest?: ExpandInstanceNodesRequest): Promise<ExpandInstanceNodesResponse> {
        const options = ParamCreater().expandInstanceNodes(expandInstanceNodesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询创建逻辑库可选取的数据节点实例列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询创建逻辑库可选取的数据节点实例列表
     * @param {string} instanceId DDM实例ID
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 分页参数：每页多少条。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listAvailableRds(listAvailableRdsRequest?: ListAvailableRdsRequest): Promise<ListAvailableRdsResponse> {
        const options = ParamCreater().listAvailableRds(listAvailableRdsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询分片变更可选取的数据节点实例列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询分片变更可选取的数据节点实例列表
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 分页参数：每页多少条。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listAvailableRdsForMigrate(listAvailableRdsForMigrateRequest?: ListAvailableRdsForMigrateRequest): Promise<ListAvailableRdsForMigrateResponse> {
        const options = ParamCreater().listAvailableRdsForMigrate(listAvailableRdsForMigrateRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询创建逻辑库可选取的数据库实例列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询创建逻辑库可选取的数据库实例列表
     * @param {string} instanceId DDM实例ID
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于1000]。默认值是128。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listAvailableRdsList(listAvailableRdsListRequest?: ListAvailableRdsListRequest): Promise<ListAvailableRdsListResponse> {
        const options = ParamCreater().listAvailableRdsList(listAvailableRdsListRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 获取备份列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 获取备份列表
     * @param {string} [instanceId] 实例ID。
     * @param {string} [instanceName] 实例名称。
     * @param {string} [backupName] 备份名称。
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 分页参数：每页多少条。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listBackups(listBackupsRequest?: ListBackupsRequest): Promise<ListBackupsResponse> {
        const options = ParamCreater().listBackups(listBackupsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM逻辑库列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM逻辑库列表
     * @param {string} instanceId DDM实例ID
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是128。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listDatabases(listDatabasesRequest?: ListDatabasesRequest): Promise<ListDatabasesResponse> {
        const options = ParamCreater().listDatabases(listDatabasesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM引擎信息
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM引擎信息
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 查询个数上限值。取值范围：1~128。不传该参数时，默认值为10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listDdmEngines(listDdmEnginesRequest?: ListDdmEnginesRequest): Promise<ListDdmEnginesResponse> {
        const options = ParamCreater().listDdmEngines(listDdmEnginesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM可用区规格信息
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM可用区规格信息
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 查询个数上限值。取值范围：1~128。不传该参数时，默认值为10。
     * @param {string} [engineId] 引擎ID,通过查询DDM引擎信息接口获取，引擎ID与引擎版本至少指定一个
     * @param {string} [engineVersion] 引擎版本,通过查询DDM引擎信息接口获取，引擎ID与引擎版本至少指定一个
     * @param {string} [availableZones] 可用区，多个用\&quot;,\&quot;分割，如cn-southwest-244a,cn-southwest-244b。请参见地区和终端节点(https://console.huaweicloud.com/apiexplorer/#/endpoint/DDM)。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listDdmFlavors(listDdmFlavorsRequest?: ListDdmFlavorsRequest): Promise<ListDdmFlavorsResponse> {
        const options = ParamCreater().listDdmFlavors(listDdmFlavorsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询账号列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询账号列表
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {number} [offset] **参数解释**：  分页参数: 起始值。  **约束限制**：  不涉及。  **取值范围**：  大于等于0。  **默认取值**：  默认值是0。     
     * @param {number} [limit] **参数解释**：  分页参数: 每页记录数。  **约束限制**：  不涉及。  **取值范围**：  大于0且小于等于128。  **默认取值**：  默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listDdmUsers(listDdmUsersRequest?: ListDdmUsersRequest): Promise<ListDdmUsersResponse> {
        const options = ParamCreater().listDdmUsers(listDdmUsersRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询实例列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询实例列表
     * @param {number} [offset] **参数解释**：  分页参数: 起始值。  **约束限制**：  不涉及。  **取值范围**：  大于等于0。  **默认取值**：  默认值是0。
     * @param {number} [limit] **参数解释**：  分页参数: 每页记录数。  **约束限制**：  不涉及。  **取值范围**：  大于0且小于等于128。  **默认取值**：  默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listDdms(listDdmsRequest?: ListDdmsRequest): Promise<ListDdmsResponse> {
        const options = ParamCreater().listDdms(listDdmsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM引擎信息详情。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM引擎信息
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是128。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listEngines(listEnginesRequest?: ListEnginesRequest): Promise<ListEnginesResponse> {
        const options = ParamCreater().listEngines(listEnginesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM可用区规格信息详情。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM可用区规格信息
     * @param {string} engineId 引擎id,通过查询DDM引擎信息接口获取。
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是128。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listFlavors(listFlavorsRequest?: ListFlavorsRequest): Promise<ListFlavorsResponse> {
        const options = ParamCreater().listFlavors(listFlavorsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 获取实例组信息列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 获取实例组信息列表
     * @param {string} instanceId DDM实例ID。
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listGroup(listGroupRequest?: ListGroupRequest): Promise<ListGroupResponse> {
        const options = ParamCreater().listGroup(listGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM实例列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM实例列表
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listInstances(listInstancesRequest?: ListInstancesRequest): Promise<ListInstancesResponse> {
        const options = ParamCreater().listInstances(listInstancesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM实例节点列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM实例节点列表
     * @param {string} instanceId DDM实例ID
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是128。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listNodes(listNodesRequest?: ListNodesRequest): Promise<ListNodesResponse> {
        const options = ParamCreater().listNodes(listNodesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询指定时间段内在DDM实例的读写次数。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 读写比例监控
     * @param {string} instanceId DDM实例ID。
     * @param {string} curPage 分页参数：起始值 [大于等于0] 。
     * @param {string} perPage 分页参数：每页多少条。
     * @param {string} startDate 开始时间，UTC time，精确到毫秒。
     * @param {string} endDate 结束时间，UTC time，精确到毫秒。结束时间与开始时间，间隔不能超过1个月。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listReadWriteRatio(listReadWriteRatioRequest?: ListReadWriteRatioRequest): Promise<ListReadWriteRatioResponse> {
        const options = ParamCreater().listReadWriteRatio(listReadWriteRatioRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询指定时间段内在DDM实例上执行过的慢sql相关信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 慢日志监控
     * @param {string} instanceId DDM实例ID。
     * @param {string} curPage 分页参数：起始值 [大于等于1] 。
     * @param {string} perPage 分页参数：每页多少条。
     * @param {string} startDate 开始时间，UTC time，精确到毫秒。
     * @param {string} endDate 结束时间，UTC time，精确到毫秒。结束时间与开始时间，间隔不能超过7天。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listSlowLog(listSlowLogRequest?: ListSlowLogRequest): Promise<ListSlowLogResponse> {
        const options = ParamCreater().listSlowLog(listSlowLogRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询慢日志V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询慢日志
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {number} startDate **参数解释**：  开始时间。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {number} endDate **参数解释**：  结束时间。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {number} [offset] **参数解释**：  分页参数: 起始值。  **约束限制**：  不涉及。  **取值范围**：  大于等于0。  **默认取值**：  默认值是0。
     * @param {number} [limit] **参数解释**：  分页参数: 每页记录数。  **约束限制**：  不涉及。  **取值范围**：  大于0且小于等于128。  **默认取值**：  默认值是10。
     * @param {string} [order] **参数解释**：  排序。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listSlowLogAnalysis(listSlowLogAnalysisRequest?: ListSlowLogAnalysisRequest): Promise<ListSlowLogAnalysisResponse> {
        const options = ParamCreater().listSlowLogAnalysis(listSlowLogAnalysisRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询指定时间段内在DDM实例上执行过的慢sql相关信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 慢日志监控
     * @param {string} instanceId DDM实例ID。
     * @param {string} startDate 开始时间，UTC time，精确到毫秒。
     * @param {string} endDate 结束时间，UTC time，精确到毫秒。结束时间与开始时间，间隔不能超过7天。
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 分页参数：每页多少条。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listSlowLogs(listSlowLogsRequest?: ListSlowLogsRequest): Promise<ListSlowLogsResponse> {
        const options = ParamCreater().listSlowLogs(listSlowLogsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询任务列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务列表
     * @param {number} startTime 开始时间。
     * @param {number} endTime 开始时间。
     * @param {number} [offset] offset
     * @param {number} [limit] query
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listTasks(listTasksRequest?: ListTasksRequest): Promise<ListTasksResponse> {
        const options = ParamCreater().listTasks(listTasksRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM帐号列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM帐号列表
     * @param {string} instanceId DDM实例ID。
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是128。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listUsers(listUsersRequest?: ListUsersRequest): Promise<ListUsersResponse> {
        const options = ParamCreater().listUsers(listUsersRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 分片变更
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 分片变更
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {MigrateLogicDbOpenReq} migrateLogicDbRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public migrateLogicDb(migrateLogicDbRequest?: MigrateLogicDbRequest): Promise<MigrateLogicDbResponse> {
        const options = ParamCreater().migrateLogicDb(migrateLogicDbRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询分片变更任务详情
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询分片变更任务详情
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {string} jobId 任务流id
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public migrateResults(migrateResultsRequest?: MigrateResultsRequest): Promise<MigrateResultsResponse> {
        const options = ParamCreater().migrateResults(migrateResultsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改实例的ELB IP
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改实例的ELB IP
     * @param {string} instanceId 实例 ID。
     * @param {ModifyElbVipOpenReq} modifyEipRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public modifyEip(modifyEipRequest?: ModifyEipRequest): Promise<ModifyEipResponse> {
        const options = ParamCreater().modifyEip(modifyEipRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * DDM实例跨region容灾场景下，针对目标DDM实例实现表数据reload，使数据同步。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary DDM表数据重载
     * @param {string} instanceId DDM实例ID
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public rebuildConfig(rebuildConfigRequest?: RebuildConfigRequest): Promise<RebuildConfigResponse> {
        const options = ParamCreater().rebuildConfig(rebuildConfigRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 表数据重载。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 表数据重载
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public rebuildDdmConfig(rebuildDdmConfigRequest?: RebuildDdmConfigRequest): Promise<RebuildDdmConfigResponse> {
        const options = ParamCreater().rebuildDdmConfig(rebuildDdmConfigRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 首次调用时新建DDM管理员帐号并设置密码。后续调用时仅更新管理员密码。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary DDM管理员账号密码管理
     * @param {string} instanceId DDM实例ID。
     * @param {AdminUserInfoReq} adminUserInfoReq 管理用用户信息。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public resetAdministrator(resetAdministratorRequest?: ResetAdministratorRequest): Promise<ResetAdministratorResponse> {
        const options = ParamCreater().resetAdministrator(resetAdministratorRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 重置现有账号的密码。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 重置账号密码
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {string} username **参数解释**：  需要重置密码的账号名称。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {ResetUserPasswordV3RequestBody} resetDdmUserPasswordRequestBody **参数解释**：  创建账号的请求体。  **约束限制**：  base_authority、description、databases和password_lifetime 参数中至少有一个参数必须进行配置。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public resetDdmUserPassword(resetDdmUserPasswordRequest?: ResetDdmUserPasswordRequest): Promise<ResetDdmUserPasswordResponse> {
        const options = ParamCreater().resetDdmUserPassword(resetDdmUserPasswordRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 重置现有DDM帐号的密码。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 重置DDM账号密码
     * @param {string} instanceId DDM实例ID。
     * @param {string} username 需要修改的DDM帐号名称。
     * @param {ResetUserPasswordReq} resetUserPasswordReq This is a auto create Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public resetUserPassword(resetUserPasswordRequest?: ResetUserPasswordRequest): Promise<ResetUserPasswordResponse> {
        const options = ParamCreater().resetUserPassword(resetUserPasswordRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 变更DDM实例规格。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 变更DDM实例规格
     * @param {string} instanceId DDM实例ID。
     * @param {ResizeFlavorReq} resizeFlavorReq 目标规格信息。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public resizeFlavor(resizeFlavorRequest?: ResizeFlavorRequest): Promise<ResizeFlavorResponse> {
        const options = ParamCreater().resizeFlavor(resizeFlavorRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 重启DDM实例
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 重启DDM实例
     * @param {string} instanceId 实例 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public restartDdmInstance(restartDdmInstanceRequest?: RestartDdmInstanceRequest): Promise<RestartDdmInstanceResponse> {
        const options = ParamCreater().restartDdmInstance(restartDdmInstanceRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 重启指定的DDM实例。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 重启DDM实例
     * @param {string} instanceId DDM实例ID
     * @param {RestartInstanceReq} restartInstanceReq This is a auto create Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public restartInstance(restartInstanceRequest?: RestartInstanceRequest): Promise<RestartInstanceResponse> {
        const options = ParamCreater().restartInstance(restartInstanceRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 重启DDM节点
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 重启DDM节点
     * @param {string} instanceId 实例 ID。
     * @param {string} nodeId 节点 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public restartNode(restartNodeRequest?: RestartNodeRequest): Promise<RestartNodeResponse> {
        const options = ParamCreater().restartNode(restartNodeRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 恢复到新实例
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 恢复到新实例
     * @param {string} instanceId 实例 ID。
     * @param {RestoreInst2ExistReq} restore2ExistRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public restore2Exist(restore2ExistRequest?: Restore2ExistRequest): Promise<Restore2ExistResponse> {
        const options = ParamCreater().restore2Exist(restore2ExistRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 元数据恢复
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 元数据恢复
     * @param {string} instanceId 实例 ID。
     * @param {RestoreMetaData2ExistReq} restoreMetadataRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public restoreMetadata(restoreMetadataRequest?: RestoreMetadataRequest): Promise<RestoreMetadataResponse> {
        const options = ParamCreater().restoreMetadata(restoreMetadataRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 重试分片变更
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 重试分片变更
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {string} jobId 任务流id
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public retryMigration(retryMigrationRequest?: RetryMigrationRequest): Promise<RetryMigrationResponse> {
        const options = ParamCreater().retryMigration(retryMigrationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 回滚分片变更
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 回滚分片变更
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {string} jobId 任务流id
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public rollbackMigration(rollbackMigrationRequest?: RollbackMigrationRequest): Promise<RollbackMigrationResponse> {
        const options = ParamCreater().rollbackMigration(rollbackMigrationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询可用于恢复的实例列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询可用于恢复的实例列表
     * @param {string} instanceId 实例 ID。
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 分页参数：每页多少条。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showAvalibleDdms(showAvalibleDdmsRequest?: ShowAvalibleDdmsRequest): Promise<ShowAvalibleDdmsResponse> {
        const options = ParamCreater().showAvalibleDdms(showAvalibleDdmsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询可用于时间点恢复的数据节点列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询可用于时间点恢复的数据节点列表
     * @param {string} instanceId 实例 ID。
     * @param {string} targetInstanceId 目标实例 ID。
     * @param {string} sourceDnInstanceId 源DN实例 ID。
     * @param {string} restoreTime 恢复时间。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showAvalibleRds(showAvalibleRdsRequest?: ShowAvalibleRdsRequest): Promise<ShowAvalibleRdsResponse> {
        const options = ParamCreater().showAvalibleRds(showAvalibleRdsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询可恢复时间段
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询可恢复时间段
     * @param {string} instanceId 实例 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showAvalibleTime(showAvalibleTimeRequest?: ShowAvalibleTimeRequest): Promise<ShowAvalibleTimeResponse> {
        const options = ParamCreater().showAvalibleTime(showAvalibleTimeRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询备份详情
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询备份详情
     * @param {string} instanceId 实例 ID。
     * @param {string} backupId 备份 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showBackup(showBackupRequest?: ShowBackupRequest): Promise<ShowBackupResponse> {
        const options = ParamCreater().showBackup(showBackupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询指定逻辑库的详细信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM逻辑库详细信息
     * @param {string} instanceId DDM实例ID
     * @param {string} ddmDbname 需要查询的逻辑库名称，不区分大小写。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showDatabase(showDatabaseRequest?: ShowDatabaseRequest): Promise<ShowDatabaseResponse> {
        const options = ParamCreater().showDatabase(showDatabaseRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 获取指定ID的任务信息
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 获取指定ID的任务信息
     * @param {string} jobId 任务ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showDdmJobResult(showDdmJobResultRequest?: ShowDdmJobResultRequest): Promise<ShowDdmJobResultResponse> {
        const options = ParamCreater().showDdmJobResult(showDdmJobResultRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM实例节点详情
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM实例节点详情
     * @param {string} instanceId 实例 ID。
     * @param {string} nodeId 节点 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showDdmNodeDetail(showDdmNodeDetailRequest?: ShowDdmNodeDetailRequest): Promise<ShowDdmNodeDetailResponse> {
        const options = ParamCreater().showDdmNodeDetail(showDdmNodeDetailRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询指定DDM实例的详细信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM实例详情
     * @param {string} instanceId DDM实例ID
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showInstance(showInstanceRequest?: ShowInstanceRequest): Promise<ShowInstanceResponse> {
        const options = ParamCreater().showInstance(showInstanceRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询逻辑库详情。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询逻辑库详情
     * @param {string} instanceId 实例ID。
     * @param {string} databaseName 逻辑库名称
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showInstanceDatabase(showInstanceDatabaseRequest?: ShowInstanceDatabaseRequest): Promise<ShowInstanceDatabaseResponse> {
        const options = ParamCreater().showInstanceDatabase(showInstanceDatabaseRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM指定实例的参数详情。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM指定实例的参数详情
     * @param {string} instanceId DDM实例ID
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是128。
     * @param {string} [xLanguage] 语种，默认中文。中文:zh-cn;英文:en-us
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showInstanceParam(showInstanceParamRequest?: ShowInstanceParamRequest): Promise<ShowInstanceParamResponse> {
        const options = ParamCreater().showInstanceParam(showInstanceParamRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询访问控制组
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询访问控制组
     * @param {string} groupId **参数解释**：  组ID，此参数是组的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成。  **默认取值**：  不涉及。
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showIpGroup(showIpGroupRequest?: ShowIpGroupRequest): Promise<ShowIpGroupResponse> {
        const options = ParamCreater().showIpGroup(showIpGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询逻辑会话列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询逻辑会话列表
     * @param {string} instanceId DDM实例ID。
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 查询个数上限值。取值范围：1~128。不传该参数时，默认值为10。
     * @param {string} [keyword] 会话结果筛选关键字，支持返回结果全字段模糊匹配，长度最大255
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showLogicalProcesses(showLogicalProcessesRequest?: ShowLogicalProcessesRequest): Promise<ShowLogicalProcessesResponse> {
        const options = ParamCreater().showLogicalProcesses(showLogicalProcessesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询分片变更的日志
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询分片变更的日志
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {string} taskId **参数解释**：  分片变更任务 ID。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成。  **默认取值**：  不涉及。
     * @param {number} [offset] **参数解释**：  分页参数: 起始值。  **约束限制**：  不涉及。  **取值范围**：  大于等于0。  **默认取值**：  默认值是0。
     * @param {number} [limit] **参数解释**：  分页参数: 每页记录数。  **约束限制**：  不涉及。  **取值范围**：  大于0且小于等于128。  **默认取值**：  默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showMigrationLog(showMigrationLogRequest?: ShowMigrationLogRequest): Promise<ShowMigrationLogResponse> {
        const options = ParamCreater().showMigrationLog(showMigrationLogRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询DDM实例节点详情。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询DDM实例节点详情
     * @param {string} instanceId DDM实例ID
     * @param {string} nodeId DDM节点ID
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showNode(showNodeRequest?: ShowNodeRequest): Promise<ShowNodeResponse> {
        const options = ParamCreater().showNode(showNodeRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询物理会话列表
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询物理会话列表
     * @param {string} instanceId 关联RDS的ID。
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 查询个数上限值。取值范围：1~128。不传该参数时，默认值为10。
     * @param {string} [keyword] 会话结果筛选关键子，长度最大255
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showPhysicalProcesses(showPhysicalProcessesRequest?: ShowPhysicalProcessesRequest): Promise<ShowPhysicalProcessesResponse> {
        const options = ParamCreater().showPhysicalProcesses(showPhysicalProcessesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询kill会话审计日志
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询kill会话审计日志
     * @param {string} instanceId DDM实例ID或关联RDS的ID。
     * @param {string} startTime 开始时间，UTC time，精确到毫秒。格式为“yyyy-mm-ddThh:mm:ssZ”。其中，T指某个时间的开始；Z指时区偏移量，例如北京时间偏移显示为+0800。
     * @param {string} endTime 结束时间，UTC time，精确到毫秒。格式为“yyyy-mm-ddThh:mm:ssZ”。其中，T指某个时间的开始；Z指时区偏移量，例如北京时间偏移显示为+0800。结束时间与开始时间，间隔不能超过7天。
     * @param {number} [offset] 索引位置，偏移量。从第一条数据偏移offset条数据后开始查询，默认为0。取值必须为数字，且不能为负数。
     * @param {number} [limit] 查询个数上限值。取值范围：1~128。不传该参数时，默认值为10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showProcessesAuditLog(showProcessesAuditLogRequest?: ShowProcessesAuditLogRequest): Promise<ShowProcessesAuditLogResponse> {
        const options = ParamCreater().showProcessesAuditLog(showProcessesAuditLogRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 获取DDM实例绑定的弹性公网IP信息
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 获取DDM实例绑定的弹性公网IP信息
     * @param {string} instanceId DDM实例ID。
     * @param {number} [offset] 分页参数：起始值 [大于等于0] 。默认值是0。
     * @param {number} [limit] 分页参数：每页多少条 [大于0且小于等于128]。默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showPublicIp(showPublicIpRequest?: ShowPublicIpRequest): Promise<ShowPublicIpResponse> {
        const options = ParamCreater().showPublicIp(showPublicIpRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询实例在恢复时间点关联的数据节点
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询实例在恢复时间点关联的数据节点
     * @param {string} instanceId 实例 ID。
     * @param {string} restoreTime 恢复时间。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showRelatedDns(showRelatedDnsRequest?: ShowRelatedDnsRequest): Promise<ShowRelatedDnsResponse> {
        const options = ParamCreater().showRelatedDns(showRelatedDnsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 对指定的DDM实例的节点个数进行缩容。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary DDM实例节点缩容
     * @param {string} instanceId DDM实例ID
     * @param {ReduceRequest} reduceRequest This is a auto reduce Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public shrinkInstanceNodes(shrinkInstanceNodesRequest?: ShrinkInstanceNodesRequest): Promise<ShrinkInstanceNodesResponse> {
        const options = ParamCreater().shrinkInstanceNodes(shrinkInstanceNodesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建访问控制组
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建访问控制组
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {string} groupId **参数解释**：  组ID，此参数是组的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成。  **默认取值**：  不涉及。
     * @param {ElbIpGroupOpsReq} switchIpGroupRequestBody **参数解释**：  创建访问控制组的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public switchIpGroup(switchIpGroupRequest?: SwitchIpGroupRequest): Promise<SwitchIpGroupResponse> {
        const options = ParamCreater().switchIpGroup(switchIpGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 切换路由
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 切换路由
     * @param {string} instanceId DDM实例ID
     * @param {string} dbName 逻辑库名称
     * @param {string} jobId 任务流id
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public switchRoute(switchRouteRequest?: SwitchRouteRequest): Promise<SwitchRouteResponse> {
        const options = ParamCreater().switchRoute(switchRouteRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 为实例设置SSL数据加密。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 为实例设置SSL数据加密
     * @param {string} instanceId DDM实例ID。
     * @param {SwitchSslOpenRequest} switchSslRequestBody 设置SSL开关请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public switchSsl(switchSslRequest?: SwitchSslRequest): Promise<SwitchSslResponse> {
        const options = ParamCreater().switchSsl(switchSslRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 同步数据节点
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 同步数据节点
     * @param {string} instanceId 实例 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public syncDnInformation(syncDnInformationRequest?: SyncDnInformationRequest): Promise<SyncDnInformationResponse> {
        const options = ParamCreater().syncDnInformation(syncDnInformationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 解绑弹性公网IP
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 解绑弹性公网IP
     * @param {string} instanceId 实例 ID。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public unbindEip(unbindEipRequest?: UnbindEipRequest): Promise<UnbindEipResponse> {
        const options = ParamCreater().unbindEip(unbindEipRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 逻辑库解绑
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 逻辑库解绑
     * @param {string} instanceId DDM实例ID
     * @param {string} logicDbName 需要解绑的逻辑库名
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public unbindLogicDb(unbindLogicDbRequest?: UnbindLogicDbRequest): Promise<UnbindLogicDbResponse> {
        const options = ParamCreater().unbindLogicDb(unbindLogicDbRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 同步当前DDM实例已关联的所有DN实例配置信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 同步DN信息
     * @param {string} instanceId DDM实例ID
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateDatabaseInfo(updateDatabaseInfoRequest?: UpdateDatabaseInfoRequest): Promise<UpdateDatabaseInfoResponse> {
        const options = ParamCreater().updateDatabaseInfo(updateDatabaseInfoRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改实例名称。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改实例名称
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {UpdateDdmInstanceNameRequestBody} updateDdmInstanceNameRequestBody **参数解释**：  创建账号的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateDdmInstanceName(updateDdmInstanceNameRequest?: UpdateDdmInstanceNameRequest): Promise<UpdateDdmInstanceNameResponse> {
        const options = ParamCreater().updateDdmInstanceName(updateDdmInstanceNameRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改实例安全组。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改实例安全组
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {UpdateInstanceSecurityGroupV3RequestBody} updateDdmInstanceSecurityGroupRequestBody **参数解释**：  创建账号的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateDdmInstanceSecurityGroup(updateDdmInstanceSecurityGroupRequest?: UpdateDdmInstanceSecurityGroupRequest): Promise<UpdateDdmInstanceSecurityGroupResponse> {
        const options = ParamCreater().updateDdmInstanceSecurityGroup(updateDdmInstanceSecurityGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改现有DDM账号的权限或者与逻辑库的关联关系。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改账号
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {string} username **参数解释**：  需要修改的账号名称。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {UpdateUserV3RequestBody} updateDdmUserRequestBody **参数解释**：  创建账号的请求体。  **约束限制**：  base_authority、description、databases和password_lifetime 参数中至少有一个参数必须进行配置。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateDdmUser(updateDdmUserRequest?: UpdateDdmUserRequest): Promise<UpdateDdmUserResponse> {
        const options = ParamCreater().updateDdmUser(updateDdmUserRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改DDM实例名称。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改DDM实例名称
     * @param {string} instanceId DDM实例ID
     * @param {ModifyInstanceNameReq} modifyInstanceNameReq This is a auto create Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateInstanceName(updateInstanceNameRequest?: UpdateInstanceNameRequest): Promise<UpdateInstanceNameResponse> {
        const options = ParamCreater().updateInstanceName(updateInstanceNameRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改DDM实例参数。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改DDM实例参数
     * @param {string} instanceId DDM实例ID
     * @param {UpdateParametersReq} updateParametersReq This is a auto create Body Object
     * @param {string} [xLanguage] 语种，默认中文。中文:zh-cn;英文:en-us
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateInstanceParam(updateInstanceParamRequest?: UpdateInstanceParamRequest): Promise<UpdateInstanceParamResponse> {
        const options = ParamCreater().updateInstanceParam(updateInstanceParamRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改实例端口。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改实例端口
     * @param {string} instanceId DDM实例ID。
     * @param {UpdatePortRequest} updateInstancePortRequestBody 请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateInstancePort(updateInstancePortRequest?: UpdateInstancePortRequest): Promise<UpdateInstancePortResponse> {
        const options = ParamCreater().updateInstancePort(updateInstancePortRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改DDM实例安全组。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改DDM实例安全组
     * @param {string} instanceId DDM实例ID
     * @param {ModifyInstanceSecurityGroupReq} modifyInstanceSecurityGroupReq This is a auto create Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateInstanceSecurityGroup(updateInstanceSecurityGroupRequest?: UpdateInstanceSecurityGroupRequest): Promise<UpdateInstanceSecurityGroupResponse> {
        const options = ParamCreater().updateInstanceSecurityGroup(updateInstanceSecurityGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改DDM已关联的数据库实例的读策略。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改DDM已关联的数据库实例的读策略
     * @param {string} instanceId DDM实例ID
     * @param {ModifyReadAndWriteStrategyReq} modifyReadAndWriteStrategyReq This is a auto read-write-strategy Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateReadAndWriteStrategy(updateReadAndWriteStrategyRequest?: UpdateReadAndWriteStrategyRequest): Promise<UpdateReadAndWriteStrategyResponse> {
        const options = ParamCreater().updateReadAndWriteStrategy(updateReadAndWriteStrategyRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改现有DDM帐号的权限或者与逻辑库的管理关系。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改DDM帐号
     * @param {string} instanceId DDM实例ID。
     * @param {string} username 需要修改的DDM帐号名称。
     * @param {UpdateUserReq} updateUserReq This is a auto create Body Object
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateUser(updateUserRequest?: UpdateUserRequest): Promise<UpdateUserResponse> {
        const options = ParamCreater().updateUser(updateUserRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 导入所有逻辑库物理分片分布关系，以此创建相同物理分片分布关系的逻辑库。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 导入逻辑库元数据
     * @param {string} instanceId DDM实例ID
     * @param {LoadSchemaMetadataReq} uploadSchemaMetadataRequestBody 导入逻辑库请求体
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public uploadSchemaMetadata(uploadSchemaMetadataRequest?: UploadSchemaMetadataRequest): Promise<UploadSchemaMetadataResponse> {
        const options = ParamCreater().uploadSchemaMetadata(uploadSchemaMetadataRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 弱密码校验
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 弱密码校验
     * @param {WeakPasswordReq} weakPasswordReq 弱密码请求参数。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public validateWeakPassword(validateWeakPasswordRequest?: ValidateWeakPasswordRequest): Promise<ValidateWeakPasswordResponse> {
        const options = ParamCreater().validateWeakPassword(validateWeakPasswordRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * rds连通性检查V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary rds连通性检查V3
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {EsdbCheckRdsConnectionsRequestV3} checkDataNodeConnectionRequestBody **参数解释**：  rds连通性检查的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public checkDataNodeConnection(checkDataNodeConnectionRequest?: CheckDataNodeConnectionRequest): Promise<CheckDataNodeConnectionResponse> {
        const options = ParamCreater().checkDataNodeConnection(checkDataNodeConnectionRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 比较参数组V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 比较参数组V3
     * @param {ConfigurationDiffReqV3} compareParameterGroupsRequestBody **参数解释**：  比较参数组的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public compareParameterGroups(compareParameterGroupsRequest?: CompareParameterGroupsRequest): Promise<CompareParameterGroupsResponse> {
        const options = ParamCreater().compareParameterGroups(compareParameterGroupsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 复制参数组V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 复制参数组V3
     * @param {string} configId **参数解释**：  参数组ID。不能使用默认参数组进行复制  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，长度为36个字符。  **默认取值**：  不涉及。
     * @param {ConfigurationCopyReqV3} copyConfigurationRequestBody **参数解释**：  复制参数组的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public copyConfiguration(copyConfigurationRequest?: CopyConfigurationRequest): Promise<CopyConfigurationResponse> {
        const options = ParamCreater().copyConfiguration(copyConfigurationRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 参数组应用记录V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 参数组应用记录V3
     * @param {string} configId **参数解释**：  参数组ID。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，长度为36个字符。  **默认取值**：  不涉及。
     * @param {number} [offset] **参数解释**：  分页参数: 起始值。  **约束限制**：  不涉及。  **取值范围**：  大于等于0。  **默认取值**：  默认值是0。
     * @param {number} [limit] **参数解释**：  分页参数: 每页记录数。  **约束限制**：  不涉及。  **取值范围**：  大于0且小于等于128。  **默认取值**：  默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listConfigurationApplyHistories(listConfigurationApplyHistoriesRequest?: ListConfigurationApplyHistoriesRequest): Promise<ListConfigurationApplyHistoriesResponse> {
        const options = ParamCreater().listConfigurationApplyHistories(listConfigurationApplyHistoriesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询可应用的实例列表V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询可应用的实例列表V3
     * @param {string} configId **参数解释**：  参数组ID。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，长度为36个字符。  **默认取值**：  不涉及。
     * @param {number} [offset] **参数解释**：  分页参数: 起始值。  **约束限制**：  不涉及。  **取值范围**：  大于等于0。  **默认取值**：  默认值是0。
     * @param {number} [limit] **参数解释**：  分页参数: 每页记录数。  **约束限制**：  不涉及。  **取值范围**：  大于0且小于等于128。  **默认取值**：  默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listInstancesConfigurations(listInstancesConfigurationsRequest?: ListInstancesConfigurationsRequest): Promise<ListInstancesConfigurationsResponse> {
        const options = ParamCreater().listInstancesConfigurations(listInstancesConfigurationsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 移动TMLOG文件
     * 将当前的TMLOG文件压缩移动到备份目录下
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 移动TMLOG文件
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {MoveTmlogsRequest} moveTmlogFilesRequestBody **参数解释**：  移动TMLOG文件的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public moveTmlogFiles(moveTmlogFilesRequest?: MoveTmlogFilesRequest): Promise<MoveTmlogFilesResponse> {
        const options = ParamCreater().moveTmlogFiles(moveTmlogFilesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 更新参数组V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 更新参数组V3
     * @param {string} configId **参数解释**：  参数组ID。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，长度为36个字符。  **默认取值**：  不涉及。
     * @param {ConfigurationUpdateReqV3} resetParameterGroupRequestBody **参数解释**：  更新参数组的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public resetParameterGroup(resetParameterGroupRequest?: ResetParameterGroupRequest): Promise<ResetParameterGroupResponse> {
        const options = ParamCreater().resetParameterGroup(resetParameterGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 设置实例只读状态V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 设置实例只读状态V3
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {ReadOnlySwitchReq} setReadOnlyStatusRequestBody **参数解释**：  设置实例只读状态的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public setReadOnlyStatus(setReadOnlyStatusRequest?: SetReadOnlyStatusRequest): Promise<SetReadOnlyStatusResponse> {
        const options = ParamCreater().setReadOnlyStatus(setReadOnlyStatusRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询实例详情V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询实例详情V3
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showDdmDetail(showDdmDetailRequest?: ShowDdmDetailRequest): Promise<ShowDdmDetailResponse> {
        const options = ParamCreater().showDdmDetail(showDdmDetailRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询TMLOG信息
     * TMLOG记录XA事务信息，用以支持事务恢复
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询TMLOG信息
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {number} [offset] 参数解释：  索引位置，偏移量。  约束限制：  不涉及。  取值范围：  大于等于0。  默认取值：  默认值是0。
     * @param {number} [limit] 参数解释：  查询记录数。  约束限制：  不涉及。  取值范围：  大于0且小于等于128。  默认取值：  默认值是10。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTmlogInfos(showTmlogInfosRequest?: ShowTmlogInfosRequest): Promise<ShowTmlogInfosResponse> {
        const options = ParamCreater().showTmlogInfos(showTmlogInfosRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 批量设置读策略
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 批量设置读策略V3
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {BatchModifyReadAndWriteStrategyRequest} batchModifyReadWriteStrategyRequestBody **参数解释**：  批量设置读策略的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public batchModifyReadWriteStrategy(batchModifyReadWriteStrategyRequest?: BatchModifyReadWriteStrategyRequest): Promise<BatchModifyReadWriteStrategyResponse> {
        const options = ParamCreater().batchModifyReadWriteStrategy(batchModifyReadWriteStrategyRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 更换关联数据节点V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 更换关联数据节点V3
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {ChangeRelatedDnsReq} changeRelatedDnsRequestBody **参数解释**：  更换关联数据节点的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public changeRelatedDns(changeRelatedDnsRequest?: ChangeRelatedDnsRequest): Promise<ChangeRelatedDnsResponse> {
        const options = ParamCreater().changeRelatedDns(changeRelatedDnsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改sql黑名单V3
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改sql黑名单
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {string} logicDbName **参数解释**：  逻辑库名称。  **约束限制**：  不涉及  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {ConfigSqlBlacklistReqV3VO} modifySqlBlackListRequestBody **参数解释**：  修改sql黑名单的请求体。  **约束限制**：  不涉及。  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public modifySqlBlackList(modifySqlBlackListRequest?: ModifySqlBlackListRequest): Promise<ModifySqlBlackListResponse> {
        const options = ParamCreater().modifySqlBlackList(modifySqlBlackListRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询sql黑名单
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询sql黑名单V3
     * @param {string} instanceId **参数解释**：  实例ID，此参数是实例的唯一标识。  **约束限制**：  不涉及。  **取值范围**：  只能由英文字母、数字组成，后缀为in09，长度为36个字符。  **默认取值**：  不涉及。
     * @param {string} logicDbName **参数解释**：  逻辑库名称。  **约束限制**：  不涉及  **取值范围**：  不涉及。  **默认取值**：  不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listSqlBlack(listSqlBlackRequest?: ListSqlBlackRequest): Promise<ListSqlBlackResponse> {
        const options = ParamCreater().listSqlBlack(listSqlBlackRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }
}

export const ParamCreater = function () {
    return {
    
        /**
         * 变更内核版本
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        changeDatabaseVersion(changeDatabaseVersionRequest?: ChangeDatabaseVersionRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/database-version/change-version",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (changeDatabaseVersionRequest !== null && changeDatabaseVersionRequest !== undefined) {
                if (changeDatabaseVersionRequest instanceof ChangeDatabaseVersionRequest) {
                    instanceId = changeDatabaseVersionRequest.instanceId;
                    body = changeDatabaseVersionRequest.body
                } else {
                    instanceId = changeDatabaseVersionRequest['instance_id'];
                    body = changeDatabaseVersionRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling changeDatabaseVersion.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建参数组
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createDdmConfigurations(createDdmConfigurationsRequest?: CreateDdmConfigurationsRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/configurations",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (createDdmConfigurationsRequest !== null && createDdmConfigurationsRequest !== undefined) {
                if (createDdmConfigurationsRequest instanceof CreateDdmConfigurationsRequest) {
                    body = createDdmConfigurationsRequest.body
                } else {
                    body = createDdmConfigurationsRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除参数组
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteConfiguration(deleteConfigurationRequest?: DeleteConfigurationRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/configurations/{config_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let configId;

            if (deleteConfigurationRequest !== null && deleteConfigurationRequest !== undefined) {
                if (deleteConfigurationRequest instanceof DeleteConfigurationRequest) {
                    configId = deleteConfigurationRequest.configId;
                } else {
                    configId = deleteConfigurationRequest['config_id'];
                }
            }

        
            if (configId === null || configId === undefined) {
            throw new RequiredError('configId','Required parameter configId was null or undefined when calling deleteConfiguration.');
            }

            options.pathParams = { 'config_id': configId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询可变更内核版本
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listDatabaseAvailableVersions(listDatabaseAvailableVersionsRequest?: ListDatabaseAvailableVersionsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/database-version/available-versions",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (listDatabaseAvailableVersionsRequest !== null && listDatabaseAvailableVersionsRequest !== undefined) {
                if (listDatabaseAvailableVersionsRequest instanceof ListDatabaseAvailableVersionsRequest) {
                    instanceId = listDatabaseAvailableVersionsRequest.instanceId;
                } else {
                    instanceId = listDatabaseAvailableVersionsRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listDatabaseAvailableVersions.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 获取参数模板列表，包括所有DDM的默认参数模板和用户创建的参数模板。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listDdmConfigurations(listDdmConfigurationsRequest?: ListDdmConfigurationsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/configurations",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let offset;
            
            let limit;

            if (listDdmConfigurationsRequest !== null && listDdmConfigurationsRequest !== undefined) {
                if (listDdmConfigurationsRequest instanceof ListDdmConfigurationsRequest) {
                    offset = listDdmConfigurationsRequest.offset;
                    limit = listDdmConfigurationsRequest.limit;
                } else {
                    offset = listDdmConfigurationsRequest['offset'];
                    limit = listDdmConfigurationsRequest['limit'];
                }
            }

        
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改实例参数
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        modifyConfiguration(modifyConfigurationRequest?: ModifyConfigurationRequest) {
            const options = {
                method: "PUT",
                url: "/v3.1/{project_id}/instances/{instance_id}/configurations",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (modifyConfigurationRequest !== null && modifyConfigurationRequest !== undefined) {
                if (modifyConfigurationRequest instanceof ModifyConfigurationRequest) {
                    instanceId = modifyConfigurationRequest.instanceId;
                    body = modifyConfigurationRequest.body
                } else {
                    instanceId = modifyConfigurationRequest['instance_id'];
                    body = modifyConfigurationRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling modifyConfiguration.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 回滚内核版本
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        rollBackDatabaseVersion(rollBackDatabaseVersionRequest?: RollBackDatabaseVersionRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/database-version/rollback-version",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (rollBackDatabaseVersionRequest !== null && rollBackDatabaseVersionRequest !== undefined) {
                if (rollBackDatabaseVersionRequest instanceof RollBackDatabaseVersionRequest) {
                    instanceId = rollBackDatabaseVersionRequest.instanceId;
                } else {
                    instanceId = rollBackDatabaseVersionRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling rollBackDatabaseVersion.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 获取指定参数模板的参数
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showConfiguration(showConfigurationRequest?: ShowConfigurationRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/configurations/{config_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let configId;

            if (showConfigurationRequest !== null && showConfigurationRequest !== undefined) {
                if (showConfigurationRequest instanceof ShowConfigurationRequest) {
                    configId = showConfigurationRequest.configId;
                } else {
                    configId = showConfigurationRequest['config_id'];
                }
            }

        
            if (configId === null || configId === undefined) {
            throw new RequiredError('configId','Required parameter configId was null or undefined when calling showConfiguration.');
            }

            options.pathParams = { 'config_id': configId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 内核版本风险提醒
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showRiskInfo(showRiskInfoRequest?: ShowRiskInfoRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/show-risk-info",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (showRiskInfoRequest !== null && showRiskInfoRequest !== undefined) {
                if (showRiskInfoRequest instanceof ShowRiskInfoRequest) {
                    instanceId = showRiskInfoRequest.instanceId;
                } else {
                    instanceId = showRiskInfoRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showRiskInfo.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询API版本列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listApiVersion() {
            const options = {
                method: "GET",
                url: "/",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;


            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 批量删除实例的节点
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        batchDeleteNodes(batchDeleteNodesRequest?: BatchDeleteNodesRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/nodes/batch-delete",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (batchDeleteNodesRequest !== null && batchDeleteNodesRequest !== undefined) {
                if (batchDeleteNodesRequest instanceof BatchDeleteNodesRequest) {
                    instanceId = batchDeleteNodesRequest.instanceId;
                    body = batchDeleteNodesRequest.body
                } else {
                    instanceId = batchDeleteNodesRequest['instance_id'];
                    body = batchDeleteNodesRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling batchDeleteNodes.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 绑定弹性公网IP
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        bindEip(bindEipRequest?: BindEipRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/eip",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (bindEipRequest !== null && bindEipRequest !== undefined) {
                if (bindEipRequest instanceof BindEipRequest) {
                    instanceId = bindEipRequest.instanceId;
                    body = bindEipRequest.body
                } else {
                    instanceId = bindEipRequest['instance_id'];
                    body = bindEipRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling bindEip.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 取消分片变更
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        cancelMigration(cancelMigrationRequest?: CancelMigrationRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/jobs/{job_id}/cancel",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let dbName;
            
            let jobId;

            if (cancelMigrationRequest !== null && cancelMigrationRequest !== undefined) {
                if (cancelMigrationRequest instanceof CancelMigrationRequest) {
                    instanceId = cancelMigrationRequest.instanceId;
                    dbName = cancelMigrationRequest.dbName;
                    jobId = cancelMigrationRequest.jobId;
                } else {
                    instanceId = cancelMigrationRequest['instance_id'];
                    dbName = cancelMigrationRequest['db_name'];
                    jobId = cancelMigrationRequest['job_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling cancelMigration.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling cancelMigration.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling cancelMigration.');
            }

            options.pathParams = { 'instance_id': instanceId,'db_name': dbName,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改切换路由策略
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        changeStrategy(changeStrategyRequest?: ChangeStrategyRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/jobs/{job_id}/route-switch-strategy",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let dbName;
            
            let jobId;

            if (changeStrategyRequest !== null && changeStrategyRequest !== undefined) {
                if (changeStrategyRequest instanceof ChangeStrategyRequest) {
                    instanceId = changeStrategyRequest.instanceId;
                    dbName = changeStrategyRequest.dbName;
                    jobId = changeStrategyRequest.jobId;
                    body = changeStrategyRequest.body
                } else {
                    instanceId = changeStrategyRequest['instance_id'];
                    dbName = changeStrategyRequest['db_name'];
                    jobId = changeStrategyRequest['job_id'];
                    body = changeStrategyRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling changeStrategy.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling changeStrategy.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling changeStrategy.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'db_name': dbName,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 分片变更预校验
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        checkMigrateLogicDb(checkMigrateLogicDbRequest?: CheckMigrateLogicDbRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/precheck",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let dbName;

            if (checkMigrateLogicDbRequest !== null && checkMigrateLogicDbRequest !== undefined) {
                if (checkMigrateLogicDbRequest instanceof CheckMigrateLogicDbRequest) {
                    instanceId = checkMigrateLogicDbRequest.instanceId;
                    dbName = checkMigrateLogicDbRequest.dbName;
                    body = checkMigrateLogicDbRequest.body
                } else {
                    instanceId = checkMigrateLogicDbRequest['instance_id'];
                    dbName = checkMigrateLogicDbRequest['db_name'];
                    body = checkMigrateLogicDbRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling checkMigrateLogicDb.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling checkMigrateLogicDb.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'db_name': dbName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询分片变更预校验异步结果
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        checkPreliminaryResults(checkPreliminaryResultsRequest?: CheckPreliminaryResultsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/precheck/{job_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let dbName;
            
            let jobId;

            if (checkPreliminaryResultsRequest !== null && checkPreliminaryResultsRequest !== undefined) {
                if (checkPreliminaryResultsRequest instanceof CheckPreliminaryResultsRequest) {
                    instanceId = checkPreliminaryResultsRequest.instanceId;
                    dbName = checkPreliminaryResultsRequest.dbName;
                    jobId = checkPreliminaryResultsRequest.jobId;
                } else {
                    instanceId = checkPreliminaryResultsRequest['instance_id'];
                    dbName = checkPreliminaryResultsRequest['db_name'];
                    jobId = checkPreliminaryResultsRequest['job_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling checkPreliminaryResults.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling checkPreliminaryResults.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling checkPreliminaryResults.');
            }

            options.pathParams = { 'instance_id': instanceId,'db_name': dbName,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 清理分片变更
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        cleanMigration(cleanMigrationRequest?: CleanMigrationRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/jobs/{job_id}/clean",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let dbName;
            
            let jobId;

            if (cleanMigrationRequest !== null && cleanMigrationRequest !== undefined) {
                if (cleanMigrationRequest instanceof CleanMigrationRequest) {
                    instanceId = cleanMigrationRequest.instanceId;
                    dbName = cleanMigrationRequest.dbName;
                    jobId = cleanMigrationRequest.jobId;
                } else {
                    instanceId = cleanMigrationRequest['instance_id'];
                    dbName = cleanMigrationRequest['db_name'];
                    jobId = cleanMigrationRequest['job_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling cleanMigration.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling cleanMigration.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling cleanMigration.');
            }

            options.pathParams = { 'instance_id': instanceId,'db_name': dbName,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建DDM逻辑库。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createDatabase(createDatabaseRequest?: CreateDatabaseRequest) {
            const options = {
                method: "POST",
                url: "/v1/{project_id}/instances/{instance_id}/databases",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (createDatabaseRequest !== null && createDatabaseRequest !== undefined) {
                if (createDatabaseRequest instanceof CreateDatabaseRequest) {
                    instanceId = createDatabaseRequest.instanceId;
                    body = createDatabaseRequest.body
                } else {
                    instanceId = createDatabaseRequest['instance_id'];
                    body = createDatabaseRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling createDatabase.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建DDM逻辑库。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createDdmDatabase(createDdmDatabaseRequest?: CreateDdmDatabaseRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/databases",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (createDdmDatabaseRequest !== null && createDdmDatabaseRequest !== undefined) {
                if (createDdmDatabaseRequest instanceof CreateDdmDatabaseRequest) {
                    instanceId = createDdmDatabaseRequest.instanceId;
                    body = createDdmDatabaseRequest.body
                } else {
                    instanceId = createDdmDatabaseRequest['instance_id'];
                    body = createDdmDatabaseRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling createDdmDatabase.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 购买创建DDM实例
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createDdmInstance(createDdmInstanceRequest?: CreateDdmInstanceRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (createDdmInstanceRequest !== null && createDdmInstanceRequest !== undefined) {
                if (createDdmInstanceRequest instanceof CreateDdmInstanceRequest) {
                    body = createDdmInstanceRequest.body
                } else {
                    body = createDdmInstanceRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 账号用于连接和管理逻辑库。一个DDM账号可以关联多个逻辑库。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createDdmUser(createDdmUserRequest?: CreateDdmUserRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/users",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (createDdmUserRequest !== null && createDdmUserRequest !== undefined) {
                if (createDdmUserRequest instanceof CreateDdmUserRequest) {
                    instanceId = createDdmUserRequest.instanceId;
                    body = createDdmUserRequest.body
                } else {
                    instanceId = createDdmUserRequest['instance_id'];
                    body = createDdmUserRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling createDdmUser.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建组
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createGroup(createGroupRequest?: CreateGroupRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/groups",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (createGroupRequest !== null && createGroupRequest !== undefined) {
                if (createGroupRequest instanceof CreateGroupRequest) {
                    instanceId = createGroupRequest.instanceId;
                    body = createGroupRequest.body
                } else {
                    instanceId = createGroupRequest['instance_id'];
                    body = createGroupRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling createGroup.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建一个DDM实例。
         * 
         * DDM运行于虚拟私有云。申请DDM实例前，需保证有可用的虚拟私有云，并且已配置好子网与安全组。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createInstance(createInstanceRequest?: CreateInstanceRequest) {
            const options = {
                method: "POST",
                url: "/v1/{project_id}/instances",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (createInstanceRequest !== null && createInstanceRequest !== undefined) {
                if (createInstanceRequest instanceof CreateInstanceRequest) {
                    body = createInstanceRequest.body
                } else {
                    body = createInstanceRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * DDM帐号用于连接和管理逻辑库。一个DDM实例最多能创建100个DDM帐号，一个DDM帐号可以关联多个逻辑库。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createUsers(createUsersRequest?: CreateUsersRequest) {
            const options = {
                method: "POST",
                url: "/v1/{project_id}/instances/{instance_id}/users",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (createUsersRequest !== null && createUsersRequest !== undefined) {
                if (createUsersRequest instanceof CreateUsersRequest) {
                    instanceId = createUsersRequest.instanceId;
                    body = createUsersRequest.body
                } else {
                    instanceId = createUsersRequest['instance_id'];
                    body = createUsersRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling createUsers.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除备份
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteBackup(deleteBackupRequest?: DeleteBackupRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/backups/{backup_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let backupId;

            if (deleteBackupRequest !== null && deleteBackupRequest !== undefined) {
                if (deleteBackupRequest instanceof DeleteBackupRequest) {
                    backupId = deleteBackupRequest.backupId;
                } else {
                    backupId = deleteBackupRequest['backup_id'];
                }
            }

        
            if (backupId === null || backupId === undefined) {
            throw new RequiredError('backupId','Required parameter backupId was null or undefined when calling deleteBackup.');
            }

            options.pathParams = { 'backup_id': backupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除指定的逻辑库，释放该逻辑库的所有资源。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteDatabase(deleteDatabaseRequest?: DeleteDatabaseRequest) {
            const options = {
                method: "DELETE",
                url: "/v1/{project_id}/instances/{instance_id}/databases/{ddm_dbname}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let ddmDbname;
            
            let deleteRdsData;

            if (deleteDatabaseRequest !== null && deleteDatabaseRequest !== undefined) {
                if (deleteDatabaseRequest instanceof DeleteDatabaseRequest) {
                    instanceId = deleteDatabaseRequest.instanceId;
                    ddmDbname = deleteDatabaseRequest.ddmDbname;
                    deleteRdsData = deleteDatabaseRequest.deleteRdsData;
                } else {
                    instanceId = deleteDatabaseRequest['instance_id'];
                    ddmDbname = deleteDatabaseRequest['ddm_dbname'];
                    deleteRdsData = deleteDatabaseRequest['delete_rds_data'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling deleteDatabase.');
            }
            if (ddmDbname === null || ddmDbname === undefined) {
            throw new RequiredError('ddmDbname','Required parameter ddmDbname was null or undefined when calling deleteDatabase.');
            }
            if (deleteRdsData !== null && deleteRdsData !== undefined) {
                localVarQueryParameter['delete_rds_data'] = deleteRdsData;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId,'ddm_dbname': ddmDbname, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除指定的逻辑库。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteDdmDatabase(deleteDdmDatabaseRequest?: DeleteDdmDatabaseRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{database_name}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let databaseName;
            
            let deleteDnData;

            if (deleteDdmDatabaseRequest !== null && deleteDdmDatabaseRequest !== undefined) {
                if (deleteDdmDatabaseRequest instanceof DeleteDdmDatabaseRequest) {
                    instanceId = deleteDdmDatabaseRequest.instanceId;
                    databaseName = deleteDdmDatabaseRequest.databaseName;
                    deleteDnData = deleteDdmDatabaseRequest.deleteDnData;
                } else {
                    instanceId = deleteDdmDatabaseRequest['instance_id'];
                    databaseName = deleteDdmDatabaseRequest['database_name'];
                    deleteDnData = deleteDdmDatabaseRequest['delete_dn_data'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling deleteDdmDatabase.');
            }
            if (databaseName === null || databaseName === undefined) {
            throw new RequiredError('databaseName','Required parameter databaseName was null or undefined when calling deleteDdmDatabase.');
            }
            if (deleteDnData === null || deleteDnData === undefined) {
                throw new RequiredError('deleteDnData','Required parameter deleteDnData was null or undefined when calling deleteDdmDatabase.');
            }
            if (deleteDnData !== null && deleteDnData !== undefined) {
                localVarQueryParameter['delete_dn_data'] = deleteDnData;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId,'database_name': databaseName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除指定的DDM实例，释放该实例的所有资源。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteDdmInstance(deleteDdmInstanceRequest?: DeleteDdmInstanceRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/instances/{instance_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let deleteDnData;

            if (deleteDdmInstanceRequest !== null && deleteDdmInstanceRequest !== undefined) {
                if (deleteDdmInstanceRequest instanceof DeleteDdmInstanceRequest) {
                    instanceId = deleteDdmInstanceRequest.instanceId;
                    deleteDnData = deleteDdmInstanceRequest.deleteDnData;
                } else {
                    instanceId = deleteDdmInstanceRequest['instance_id'];
                    deleteDnData = deleteDdmInstanceRequest['delete_dn_data'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling deleteDdmInstance.');
            }
            if (deleteDnData !== null && deleteDnData !== undefined) {
                localVarQueryParameter['delete_dn_data'] = deleteDnData;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除账号。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteDdmUser(deleteDdmUserRequest?: DeleteDdmUserRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/instances/{instance_id}/users/{username}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let username;

            if (deleteDdmUserRequest !== null && deleteDdmUserRequest !== undefined) {
                if (deleteDdmUserRequest instanceof DeleteDdmUserRequest) {
                    instanceId = deleteDdmUserRequest.instanceId;
                    username = deleteDdmUserRequest.username;
                } else {
                    instanceId = deleteDdmUserRequest['instance_id'];
                    username = deleteDdmUserRequest['username'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling deleteDdmUser.');
            }
            if (username === null || username === undefined) {
            throw new RequiredError('username','Required parameter username was null or undefined when calling deleteDdmUser.');
            }

            options.pathParams = { 'instance_id': instanceId,'username': username, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除实例组
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteGroup(deleteGroupRequest?: DeleteGroupRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/instances/{instance_id}/groups/{group_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let groupId;

            if (deleteGroupRequest !== null && deleteGroupRequest !== undefined) {
                if (deleteGroupRequest instanceof DeleteGroupRequest) {
                    instanceId = deleteGroupRequest.instanceId;
                    groupId = deleteGroupRequest.groupId;
                } else {
                    instanceId = deleteGroupRequest['instance_id'];
                    groupId = deleteGroupRequest['group_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling deleteGroup.');
            }
            if (groupId === null || groupId === undefined) {
            throw new RequiredError('groupId','Required parameter groupId was null or undefined when calling deleteGroup.');
            }

            options.pathParams = { 'instance_id': instanceId,'group_id': groupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除指定的DDM实例，释放该实例的所有资源。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteInstance(deleteInstanceRequest?: DeleteInstanceRequest) {
            const options = {
                method: "DELETE",
                url: "/v1/{project_id}/instances/{instance_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let deleteRdsData;

            if (deleteInstanceRequest !== null && deleteInstanceRequest !== undefined) {
                if (deleteInstanceRequest instanceof DeleteInstanceRequest) {
                    instanceId = deleteInstanceRequest.instanceId;
                    deleteRdsData = deleteInstanceRequest.deleteRdsData;
                } else {
                    instanceId = deleteInstanceRequest['instance_id'];
                    deleteRdsData = deleteInstanceRequest['delete_rds_data'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling deleteInstance.');
            }
            if (deleteRdsData !== null && deleteRdsData !== undefined) {
                localVarQueryParameter['delete_rds_data'] = deleteRdsData;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除实例的节点。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteNodes(deleteNodesRequest?: DeleteNodesRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/instances/{instance_id}/nodes",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (deleteNodesRequest !== null && deleteNodesRequest !== undefined) {
                if (deleteNodesRequest instanceof DeleteNodesRequest) {
                    instanceId = deleteNodesRequest.instanceId;
                    body = deleteNodesRequest.body
                } else {
                    instanceId = deleteNodesRequest['instance_id'];
                    body = deleteNodesRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling deleteNodes.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除指定的DDM实例帐号，如果帐号关联了逻辑库，则对应的关联关系也会删除。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteUser(deleteUserRequest?: DeleteUserRequest) {
            const options = {
                method: "DELETE",
                url: "/v1/{project_id}/instances/{instance_id}/users/{username}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let username;

            if (deleteUserRequest !== null && deleteUserRequest !== undefined) {
                if (deleteUserRequest instanceof DeleteUserRequest) {
                    instanceId = deleteUserRequest.instanceId;
                    username = deleteUserRequest.username;
                } else {
                    instanceId = deleteUserRequest['instance_id'];
                    username = deleteUserRequest['username'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling deleteUser.');
            }
            if (username === null || username === undefined) {
            throw new RequiredError('username','Required parameter username was null or undefined when calling deleteUser.');
            }

            options.pathParams = { 'instance_id': instanceId,'username': username, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 导出所有逻辑库物理分片在数据节点上的分布关系
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        downloadSchemaMetadata(downloadSchemaMetadataRequest?: DownloadSchemaMetadataRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/schema-metadata",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (downloadSchemaMetadataRequest !== null && downloadSchemaMetadataRequest !== undefined) {
                if (downloadSchemaMetadataRequest instanceof DownloadSchemaMetadataRequest) {
                    instanceId = downloadSchemaMetadataRequest.instanceId;
                } else {
                    instanceId = downloadSchemaMetadataRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling downloadSchemaMetadata.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * kill逻辑会话
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        executeKillLogicalProcesses(executeKillLogicalProcessesRequest?: ExecuteKillLogicalProcessesRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/instances/{instance_id}/logical-processes",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (executeKillLogicalProcessesRequest !== null && executeKillLogicalProcessesRequest !== undefined) {
                if (executeKillLogicalProcessesRequest instanceof ExecuteKillLogicalProcessesRequest) {
                    instanceId = executeKillLogicalProcessesRequest.instanceId;
                    body = executeKillLogicalProcessesRequest.body
                } else {
                    instanceId = executeKillLogicalProcessesRequest['instance_id'];
                    body = executeKillLogicalProcessesRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling executeKillLogicalProcesses.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * kill物理会话
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        executeKillPhysicalProcesses(executeKillPhysicalProcessesRequest?: ExecuteKillPhysicalProcessesRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/instances/{instance_id}/physical-processes",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (executeKillPhysicalProcessesRequest !== null && executeKillPhysicalProcessesRequest !== undefined) {
                if (executeKillPhysicalProcessesRequest instanceof ExecuteKillPhysicalProcessesRequest) {
                    instanceId = executeKillPhysicalProcessesRequest.instanceId;
                    body = executeKillPhysicalProcessesRequest.body
                } else {
                    instanceId = executeKillPhysicalProcessesRequest['instance_id'];
                    body = executeKillPhysicalProcessesRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling executeKillPhysicalProcesses.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 对指定的DDM实例的节点个数进行扩容，支持按需实例与包周期实例。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        expandDdmInstanceNodes(expandDdmInstanceNodesRequest?: ExpandDdmInstanceNodesRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/nodes",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (expandDdmInstanceNodesRequest !== null && expandDdmInstanceNodesRequest !== undefined) {
                if (expandDdmInstanceNodesRequest instanceof ExpandDdmInstanceNodesRequest) {
                    instanceId = expandDdmInstanceNodesRequest.instanceId;
                    body = expandDdmInstanceNodesRequest.body
                } else {
                    instanceId = expandDdmInstanceNodesRequest['instance_id'];
                    body = expandDdmInstanceNodesRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling expandDdmInstanceNodes.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 对指定的DDM实例的节点个数进行扩容，支持按需实例与包周期实例。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        expandInstanceNodes(expandInstanceNodesRequest?: ExpandInstanceNodesRequest) {
            const options = {
                method: "POST",
                url: "/v2/{project_id}/instances/{instance_id}/action/enlarge",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (expandInstanceNodesRequest !== null && expandInstanceNodesRequest !== undefined) {
                if (expandInstanceNodesRequest instanceof ExpandInstanceNodesRequest) {
                    instanceId = expandInstanceNodesRequest.instanceId;
                    body = expandInstanceNodesRequest.body
                } else {
                    instanceId = expandInstanceNodesRequest['instance_id'];
                    body = expandInstanceNodesRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling expandInstanceNodes.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询创建逻辑库可选取的数据节点实例列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listAvailableRds(listAvailableRdsRequest?: ListAvailableRdsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/available-data-nodes",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (listAvailableRdsRequest !== null && listAvailableRdsRequest !== undefined) {
                if (listAvailableRdsRequest instanceof ListAvailableRdsRequest) {
                    instanceId = listAvailableRdsRequest.instanceId;
                    offset = listAvailableRdsRequest.offset;
                    limit = listAvailableRdsRequest.limit;
                } else {
                    instanceId = listAvailableRdsRequest['instance_id'];
                    offset = listAvailableRdsRequest['offset'];
                    limit = listAvailableRdsRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listAvailableRds.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询分片变更可选取的数据节点实例列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listAvailableRdsForMigrate(listAvailableRdsForMigrateRequest?: ListAvailableRdsForMigrateRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/available-data-nodes",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let dbName;
            
            let offset;
            
            let limit;

            if (listAvailableRdsForMigrateRequest !== null && listAvailableRdsForMigrateRequest !== undefined) {
                if (listAvailableRdsForMigrateRequest instanceof ListAvailableRdsForMigrateRequest) {
                    instanceId = listAvailableRdsForMigrateRequest.instanceId;
                    dbName = listAvailableRdsForMigrateRequest.dbName;
                    offset = listAvailableRdsForMigrateRequest.offset;
                    limit = listAvailableRdsForMigrateRequest.limit;
                } else {
                    instanceId = listAvailableRdsForMigrateRequest['instance_id'];
                    dbName = listAvailableRdsForMigrateRequest['db_name'];
                    offset = listAvailableRdsForMigrateRequest['offset'];
                    limit = listAvailableRdsForMigrateRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listAvailableRdsForMigrate.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling listAvailableRdsForMigrate.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId,'db_name': dbName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询创建逻辑库可选取的数据库实例列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listAvailableRdsList(listAvailableRdsListRequest?: ListAvailableRdsListRequest) {
            const options = {
                method: "GET",
                url: "/v1/{project_id}/instances/{instance_id}/rds",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (listAvailableRdsListRequest !== null && listAvailableRdsListRequest !== undefined) {
                if (listAvailableRdsListRequest instanceof ListAvailableRdsListRequest) {
                    instanceId = listAvailableRdsListRequest.instanceId;
                    offset = listAvailableRdsListRequest.offset;
                    limit = listAvailableRdsListRequest.limit;
                } else {
                    instanceId = listAvailableRdsListRequest['instance_id'];
                    offset = listAvailableRdsListRequest['offset'];
                    limit = listAvailableRdsListRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listAvailableRdsList.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 获取备份列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listBackups(listBackupsRequest?: ListBackupsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/backups",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let instanceName;
            
            let backupName;
            
            let offset;
            
            let limit;

            if (listBackupsRequest !== null && listBackupsRequest !== undefined) {
                if (listBackupsRequest instanceof ListBackupsRequest) {
                    instanceId = listBackupsRequest.instanceId;
                    instanceName = listBackupsRequest.instanceName;
                    backupName = listBackupsRequest.backupName;
                    offset = listBackupsRequest.offset;
                    limit = listBackupsRequest.limit;
                } else {
                    instanceId = listBackupsRequest['instance_id'];
                    instanceName = listBackupsRequest['instance_name'];
                    backupName = listBackupsRequest['backup_name'];
                    offset = listBackupsRequest['offset'];
                    limit = listBackupsRequest['limit'];
                }
            }

        
            if (instanceId !== null && instanceId !== undefined) {
                localVarQueryParameter['instance_id'] = instanceId;
            }
            if (instanceName !== null && instanceName !== undefined) {
                localVarQueryParameter['instance_name'] = instanceName;
            }
            if (backupName !== null && backupName !== undefined) {
                localVarQueryParameter['backup_name'] = backupName;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM逻辑库列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listDatabases(listDatabasesRequest?: ListDatabasesRequest) {
            const options = {
                method: "GET",
                url: "/v1/{project_id}/instances/{instance_id}/databases",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (listDatabasesRequest !== null && listDatabasesRequest !== undefined) {
                if (listDatabasesRequest instanceof ListDatabasesRequest) {
                    instanceId = listDatabasesRequest.instanceId;
                    offset = listDatabasesRequest.offset;
                    limit = listDatabasesRequest.limit;
                } else {
                    instanceId = listDatabasesRequest['instance_id'];
                    offset = listDatabasesRequest['offset'];
                    limit = listDatabasesRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listDatabases.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM引擎信息
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listDdmEngines(listDdmEnginesRequest?: ListDdmEnginesRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/engines",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let offset;
            
            let limit;

            if (listDdmEnginesRequest !== null && listDdmEnginesRequest !== undefined) {
                if (listDdmEnginesRequest instanceof ListDdmEnginesRequest) {
                    offset = listDdmEnginesRequest.offset;
                    limit = listDdmEnginesRequest.limit;
                } else {
                    offset = listDdmEnginesRequest['offset'];
                    limit = listDdmEnginesRequest['limit'];
                }
            }

        
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM可用区规格信息
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listDdmFlavors(listDdmFlavorsRequest?: ListDdmFlavorsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/flavors",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let offset;
            
            let limit;
            
            let engineId;
            
            let engineVersion;
            
            let availableZones;

            if (listDdmFlavorsRequest !== null && listDdmFlavorsRequest !== undefined) {
                if (listDdmFlavorsRequest instanceof ListDdmFlavorsRequest) {
                    offset = listDdmFlavorsRequest.offset;
                    limit = listDdmFlavorsRequest.limit;
                    engineId = listDdmFlavorsRequest.engineId;
                    engineVersion = listDdmFlavorsRequest.engineVersion;
                    availableZones = listDdmFlavorsRequest.availableZones;
                } else {
                    offset = listDdmFlavorsRequest['offset'];
                    limit = listDdmFlavorsRequest['limit'];
                    engineId = listDdmFlavorsRequest['engine_id'];
                    engineVersion = listDdmFlavorsRequest['engine_version'];
                    availableZones = listDdmFlavorsRequest['available_zones'];
                }
            }

        
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (engineId !== null && engineId !== undefined) {
                localVarQueryParameter['engine_id'] = engineId;
            }
            if (engineVersion !== null && engineVersion !== undefined) {
                localVarQueryParameter['engine_version'] = engineVersion;
            }
            if (availableZones !== null && availableZones !== undefined) {
                localVarQueryParameter['available_zones'] = availableZones;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询账号列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listDdmUsers(listDdmUsersRequest?: ListDdmUsersRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/users",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (listDdmUsersRequest !== null && listDdmUsersRequest !== undefined) {
                if (listDdmUsersRequest instanceof ListDdmUsersRequest) {
                    instanceId = listDdmUsersRequest.instanceId;
                    offset = listDdmUsersRequest.offset;
                    limit = listDdmUsersRequest.limit;
                } else {
                    instanceId = listDdmUsersRequest['instance_id'];
                    offset = listDdmUsersRequest['offset'];
                    limit = listDdmUsersRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listDdmUsers.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询实例列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listDdms(listDdmsRequest?: ListDdmsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let offset;
            
            let limit;

            if (listDdmsRequest !== null && listDdmsRequest !== undefined) {
                if (listDdmsRequest instanceof ListDdmsRequest) {
                    offset = listDdmsRequest.offset;
                    limit = listDdmsRequest.limit;
                } else {
                    offset = listDdmsRequest['offset'];
                    limit = listDdmsRequest['limit'];
                }
            }

        
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM引擎信息详情。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listEngines(listEnginesRequest?: ListEnginesRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/engines",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let offset;
            
            let limit;

            if (listEnginesRequest !== null && listEnginesRequest !== undefined) {
                if (listEnginesRequest instanceof ListEnginesRequest) {
                    offset = listEnginesRequest.offset;
                    limit = listEnginesRequest.limit;
                } else {
                    offset = listEnginesRequest['offset'];
                    limit = listEnginesRequest['limit'];
                }
            }

        
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM可用区规格信息详情。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listFlavors(listFlavorsRequest?: ListFlavorsRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/flavors",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let engineId;
            
            let offset;
            
            let limit;

            if (listFlavorsRequest !== null && listFlavorsRequest !== undefined) {
                if (listFlavorsRequest instanceof ListFlavorsRequest) {
                    engineId = listFlavorsRequest.engineId;
                    offset = listFlavorsRequest.offset;
                    limit = listFlavorsRequest.limit;
                } else {
                    engineId = listFlavorsRequest['engine_id'];
                    offset = listFlavorsRequest['offset'];
                    limit = listFlavorsRequest['limit'];
                }
            }

        
            if (engineId === null || engineId === undefined) {
                throw new RequiredError('engineId','Required parameter engineId was null or undefined when calling listFlavors.');
            }
            if (engineId !== null && engineId !== undefined) {
                localVarQueryParameter['engine_id'] = engineId;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 获取实例组信息列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listGroup(listGroupRequest?: ListGroupRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/groups",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (listGroupRequest !== null && listGroupRequest !== undefined) {
                if (listGroupRequest instanceof ListGroupRequest) {
                    instanceId = listGroupRequest.instanceId;
                    offset = listGroupRequest.offset;
                    limit = listGroupRequest.limit;
                } else {
                    instanceId = listGroupRequest['instance_id'];
                    offset = listGroupRequest['offset'];
                    limit = listGroupRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listGroup.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM实例列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listInstances(listInstancesRequest?: ListInstancesRequest) {
            const options = {
                method: "GET",
                url: "/v1/{project_id}/instances",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let offset;
            
            let limit;

            if (listInstancesRequest !== null && listInstancesRequest !== undefined) {
                if (listInstancesRequest instanceof ListInstancesRequest) {
                    offset = listInstancesRequest.offset;
                    limit = listInstancesRequest.limit;
                } else {
                    offset = listInstancesRequest['offset'];
                    limit = listInstancesRequest['limit'];
                }
            }

        
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM实例节点列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listNodes(listNodesRequest?: ListNodesRequest) {
            const options = {
                method: "GET",
                url: "/v1/{project_id}/instances/{instance_id}/nodes",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (listNodesRequest !== null && listNodesRequest !== undefined) {
                if (listNodesRequest instanceof ListNodesRequest) {
                    instanceId = listNodesRequest.instanceId;
                    offset = listNodesRequest.offset;
                    limit = listNodesRequest.limit;
                } else {
                    instanceId = listNodesRequest['instance_id'];
                    offset = listNodesRequest['offset'];
                    limit = listNodesRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listNodes.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询指定时间段内在DDM实例的读写次数。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listReadWriteRatio(listReadWriteRatioRequest?: ListReadWriteRatioRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/instances/{instance_id}/read-write-ratio",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let curPage;
            
            let perPage;
            
            let startDate;
            
            let endDate;

            if (listReadWriteRatioRequest !== null && listReadWriteRatioRequest !== undefined) {
                if (listReadWriteRatioRequest instanceof ListReadWriteRatioRequest) {
                    instanceId = listReadWriteRatioRequest.instanceId;
                    curPage = listReadWriteRatioRequest.curPage;
                    perPage = listReadWriteRatioRequest.perPage;
                    startDate = listReadWriteRatioRequest.startDate;
                    endDate = listReadWriteRatioRequest.endDate;
                } else {
                    instanceId = listReadWriteRatioRequest['instance_id'];
                    curPage = listReadWriteRatioRequest['curPage'];
                    perPage = listReadWriteRatioRequest['perPage'];
                    startDate = listReadWriteRatioRequest['startDate'];
                    endDate = listReadWriteRatioRequest['endDate'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listReadWriteRatio.');
            }
            if (curPage === null || curPage === undefined) {
                throw new RequiredError('curPage','Required parameter curPage was null or undefined when calling listReadWriteRatio.');
            }
            if (curPage !== null && curPage !== undefined) {
                localVarQueryParameter['curPage'] = curPage;
            }
            if (perPage === null || perPage === undefined) {
                throw new RequiredError('perPage','Required parameter perPage was null or undefined when calling listReadWriteRatio.');
            }
            if (perPage !== null && perPage !== undefined) {
                localVarQueryParameter['perPage'] = perPage;
            }
            if (startDate === null || startDate === undefined) {
                throw new RequiredError('startDate','Required parameter startDate was null or undefined when calling listReadWriteRatio.');
            }
            if (startDate !== null && startDate !== undefined) {
                localVarQueryParameter['startDate'] = startDate;
            }
            if (endDate === null || endDate === undefined) {
                throw new RequiredError('endDate','Required parameter endDate was null or undefined when calling listReadWriteRatio.');
            }
            if (endDate !== null && endDate !== undefined) {
                localVarQueryParameter['endDate'] = endDate;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询指定时间段内在DDM实例上执行过的慢sql相关信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listSlowLog(listSlowLogRequest?: ListSlowLogRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/instances/{instance_id}/slowlog",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let curPage;
            
            let perPage;
            
            let startDate;
            
            let endDate;

            if (listSlowLogRequest !== null && listSlowLogRequest !== undefined) {
                if (listSlowLogRequest instanceof ListSlowLogRequest) {
                    instanceId = listSlowLogRequest.instanceId;
                    curPage = listSlowLogRequest.curPage;
                    perPage = listSlowLogRequest.perPage;
                    startDate = listSlowLogRequest.startDate;
                    endDate = listSlowLogRequest.endDate;
                } else {
                    instanceId = listSlowLogRequest['instance_id'];
                    curPage = listSlowLogRequest['curPage'];
                    perPage = listSlowLogRequest['perPage'];
                    startDate = listSlowLogRequest['startDate'];
                    endDate = listSlowLogRequest['endDate'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listSlowLog.');
            }
            if (curPage === null || curPage === undefined) {
                throw new RequiredError('curPage','Required parameter curPage was null or undefined when calling listSlowLog.');
            }
            if (curPage !== null && curPage !== undefined) {
                localVarQueryParameter['curPage'] = curPage;
            }
            if (perPage === null || perPage === undefined) {
                throw new RequiredError('perPage','Required parameter perPage was null or undefined when calling listSlowLog.');
            }
            if (perPage !== null && perPage !== undefined) {
                localVarQueryParameter['perPage'] = perPage;
            }
            if (startDate === null || startDate === undefined) {
                throw new RequiredError('startDate','Required parameter startDate was null or undefined when calling listSlowLog.');
            }
            if (startDate !== null && startDate !== undefined) {
                localVarQueryParameter['startDate'] = startDate;
            }
            if (endDate === null || endDate === undefined) {
                throw new RequiredError('endDate','Required parameter endDate was null or undefined when calling listSlowLog.');
            }
            if (endDate !== null && endDate !== undefined) {
                localVarQueryParameter['endDate'] = endDate;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询慢日志V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listSlowLogAnalysis(listSlowLogAnalysisRequest?: ListSlowLogAnalysisRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/slow-log-analysis",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let startDate;
            
            let endDate;
            
            let offset;
            
            let limit;
            
            let order;

            if (listSlowLogAnalysisRequest !== null && listSlowLogAnalysisRequest !== undefined) {
                if (listSlowLogAnalysisRequest instanceof ListSlowLogAnalysisRequest) {
                    instanceId = listSlowLogAnalysisRequest.instanceId;
                    startDate = listSlowLogAnalysisRequest.startDate;
                    endDate = listSlowLogAnalysisRequest.endDate;
                    offset = listSlowLogAnalysisRequest.offset;
                    limit = listSlowLogAnalysisRequest.limit;
                    order = listSlowLogAnalysisRequest.order;
                } else {
                    instanceId = listSlowLogAnalysisRequest['instance_id'];
                    startDate = listSlowLogAnalysisRequest['start_date'];
                    endDate = listSlowLogAnalysisRequest['end_date'];
                    offset = listSlowLogAnalysisRequest['offset'];
                    limit = listSlowLogAnalysisRequest['limit'];
                    order = listSlowLogAnalysisRequest['order'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listSlowLogAnalysis.');
            }
            if (startDate === null || startDate === undefined) {
                throw new RequiredError('startDate','Required parameter startDate was null or undefined when calling listSlowLogAnalysis.');
            }
            if (startDate !== null && startDate !== undefined) {
                localVarQueryParameter['start_date'] = startDate;
            }
            if (endDate === null || endDate === undefined) {
                throw new RequiredError('endDate','Required parameter endDate was null or undefined when calling listSlowLogAnalysis.');
            }
            if (endDate !== null && endDate !== undefined) {
                localVarQueryParameter['end_date'] = endDate;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (order !== null && order !== undefined) {
                localVarQueryParameter['order'] = order;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询指定时间段内在DDM实例上执行过的慢sql相关信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listSlowLogs(listSlowLogsRequest?: ListSlowLogsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/slow-logs",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let startDate;
            
            let endDate;
            
            let offset;
            
            let limit;

            if (listSlowLogsRequest !== null && listSlowLogsRequest !== undefined) {
                if (listSlowLogsRequest instanceof ListSlowLogsRequest) {
                    instanceId = listSlowLogsRequest.instanceId;
                    startDate = listSlowLogsRequest.startDate;
                    endDate = listSlowLogsRequest.endDate;
                    offset = listSlowLogsRequest.offset;
                    limit = listSlowLogsRequest.limit;
                } else {
                    instanceId = listSlowLogsRequest['instance_id'];
                    startDate = listSlowLogsRequest['start_date'];
                    endDate = listSlowLogsRequest['end_date'];
                    offset = listSlowLogsRequest['offset'];
                    limit = listSlowLogsRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listSlowLogs.');
            }
            if (startDate === null || startDate === undefined) {
                throw new RequiredError('startDate','Required parameter startDate was null or undefined when calling listSlowLogs.');
            }
            if (startDate !== null && startDate !== undefined) {
                localVarQueryParameter['start_date'] = startDate;
            }
            if (endDate === null || endDate === undefined) {
                throw new RequiredError('endDate','Required parameter endDate was null or undefined when calling listSlowLogs.');
            }
            if (endDate !== null && endDate !== undefined) {
                localVarQueryParameter['end_date'] = endDate;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询任务列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listTasks(listTasksRequest?: ListTasksRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/jobs",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let startTime;
            
            let endTime;
            
            let offset;
            
            let limit;

            if (listTasksRequest !== null && listTasksRequest !== undefined) {
                if (listTasksRequest instanceof ListTasksRequest) {
                    startTime = listTasksRequest.startTime;
                    endTime = listTasksRequest.endTime;
                    offset = listTasksRequest.offset;
                    limit = listTasksRequest.limit;
                } else {
                    startTime = listTasksRequest['start_time'];
                    endTime = listTasksRequest['end_time'];
                    offset = listTasksRequest['offset'];
                    limit = listTasksRequest['limit'];
                }
            }

        
            if (startTime === null || startTime === undefined) {
                throw new RequiredError('startTime','Required parameter startTime was null or undefined when calling listTasks.');
            }
            if (startTime !== null && startTime !== undefined) {
                localVarQueryParameter['start_time'] = startTime;
            }
            if (endTime === null || endTime === undefined) {
                throw new RequiredError('endTime','Required parameter endTime was null or undefined when calling listTasks.');
            }
            if (endTime !== null && endTime !== undefined) {
                localVarQueryParameter['end_time'] = endTime;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM帐号列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listUsers(listUsersRequest?: ListUsersRequest) {
            const options = {
                method: "GET",
                url: "/v1/{project_id}/instances/{instance_id}/users",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (listUsersRequest !== null && listUsersRequest !== undefined) {
                if (listUsersRequest instanceof ListUsersRequest) {
                    instanceId = listUsersRequest.instanceId;
                    offset = listUsersRequest.offset;
                    limit = listUsersRequest.limit;
                } else {
                    instanceId = listUsersRequest['instance_id'];
                    offset = listUsersRequest['offset'];
                    limit = listUsersRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listUsers.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 分片变更
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        migrateLogicDb(migrateLogicDbRequest?: MigrateLogicDbRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let dbName;

            if (migrateLogicDbRequest !== null && migrateLogicDbRequest !== undefined) {
                if (migrateLogicDbRequest instanceof MigrateLogicDbRequest) {
                    instanceId = migrateLogicDbRequest.instanceId;
                    dbName = migrateLogicDbRequest.dbName;
                    body = migrateLogicDbRequest.body
                } else {
                    instanceId = migrateLogicDbRequest['instance_id'];
                    dbName = migrateLogicDbRequest['db_name'];
                    body = migrateLogicDbRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling migrateLogicDb.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling migrateLogicDb.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'db_name': dbName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询分片变更任务详情
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        migrateResults(migrateResultsRequest?: MigrateResultsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/jobs/{job_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let dbName;
            
            let jobId;

            if (migrateResultsRequest !== null && migrateResultsRequest !== undefined) {
                if (migrateResultsRequest instanceof MigrateResultsRequest) {
                    instanceId = migrateResultsRequest.instanceId;
                    dbName = migrateResultsRequest.dbName;
                    jobId = migrateResultsRequest.jobId;
                } else {
                    instanceId = migrateResultsRequest['instance_id'];
                    dbName = migrateResultsRequest['db_name'];
                    jobId = migrateResultsRequest['job_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling migrateResults.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling migrateResults.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling migrateResults.');
            }

            options.pathParams = { 'instance_id': instanceId,'db_name': dbName,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改实例的ELB IP
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        modifyEip(modifyEipRequest?: ModifyEipRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/elb/ip",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (modifyEipRequest !== null && modifyEipRequest !== undefined) {
                if (modifyEipRequest instanceof ModifyEipRequest) {
                    instanceId = modifyEipRequest.instanceId;
                    body = modifyEipRequest.body
                } else {
                    instanceId = modifyEipRequest['instance_id'];
                    body = modifyEipRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling modifyEip.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * DDM实例跨region容灾场景下，针对目标DDM实例实现表数据reload，使数据同步。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        rebuildConfig(rebuildConfigRequest?: RebuildConfigRequest) {
            const options = {
                method: "POST",
                url: "/v1/{project_id}/instances/{instance_id}/reload-config",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (rebuildConfigRequest !== null && rebuildConfigRequest !== undefined) {
                if (rebuildConfigRequest instanceof RebuildConfigRequest) {
                    instanceId = rebuildConfigRequest.instanceId;
                } else {
                    instanceId = rebuildConfigRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling rebuildConfig.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 表数据重载。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        rebuildDdmConfig(rebuildDdmConfigRequest?: RebuildDdmConfigRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/reload-config",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (rebuildDdmConfigRequest !== null && rebuildDdmConfigRequest !== undefined) {
                if (rebuildDdmConfigRequest instanceof RebuildDdmConfigRequest) {
                    instanceId = rebuildDdmConfigRequest.instanceId;
                } else {
                    instanceId = rebuildDdmConfigRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling rebuildDdmConfig.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 首次调用时新建DDM管理员帐号并设置密码。后续调用时仅更新管理员密码。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        resetAdministrator(resetAdministratorRequest?: ResetAdministratorRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/admin-user",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (resetAdministratorRequest !== null && resetAdministratorRequest !== undefined) {
                if (resetAdministratorRequest instanceof ResetAdministratorRequest) {
                    instanceId = resetAdministratorRequest.instanceId;
                    body = resetAdministratorRequest.body
                } else {
                    instanceId = resetAdministratorRequest['instance_id'];
                    body = resetAdministratorRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling resetAdministrator.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 重置现有账号的密码。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        resetDdmUserPassword(resetDdmUserPasswordRequest?: ResetDdmUserPasswordRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/users/{username}/password",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let username;

            if (resetDdmUserPasswordRequest !== null && resetDdmUserPasswordRequest !== undefined) {
                if (resetDdmUserPasswordRequest instanceof ResetDdmUserPasswordRequest) {
                    instanceId = resetDdmUserPasswordRequest.instanceId;
                    username = resetDdmUserPasswordRequest.username;
                    body = resetDdmUserPasswordRequest.body
                } else {
                    instanceId = resetDdmUserPasswordRequest['instance_id'];
                    username = resetDdmUserPasswordRequest['username'];
                    body = resetDdmUserPasswordRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling resetDdmUserPassword.');
            }
            if (username === null || username === undefined) {
            throw new RequiredError('username','Required parameter username was null or undefined when calling resetDdmUserPassword.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'username': username, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 重置现有DDM帐号的密码。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        resetUserPassword(resetUserPasswordRequest?: ResetUserPasswordRequest) {
            const options = {
                method: "POST",
                url: "/v2/{project_id}/instances/{instance_id}/users/{username}/password",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let username;

            if (resetUserPasswordRequest !== null && resetUserPasswordRequest !== undefined) {
                if (resetUserPasswordRequest instanceof ResetUserPasswordRequest) {
                    instanceId = resetUserPasswordRequest.instanceId;
                    username = resetUserPasswordRequest.username;
                    body = resetUserPasswordRequest.body
                } else {
                    instanceId = resetUserPasswordRequest['instance_id'];
                    username = resetUserPasswordRequest['username'];
                    body = resetUserPasswordRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling resetUserPassword.');
            }
            if (username === null || username === undefined) {
            throw new RequiredError('username','Required parameter username was null or undefined when calling resetUserPassword.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'username': username, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 变更DDM实例规格。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        resizeFlavor(resizeFlavorRequest?: ResizeFlavorRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/flavor",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (resizeFlavorRequest !== null && resizeFlavorRequest !== undefined) {
                if (resizeFlavorRequest instanceof ResizeFlavorRequest) {
                    instanceId = resizeFlavorRequest.instanceId;
                    body = resizeFlavorRequest.body
                } else {
                    instanceId = resizeFlavorRequest['instance_id'];
                    body = resizeFlavorRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling resizeFlavor.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 重启DDM实例
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        restartDdmInstance(restartDdmInstanceRequest?: RestartDdmInstanceRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/restart",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (restartDdmInstanceRequest !== null && restartDdmInstanceRequest !== undefined) {
                if (restartDdmInstanceRequest instanceof RestartDdmInstanceRequest) {
                    instanceId = restartDdmInstanceRequest.instanceId;
                } else {
                    instanceId = restartDdmInstanceRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling restartDdmInstance.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 重启指定的DDM实例。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        restartInstance(restartInstanceRequest?: RestartInstanceRequest) {
            const options = {
                method: "POST",
                url: "/v1/{project_id}/instances/{instance_id}/action",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (restartInstanceRequest !== null && restartInstanceRequest !== undefined) {
                if (restartInstanceRequest instanceof RestartInstanceRequest) {
                    instanceId = restartInstanceRequest.instanceId;
                    body = restartInstanceRequest.body
                } else {
                    instanceId = restartInstanceRequest['instance_id'];
                    body = restartInstanceRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling restartInstance.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 重启DDM节点
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        restartNode(restartNodeRequest?: RestartNodeRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/nodes/{node_id}/restart",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let nodeId;

            if (restartNodeRequest !== null && restartNodeRequest !== undefined) {
                if (restartNodeRequest instanceof RestartNodeRequest) {
                    instanceId = restartNodeRequest.instanceId;
                    nodeId = restartNodeRequest.nodeId;
                } else {
                    instanceId = restartNodeRequest['instance_id'];
                    nodeId = restartNodeRequest['node_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling restartNode.');
            }
            if (nodeId === null || nodeId === undefined) {
            throw new RequiredError('nodeId','Required parameter nodeId was null or undefined when calling restartNode.');
            }

            options.pathParams = { 'instance_id': instanceId,'node_id': nodeId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 恢复到新实例
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        restore2Exist(restore2ExistRequest?: Restore2ExistRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/backups/recovery",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (restore2ExistRequest !== null && restore2ExistRequest !== undefined) {
                if (restore2ExistRequest instanceof Restore2ExistRequest) {
                    instanceId = restore2ExistRequest.instanceId;
                    body = restore2ExistRequest.body
                } else {
                    instanceId = restore2ExistRequest['instance_id'];
                    body = restore2ExistRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling restore2Exist.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 元数据恢复
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        restoreMetadata(restoreMetadataRequest?: RestoreMetadataRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/backups/metadata-recovery",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (restoreMetadataRequest !== null && restoreMetadataRequest !== undefined) {
                if (restoreMetadataRequest instanceof RestoreMetadataRequest) {
                    instanceId = restoreMetadataRequest.instanceId;
                    body = restoreMetadataRequest.body
                } else {
                    instanceId = restoreMetadataRequest['instance_id'];
                    body = restoreMetadataRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling restoreMetadata.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 重试分片变更
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        retryMigration(retryMigrationRequest?: RetryMigrationRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/jobs/{job_id}/retry",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let dbName;
            
            let jobId;

            if (retryMigrationRequest !== null && retryMigrationRequest !== undefined) {
                if (retryMigrationRequest instanceof RetryMigrationRequest) {
                    instanceId = retryMigrationRequest.instanceId;
                    dbName = retryMigrationRequest.dbName;
                    jobId = retryMigrationRequest.jobId;
                } else {
                    instanceId = retryMigrationRequest['instance_id'];
                    dbName = retryMigrationRequest['db_name'];
                    jobId = retryMigrationRequest['job_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling retryMigration.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling retryMigration.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling retryMigration.');
            }

            options.pathParams = { 'instance_id': instanceId,'db_name': dbName,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 回滚分片变更
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        rollbackMigration(rollbackMigrationRequest?: RollbackMigrationRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/jobs/{job_id}/rollback",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let dbName;
            
            let jobId;

            if (rollbackMigrationRequest !== null && rollbackMigrationRequest !== undefined) {
                if (rollbackMigrationRequest instanceof RollbackMigrationRequest) {
                    instanceId = rollbackMigrationRequest.instanceId;
                    dbName = rollbackMigrationRequest.dbName;
                    jobId = rollbackMigrationRequest.jobId;
                } else {
                    instanceId = rollbackMigrationRequest['instance_id'];
                    dbName = rollbackMigrationRequest['db_name'];
                    jobId = rollbackMigrationRequest['job_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling rollbackMigration.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling rollbackMigration.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling rollbackMigration.');
            }

            options.pathParams = { 'instance_id': instanceId,'db_name': dbName,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询可用于恢复的实例列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showAvalibleDdms(showAvalibleDdmsRequest?: ShowAvalibleDdmsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/backups/restorable-instances",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (showAvalibleDdmsRequest !== null && showAvalibleDdmsRequest !== undefined) {
                if (showAvalibleDdmsRequest instanceof ShowAvalibleDdmsRequest) {
                    instanceId = showAvalibleDdmsRequest.instanceId;
                    offset = showAvalibleDdmsRequest.offset;
                    limit = showAvalibleDdmsRequest.limit;
                } else {
                    instanceId = showAvalibleDdmsRequest['instance_id'];
                    offset = showAvalibleDdmsRequest['offset'];
                    limit = showAvalibleDdmsRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showAvalibleDdms.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询可用于时间点恢复的数据节点列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showAvalibleRds(showAvalibleRdsRequest?: ShowAvalibleRdsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/backups/restorable-data-node",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let targetInstanceId;
            
            let sourceDnInstanceId;
            
            let restoreTime;

            if (showAvalibleRdsRequest !== null && showAvalibleRdsRequest !== undefined) {
                if (showAvalibleRdsRequest instanceof ShowAvalibleRdsRequest) {
                    instanceId = showAvalibleRdsRequest.instanceId;
                    targetInstanceId = showAvalibleRdsRequest.targetInstanceId;
                    sourceDnInstanceId = showAvalibleRdsRequest.sourceDnInstanceId;
                    restoreTime = showAvalibleRdsRequest.restoreTime;
                } else {
                    instanceId = showAvalibleRdsRequest['instance_id'];
                    targetInstanceId = showAvalibleRdsRequest['target_instance_id'];
                    sourceDnInstanceId = showAvalibleRdsRequest['source_dn_instance_id'];
                    restoreTime = showAvalibleRdsRequest['restore_time'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showAvalibleRds.');
            }
            if (targetInstanceId === null || targetInstanceId === undefined) {
                throw new RequiredError('targetInstanceId','Required parameter targetInstanceId was null or undefined when calling showAvalibleRds.');
            }
            if (targetInstanceId !== null && targetInstanceId !== undefined) {
                localVarQueryParameter['target_instance_id'] = targetInstanceId;
            }
            if (sourceDnInstanceId === null || sourceDnInstanceId === undefined) {
                throw new RequiredError('sourceDnInstanceId','Required parameter sourceDnInstanceId was null or undefined when calling showAvalibleRds.');
            }
            if (sourceDnInstanceId !== null && sourceDnInstanceId !== undefined) {
                localVarQueryParameter['source_dn_instance_id'] = sourceDnInstanceId;
            }
            if (restoreTime === null || restoreTime === undefined) {
                throw new RequiredError('restoreTime','Required parameter restoreTime was null or undefined when calling showAvalibleRds.');
            }
            if (restoreTime !== null && restoreTime !== undefined) {
                localVarQueryParameter['restore_time'] = restoreTime;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询可恢复时间段
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showAvalibleTime(showAvalibleTimeRequest?: ShowAvalibleTimeRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/backups/restorable-time-interval",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (showAvalibleTimeRequest !== null && showAvalibleTimeRequest !== undefined) {
                if (showAvalibleTimeRequest instanceof ShowAvalibleTimeRequest) {
                    instanceId = showAvalibleTimeRequest.instanceId;
                } else {
                    instanceId = showAvalibleTimeRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showAvalibleTime.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询备份详情
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showBackup(showBackupRequest?: ShowBackupRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/backups/{backup_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let backupId;

            if (showBackupRequest !== null && showBackupRequest !== undefined) {
                if (showBackupRequest instanceof ShowBackupRequest) {
                    instanceId = showBackupRequest.instanceId;
                    backupId = showBackupRequest.backupId;
                } else {
                    instanceId = showBackupRequest['instance_id'];
                    backupId = showBackupRequest['backup_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showBackup.');
            }
            if (backupId === null || backupId === undefined) {
            throw new RequiredError('backupId','Required parameter backupId was null or undefined when calling showBackup.');
            }

            options.pathParams = { 'instance_id': instanceId,'backup_id': backupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询指定逻辑库的详细信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showDatabase(showDatabaseRequest?: ShowDatabaseRequest) {
            const options = {
                method: "GET",
                url: "/v1/{project_id}/instances/{instance_id}/databases/{ddm_dbname}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let ddmDbname;

            if (showDatabaseRequest !== null && showDatabaseRequest !== undefined) {
                if (showDatabaseRequest instanceof ShowDatabaseRequest) {
                    instanceId = showDatabaseRequest.instanceId;
                    ddmDbname = showDatabaseRequest.ddmDbname;
                } else {
                    instanceId = showDatabaseRequest['instance_id'];
                    ddmDbname = showDatabaseRequest['ddm_dbname'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showDatabase.');
            }
            if (ddmDbname === null || ddmDbname === undefined) {
            throw new RequiredError('ddmDbname','Required parameter ddmDbname was null or undefined when calling showDatabase.');
            }

            options.pathParams = { 'instance_id': instanceId,'ddm_dbname': ddmDbname, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 获取指定ID的任务信息
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showDdmJobResult(showDdmJobResultRequest?: ShowDdmJobResultRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/jobs/{job_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let jobId;

            if (showDdmJobResultRequest !== null && showDdmJobResultRequest !== undefined) {
                if (showDdmJobResultRequest instanceof ShowDdmJobResultRequest) {
                    jobId = showDdmJobResultRequest.jobId;
                } else {
                    jobId = showDdmJobResultRequest['job_id'];
                }
            }

        
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling showDdmJobResult.');
            }

            options.pathParams = { 'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM实例节点详情
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showDdmNodeDetail(showDdmNodeDetailRequest?: ShowDdmNodeDetailRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/nodes/{node_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let nodeId;

            if (showDdmNodeDetailRequest !== null && showDdmNodeDetailRequest !== undefined) {
                if (showDdmNodeDetailRequest instanceof ShowDdmNodeDetailRequest) {
                    instanceId = showDdmNodeDetailRequest.instanceId;
                    nodeId = showDdmNodeDetailRequest.nodeId;
                } else {
                    instanceId = showDdmNodeDetailRequest['instance_id'];
                    nodeId = showDdmNodeDetailRequest['node_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showDdmNodeDetail.');
            }
            if (nodeId === null || nodeId === undefined) {
            throw new RequiredError('nodeId','Required parameter nodeId was null or undefined when calling showDdmNodeDetail.');
            }

            options.pathParams = { 'instance_id': instanceId,'node_id': nodeId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询指定DDM实例的详细信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showInstance(showInstanceRequest?: ShowInstanceRequest) {
            const options = {
                method: "GET",
                url: "/v1/{project_id}/instances/{instance_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (showInstanceRequest !== null && showInstanceRequest !== undefined) {
                if (showInstanceRequest instanceof ShowInstanceRequest) {
                    instanceId = showInstanceRequest.instanceId;
                } else {
                    instanceId = showInstanceRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showInstance.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询逻辑库详情。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showInstanceDatabase(showInstanceDatabaseRequest?: ShowInstanceDatabaseRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{database_name}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let databaseName;

            if (showInstanceDatabaseRequest !== null && showInstanceDatabaseRequest !== undefined) {
                if (showInstanceDatabaseRequest instanceof ShowInstanceDatabaseRequest) {
                    instanceId = showInstanceDatabaseRequest.instanceId;
                    databaseName = showInstanceDatabaseRequest.databaseName;
                } else {
                    instanceId = showInstanceDatabaseRequest['instance_id'];
                    databaseName = showInstanceDatabaseRequest['database_name'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showInstanceDatabase.');
            }
            if (databaseName === null || databaseName === undefined) {
            throw new RequiredError('databaseName','Required parameter databaseName was null or undefined when calling showInstanceDatabase.');
            }

            options.pathParams = { 'instance_id': instanceId,'database_name': databaseName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM指定实例的参数详情。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showInstanceParam(showInstanceParamRequest?: ShowInstanceParamRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/configurations",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;
            
            let xLanguage;

            if (showInstanceParamRequest !== null && showInstanceParamRequest !== undefined) {
                if (showInstanceParamRequest instanceof ShowInstanceParamRequest) {
                    instanceId = showInstanceParamRequest.instanceId;
                    offset = showInstanceParamRequest.offset;
                    limit = showInstanceParamRequest.limit;
                    xLanguage = showInstanceParamRequest.xLanguage;
                } else {
                    instanceId = showInstanceParamRequest['instance_id'];
                    offset = showInstanceParamRequest['offset'];
                    limit = showInstanceParamRequest['limit'];
                    xLanguage = showInstanceParamRequest['X-Language'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showInstanceParam.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询访问控制组
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showIpGroup(showIpGroupRequest?: ShowIpGroupRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/groups/{group_id}/acls",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let groupId;
            
            let instanceId;

            if (showIpGroupRequest !== null && showIpGroupRequest !== undefined) {
                if (showIpGroupRequest instanceof ShowIpGroupRequest) {
                    groupId = showIpGroupRequest.groupId;
                    instanceId = showIpGroupRequest.instanceId;
                } else {
                    groupId = showIpGroupRequest['group_id'];
                    instanceId = showIpGroupRequest['instance_id'];
                }
            }

        
            if (groupId === null || groupId === undefined) {
            throw new RequiredError('groupId','Required parameter groupId was null or undefined when calling showIpGroup.');
            }
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showIpGroup.');
            }

            options.pathParams = { 'group_id': groupId,'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询逻辑会话列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showLogicalProcesses(showLogicalProcessesRequest?: ShowLogicalProcessesRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/logical-processes",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;
            
            let keyword;

            if (showLogicalProcessesRequest !== null && showLogicalProcessesRequest !== undefined) {
                if (showLogicalProcessesRequest instanceof ShowLogicalProcessesRequest) {
                    instanceId = showLogicalProcessesRequest.instanceId;
                    offset = showLogicalProcessesRequest.offset;
                    limit = showLogicalProcessesRequest.limit;
                    keyword = showLogicalProcessesRequest.keyword;
                } else {
                    instanceId = showLogicalProcessesRequest['instance_id'];
                    offset = showLogicalProcessesRequest['offset'];
                    limit = showLogicalProcessesRequest['limit'];
                    keyword = showLogicalProcessesRequest['keyword'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showLogicalProcesses.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (keyword !== null && keyword !== undefined) {
                localVarQueryParameter['keyword'] = keyword;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询分片变更的日志
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showMigrationLog(showMigrationLogRequest?: ShowMigrationLogRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instance/{instance_id}/task/{task_id}/run-logs",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let taskId;
            
            let offset;
            
            let limit;

            if (showMigrationLogRequest !== null && showMigrationLogRequest !== undefined) {
                if (showMigrationLogRequest instanceof ShowMigrationLogRequest) {
                    instanceId = showMigrationLogRequest.instanceId;
                    taskId = showMigrationLogRequest.taskId;
                    offset = showMigrationLogRequest.offset;
                    limit = showMigrationLogRequest.limit;
                } else {
                    instanceId = showMigrationLogRequest['instance_id'];
                    taskId = showMigrationLogRequest['task_id'];
                    offset = showMigrationLogRequest['offset'];
                    limit = showMigrationLogRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showMigrationLog.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showMigrationLog.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询DDM实例节点详情。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showNode(showNodeRequest?: ShowNodeRequest) {
            const options = {
                method: "GET",
                url: "/v1/{project_id}/instances/{instance_id}/nodes/{node_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let nodeId;

            if (showNodeRequest !== null && showNodeRequest !== undefined) {
                if (showNodeRequest instanceof ShowNodeRequest) {
                    instanceId = showNodeRequest.instanceId;
                    nodeId = showNodeRequest.nodeId;
                } else {
                    instanceId = showNodeRequest['instance_id'];
                    nodeId = showNodeRequest['node_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showNode.');
            }
            if (nodeId === null || nodeId === undefined) {
            throw new RequiredError('nodeId','Required parameter nodeId was null or undefined when calling showNode.');
            }

            options.pathParams = { 'instance_id': instanceId,'node_id': nodeId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询物理会话列表
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showPhysicalProcesses(showPhysicalProcessesRequest?: ShowPhysicalProcessesRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/physical-processes",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;
            
            let keyword;

            if (showPhysicalProcessesRequest !== null && showPhysicalProcessesRequest !== undefined) {
                if (showPhysicalProcessesRequest instanceof ShowPhysicalProcessesRequest) {
                    instanceId = showPhysicalProcessesRequest.instanceId;
                    offset = showPhysicalProcessesRequest.offset;
                    limit = showPhysicalProcessesRequest.limit;
                    keyword = showPhysicalProcessesRequest.keyword;
                } else {
                    instanceId = showPhysicalProcessesRequest['instance_id'];
                    offset = showPhysicalProcessesRequest['offset'];
                    limit = showPhysicalProcessesRequest['limit'];
                    keyword = showPhysicalProcessesRequest['keyword'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showPhysicalProcesses.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (keyword !== null && keyword !== undefined) {
                localVarQueryParameter['keyword'] = keyword;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询kill会话审计日志
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showProcessesAuditLog(showProcessesAuditLogRequest?: ShowProcessesAuditLogRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/processes-audit-log",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let startTime;
            
            let endTime;
            
            let offset;
            
            let limit;

            if (showProcessesAuditLogRequest !== null && showProcessesAuditLogRequest !== undefined) {
                if (showProcessesAuditLogRequest instanceof ShowProcessesAuditLogRequest) {
                    instanceId = showProcessesAuditLogRequest.instanceId;
                    startTime = showProcessesAuditLogRequest.startTime;
                    endTime = showProcessesAuditLogRequest.endTime;
                    offset = showProcessesAuditLogRequest.offset;
                    limit = showProcessesAuditLogRequest.limit;
                } else {
                    instanceId = showProcessesAuditLogRequest['instance_id'];
                    startTime = showProcessesAuditLogRequest['start_time'];
                    endTime = showProcessesAuditLogRequest['end_time'];
                    offset = showProcessesAuditLogRequest['offset'];
                    limit = showProcessesAuditLogRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showProcessesAuditLog.');
            }
            if (startTime === null || startTime === undefined) {
                throw new RequiredError('startTime','Required parameter startTime was null or undefined when calling showProcessesAuditLog.');
            }
            if (startTime !== null && startTime !== undefined) {
                localVarQueryParameter['start_time'] = startTime;
            }
            if (endTime === null || endTime === undefined) {
                throw new RequiredError('endTime','Required parameter endTime was null or undefined when calling showProcessesAuditLog.');
            }
            if (endTime !== null && endTime !== undefined) {
                localVarQueryParameter['end_time'] = endTime;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 获取DDM实例绑定的弹性公网IP信息
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showPublicIp(showPublicIpRequest?: ShowPublicIpRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/public-ips",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (showPublicIpRequest !== null && showPublicIpRequest !== undefined) {
                if (showPublicIpRequest instanceof ShowPublicIpRequest) {
                    instanceId = showPublicIpRequest.instanceId;
                    offset = showPublicIpRequest.offset;
                    limit = showPublicIpRequest.limit;
                } else {
                    instanceId = showPublicIpRequest['instance_id'];
                    offset = showPublicIpRequest['offset'];
                    limit = showPublicIpRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showPublicIp.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询实例在恢复时间点关联的数据节点
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showRelatedDns(showRelatedDnsRequest?: ShowRelatedDnsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/backups/related-dn",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let restoreTime;

            if (showRelatedDnsRequest !== null && showRelatedDnsRequest !== undefined) {
                if (showRelatedDnsRequest instanceof ShowRelatedDnsRequest) {
                    instanceId = showRelatedDnsRequest.instanceId;
                    restoreTime = showRelatedDnsRequest.restoreTime;
                } else {
                    instanceId = showRelatedDnsRequest['instance_id'];
                    restoreTime = showRelatedDnsRequest['restore_time'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showRelatedDns.');
            }
            if (restoreTime === null || restoreTime === undefined) {
                throw new RequiredError('restoreTime','Required parameter restoreTime was null or undefined when calling showRelatedDns.');
            }
            if (restoreTime !== null && restoreTime !== undefined) {
                localVarQueryParameter['restore_time'] = restoreTime;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 对指定的DDM实例的节点个数进行缩容。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        shrinkInstanceNodes(shrinkInstanceNodesRequest?: ShrinkInstanceNodesRequest) {
            const options = {
                method: "POST",
                url: "/v2/{project_id}/instances/{instance_id}/action/reduce",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (shrinkInstanceNodesRequest !== null && shrinkInstanceNodesRequest !== undefined) {
                if (shrinkInstanceNodesRequest instanceof ShrinkInstanceNodesRequest) {
                    instanceId = shrinkInstanceNodesRequest.instanceId;
                    body = shrinkInstanceNodesRequest.body
                } else {
                    instanceId = shrinkInstanceNodesRequest['instance_id'];
                    body = shrinkInstanceNodesRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling shrinkInstanceNodes.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建访问控制组
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        switchIpGroup(switchIpGroupRequest?: SwitchIpGroupRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/groups/{group_id}/acls",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let groupId;

            if (switchIpGroupRequest !== null && switchIpGroupRequest !== undefined) {
                if (switchIpGroupRequest instanceof SwitchIpGroupRequest) {
                    instanceId = switchIpGroupRequest.instanceId;
                    groupId = switchIpGroupRequest.groupId;
                    body = switchIpGroupRequest.body
                } else {
                    instanceId = switchIpGroupRequest['instance_id'];
                    groupId = switchIpGroupRequest['group_id'];
                    body = switchIpGroupRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling switchIpGroup.');
            }
            if (groupId === null || groupId === undefined) {
            throw new RequiredError('groupId','Required parameter groupId was null or undefined when calling switchIpGroup.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'group_id': groupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 切换路由
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        switchRoute(switchRouteRequest?: SwitchRouteRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{db_name}/migration/jobs/{job_id}/route-switch",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let dbName;
            
            let jobId;

            if (switchRouteRequest !== null && switchRouteRequest !== undefined) {
                if (switchRouteRequest instanceof SwitchRouteRequest) {
                    instanceId = switchRouteRequest.instanceId;
                    dbName = switchRouteRequest.dbName;
                    jobId = switchRouteRequest.jobId;
                } else {
                    instanceId = switchRouteRequest['instance_id'];
                    dbName = switchRouteRequest['db_name'];
                    jobId = switchRouteRequest['job_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling switchRoute.');
            }
            if (dbName === null || dbName === undefined) {
            throw new RequiredError('dbName','Required parameter dbName was null or undefined when calling switchRoute.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling switchRoute.');
            }

            options.pathParams = { 'instance_id': instanceId,'db_name': dbName,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 为实例设置SSL数据加密。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        switchSsl(switchSslRequest?: SwitchSslRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/switch-ssl",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (switchSslRequest !== null && switchSslRequest !== undefined) {
                if (switchSslRequest instanceof SwitchSslRequest) {
                    instanceId = switchSslRequest.instanceId;
                    body = switchSslRequest.body
                } else {
                    instanceId = switchSslRequest['instance_id'];
                    body = switchSslRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling switchSsl.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 同步数据节点
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        syncDnInformation(syncDnInformationRequest?: SyncDnInformationRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/data-nodes/sync",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (syncDnInformationRequest !== null && syncDnInformationRequest !== undefined) {
                if (syncDnInformationRequest instanceof SyncDnInformationRequest) {
                    instanceId = syncDnInformationRequest.instanceId;
                } else {
                    instanceId = syncDnInformationRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling syncDnInformation.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 解绑弹性公网IP
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        unbindEip(unbindEipRequest?: UnbindEipRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/instances/{instance_id}/eip",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (unbindEipRequest !== null && unbindEipRequest !== undefined) {
                if (unbindEipRequest instanceof UnbindEipRequest) {
                    instanceId = unbindEipRequest.instanceId;
                } else {
                    instanceId = unbindEipRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling unbindEip.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 逻辑库解绑
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        unbindLogicDb(unbindLogicDbRequest?: UnbindLogicDbRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{logic_db_name}/unbind",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let logicDbName;

            if (unbindLogicDbRequest !== null && unbindLogicDbRequest !== undefined) {
                if (unbindLogicDbRequest instanceof UnbindLogicDbRequest) {
                    instanceId = unbindLogicDbRequest.instanceId;
                    logicDbName = unbindLogicDbRequest.logicDbName;
                } else {
                    instanceId = unbindLogicDbRequest['instance_id'];
                    logicDbName = unbindLogicDbRequest['logic_db_name'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling unbindLogicDb.');
            }
            if (logicDbName === null || logicDbName === undefined) {
            throw new RequiredError('logicDbName','Required parameter logicDbName was null or undefined when calling unbindLogicDb.');
            }

            options.pathParams = { 'instance_id': instanceId,'logic_db_name': logicDbName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 同步当前DDM实例已关联的所有DN实例配置信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateDatabaseInfo(updateDatabaseInfoRequest?: UpdateDatabaseInfoRequest) {
            const options = {
                method: "POST",
                url: "/v1/{project_id}/instances/{instance_id}/rds/sync",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (updateDatabaseInfoRequest !== null && updateDatabaseInfoRequest !== undefined) {
                if (updateDatabaseInfoRequest instanceof UpdateDatabaseInfoRequest) {
                    instanceId = updateDatabaseInfoRequest.instanceId;
                } else {
                    instanceId = updateDatabaseInfoRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateDatabaseInfo.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改实例名称。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateDdmInstanceName(updateDdmInstanceNameRequest?: UpdateDdmInstanceNameRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/name",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (updateDdmInstanceNameRequest !== null && updateDdmInstanceNameRequest !== undefined) {
                if (updateDdmInstanceNameRequest instanceof UpdateDdmInstanceNameRequest) {
                    instanceId = updateDdmInstanceNameRequest.instanceId;
                    body = updateDdmInstanceNameRequest.body
                } else {
                    instanceId = updateDdmInstanceNameRequest['instance_id'];
                    body = updateDdmInstanceNameRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateDdmInstanceName.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改实例安全组。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateDdmInstanceSecurityGroup(updateDdmInstanceSecurityGroupRequest?: UpdateDdmInstanceSecurityGroupRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/security-group",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (updateDdmInstanceSecurityGroupRequest !== null && updateDdmInstanceSecurityGroupRequest !== undefined) {
                if (updateDdmInstanceSecurityGroupRequest instanceof UpdateDdmInstanceSecurityGroupRequest) {
                    instanceId = updateDdmInstanceSecurityGroupRequest.instanceId;
                    body = updateDdmInstanceSecurityGroupRequest.body
                } else {
                    instanceId = updateDdmInstanceSecurityGroupRequest['instance_id'];
                    body = updateDdmInstanceSecurityGroupRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateDdmInstanceSecurityGroup.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改现有DDM账号的权限或者与逻辑库的关联关系。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateDdmUser(updateDdmUserRequest?: UpdateDdmUserRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/users/{username}",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let username;

            if (updateDdmUserRequest !== null && updateDdmUserRequest !== undefined) {
                if (updateDdmUserRequest instanceof UpdateDdmUserRequest) {
                    instanceId = updateDdmUserRequest.instanceId;
                    username = updateDdmUserRequest.username;
                    body = updateDdmUserRequest.body
                } else {
                    instanceId = updateDdmUserRequest['instance_id'];
                    username = updateDdmUserRequest['username'];
                    body = updateDdmUserRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateDdmUser.');
            }
            if (username === null || username === undefined) {
            throw new RequiredError('username','Required parameter username was null or undefined when calling updateDdmUser.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'username': username, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改DDM实例名称。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateInstanceName(updateInstanceNameRequest?: UpdateInstanceNameRequest) {
            const options = {
                method: "PUT",
                url: "/v1/{project_id}/instances/{instance_id}/modify-name",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (updateInstanceNameRequest !== null && updateInstanceNameRequest !== undefined) {
                if (updateInstanceNameRequest instanceof UpdateInstanceNameRequest) {
                    instanceId = updateInstanceNameRequest.instanceId;
                    body = updateInstanceNameRequest.body
                } else {
                    instanceId = updateInstanceNameRequest['instance_id'];
                    body = updateInstanceNameRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateInstanceName.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改DDM实例参数。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateInstanceParam(updateInstanceParamRequest?: UpdateInstanceParamRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/configurations",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let xLanguage;

            if (updateInstanceParamRequest !== null && updateInstanceParamRequest !== undefined) {
                if (updateInstanceParamRequest instanceof UpdateInstanceParamRequest) {
                    instanceId = updateInstanceParamRequest.instanceId;
                    body = updateInstanceParamRequest.body
                    xLanguage = updateInstanceParamRequest.xLanguage;
                } else {
                    instanceId = updateInstanceParamRequest['instance_id'];
                    body = updateInstanceParamRequest['body'];
                    xLanguage = updateInstanceParamRequest['X-Language'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateInstanceParam.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改实例端口。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateInstancePort(updateInstancePortRequest?: UpdateInstancePortRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/port",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (updateInstancePortRequest !== null && updateInstancePortRequest !== undefined) {
                if (updateInstancePortRequest instanceof UpdateInstancePortRequest) {
                    instanceId = updateInstancePortRequest.instanceId;
                    body = updateInstancePortRequest.body
                } else {
                    instanceId = updateInstancePortRequest['instance_id'];
                    body = updateInstancePortRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateInstancePort.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改DDM实例安全组。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateInstanceSecurityGroup(updateInstanceSecurityGroupRequest?: UpdateInstanceSecurityGroupRequest) {
            const options = {
                method: "PUT",
                url: "/v1/{project_id}/instances/{instance_id}/modify-security-group",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (updateInstanceSecurityGroupRequest !== null && updateInstanceSecurityGroupRequest !== undefined) {
                if (updateInstanceSecurityGroupRequest instanceof UpdateInstanceSecurityGroupRequest) {
                    instanceId = updateInstanceSecurityGroupRequest.instanceId;
                    body = updateInstanceSecurityGroupRequest.body
                } else {
                    instanceId = updateInstanceSecurityGroupRequest['instance_id'];
                    body = updateInstanceSecurityGroupRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateInstanceSecurityGroup.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改DDM已关联的数据库实例的读策略。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateReadAndWriteStrategy(updateReadAndWriteStrategyRequest?: UpdateReadAndWriteStrategyRequest) {
            const options = {
                method: "PUT",
                url: "/v2/{project_id}/instances/{instance_id}/action/read-write-strategy",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (updateReadAndWriteStrategyRequest !== null && updateReadAndWriteStrategyRequest !== undefined) {
                if (updateReadAndWriteStrategyRequest instanceof UpdateReadAndWriteStrategyRequest) {
                    instanceId = updateReadAndWriteStrategyRequest.instanceId;
                    body = updateReadAndWriteStrategyRequest.body
                } else {
                    instanceId = updateReadAndWriteStrategyRequest['instance_id'];
                    body = updateReadAndWriteStrategyRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateReadAndWriteStrategy.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改现有DDM帐号的权限或者与逻辑库的管理关系。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateUser(updateUserRequest?: UpdateUserRequest) {
            const options = {
                method: "PUT",
                url: "/v1/{project_id}/instances/{instance_id}/users/{username}",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let username;

            if (updateUserRequest !== null && updateUserRequest !== undefined) {
                if (updateUserRequest instanceof UpdateUserRequest) {
                    instanceId = updateUserRequest.instanceId;
                    username = updateUserRequest.username;
                    body = updateUserRequest.body
                } else {
                    instanceId = updateUserRequest['instance_id'];
                    username = updateUserRequest['username'];
                    body = updateUserRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling updateUser.');
            }
            if (username === null || username === undefined) {
            throw new RequiredError('username','Required parameter username was null or undefined when calling updateUser.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'username': username, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 导入所有逻辑库物理分片分布关系，以此创建相同物理分片分布关系的逻辑库。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        uploadSchemaMetadata(uploadSchemaMetadataRequest?: UploadSchemaMetadataRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/schema-metadata",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (uploadSchemaMetadataRequest !== null && uploadSchemaMetadataRequest !== undefined) {
                if (uploadSchemaMetadataRequest instanceof UploadSchemaMetadataRequest) {
                    instanceId = uploadSchemaMetadataRequest.instanceId;
                    body = uploadSchemaMetadataRequest.body
                } else {
                    instanceId = uploadSchemaMetadataRequest['instance_id'];
                    body = uploadSchemaMetadataRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling uploadSchemaMetadata.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 弱密码校验
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        validateWeakPassword(validateWeakPasswordRequest?: ValidateWeakPasswordRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/weak-password-verification",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (validateWeakPasswordRequest !== null && validateWeakPasswordRequest !== undefined) {
                if (validateWeakPasswordRequest instanceof ValidateWeakPasswordRequest) {
                    body = validateWeakPasswordRequest.body
                } else {
                    body = validateWeakPasswordRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * rds连通性检查V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        checkDataNodeConnection(checkDataNodeConnectionRequest?: CheckDataNodeConnectionRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/rds/connection",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (checkDataNodeConnectionRequest !== null && checkDataNodeConnectionRequest !== undefined) {
                if (checkDataNodeConnectionRequest instanceof CheckDataNodeConnectionRequest) {
                    instanceId = checkDataNodeConnectionRequest.instanceId;
                    body = checkDataNodeConnectionRequest.body
                } else {
                    instanceId = checkDataNodeConnectionRequest['instance_id'];
                    body = checkDataNodeConnectionRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling checkDataNodeConnection.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 比较参数组V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        compareParameterGroups(compareParameterGroupsRequest?: CompareParameterGroupsRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/configurations/diff",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (compareParameterGroupsRequest !== null && compareParameterGroupsRequest !== undefined) {
                if (compareParameterGroupsRequest instanceof CompareParameterGroupsRequest) {
                    body = compareParameterGroupsRequest.body
                } else {
                    body = compareParameterGroupsRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 复制参数组V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        copyConfiguration(copyConfigurationRequest?: CopyConfigurationRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/configurations/{config_id}/copy",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let configId;

            if (copyConfigurationRequest !== null && copyConfigurationRequest !== undefined) {
                if (copyConfigurationRequest instanceof CopyConfigurationRequest) {
                    configId = copyConfigurationRequest.configId;
                    body = copyConfigurationRequest.body
                } else {
                    configId = copyConfigurationRequest['config_id'];
                    body = copyConfigurationRequest['body'];
                }
            }

        
            if (configId === null || configId === undefined) {
            throw new RequiredError('configId','Required parameter configId was null or undefined when calling copyConfiguration.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'config_id': configId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 参数组应用记录V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listConfigurationApplyHistories(listConfigurationApplyHistoriesRequest?: ListConfigurationApplyHistoriesRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/configurations/{config_id}/apply-histories",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let configId;
            
            let offset;
            
            let limit;

            if (listConfigurationApplyHistoriesRequest !== null && listConfigurationApplyHistoriesRequest !== undefined) {
                if (listConfigurationApplyHistoriesRequest instanceof ListConfigurationApplyHistoriesRequest) {
                    configId = listConfigurationApplyHistoriesRequest.configId;
                    offset = listConfigurationApplyHistoriesRequest.offset;
                    limit = listConfigurationApplyHistoriesRequest.limit;
                } else {
                    configId = listConfigurationApplyHistoriesRequest['config_id'];
                    offset = listConfigurationApplyHistoriesRequest['offset'];
                    limit = listConfigurationApplyHistoriesRequest['limit'];
                }
            }

        
            if (configId === null || configId === undefined) {
            throw new RequiredError('configId','Required parameter configId was null or undefined when calling listConfigurationApplyHistories.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'config_id': configId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询可应用的实例列表V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listInstancesConfigurations(listInstancesConfigurationsRequest?: ListInstancesConfigurationsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/configurations/{config_id}/query-instances",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let configId;
            
            let offset;
            
            let limit;

            if (listInstancesConfigurationsRequest !== null && listInstancesConfigurationsRequest !== undefined) {
                if (listInstancesConfigurationsRequest instanceof ListInstancesConfigurationsRequest) {
                    configId = listInstancesConfigurationsRequest.configId;
                    offset = listInstancesConfigurationsRequest.offset;
                    limit = listInstancesConfigurationsRequest.limit;
                } else {
                    configId = listInstancesConfigurationsRequest['config_id'];
                    offset = listInstancesConfigurationsRequest['offset'];
                    limit = listInstancesConfigurationsRequest['limit'];
                }
            }

        
            if (configId === null || configId === undefined) {
            throw new RequiredError('configId','Required parameter configId was null or undefined when calling listInstancesConfigurations.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'config_id': configId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 移动TMLOG文件
         * 将当前的TMLOG文件压缩移动到备份目录下
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        moveTmlogFiles(moveTmlogFilesRequest?: MoveTmlogFilesRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/tmlogs",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (moveTmlogFilesRequest !== null && moveTmlogFilesRequest !== undefined) {
                if (moveTmlogFilesRequest instanceof MoveTmlogFilesRequest) {
                    instanceId = moveTmlogFilesRequest.instanceId;
                    body = moveTmlogFilesRequest.body
                } else {
                    instanceId = moveTmlogFilesRequest['instance_id'];
                    body = moveTmlogFilesRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling moveTmlogFiles.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 更新参数组V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        resetParameterGroup(resetParameterGroupRequest?: ResetParameterGroupRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/configurations/{config_id}",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let configId;

            if (resetParameterGroupRequest !== null && resetParameterGroupRequest !== undefined) {
                if (resetParameterGroupRequest instanceof ResetParameterGroupRequest) {
                    configId = resetParameterGroupRequest.configId;
                    body = resetParameterGroupRequest.body
                } else {
                    configId = resetParameterGroupRequest['config_id'];
                    body = resetParameterGroupRequest['body'];
                }
            }

        
            if (configId === null || configId === undefined) {
            throw new RequiredError('configId','Required parameter configId was null or undefined when calling resetParameterGroup.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'config_id': configId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 设置实例只读状态V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        setReadOnlyStatus(setReadOnlyStatusRequest?: SetReadOnlyStatusRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/readonly-status",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (setReadOnlyStatusRequest !== null && setReadOnlyStatusRequest !== undefined) {
                if (setReadOnlyStatusRequest instanceof SetReadOnlyStatusRequest) {
                    instanceId = setReadOnlyStatusRequest.instanceId;
                    body = setReadOnlyStatusRequest.body
                } else {
                    instanceId = setReadOnlyStatusRequest['instance_id'];
                    body = setReadOnlyStatusRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling setReadOnlyStatus.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询实例详情V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showDdmDetail(showDdmDetailRequest?: ShowDdmDetailRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;

            if (showDdmDetailRequest !== null && showDdmDetailRequest !== undefined) {
                if (showDdmDetailRequest instanceof ShowDdmDetailRequest) {
                    instanceId = showDdmDetailRequest.instanceId;
                } else {
                    instanceId = showDdmDetailRequest['instance_id'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showDdmDetail.');
            }

            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询TMLOG信息
         * TMLOG记录XA事务信息，用以支持事务恢复
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTmlogInfos(showTmlogInfosRequest?: ShowTmlogInfosRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/tmlogs",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let instanceId;
            
            let offset;
            
            let limit;

            if (showTmlogInfosRequest !== null && showTmlogInfosRequest !== undefined) {
                if (showTmlogInfosRequest instanceof ShowTmlogInfosRequest) {
                    instanceId = showTmlogInfosRequest.instanceId;
                    offset = showTmlogInfosRequest.offset;
                    limit = showTmlogInfosRequest.limit;
                } else {
                    instanceId = showTmlogInfosRequest['instance_id'];
                    offset = showTmlogInfosRequest['offset'];
                    limit = showTmlogInfosRequest['limit'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling showTmlogInfos.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 批量设置读策略
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        batchModifyReadWriteStrategy(batchModifyReadWriteStrategyRequest?: BatchModifyReadWriteStrategyRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/action/batch-modify-read-write-strategy",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (batchModifyReadWriteStrategyRequest !== null && batchModifyReadWriteStrategyRequest !== undefined) {
                if (batchModifyReadWriteStrategyRequest instanceof BatchModifyReadWriteStrategyRequest) {
                    instanceId = batchModifyReadWriteStrategyRequest.instanceId;
                    body = batchModifyReadWriteStrategyRequest.body
                } else {
                    instanceId = batchModifyReadWriteStrategyRequest['instance_id'];
                    body = batchModifyReadWriteStrategyRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling batchModifyReadWriteStrategy.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 更换关联数据节点V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        changeRelatedDns(changeRelatedDnsRequest?: ChangeRelatedDnsRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/instances/{instance_id}/change-related-dns",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;

            if (changeRelatedDnsRequest !== null && changeRelatedDnsRequest !== undefined) {
                if (changeRelatedDnsRequest instanceof ChangeRelatedDnsRequest) {
                    instanceId = changeRelatedDnsRequest.instanceId;
                    body = changeRelatedDnsRequest.body
                } else {
                    instanceId = changeRelatedDnsRequest['instance_id'];
                    body = changeRelatedDnsRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling changeRelatedDns.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改sql黑名单V3
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        modifySqlBlackList(modifySqlBlackListRequest?: ModifySqlBlackListRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{logic_db_name}/sql-black-list",
                contentType: "application/json;charset=UTF-8",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let instanceId;
            
            let logicDbName;

            if (modifySqlBlackListRequest !== null && modifySqlBlackListRequest !== undefined) {
                if (modifySqlBlackListRequest instanceof ModifySqlBlackListRequest) {
                    instanceId = modifySqlBlackListRequest.instanceId;
                    logicDbName = modifySqlBlackListRequest.logicDbName;
                    body = modifySqlBlackListRequest.body
                } else {
                    instanceId = modifySqlBlackListRequest['instance_id'];
                    logicDbName = modifySqlBlackListRequest['logic_db_name'];
                    body = modifySqlBlackListRequest['body'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling modifySqlBlackList.');
            }
            if (logicDbName === null || logicDbName === undefined) {
            throw new RequiredError('logicDbName','Required parameter logicDbName was null or undefined when calling modifySqlBlackList.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json;charset=UTF-8';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'instance_id': instanceId,'logic_db_name': logicDbName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询sql黑名单
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listSqlBlack(listSqlBlackRequest?: ListSqlBlackRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/instances/{instance_id}/databases/{logic_db_name}/sql-black-list",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let instanceId;
            
            let logicDbName;

            if (listSqlBlackRequest !== null && listSqlBlackRequest !== undefined) {
                if (listSqlBlackRequest instanceof ListSqlBlackRequest) {
                    instanceId = listSqlBlackRequest.instanceId;
                    logicDbName = listSqlBlackRequest.logicDbName;
                } else {
                    instanceId = listSqlBlackRequest['instance_id'];
                    logicDbName = listSqlBlackRequest['logic_db_name'];
                }
            }

        
            if (instanceId === null || instanceId === undefined) {
            throw new RequiredError('instanceId','Required parameter instanceId was null or undefined when calling listSqlBlack.');
            }
            if (logicDbName === null || logicDbName === undefined) {
            throw new RequiredError('logicDbName','Required parameter logicDbName was null or undefined when calling listSqlBlack.');
            }

            options.pathParams = { 'instance_id': instanceId,'logic_db_name': logicDbName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
    }
};

function newClient(client: HcClient): DdmClient {
    return new DdmClient(client);
}

/**
 *
 * @export
 * @class RequiredError
 * @extends {Error}
 */
export class RequiredError extends Error {
    name: "RequiredError" = "RequiredError";
    constructor(public field: string, msg?: string) {
        super(msg);
    }
}