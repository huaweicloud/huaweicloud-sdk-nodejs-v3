import { HcClient } from "@huaweicloud/huaweicloud-sdk-core/HcClient";
import { ClientBuilder } from "@huaweicloud/huaweicloud-sdk-core/ClientBuilder";
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

import { AddClusterDiskRequest } from './model/AddClusterDiskRequest';
import { AddClusterDiskRequestBody } from './model/AddClusterDiskRequestBody';
import { AddClusterDiskResponse } from './model/AddClusterDiskResponse';
import { BackupDatabaseMapping } from './model/BackupDatabaseMapping';
import { BackupDatabaseObject } from './model/BackupDatabaseObject';
import { BackupInfo } from './model/BackupInfo';
import { BackupJob } from './model/BackupJob';
import { BackupObject } from './model/BackupObject';
import { BackupObjectMapping } from './model/BackupObjectMapping';
import { BackupRestoreTask } from './model/BackupRestoreTask';
import { CancelBackupRestoreTaskRequest } from './model/CancelBackupRestoreTaskRequest';
import { CancelBackupRestoreTaskResponse } from './model/CancelBackupRestoreTaskResponse';
import { ClickHouseNodeInfoBody } from './model/ClickHouseNodeInfoBody';
import { ClickHouseShardInfoBody } from './model/ClickHouseShardInfoBody';
import { ClusterDatastore } from './model/ClusterDatastore';
import { ClusterInfoBody } from './model/ClusterInfoBody';
import { ClusterInstanceDetail } from './model/ClusterInstanceDetail';
import { ClusterSummary } from './model/ClusterSummary';
import { CreateBackupJobRequest } from './model/CreateBackupJobRequest';
import { CreateBackupJobRequestBody } from './model/CreateBackupJobRequestBody';
import { CreateBackupJobResponse } from './model/CreateBackupJobResponse';
import { CreateClusterInstanceBody } from './model/CreateClusterInstanceBody';
import { CreateClusterRequest } from './model/CreateClusterRequest';
import { CreateClusterRequestBody } from './model/CreateClusterRequestBody';
import { CreateClusterResponse } from './model/CreateClusterResponse';
import { Datastore } from './model/Datastore';
import { DatastoreFlavors } from './model/DatastoreFlavors';
import { DeleteBackupJobRequest } from './model/DeleteBackupJobRequest';
import { DeleteBackupJobResponse } from './model/DeleteBackupJobResponse';
import { DeleteBackupRequest } from './model/DeleteBackupRequest';
import { DeleteBackupResponse } from './model/DeleteBackupResponse';
import { DeleteClusterRequest } from './model/DeleteClusterRequest';
import { DeleteClusterResponse } from './model/DeleteClusterResponse';
import { ExpandClusterDiskRequest } from './model/ExpandClusterDiskRequest';
import { ExpandClusterDiskRequestBody } from './model/ExpandClusterDiskRequestBody';
import { ExpandClusterDiskResponse } from './model/ExpandClusterDiskResponse';
import { ExpandClusterNodesRequest } from './model/ExpandClusterNodesRequest';
import { ExpandClusterNodesRequestBody } from './model/ExpandClusterNodesRequestBody';
import { ExpandClusterNodesResponse } from './model/ExpandClusterNodesResponse';
import { FeatureSpec } from './model/FeatureSpec';
import { FlavorDetail } from './model/FlavorDetail';
import { InstanceTypeFlavorGroup } from './model/InstanceTypeFlavorGroup';
import { ListBackupJobsRequest } from './model/ListBackupJobsRequest';
import { ListBackupJobsResponse } from './model/ListBackupJobsResponse';
import { ListBackupRestoreTasksRequest } from './model/ListBackupRestoreTasksRequest';
import { ListBackupRestoreTasksResponse } from './model/ListBackupRestoreTasksResponse';
import { ListBackupsRequest } from './model/ListBackupsRequest';
import { ListBackupsResponse } from './model/ListBackupsResponse';
import { ListClickHouseShardsRequest } from './model/ListClickHouseShardsRequest';
import { ListClickHouseShardsResponse } from './model/ListClickHouseShardsResponse';
import { ListClusterInstancesRequest } from './model/ListClusterInstancesRequest';
import { ListClusterInstancesResponse } from './model/ListClusterInstancesResponse';
import { ListClustersRequest } from './model/ListClustersRequest';
import { ListClustersResponse } from './model/ListClustersResponse';
import { ListFlavorsRequest } from './model/ListFlavorsRequest';
import { ListFlavorsResponse } from './model/ListFlavorsResponse';
import { Nics } from './model/Nics';
import { ResourceTag } from './model/ResourceTag';
import { RestartClusterAction } from './model/RestartClusterAction';
import { RestartClusterRequest } from './model/RestartClusterRequest';
import { RestartClusterRequestBody } from './model/RestartClusterRequestBody';
import { RestartClusterResponse } from './model/RestartClusterResponse';
import { RestartInstanceRequest } from './model/RestartInstanceRequest';
import { RestartInstanceRequestBody } from './model/RestartInstanceRequestBody';
import { RestartInstanceResponse } from './model/RestartInstanceResponse';
import { RestoreBackupRequest } from './model/RestoreBackupRequest';
import { RestoreBackupRequestBody } from './model/RestoreBackupRequestBody';
import { RestoreBackupResponse } from './model/RestoreBackupResponse';
import { ShowBackupJobRequest } from './model/ShowBackupJobRequest';
import { ShowBackupJobResponse } from './model/ShowBackupJobResponse';
import { ShowBackupRequest } from './model/ShowBackupRequest';
import { ShowBackupResponse } from './model/ShowBackupResponse';
import { ShowBackupRestoreTaskRequest } from './model/ShowBackupRestoreTaskRequest';
import { ShowBackupRestoreTaskResponse } from './model/ShowBackupRestoreTaskResponse';
import { ShowClusterDetailRequest } from './model/ShowClusterDetailRequest';
import { ShowClusterDetailResponse } from './model/ShowClusterDetailResponse';
import { ShowClusterJobRequest } from './model/ShowClusterJobRequest';
import { ShowClusterJobResponse } from './model/ShowClusterJobResponse';
import { ShrinkClusterNodesRequest } from './model/ShrinkClusterNodesRequest';
import { ShrinkClusterNodesRequestBody } from './model/ShrinkClusterNodesRequestBody';
import { ShrinkClusterNodesResponse } from './model/ShrinkClusterNodesResponse';
import { UpdateBackupJobRequest } from './model/UpdateBackupJobRequest';
import { UpdateBackupJobRequestBody } from './model/UpdateBackupJobRequestBody';
import { UpdateBackupJobResponse } from './model/UpdateBackupJobResponse';
import { UpdateClusterFlavorRequest } from './model/UpdateClusterFlavorRequest';
import { UpdateClusterFlavorRequestBody } from './model/UpdateClusterFlavorRequestBody';
import { UpdateClusterFlavorResponse } from './model/UpdateClusterFlavorResponse';
import { UpdateClusterInfoRequest } from './model/UpdateClusterInfoRequest';
import { UpdateClusterInfoRequestBody } from './model/UpdateClusterInfoRequestBody';
import { UpdateClusterInfoResponse } from './model/UpdateClusterInfoResponse';
import { VolumeTypeDetail } from './model/VolumeTypeDetail';

export class CloudTableClient {
    public static newBuilder(): ClientBuilder<CloudTableClient> {
            let client = new ClientBuilder<CloudTableClient>(newClient);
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
     * ### 功能介绍
     * 
     * 为指定集群的指定节点类型增加数据盘数量。
     * 
     * ### 接口约束
     * 
     * - disk_num为增加后的磁盘总数，必须大于当前磁盘数，上限为10。
     * - 当前仅StarRocks集群支持增加磁盘，且只能指定backend节点。
     * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 增加集群磁盘数量
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {AddClusterDiskRequestBody} addClusterDiskRequestBody 磁盘数量变更参数，包括 instance_type 与 disk_num
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public addClusterDisk(addClusterDiskRequest?: AddClusterDiskRequest): Promise<AddClusterDiskResponse> {
        const options = ParamCreater().addClusterDisk(addClusterDiskRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 取消执行中的备份恢复任务，该接口为异步接口，取消结果请通过[查询恢复任务详情](x-wc://file&#x3D;zh-cn_topic_0000002809920234.html)接口获取。
     * 
     * ### 接口约束
     * 
     * - 仅执行中（RUNNING）的任务可取消。
     * - 取消为异步操作，需轮询[查询恢复任务详情](x-wc://file&#x3D;zh-cn_topic_0000002809920234.html)接口确认任务状态变为非RUNNING，在此之前删除关联备份的请求会被拒绝。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 取消恢复任务
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {string} taskId **参数解释**：备份恢复任务ID。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public cancelBackupRestoreTask(cancelBackupRestoreTaskRequest?: CancelBackupRestoreTaskRequest): Promise<CancelBackupRestoreTaskResponse> {
        const options = ParamCreater().cancelBackupRestoreTask(cancelBackupRestoreTaskRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于创建集群备份任务，支持周期性自动备份与立即执行的一次性备份。
     * 
     * 当type为SCHEDULED时，按start_time和interval_days进行周期性备份，并依据retention_count保留最近若干份备份。
     * 
     * 当type为ONE_TIME时，提交后立即执行一次备份。
     * 
     * 备份粒度可通过database_objects参数灵活指定，不传表示集群级备份，仅列库表示库级备份，带表清单则表示表级备份。
     * 
     * ### 接口约束
     * 
     * - 备份与恢复能力当前仅StarRocks集群支持。
     * - 集群内不存在任何数据库或表时无法创建备份。
     * - type为SCHEDULED时，start_time、interval_days、retention_count必填，且interval_days必须大于0。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建备份任务
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {CreateBackupJobRequestBody} createBackupJobRequestBody 创建备份任务请求体
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createBackupJob(createBackupJobRequest?: CreateBackupJobRequest): Promise<CreateBackupJobResponse> {
        const options = ParamCreater().createBackupJob(createBackupJobRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 创建一个CloudTable集群。本接口为异步接口，接口返回集群ID与任务ID，可调用[查询任务状态](x-wc://file&#x3D;zh-cn_topic_0000002809760214.html)接口跟踪创建进度。
     * 
     * ### 接口约束
     * 
     * - 本接口创建的是按需计费集群；包周期集群与存算分离（计算组）集群请通过控制台创建。
     * - 集群名称创建后不可修改，且会作为节点主机名使用，不允许包含下划线。
     * - 各引擎可选的节点类型、节点数量上下限、磁盘类型与容量范围，请先调用[查询规格列表](x-wc://file&#x3D;zh-cn_topic_0000002837920165.html)接口获取，越界时创建失败。
     * - 单次请求只创建一个集群，同一账号可创建的集群数量受配额限制。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建集群
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {CreateClusterRequestBody} createClusterRequestBody **参数解释**：创建集群接口body体。 **约束限制**：不涉及。 **取值范围**：不涉及。 **默认取值**：不涉及。
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createCluster(createClusterRequest?: CreateClusterRequest): Promise<CreateClusterResponse> {
        const options = ParamCreater().createCluster(createClusterRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 删除指定备份，删除后备份数据不可恢复。
     * 
     * ### 接口约束
     * 
     * - 备份自身处于备份中状态时不允许删除。
     * - 备份被进行中的恢复任务引用时不允许删除，请等待恢复任务结束后重试；可先调用[查询恢复任务列表](x-wc://file&#x3D;zh-cn_topic_0000002838000159.html)接口确认该备份没有执行中的恢复任务。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除备份
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {string} backupId **参数解释**：备份ID。 **约束限制**：不涉及 **取值范围**：由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteBackup(deleteBackupRequest?: DeleteBackupRequest): Promise<DeleteBackupResponse> {
        const options = ParamCreater().deleteBackup(deleteBackupRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 删除指定的备份任务。删除后该任务不再产生新的备份；已产生的备份可随请求一并删除。
     * 
     * ### 接口约束
     * 
     * is_delete_backups为true时，同时删除该任务已产生的备份，备份删除后不可恢复。is_delete_backups为false时，仅删除任务配置，保留已有备份。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除备份任务
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {string} jobId **参数解释**：备份任务ID，同时也是定时任务ID。 **约束限制**：不涉及 **取值范围**：由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {boolean} [isDeleteBackups] **参数解释**：是否删除该备份任务创建的备份。 **约束限制**：不涉及 **取值范围**： - true：同时删除该任务已产生的备份 - false：仅删除备份任务配置  **默认取值**：false。
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteBackupJob(deleteBackupJobRequest?: DeleteBackupJobRequest): Promise<DeleteBackupJobResponse> {
        const options = ParamCreater().deleteBackupJob(deleteBackupJobRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 删除指定集群并释放其节点与存储资源，删除后集群内数据不可恢复。
     * 
     * ### 接口约束
     * 
     * 存在进行中的变更或备份、恢复任务时请求会被拒绝，需等待任务结束后重试。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除集群
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteCluster(deleteClusterRequest?: DeleteClusterRequest): Promise<DeleteClusterResponse> {
        const options = ParamCreater().deleteCluster(deleteClusterRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 对指定集群的指定节点类型扩容单盘容量。
     * 
     * ### 接口约束
     * 
     * - 扩容后的单盘容量必须大于当前容量，且必须为100的整数倍（支持增加磁盘的集群为10的整数倍）。
     * - 上限按节点类型区分：frontend不超过2000GB，zookeeper不超过1000GB，regionserver不超过30000GB，backend与server不超过账号配额上限。
     * - HBase集群仅regionserver支持磁盘容量扩容。
     * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 扩容集群磁盘容量
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {ExpandClusterDiskRequestBody} expandClusterDiskRequestBody 磁盘容量扩容参数，包括 instance_type 与 disk_size
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public expandClusterDisk(expandClusterDiskRequest?: ExpandClusterDiskRequest): Promise<ExpandClusterDiskResponse> {
        const options = ParamCreater().expandClusterDisk(expandClusterDiskRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 对指定集群的指定节点类型进行水平扩容，增加该类型的节点数量。
     * 
     * ### 接口约束
     * 
     * - 扩容后的节点总数必须大于当前节点数，上限由引擎与账号配额决定，可通过[查询规格列表](x-wc://file&#x3D;zh-cn_topic_0000002837920165.html)接口获取取值范围。
     * - Doris与StarRocks的FE节点数必须为奇数。
     * - ClickHouse的server节点数：dual部署模式与多可用区集群要求为偶数，singleReplica部署模式无奇偶限制。
     * - node_num语义为扩容后的节点总数，非新增数量。
     * - ClickHouse的zookeeper节点数量固定为3。
     * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 扩容集群节点
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {ExpandClusterNodesRequestBody} expandClusterNodesRequestBody 节点扩容请求体。instance_type 取值随引擎不同：Doris 与 StarRocks 为 frontend、backend； ClickHouse 为 server、zookeeper；HBase 为 hmaster、regionserver。
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public expandClusterNodes(expandClusterNodesRequest?: ExpandClusterNodesRequest): Promise<ExpandClusterNodesResponse> {
        const options = ParamCreater().expandClusterNodes(expandClusterNodesRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 查询指定集群的备份任务列表，支持按任务类型、关键字与排序字段过滤并分页返回。
     * 
     * ### 接口约束
     * 
     * 当前仅StarRocks集群支持备份与恢复能力。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询备份任务列表
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {number} [limit] **参数解释**：每页返回的数据条数，用于分页控制。 **约束限制**：不涉及 **取值范围**：1到100之间（含1和100）的整数。 **默认取值**：10。
     * @param {number} [offset] **参数解释**：分页偏移量，从0开始。 **约束限制**：不涉及 **取值范围**：大于等于0。 **默认取值**：0。
     * @param {string} [jobType] **参数解释**：备份任务类型。 **约束限制**：不涉及 **取值范围**： - SCHEDULED：定时备份任务 - ONE_TIME：即时备份任务  **默认取值**：不涉及
     * @param {string} [keyword] **参数解释**：关键字搜索，支持按名称或任务ID进行模糊匹配，不传则返回所有符合条件的记录。 **约束限制**：不涉及 **取值范围**：长度为1-255个字符。 **默认取值**：不涉及
     * @param {'create_time' | 'update_time'} [sortKey] **参数解释**：排序字段。 **约束限制**：不涉及 **取值范围**： - create_time：创建时间 - update_time：更新时间  **默认取值**：create_time。
     * @param {'asc' | 'desc'} [sortDir] **参数解释**：排序方向。 **约束限制**：不涉及 **取值范围**： - asc：升序 - desc：降序  **默认取值**：desc。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listBackupJobs(listBackupJobsRequest?: ListBackupJobsRequest): Promise<ListBackupJobsResponse> {
        const options = ParamCreater().listBackupJobs(listBackupJobsRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 查询指定集群的备份与恢复任务列表，支持按任务类型（BACKUP备份、RESTORE 恢复）与任务ID过滤，并可按开始时间或结束时间排序分页返回。
     * 
     * ### 接口约束
     * 
     * 无
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询恢复任务列表
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {number} [limit] **参数解释**：每页返回的数据条数，用于分页控制。 **约束限制**：不涉及 **取值范围**：1到100之间（含1和100）的整数。 **默认取值**：10。
     * @param {number} [offset] **参数解释**：分页偏移量，从0开始。 **约束限制**：不涉及 **取值范围**：大于等于0。 **默认取值**：0。
     * @param {string} [taskType] **参数解释**：任务类型筛选，不传表示查询所有类型。 **约束限制**：不涉及 **取值范围**： - BACKUP：备份任务 - RESTORE：恢复任务  **默认取值**：不涉及
     * @param {string} [taskId] **参数解释**：任务ID筛选。 **约束限制**：不涉及 **取值范围**：由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'start_time' | 'end_time'} [sortKey] **参数解释**：排序字段。 **约束限制**：不涉及 **取值范围**： - start_time：开始时间 - end_time：结束时间  **默认取值**：start_time
     * @param {'asc' | 'desc'} [sortDir] **参数解释**：排序方向。 **约束限制**：不涉及 **取值范围**： - asc：升序 - desc：降序  **默认取值**：desc。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listBackupRestoreTasks(listBackupRestoreTasksRequest?: ListBackupRestoreTasksRequest): Promise<ListBackupRestoreTasksResponse> {
        const options = ParamCreater().listBackupRestoreTasks(listBackupRestoreTasksRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于查询指定集群的备份列表，支持按备份来源、关键字及排序字段进行过滤与分页返回，旨在帮助用户在数据恢复场景中高效浏览已有备份并精准定位目标数据。
     * 
     * ### 接口约束
     * 
     * 当前仅StarRocks集群支持备份与恢复能力。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询备份列表
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {number} [limit] **参数解释**：每页返回的数据条数，用于分页控制。 **约束限制**：不涉及 **取值范围**：1到100之间（含1和100）的整数。 **默认取值**：10。
     * @param {number} [offset] **参数解释**：分页偏移量，从0开始。 **约束限制**：不涉及 **取值范围**：大于等于0。 **默认取值**：0。
     * @param {string} [backupSource] **参数解释**：备份来源。 **约束限制**：不涉及 **取值范围**： - AUTO：定时任务备份 - MANUAL：手动备份  **默认取值**：不涉及
     * @param {string} [keyword] **参数解释**：关键字搜索，支持按名称或任务ID进行模糊匹配，不传则返回所有符合条件的记录。 **约束限制**：不涉及 **取值范围**：长度为1-255个字符。 **默认取值**：不涉及
     * @param {'create_time'} [sortKey] **参数解释**：排序字段。 **约束限制**：不涉及 **取值范围**：create_time：创建时间 **默认取值**：create_time。
     * @param {'asc' | 'desc'} [sortDir] **参数解释**：排序方向。 **约束限制**：不涉及 **取值范围**： - asc：升序 - desc：降序  **默认取值**：desc。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listBackups(listBackupsRequest?: ListBackupsRequest): Promise<ListBackupsResponse> {
        const options = ParamCreater().listBackups(listBackupsRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于查询ClickHouse集群的分片信息，返回各逻辑集群（v_cluster_name）下的分片与节点对应关系，适用于集群缩容前获取分片与节点的映射关系，以便准确选取待下线的节点ID。
     * 
     * ### 接口约束
     * 
     * 本接口仅适用于ClickHouse集群，其他引擎的集群不涉及分片信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询分片信息
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listClickHouseShards(listClickHouseShardsRequest?: ListClickHouseShardsRequest): Promise<ListClickHouseShardsResponse> {
        const options = ParamCreater().listClickHouseShards(listClickHouseShardsRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于查询指定集群的节点列表，返回节点名称、IP、节点ID、节点类型及是否为主节点等详细信息，适用于重启单个节点前确认节点名称，或在非ClickHouse集群缩容前选择待下线节点的场景。ClickHouse集群缩容请改用[查询分片信息](x-wc://file&#x3D;zh-cn_topic_0000002838000149.html)接口获取节点ID。
     * 
     * ### 接口约束
     * 
     * 无
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询集群实例列表
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listClusterInstances(listClusterInstancesRequest?: ListClusterInstancesRequest): Promise<ListClusterInstancesResponse> {
        const options = ParamCreater().listClusterInstances(listClusterInstancesRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 查询当前项目下的集群列表。
     * 
     * ### 接口约束
     * 无
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询集群列表
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {number} [offset] **参数解释**：分页偏移量，从0开始。 **约束限制**：不涉及 **取值范围**：大于等于0。 **默认取值**：0。
     * @param {number} [limit] **参数解释**：每页返回的数据条数，用于分页控制。 **约束限制**：不涉及 **取值范围**：1到100之间（含1和100）的整数。 **默认取值**：10。
     * @param {string} [enterpriseProjectId] **参数解释**：企业项目ID。 **约束限制**：不涉及 **取值范围**：只能由英文字母和数字组成，且长度为1-64个字符，传all表示查询全部企业项目下的集群。 **默认取值**：不涉及
     * @param {string} [clusterId] **参数解释**：按集群ID精确过滤。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {string} [clusterName] **参数解释**：按集群名称过滤。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字及“-”组成，以英文字母开头，且长度为4-64个字符。 **默认取值**：不涉及
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listClusters(listClustersRequest?: ListClustersRequest): Promise<ListClustersResponse> {
        const options = ParamCreater().listClusters(listClustersRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于查询指定引擎的可用规格清单，适用于创建集群、变更规格或扩容节点前的选型参考。支持通过datastore_type和datastore_version参数灵活筛选，不传参数时默认返回全部引擎及版本的规格。
     * 
     * 返回内容包括各规格的CPU、内存、节点类型、磁盘容量范围，以及各磁盘类型与规格在各可用区的售卖状态（normal表示可购买，sellout表示售罄）。
     * 
     * ### 接口约束
     * 
     * 无
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询规格列表
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {'hbase' | 'doris' | 'starrocks' | 'clickhouse'} [datastoreType] **参数解释**：引擎类型。 **约束限制**：不涉及 **取值范围**： - hbase：HBase引擎 - doris：Doris引擎 - starrocks：StarRocks引擎 - clickhouse：ClickHouse引擎  **默认取值**：不涉及
     * @param {string} [datastoreVersion] **参数解释**：引擎版本号。 **约束限制**：不涉及 **取值范围**：不涉及 **默认取值**：不涉及
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listFlavors(listFlavorsRequest?: ListFlavorsRequest): Promise<ListFlavorsResponse> {
        const options = ParamCreater().listFlavors(listFlavorsRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于重启指定集群的节点，支持全量重启与滚动重启两种模式：不传请求体或传空对象时全量重启所有节点，适用于集群整体不可用需恢复的场景。当restart_mode设为rolling_restart时，按instance_type指定的节点类型逐个重启，其余节点继续提供读写服务，适用于需在业务可读写前提下进行滚动重启的场景。
     * 
     * ### 接口约束
     * 
     * - 集群需要处于运行中（ACTIVE）状态。存在进行中的变更或备份、恢复任务时请求会被拒绝。
     * - restart_mode为rolling_restart时，instance_type必填，取值须与集群引擎匹配。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 重启集群
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {RestartClusterRequestBody} [restartClusterRequestBody] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public restartCluster(restartClusterRequest?: RestartClusterRequest): Promise<RestartClusterResponse> {
        const options = ParamCreater().restartCluster(restartClusterRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 重启指定集群的指定节点，用于节点异常恢复。
     * 
     * ### 接口约束
     * 
     * - 一次调用只重启一个节点，instance_name需要取自[查询集群实例列表](x-wc://file&#x3D;zh-cn_topic_0000002809760208.html)接口返回的节点名称。
     * - 集群处于运行中（ACTIVE）状态，且不能存在进行中的变更任务。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 重启节点
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {RestartInstanceRequestBody} restartInstanceRequestBody 重启节点请求体
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public restartInstance(restartInstanceRequest?: RestartInstanceRequest): Promise<RestartInstanceResponse> {
        const options = ParamCreater().restartInstance(restartInstanceRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于将指定备份恢复到目标集群，适用于数据误删回滚、历史备份恢复至当前集群或跨集群恢复等典型场景。
     * 
     * 支持灵活的数据恢复策略，若不传database_mappings参数，则按备份内容全量恢复库表。若传入该参数，则仅恢复指定的库表对象至目标库名和表名。
     * 
     * 接口提交成功后返回恢复任务ID（task_id），由于恢复过程为异步执行，需通过调用[查询恢复任务详情](x-wc://file&#x3D;zh-cn_topic_0000002809920234.html)接口轮询监控，直至任务完成。
     * 
     * ### 接口约束
     * 
     * - 当前仅StarRocks集群支持备份与恢复能力。
     * - 目标集群需要处于运行中（ACTIVE）状态，且引擎与版本需要与备份一致，否则请求会被拒绝。
     * - 备份需要处于可用状态，正在备份的备份不可用于恢复。
     * - 同一集群同时只允许一个恢复任务执行，存在运行中的恢复任务时发起新的恢复会被拒绝。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 恢复备份
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {string} backupId **参数解释**：备份ID。 **约束限制**：不涉及 **取值范围**：由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {RestoreBackupRequestBody} [restoreBackupRequestBody] 恢复备份请求体，不传时按备份内的库表全量恢复到路径指定的集群
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public restoreBackup(restoreBackupRequest?: RestoreBackupRequest): Promise<RestoreBackupResponse> {
        const options = ParamCreater().restoreBackup(restoreBackupRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于查询指定备份的详情，返回备份信息及包含的数据库对象列表。适用于数据恢复前核对备份的引擎版本与对象范围，以确保恢复操作的准确性。
     * 
     * ### 接口约束
     * 
     * 当前仅StarRocks集群支持备份与恢复能力。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询备份详情
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {string} backupId **参数解释**：备份ID。 **约束限制**：不涉及 **取值范围**：由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showBackup(showBackupRequest?: ShowBackupRequest): Promise<ShowBackupResponse> {
        const options = ParamCreater().showBackup(showBackupRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 查询指定备份任务的详情，包含任务配置与备份的数据库对象列表。
     * 
     * ### 接口约束
     * 
     * 无
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询备份任务详情
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {string} jobId **参数解释**：备份任务ID，同时也是定时任务ID。 **约束限制**：不涉及 **取值范围**：由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showBackupJob(showBackupJobRequest?: ShowBackupJobRequest): Promise<ShowBackupJobResponse> {
        const options = ParamCreater().showBackupJob(showBackupJobRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 查询指定备份恢复任务的详情，包含任务状态、恢复进度与库表映射，该接口为同步接口。
     * 
     * ### 接口约束
     * 
     * 无
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询恢复任务详情
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {string} taskId **参数解释**：备份恢复任务ID。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showBackupRestoreTask(showBackupRestoreTaskRequest?: ShowBackupRestoreTaskRequest): Promise<ShowBackupRestoreTaskResponse> {
        const options = ParamCreater().showBackupRestoreTask(showBackupRestoreTaskRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 查询指定集群的详情，返回集群基础信息、网络配置、节点实例、操作结果以及创建时间与更新时间。
     * 
     * ### 接口约束
     * 
     * 集群处于创建中（BUILD）时节点实例尚未就绪，此时查询会被拒绝。请在集群进入运行中（ACTIVE）后查询。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询集群详情
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showClusterDetail(showClusterDetailRequest?: ShowClusterDetailRequest): Promise<ShowClusterDetailResponse> {
        const options = ParamCreater().showClusterDetail(showClusterDetailRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于查询指定异步任务的执行状态，适用于调用创建集群、扩缩容集群节点、变更规格、磁盘扩容/增加、重启集群或实例等异步操作后，确认任务是否已执行完毕。
     * 
     * ### 接口约束
     * 
     * - 只读接口，可反复轮询，建议轮询间隔不小于5秒。历史任务记录会被周期性清理，超过保留期后查询不到该任务记录。
     * - 本接口只接受集群类异步任务返回的job_id，备份任务与恢复任务的标识不属于本接口的查询范围。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务状态
     * @param {string} jobId **参数解释**：异步任务ID。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showClusterJob(showClusterJobRequest?: ShowClusterJobRequest): Promise<ShowClusterJobResponse> {
        const options = ParamCreater().showClusterJob(showClusterJobRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 按指定的待下线节点列表对集群缩容，下线节点所在节点类型的数量随之减少。
     * 
     * ### 接口约束
     * 
     * - 需在node_list中列出待下线节点的ID，每次1-50个，节点需处于可用状态，ID取自[查询集群实例列表](x-wc://file&#x3D;zh-cn_topic_0000002809760208.html)接口返回的instance_id。
     * - ClickHouse集群缩容还需指定v_cluster_name和target_node_list，两者取值均来自[查询分片信息](x-wc://file&#x3D;zh-cn_topic_0000002838000149.html)接口，双副本（dual）集群目标节点数必须为偶数。
     * - 缩容后各组件节点数不得低于副本下限：HBase的RegionServer不得少于2个。Doris、StarRocks的FE和BE均不得少于3个。ClickHouse双副本（dual）集群要求缩容前节点数不少于4个、单次固定缩减2个节点，单副本（singleReplica）集群要求缩容前节点数不少于3个、单次固定缩减1个节点，两者缩容后均至少保留2个节点。
     * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 缩容集群
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {ShrinkClusterNodesRequestBody} shrinkClusterNodesRequestBody 缩容请求体。
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public shrinkClusterNodes(shrinkClusterNodesRequest?: ShrinkClusterNodesRequest): Promise<ShrinkClusterNodesResponse> {
        const options = ParamCreater().shrinkClusterNodes(shrinkClusterNodesRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 本接口用于更新指定备份任务的配置，适用于调整已有任务的执行周期、保留份数、启用状态或备份对象范围等场景。
     * 
     * 支持修改任务名称、备份对象范围、执行周期、保留份数、启用状态及描述，但任务类型在创建后不可变更。
     * 
     * ### 接口约束
     * 
     * - 请求体必须包含job_name，其余字段未传入时保持原有值。
     * - 定时任务的start_time、interval_days、retention_count未传时同样沿用现有配置。修改前建议先调用[查询备份任务详情](x-wc://file&#x3D;zh-cn_topic_0000002809760220.html)接口获取当前配置。
     * - 仅SCHEDULED任务支持更新。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 更新备份任务
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {string} jobId **参数解释**：备份任务ID，同时也是定时任务ID。 **约束限制**：不涉及 **取值范围**：由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {UpdateBackupJobRequestBody} updateBackupJobRequestBody 备份任务更新参数
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateBackupJob(updateBackupJobRequest?: UpdateBackupJobRequest): Promise<UpdateBackupJobResponse> {
        const options = ParamCreater().updateBackupJob(updateBackupJobRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 变更指定集群中某一节点类型的规格，并按请求Body参数中的restart_mode重启相关节点。
     * 
     * ### 接口约束
     * 
     * - 一次调用只能变更一种节点类型，由path参数instance_type指定。
     * - 目标规格须在[查询规格列表](x-wc://file&#x3D;zh-cn_topic_0000002837920165.html)接口返回的可选规格内，否则请求会被拒绝。
     * - restart_mode为rolling_restart时，按节点逐个重启，仅Doris、HBase、StarRocks支持。
     * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 变更集群规格
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {'frontend' | 'backend' | 'regionserver' | 'hmaster' | 'server' | 'zookeeper'} instanceType **参数解释**：指定待变更规格的节点类型。 **约束限制**：取值需与集群引擎匹配，否则返回组件名错误。 **取值范围**： - frontend：Doris与StarRocks的FE节点 - backend：Doris与StarRocks的BE节点 - regionserver：HBase的RegionServer节点 - hmaster：HBase的Master节点 - server：ClickHouse的Server节点 - zookeeper：ClickHouse的ZooKeeper节点  **默认取值**：不涉及
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {UpdateClusterFlavorRequestBody} updateClusterFlavorRequestBody 变更后节点规格、重启模式等参数
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateClusterFlavor(updateClusterFlavorRequest?: UpdateClusterFlavorRequest): Promise<UpdateClusterFlavorResponse> {
        const options = ParamCreater().updateClusterFlavor(updateClusterFlavorRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }

    /**
     * ### 功能介绍
     * 
     * 修改指定集群的别名，或替换集群绑定的安全组。修改集群别名为同步操作，修改安全组为异步操作，异步操作返回任务ID后可调用[查询任务状态](x-wc://file&#x3D;zh-cn_topic_0000002809760214.html)接口跟踪进度。
     * 
     * ### 接口约束
     * 
     * - cluster_alias与sg_id_list必须且只能传入其中一项，同时传入或都不传入时请求会被拒绝。
     * - 仅运行中（ACTIVE）状态的集群可修改。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改集群信息
     * @param {'application/json'} contentType **参数解释**：请求内容类型。 **约束限制**：不涉及 **取值范围**：application/json。 **默认取值**：不涉及
     * @param {string} clusterId **参数解释**：集群ID。获取方法，请参见[获取集群ID](cloudtable_api_0016.html)。 **约束限制**：不涉及 **取值范围**：只能由英文字母、数字以及“-”组成，且长度为1-64个字符。 **默认取值**：不涉及
     * @param {UpdateClusterInfoRequestBody} updateClusterInfoRequestBody 修改参数body体
     * @param {'zh-cn' | 'en-us'} [xLanguage] **参数解释**：语言类型。 **约束限制**：不涉及 **取值范围**： - zh-cn：中文 - en-us：英文  **默认取值**：en-us。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateClusterInfo(updateClusterInfoRequest?: UpdateClusterInfoRequest): Promise<UpdateClusterInfoResponse> {
        const options = ParamCreater().updateClusterInfo(updateClusterInfoRequest);

         // @ts-ignore
        options['responseHeaders'] = ['X-Request-Id'];

        return this.hcClient.sendRequest(options);
    }
}

export const ParamCreater = function () {
    return {
    
        /**
         * ### 功能介绍
         * 
         * 为指定集群的指定节点类型增加数据盘数量。
         * 
         * ### 接口约束
         * 
         * - disk_num为增加后的磁盘总数，必须大于当前磁盘数，上限为10。
         * - 当前仅StarRocks集群支持增加磁盘，且只能指定backend节点。
         * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        addClusterDisk(addClusterDiskRequest?: AddClusterDiskRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/disks",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (addClusterDiskRequest !== null && addClusterDiskRequest !== undefined) {
                if (addClusterDiskRequest instanceof AddClusterDiskRequest) {
                    clusterId = addClusterDiskRequest.clusterId;
                    contentType = addClusterDiskRequest.contentType;
                    body = addClusterDiskRequest.body
                    xLanguage = addClusterDiskRequest.xLanguage;
                } else {
                    clusterId = addClusterDiskRequest['cluster_id'];
                    contentType = addClusterDiskRequest['Content-Type'];
                    body = addClusterDiskRequest['body'];
                    xLanguage = addClusterDiskRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling addClusterDisk.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 取消执行中的备份恢复任务，该接口为异步接口，取消结果请通过[查询恢复任务详情](x-wc://file&#x3D;zh-cn_topic_0000002809920234.html)接口获取。
         * 
         * ### 接口约束
         * 
         * - 仅执行中（RUNNING）的任务可取消。
         * - 取消为异步操作，需轮询[查询恢复任务详情](x-wc://file&#x3D;zh-cn_topic_0000002809920234.html)接口确认任务状态变为非RUNNING，在此之前删除关联备份的请求会被拒绝。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        cancelBackupRestoreTask(cancelBackupRestoreTaskRequest?: CancelBackupRestoreTaskRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/backup-restore-tasks/{task_id}/cancel",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let taskId;
            
            let contentType;
            
            let xLanguage;

            if (cancelBackupRestoreTaskRequest !== null && cancelBackupRestoreTaskRequest !== undefined) {
                if (cancelBackupRestoreTaskRequest instanceof CancelBackupRestoreTaskRequest) {
                    clusterId = cancelBackupRestoreTaskRequest.clusterId;
                    taskId = cancelBackupRestoreTaskRequest.taskId;
                    contentType = cancelBackupRestoreTaskRequest.contentType;
                    xLanguage = cancelBackupRestoreTaskRequest.xLanguage;
                } else {
                    clusterId = cancelBackupRestoreTaskRequest['cluster_id'];
                    taskId = cancelBackupRestoreTaskRequest['task_id'];
                    contentType = cancelBackupRestoreTaskRequest['Content-Type'];
                    xLanguage = cancelBackupRestoreTaskRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling cancelBackupRestoreTask.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling cancelBackupRestoreTask.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于创建集群备份任务，支持周期性自动备份与立即执行的一次性备份。
         * 
         * 当type为SCHEDULED时，按start_time和interval_days进行周期性备份，并依据retention_count保留最近若干份备份。
         * 
         * 当type为ONE_TIME时，提交后立即执行一次备份。
         * 
         * 备份粒度可通过database_objects参数灵活指定，不传表示集群级备份，仅列库表示库级备份，带表清单则表示表级备份。
         * 
         * ### 接口约束
         * 
         * - 备份与恢复能力当前仅StarRocks集群支持。
         * - 集群内不存在任何数据库或表时无法创建备份。
         * - type为SCHEDULED时，start_time、interval_days、retention_count必填，且interval_days必须大于0。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createBackupJob(createBackupJobRequest?: CreateBackupJobRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/backup-jobs",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (createBackupJobRequest !== null && createBackupJobRequest !== undefined) {
                if (createBackupJobRequest instanceof CreateBackupJobRequest) {
                    clusterId = createBackupJobRequest.clusterId;
                    contentType = createBackupJobRequest.contentType;
                    body = createBackupJobRequest.body
                    xLanguage = createBackupJobRequest.xLanguage;
                } else {
                    clusterId = createBackupJobRequest['cluster_id'];
                    contentType = createBackupJobRequest['Content-Type'];
                    body = createBackupJobRequest['body'];
                    xLanguage = createBackupJobRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling createBackupJob.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 创建一个CloudTable集群。本接口为异步接口，接口返回集群ID与任务ID，可调用[查询任务状态](x-wc://file&#x3D;zh-cn_topic_0000002809760214.html)接口跟踪创建进度。
         * 
         * ### 接口约束
         * 
         * - 本接口创建的是按需计费集群；包周期集群与存算分离（计算组）集群请通过控制台创建。
         * - 集群名称创建后不可修改，且会作为节点主机名使用，不允许包含下划线。
         * - 各引擎可选的节点类型、节点数量上下限、磁盘类型与容量范围，请先调用[查询规格列表](x-wc://file&#x3D;zh-cn_topic_0000002837920165.html)接口获取，越界时创建失败。
         * - 单次请求只创建一个集群，同一账号可创建的集群数量受配额限制。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createCluster(createClusterRequest?: CreateClusterRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let contentType;
            
            let xLanguage;

            if (createClusterRequest !== null && createClusterRequest !== undefined) {
                if (createClusterRequest instanceof CreateClusterRequest) {
                    contentType = createClusterRequest.contentType;
                    body = createClusterRequest.body
                    xLanguage = createClusterRequest.xLanguage;
                } else {
                    contentType = createClusterRequest['Content-Type'];
                    body = createClusterRequest['body'];
                    xLanguage = createClusterRequest['X-Language'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 删除指定备份，删除后备份数据不可恢复。
         * 
         * ### 接口约束
         * 
         * - 备份自身处于备份中状态时不允许删除。
         * - 备份被进行中的恢复任务引用时不允许删除，请等待恢复任务结束后重试；可先调用[查询恢复任务列表](x-wc://file&#x3D;zh-cn_topic_0000002838000159.html)接口确认该备份没有执行中的恢复任务。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteBackup(deleteBackupRequest?: DeleteBackupRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/clusters/{cluster_id}/backups/{backup_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let backupId;
            
            let contentType;
            
            let xLanguage;

            if (deleteBackupRequest !== null && deleteBackupRequest !== undefined) {
                if (deleteBackupRequest instanceof DeleteBackupRequest) {
                    clusterId = deleteBackupRequest.clusterId;
                    backupId = deleteBackupRequest.backupId;
                    contentType = deleteBackupRequest.contentType;
                    xLanguage = deleteBackupRequest.xLanguage;
                } else {
                    clusterId = deleteBackupRequest['cluster_id'];
                    backupId = deleteBackupRequest['backup_id'];
                    contentType = deleteBackupRequest['Content-Type'];
                    xLanguage = deleteBackupRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling deleteBackup.');
            }
            if (backupId === null || backupId === undefined) {
            throw new RequiredError('backupId','Required parameter backupId was null or undefined when calling deleteBackup.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId,'backup_id': backupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 删除指定的备份任务。删除后该任务不再产生新的备份；已产生的备份可随请求一并删除。
         * 
         * ### 接口约束
         * 
         * is_delete_backups为true时，同时删除该任务已产生的备份，备份删除后不可恢复。is_delete_backups为false时，仅删除任务配置，保留已有备份。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteBackupJob(deleteBackupJobRequest?: DeleteBackupJobRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/clusters/{cluster_id}/backup-jobs/{job_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let clusterId;
            
            let jobId;
            
            let contentType;
            
            let isDeleteBackups;
            
            let xLanguage;

            if (deleteBackupJobRequest !== null && deleteBackupJobRequest !== undefined) {
                if (deleteBackupJobRequest instanceof DeleteBackupJobRequest) {
                    clusterId = deleteBackupJobRequest.clusterId;
                    jobId = deleteBackupJobRequest.jobId;
                    contentType = deleteBackupJobRequest.contentType;
                    isDeleteBackups = deleteBackupJobRequest.isDeleteBackups;
                    xLanguage = deleteBackupJobRequest.xLanguage;
                } else {
                    clusterId = deleteBackupJobRequest['cluster_id'];
                    jobId = deleteBackupJobRequest['job_id'];
                    contentType = deleteBackupJobRequest['Content-Type'];
                    isDeleteBackups = deleteBackupJobRequest['is_delete_backups'];
                    xLanguage = deleteBackupJobRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling deleteBackupJob.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling deleteBackupJob.');
            }
            if (isDeleteBackups !== null && isDeleteBackups !== undefined) {
                localVarQueryParameter['is_delete_backups'] = isDeleteBackups;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'cluster_id': clusterId,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 删除指定集群并释放其节点与存储资源，删除后集群内数据不可恢复。
         * 
         * ### 接口约束
         * 
         * 存在进行中的变更或备份、恢复任务时请求会被拒绝，需等待任务结束后重试。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteCluster(deleteClusterRequest?: DeleteClusterRequest) {
            const options = {
                method: "DELETE",
                url: "/v3/{project_id}/clusters/{cluster_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (deleteClusterRequest !== null && deleteClusterRequest !== undefined) {
                if (deleteClusterRequest instanceof DeleteClusterRequest) {
                    clusterId = deleteClusterRequest.clusterId;
                    contentType = deleteClusterRequest.contentType;
                    xLanguage = deleteClusterRequest.xLanguage;
                } else {
                    clusterId = deleteClusterRequest['cluster_id'];
                    contentType = deleteClusterRequest['Content-Type'];
                    xLanguage = deleteClusterRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling deleteCluster.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 对指定集群的指定节点类型扩容单盘容量。
         * 
         * ### 接口约束
         * 
         * - 扩容后的单盘容量必须大于当前容量，且必须为100的整数倍（支持增加磁盘的集群为10的整数倍）。
         * - 上限按节点类型区分：frontend不超过2000GB，zookeeper不超过1000GB，regionserver不超过30000GB，backend与server不超过账号配额上限。
         * - HBase集群仅regionserver支持磁盘容量扩容。
         * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        expandClusterDisk(expandClusterDiskRequest?: ExpandClusterDiskRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/disks/expand",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (expandClusterDiskRequest !== null && expandClusterDiskRequest !== undefined) {
                if (expandClusterDiskRequest instanceof ExpandClusterDiskRequest) {
                    clusterId = expandClusterDiskRequest.clusterId;
                    contentType = expandClusterDiskRequest.contentType;
                    body = expandClusterDiskRequest.body
                    xLanguage = expandClusterDiskRequest.xLanguage;
                } else {
                    clusterId = expandClusterDiskRequest['cluster_id'];
                    contentType = expandClusterDiskRequest['Content-Type'];
                    body = expandClusterDiskRequest['body'];
                    xLanguage = expandClusterDiskRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling expandClusterDisk.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 对指定集群的指定节点类型进行水平扩容，增加该类型的节点数量。
         * 
         * ### 接口约束
         * 
         * - 扩容后的节点总数必须大于当前节点数，上限由引擎与账号配额决定，可通过[查询规格列表](x-wc://file&#x3D;zh-cn_topic_0000002837920165.html)接口获取取值范围。
         * - Doris与StarRocks的FE节点数必须为奇数。
         * - ClickHouse的server节点数：dual部署模式与多可用区集群要求为偶数，singleReplica部署模式无奇偶限制。
         * - node_num语义为扩容后的节点总数，非新增数量。
         * - ClickHouse的zookeeper节点数量固定为3。
         * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        expandClusterNodes(expandClusterNodesRequest?: ExpandClusterNodesRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/nodes",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (expandClusterNodesRequest !== null && expandClusterNodesRequest !== undefined) {
                if (expandClusterNodesRequest instanceof ExpandClusterNodesRequest) {
                    clusterId = expandClusterNodesRequest.clusterId;
                    contentType = expandClusterNodesRequest.contentType;
                    body = expandClusterNodesRequest.body
                    xLanguage = expandClusterNodesRequest.xLanguage;
                } else {
                    clusterId = expandClusterNodesRequest['cluster_id'];
                    contentType = expandClusterNodesRequest['Content-Type'];
                    body = expandClusterNodesRequest['body'];
                    xLanguage = expandClusterNodesRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling expandClusterNodes.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 查询指定集群的备份任务列表，支持按任务类型、关键字与排序字段过滤并分页返回。
         * 
         * ### 接口约束
         * 
         * 当前仅StarRocks集群支持备份与恢复能力。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listBackupJobs(listBackupJobsRequest?: ListBackupJobsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}/backup-jobs",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;
            
            let limit;
            
            let offset;
            
            let jobType;
            
            let keyword;
            
            let sortKey;
            
            let sortDir;

            if (listBackupJobsRequest !== null && listBackupJobsRequest !== undefined) {
                if (listBackupJobsRequest instanceof ListBackupJobsRequest) {
                    clusterId = listBackupJobsRequest.clusterId;
                    contentType = listBackupJobsRequest.contentType;
                    xLanguage = listBackupJobsRequest.xLanguage;
                    limit = listBackupJobsRequest.limit;
                    offset = listBackupJobsRequest.offset;
                    jobType = listBackupJobsRequest.jobType;
                    keyword = listBackupJobsRequest.keyword;
                    sortKey = listBackupJobsRequest.sortKey;
                    sortDir = listBackupJobsRequest.sortDir;
                } else {
                    clusterId = listBackupJobsRequest['cluster_id'];
                    contentType = listBackupJobsRequest['Content-Type'];
                    xLanguage = listBackupJobsRequest['X-Language'];
                    limit = listBackupJobsRequest['limit'];
                    offset = listBackupJobsRequest['offset'];
                    jobType = listBackupJobsRequest['job_type'];
                    keyword = listBackupJobsRequest['keyword'];
                    sortKey = listBackupJobsRequest['sort_key'];
                    sortDir = listBackupJobsRequest['sort_dir'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling listBackupJobs.');
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (jobType !== null && jobType !== undefined) {
                localVarQueryParameter['job_type'] = jobType;
            }
            if (keyword !== null && keyword !== undefined) {
                localVarQueryParameter['keyword'] = keyword;
            }
            if (sortKey !== null && sortKey !== undefined) {
                localVarQueryParameter['sort_key'] = sortKey;
            }
            if (sortDir !== null && sortDir !== undefined) {
                localVarQueryParameter['sort_dir'] = sortDir;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 查询指定集群的备份与恢复任务列表，支持按任务类型（BACKUP备份、RESTORE 恢复）与任务ID过滤，并可按开始时间或结束时间排序分页返回。
         * 
         * ### 接口约束
         * 
         * 无
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listBackupRestoreTasks(listBackupRestoreTasksRequest?: ListBackupRestoreTasksRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}/backup-restore-tasks",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;
            
            let limit;
            
            let offset;
            
            let taskType;
            
            let taskId;
            
            let sortKey;
            
            let sortDir;

            if (listBackupRestoreTasksRequest !== null && listBackupRestoreTasksRequest !== undefined) {
                if (listBackupRestoreTasksRequest instanceof ListBackupRestoreTasksRequest) {
                    clusterId = listBackupRestoreTasksRequest.clusterId;
                    contentType = listBackupRestoreTasksRequest.contentType;
                    xLanguage = listBackupRestoreTasksRequest.xLanguage;
                    limit = listBackupRestoreTasksRequest.limit;
                    offset = listBackupRestoreTasksRequest.offset;
                    taskType = listBackupRestoreTasksRequest.taskType;
                    taskId = listBackupRestoreTasksRequest.taskId;
                    sortKey = listBackupRestoreTasksRequest.sortKey;
                    sortDir = listBackupRestoreTasksRequest.sortDir;
                } else {
                    clusterId = listBackupRestoreTasksRequest['cluster_id'];
                    contentType = listBackupRestoreTasksRequest['Content-Type'];
                    xLanguage = listBackupRestoreTasksRequest['X-Language'];
                    limit = listBackupRestoreTasksRequest['limit'];
                    offset = listBackupRestoreTasksRequest['offset'];
                    taskType = listBackupRestoreTasksRequest['task_type'];
                    taskId = listBackupRestoreTasksRequest['task_id'];
                    sortKey = listBackupRestoreTasksRequest['sort_key'];
                    sortDir = listBackupRestoreTasksRequest['sort_dir'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling listBackupRestoreTasks.');
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (taskType !== null && taskType !== undefined) {
                localVarQueryParameter['task_type'] = taskType;
            }
            if (taskId !== null && taskId !== undefined) {
                localVarQueryParameter['task_id'] = taskId;
            }
            if (sortKey !== null && sortKey !== undefined) {
                localVarQueryParameter['sort_key'] = sortKey;
            }
            if (sortDir !== null && sortDir !== undefined) {
                localVarQueryParameter['sort_dir'] = sortDir;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于查询指定集群的备份列表，支持按备份来源、关键字及排序字段进行过滤与分页返回，旨在帮助用户在数据恢复场景中高效浏览已有备份并精准定位目标数据。
         * 
         * ### 接口约束
         * 
         * 当前仅StarRocks集群支持备份与恢复能力。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listBackups(listBackupsRequest?: ListBackupsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}/backups",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;
            
            let limit;
            
            let offset;
            
            let backupSource;
            
            let keyword;
            
            let sortKey;
            
            let sortDir;

            if (listBackupsRequest !== null && listBackupsRequest !== undefined) {
                if (listBackupsRequest instanceof ListBackupsRequest) {
                    clusterId = listBackupsRequest.clusterId;
                    contentType = listBackupsRequest.contentType;
                    xLanguage = listBackupsRequest.xLanguage;
                    limit = listBackupsRequest.limit;
                    offset = listBackupsRequest.offset;
                    backupSource = listBackupsRequest.backupSource;
                    keyword = listBackupsRequest.keyword;
                    sortKey = listBackupsRequest.sortKey;
                    sortDir = listBackupsRequest.sortDir;
                } else {
                    clusterId = listBackupsRequest['cluster_id'];
                    contentType = listBackupsRequest['Content-Type'];
                    xLanguage = listBackupsRequest['X-Language'];
                    limit = listBackupsRequest['limit'];
                    offset = listBackupsRequest['offset'];
                    backupSource = listBackupsRequest['backup_source'];
                    keyword = listBackupsRequest['keyword'];
                    sortKey = listBackupsRequest['sort_key'];
                    sortDir = listBackupsRequest['sort_dir'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling listBackups.');
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (backupSource !== null && backupSource !== undefined) {
                localVarQueryParameter['backup_source'] = backupSource;
            }
            if (keyword !== null && keyword !== undefined) {
                localVarQueryParameter['keyword'] = keyword;
            }
            if (sortKey !== null && sortKey !== undefined) {
                localVarQueryParameter['sort_key'] = sortKey;
            }
            if (sortDir !== null && sortDir !== undefined) {
                localVarQueryParameter['sort_dir'] = sortDir;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于查询ClickHouse集群的分片信息，返回各逻辑集群（v_cluster_name）下的分片与节点对应关系，适用于集群缩容前获取分片与节点的映射关系，以便准确选取待下线的节点ID。
         * 
         * ### 接口约束
         * 
         * 本接口仅适用于ClickHouse集群，其他引擎的集群不涉及分片信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listClickHouseShards(listClickHouseShardsRequest?: ListClickHouseShardsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}/shard-info",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (listClickHouseShardsRequest !== null && listClickHouseShardsRequest !== undefined) {
                if (listClickHouseShardsRequest instanceof ListClickHouseShardsRequest) {
                    clusterId = listClickHouseShardsRequest.clusterId;
                    contentType = listClickHouseShardsRequest.contentType;
                    xLanguage = listClickHouseShardsRequest.xLanguage;
                } else {
                    clusterId = listClickHouseShardsRequest['cluster_id'];
                    contentType = listClickHouseShardsRequest['Content-Type'];
                    xLanguage = listClickHouseShardsRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling listClickHouseShards.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于查询指定集群的节点列表，返回节点名称、IP、节点ID、节点类型及是否为主节点等详细信息，适用于重启单个节点前确认节点名称，或在非ClickHouse集群缩容前选择待下线节点的场景。ClickHouse集群缩容请改用[查询分片信息](x-wc://file&#x3D;zh-cn_topic_0000002838000149.html)接口获取节点ID。
         * 
         * ### 接口约束
         * 
         * 无
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listClusterInstances(listClusterInstancesRequest?: ListClusterInstancesRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}/instances",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (listClusterInstancesRequest !== null && listClusterInstancesRequest !== undefined) {
                if (listClusterInstancesRequest instanceof ListClusterInstancesRequest) {
                    clusterId = listClusterInstancesRequest.clusterId;
                    contentType = listClusterInstancesRequest.contentType;
                    xLanguage = listClusterInstancesRequest.xLanguage;
                } else {
                    clusterId = listClusterInstancesRequest['cluster_id'];
                    contentType = listClusterInstancesRequest['Content-Type'];
                    xLanguage = listClusterInstancesRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling listClusterInstances.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 查询当前项目下的集群列表。
         * 
         * ### 接口约束
         * 无
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listClusters(listClustersRequest?: ListClustersRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let contentType;
            
            let xLanguage;
            
            let offset;
            
            let limit;
            
            let enterpriseProjectId;
            
            let clusterId;
            
            let clusterName;

            if (listClustersRequest !== null && listClustersRequest !== undefined) {
                if (listClustersRequest instanceof ListClustersRequest) {
                    contentType = listClustersRequest.contentType;
                    xLanguage = listClustersRequest.xLanguage;
                    offset = listClustersRequest.offset;
                    limit = listClustersRequest.limit;
                    enterpriseProjectId = listClustersRequest.enterpriseProjectId;
                    clusterId = listClustersRequest.clusterId;
                    clusterName = listClustersRequest.clusterName;
                } else {
                    contentType = listClustersRequest['Content-Type'];
                    xLanguage = listClustersRequest['X-Language'];
                    offset = listClustersRequest['offset'];
                    limit = listClustersRequest['limit'];
                    enterpriseProjectId = listClustersRequest['enterprise_project_id'];
                    clusterId = listClustersRequest['cluster_id'];
                    clusterName = listClustersRequest['cluster_name'];
                }
            }

        
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (enterpriseProjectId !== null && enterpriseProjectId !== undefined) {
                localVarQueryParameter['enterprise_project_id'] = enterpriseProjectId;
            }
            if (clusterId !== null && clusterId !== undefined) {
                localVarQueryParameter['cluster_id'] = clusterId;
            }
            if (clusterName !== null && clusterName !== undefined) {
                localVarQueryParameter['cluster_name'] = clusterName;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于查询指定引擎的可用规格清单，适用于创建集群、变更规格或扩容节点前的选型参考。支持通过datastore_type和datastore_version参数灵活筛选，不传参数时默认返回全部引擎及版本的规格。
         * 
         * 返回内容包括各规格的CPU、内存、节点类型、磁盘容量范围，以及各磁盘类型与规格在各可用区的售卖状态（normal表示可购买，sellout表示售罄）。
         * 
         * ### 接口约束
         * 
         * 无
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listFlavors(listFlavorsRequest?: ListFlavorsRequest) {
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
            
            let contentType;
            
            let xLanguage;
            
            let datastoreType;
            
            let datastoreVersion;

            if (listFlavorsRequest !== null && listFlavorsRequest !== undefined) {
                if (listFlavorsRequest instanceof ListFlavorsRequest) {
                    contentType = listFlavorsRequest.contentType;
                    xLanguage = listFlavorsRequest.xLanguage;
                    datastoreType = listFlavorsRequest.datastoreType;
                    datastoreVersion = listFlavorsRequest.datastoreVersion;
                } else {
                    contentType = listFlavorsRequest['Content-Type'];
                    xLanguage = listFlavorsRequest['X-Language'];
                    datastoreType = listFlavorsRequest['datastore_type'];
                    datastoreVersion = listFlavorsRequest['datastore_version'];
                }
            }

        
            if (datastoreType !== null && datastoreType !== undefined) {
                localVarQueryParameter['datastore_type'] = datastoreType;
            }
            if (datastoreVersion !== null && datastoreVersion !== undefined) {
                localVarQueryParameter['datastore_version'] = datastoreVersion;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于重启指定集群的节点，支持全量重启与滚动重启两种模式：不传请求体或传空对象时全量重启所有节点，适用于集群整体不可用需恢复的场景。当restart_mode设为rolling_restart时，按instance_type指定的节点类型逐个重启，其余节点继续提供读写服务，适用于需在业务可读写前提下进行滚动重启的场景。
         * 
         * ### 接口约束
         * 
         * - 集群需要处于运行中（ACTIVE）状态。存在进行中的变更或备份、恢复任务时请求会被拒绝。
         * - restart_mode为rolling_restart时，instance_type必填，取值须与集群引擎匹配。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        restartCluster(restartClusterRequest?: RestartClusterRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/restart",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (restartClusterRequest !== null && restartClusterRequest !== undefined) {
                if (restartClusterRequest instanceof RestartClusterRequest) {
                    clusterId = restartClusterRequest.clusterId;
                    contentType = restartClusterRequest.contentType;
                    xLanguage = restartClusterRequest.xLanguage;
                    body = restartClusterRequest.body
                } else {
                    clusterId = restartClusterRequest['cluster_id'];
                    contentType = restartClusterRequest['Content-Type'];
                    xLanguage = restartClusterRequest['X-Language'];
                    body = restartClusterRequest['body'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling restartCluster.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 重启指定集群的指定节点，用于节点异常恢复。
         * 
         * ### 接口约束
         * 
         * - 一次调用只重启一个节点，instance_name需要取自[查询集群实例列表](x-wc://file&#x3D;zh-cn_topic_0000002809760208.html)接口返回的节点名称。
         * - 集群处于运行中（ACTIVE）状态，且不能存在进行中的变更任务。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        restartInstance(restartInstanceRequest?: RestartInstanceRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/restart-instance",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (restartInstanceRequest !== null && restartInstanceRequest !== undefined) {
                if (restartInstanceRequest instanceof RestartInstanceRequest) {
                    clusterId = restartInstanceRequest.clusterId;
                    contentType = restartInstanceRequest.contentType;
                    body = restartInstanceRequest.body
                    xLanguage = restartInstanceRequest.xLanguage;
                } else {
                    clusterId = restartInstanceRequest['cluster_id'];
                    contentType = restartInstanceRequest['Content-Type'];
                    body = restartInstanceRequest['body'];
                    xLanguage = restartInstanceRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling restartInstance.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于将指定备份恢复到目标集群，适用于数据误删回滚、历史备份恢复至当前集群或跨集群恢复等典型场景。
         * 
         * 支持灵活的数据恢复策略，若不传database_mappings参数，则按备份内容全量恢复库表。若传入该参数，则仅恢复指定的库表对象至目标库名和表名。
         * 
         * 接口提交成功后返回恢复任务ID（task_id），由于恢复过程为异步执行，需通过调用[查询恢复任务详情](x-wc://file&#x3D;zh-cn_topic_0000002809920234.html)接口轮询监控，直至任务完成。
         * 
         * ### 接口约束
         * 
         * - 当前仅StarRocks集群支持备份与恢复能力。
         * - 目标集群需要处于运行中（ACTIVE）状态，且引擎与版本需要与备份一致，否则请求会被拒绝。
         * - 备份需要处于可用状态，正在备份的备份不可用于恢复。
         * - 同一集群同时只允许一个恢复任务执行，存在运行中的恢复任务时发起新的恢复会被拒绝。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        restoreBackup(restoreBackupRequest?: RestoreBackupRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/backups/{backup_id}/restore",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let backupId;
            
            let contentType;
            
            let xLanguage;

            if (restoreBackupRequest !== null && restoreBackupRequest !== undefined) {
                if (restoreBackupRequest instanceof RestoreBackupRequest) {
                    clusterId = restoreBackupRequest.clusterId;
                    backupId = restoreBackupRequest.backupId;
                    contentType = restoreBackupRequest.contentType;
                    xLanguage = restoreBackupRequest.xLanguage;
                    body = restoreBackupRequest.body
                } else {
                    clusterId = restoreBackupRequest['cluster_id'];
                    backupId = restoreBackupRequest['backup_id'];
                    contentType = restoreBackupRequest['Content-Type'];
                    xLanguage = restoreBackupRequest['X-Language'];
                    body = restoreBackupRequest['body'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling restoreBackup.');
            }
            if (backupId === null || backupId === undefined) {
            throw new RequiredError('backupId','Required parameter backupId was null or undefined when calling restoreBackup.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId,'backup_id': backupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于查询指定备份的详情，返回备份信息及包含的数据库对象列表。适用于数据恢复前核对备份的引擎版本与对象范围，以确保恢复操作的准确性。
         * 
         * ### 接口约束
         * 
         * 当前仅StarRocks集群支持备份与恢复能力。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showBackup(showBackupRequest?: ShowBackupRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}/backups/{backup_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let backupId;
            
            let contentType;
            
            let xLanguage;

            if (showBackupRequest !== null && showBackupRequest !== undefined) {
                if (showBackupRequest instanceof ShowBackupRequest) {
                    clusterId = showBackupRequest.clusterId;
                    backupId = showBackupRequest.backupId;
                    contentType = showBackupRequest.contentType;
                    xLanguage = showBackupRequest.xLanguage;
                } else {
                    clusterId = showBackupRequest['cluster_id'];
                    backupId = showBackupRequest['backup_id'];
                    contentType = showBackupRequest['Content-Type'];
                    xLanguage = showBackupRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling showBackup.');
            }
            if (backupId === null || backupId === undefined) {
            throw new RequiredError('backupId','Required parameter backupId was null or undefined when calling showBackup.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId,'backup_id': backupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 查询指定备份任务的详情，包含任务配置与备份的数据库对象列表。
         * 
         * ### 接口约束
         * 
         * 无
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showBackupJob(showBackupJobRequest?: ShowBackupJobRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}/backup-jobs/{job_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let jobId;
            
            let contentType;
            
            let xLanguage;

            if (showBackupJobRequest !== null && showBackupJobRequest !== undefined) {
                if (showBackupJobRequest instanceof ShowBackupJobRequest) {
                    clusterId = showBackupJobRequest.clusterId;
                    jobId = showBackupJobRequest.jobId;
                    contentType = showBackupJobRequest.contentType;
                    xLanguage = showBackupJobRequest.xLanguage;
                } else {
                    clusterId = showBackupJobRequest['cluster_id'];
                    jobId = showBackupJobRequest['job_id'];
                    contentType = showBackupJobRequest['Content-Type'];
                    xLanguage = showBackupJobRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling showBackupJob.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling showBackupJob.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 查询指定备份恢复任务的详情，包含任务状态、恢复进度与库表映射，该接口为同步接口。
         * 
         * ### 接口约束
         * 
         * 无
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showBackupRestoreTask(showBackupRestoreTaskRequest?: ShowBackupRestoreTaskRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}/backup-restore-tasks/{task_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let taskId;
            
            let contentType;
            
            let xLanguage;

            if (showBackupRestoreTaskRequest !== null && showBackupRestoreTaskRequest !== undefined) {
                if (showBackupRestoreTaskRequest instanceof ShowBackupRestoreTaskRequest) {
                    clusterId = showBackupRestoreTaskRequest.clusterId;
                    taskId = showBackupRestoreTaskRequest.taskId;
                    contentType = showBackupRestoreTaskRequest.contentType;
                    xLanguage = showBackupRestoreTaskRequest.xLanguage;
                } else {
                    clusterId = showBackupRestoreTaskRequest['cluster_id'];
                    taskId = showBackupRestoreTaskRequest['task_id'];
                    contentType = showBackupRestoreTaskRequest['Content-Type'];
                    xLanguage = showBackupRestoreTaskRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling showBackupRestoreTask.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showBackupRestoreTask.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 查询指定集群的详情，返回集群基础信息、网络配置、节点实例、操作结果以及创建时间与更新时间。
         * 
         * ### 接口约束
         * 
         * 集群处于创建中（BUILD）时节点实例尚未就绪，此时查询会被拒绝。请在集群进入运行中（ACTIVE）后查询。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showClusterDetail(showClusterDetailRequest?: ShowClusterDetailRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/clusters/{cluster_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (showClusterDetailRequest !== null && showClusterDetailRequest !== undefined) {
                if (showClusterDetailRequest instanceof ShowClusterDetailRequest) {
                    clusterId = showClusterDetailRequest.clusterId;
                    contentType = showClusterDetailRequest.contentType;
                    xLanguage = showClusterDetailRequest.xLanguage;
                } else {
                    clusterId = showClusterDetailRequest['cluster_id'];
                    contentType = showClusterDetailRequest['Content-Type'];
                    xLanguage = showClusterDetailRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling showClusterDetail.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于查询指定异步任务的执行状态，适用于调用创建集群、扩缩容集群节点、变更规格、磁盘扩容/增加、重启集群或实例等异步操作后，确认任务是否已执行完毕。
         * 
         * ### 接口约束
         * 
         * - 只读接口，可反复轮询，建议轮询间隔不小于5秒。历史任务记录会被周期性清理，超过保留期后查询不到该任务记录。
         * - 本接口只接受集群类异步任务返回的job_id，备份任务与恢复任务的标识不属于本接口的查询范围。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showClusterJob(showClusterJobRequest?: ShowClusterJobRequest) {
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
            
            let contentType;
            
            let xLanguage;

            if (showClusterJobRequest !== null && showClusterJobRequest !== undefined) {
                if (showClusterJobRequest instanceof ShowClusterJobRequest) {
                    jobId = showClusterJobRequest.jobId;
                    contentType = showClusterJobRequest.contentType;
                    xLanguage = showClusterJobRequest.xLanguage;
                } else {
                    jobId = showClusterJobRequest['job_id'];
                    contentType = showClusterJobRequest['Content-Type'];
                    xLanguage = showClusterJobRequest['X-Language'];
                }
            }

        
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling showClusterJob.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }

            options.pathParams = { 'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 按指定的待下线节点列表对集群缩容，下线节点所在节点类型的数量随之减少。
         * 
         * ### 接口约束
         * 
         * - 需在node_list中列出待下线节点的ID，每次1-50个，节点需处于可用状态，ID取自[查询集群实例列表](x-wc://file&#x3D;zh-cn_topic_0000002809760208.html)接口返回的instance_id。
         * - ClickHouse集群缩容还需指定v_cluster_name和target_node_list，两者取值均来自[查询分片信息](x-wc://file&#x3D;zh-cn_topic_0000002838000149.html)接口，双副本（dual）集群目标节点数必须为偶数。
         * - 缩容后各组件节点数不得低于副本下限：HBase的RegionServer不得少于2个。Doris、StarRocks的FE和BE均不得少于3个。ClickHouse双副本（dual）集群要求缩容前节点数不少于4个、单次固定缩减2个节点，单副本（singleReplica）集群要求缩容前节点数不少于3个、单次固定缩减1个节点，两者缩容后均至少保留2个节点。
         * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        shrinkClusterNodes(shrinkClusterNodesRequest?: ShrinkClusterNodesRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/scale-in",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let contentType;
            
            let xLanguage;

            if (shrinkClusterNodesRequest !== null && shrinkClusterNodesRequest !== undefined) {
                if (shrinkClusterNodesRequest instanceof ShrinkClusterNodesRequest) {
                    clusterId = shrinkClusterNodesRequest.clusterId;
                    contentType = shrinkClusterNodesRequest.contentType;
                    body = shrinkClusterNodesRequest.body
                    xLanguage = shrinkClusterNodesRequest.xLanguage;
                } else {
                    clusterId = shrinkClusterNodesRequest['cluster_id'];
                    contentType = shrinkClusterNodesRequest['Content-Type'];
                    body = shrinkClusterNodesRequest['body'];
                    xLanguage = shrinkClusterNodesRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling shrinkClusterNodes.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 本接口用于更新指定备份任务的配置，适用于调整已有任务的执行周期、保留份数、启用状态或备份对象范围等场景。
         * 
         * 支持修改任务名称、备份对象范围、执行周期、保留份数、启用状态及描述，但任务类型在创建后不可变更。
         * 
         * ### 接口约束
         * 
         * - 请求体必须包含job_name，其余字段未传入时保持原有值。
         * - 定时任务的start_time、interval_days、retention_count未传时同样沿用现有配置。修改前建议先调用[查询备份任务详情](x-wc://file&#x3D;zh-cn_topic_0000002809760220.html)接口获取当前配置。
         * - 仅SCHEDULED任务支持更新。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateBackupJob(updateBackupJobRequest?: UpdateBackupJobRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/clusters/{cluster_id}/backup-jobs/{job_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let contentType;
            
            let jobId;
            
            let xLanguage;

            if (updateBackupJobRequest !== null && updateBackupJobRequest !== undefined) {
                if (updateBackupJobRequest instanceof UpdateBackupJobRequest) {
                    clusterId = updateBackupJobRequest.clusterId;
                    contentType = updateBackupJobRequest.contentType;
                    jobId = updateBackupJobRequest.jobId;
                    body = updateBackupJobRequest.body
                    xLanguage = updateBackupJobRequest.xLanguage;
                } else {
                    clusterId = updateBackupJobRequest['cluster_id'];
                    contentType = updateBackupJobRequest['Content-Type'];
                    jobId = updateBackupJobRequest['job_id'];
                    body = updateBackupJobRequest['body'];
                    xLanguage = updateBackupJobRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling updateBackupJob.');
            }
            if (jobId === null || jobId === undefined) {
            throw new RequiredError('jobId','Required parameter jobId was null or undefined when calling updateBackupJob.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId,'job_id': jobId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 变更指定集群中某一节点类型的规格，并按请求Body参数中的restart_mode重启相关节点。
         * 
         * ### 接口约束
         * 
         * - 一次调用只能变更一种节点类型，由path参数instance_type指定。
         * - 目标规格须在[查询规格列表](x-wc://file&#x3D;zh-cn_topic_0000002837920165.html)接口返回的可选规格内，否则请求会被拒绝。
         * - restart_mode为rolling_restart时，按节点逐个重启，仅Doris、HBase、StarRocks支持。
         * - 本接口当前仅支持按需集群。包周期集群、存算分离（计算组）集群的同类操作请通过控制台完成。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateClusterFlavor(updateClusterFlavorRequest?: UpdateClusterFlavorRequest) {
            const options = {
                method: "POST",
                url: "/v3/{project_id}/clusters/{cluster_id}/flavor/{instance_type}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let clusterId;
            
            let instanceType;
            
            let contentType;
            
            let xLanguage;

            if (updateClusterFlavorRequest !== null && updateClusterFlavorRequest !== undefined) {
                if (updateClusterFlavorRequest instanceof UpdateClusterFlavorRequest) {
                    clusterId = updateClusterFlavorRequest.clusterId;
                    instanceType = updateClusterFlavorRequest.instanceType;
                    contentType = updateClusterFlavorRequest.contentType;
                    body = updateClusterFlavorRequest.body
                    xLanguage = updateClusterFlavorRequest.xLanguage;
                } else {
                    clusterId = updateClusterFlavorRequest['cluster_id'];
                    instanceType = updateClusterFlavorRequest['instance_type'];
                    contentType = updateClusterFlavorRequest['Content-Type'];
                    body = updateClusterFlavorRequest['body'];
                    xLanguage = updateClusterFlavorRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling updateClusterFlavor.');
            }
            if (instanceType === null || instanceType === undefined) {
            throw new RequiredError('instanceType','Required parameter instanceType was null or undefined when calling updateClusterFlavor.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId,'instance_type': instanceType, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * ### 功能介绍
         * 
         * 修改指定集群的别名，或替换集群绑定的安全组。修改集群别名为同步操作，修改安全组为异步操作，异步操作返回任务ID后可调用[查询任务状态](x-wc://file&#x3D;zh-cn_topic_0000002809760214.html)接口跟踪进度。
         * 
         * ### 接口约束
         * 
         * - cluster_alias与sg_id_list必须且只能传入其中一项，同时传入或都不传入时请求会被拒绝。
         * - 仅运行中（ACTIVE）状态的集群可修改。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateClusterInfo(updateClusterInfoRequest?: UpdateClusterInfoRequest) {
            const options = {
                method: "PUT",
                url: "/v3/{project_id}/clusters/{cluster_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let contentType;
            
            let clusterId;
            
            let xLanguage;

            if (updateClusterInfoRequest !== null && updateClusterInfoRequest !== undefined) {
                if (updateClusterInfoRequest instanceof UpdateClusterInfoRequest) {
                    contentType = updateClusterInfoRequest.contentType;
                    clusterId = updateClusterInfoRequest.clusterId;
                    body = updateClusterInfoRequest.body
                    xLanguage = updateClusterInfoRequest.xLanguage;
                } else {
                    contentType = updateClusterInfoRequest['Content-Type'];
                    clusterId = updateClusterInfoRequest['cluster_id'];
                    body = updateClusterInfoRequest['body'];
                    xLanguage = updateClusterInfoRequest['X-Language'];
                }
            }

        
            if (clusterId === null || clusterId === undefined) {
            throw new RequiredError('clusterId','Required parameter clusterId was null or undefined when calling updateClusterInfo.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (contentType !== undefined && contentType !== null) {
                localVarHeaderParameter['Content-Type'] = String(contentType);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'cluster_id': clusterId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
    }
};

function newClient(client: HcClient): CloudTableClient {
    return new CloudTableClient(client);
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