import { HcClient } from "@huaweicloud/huaweicloud-sdk-core/HcClient";
import { ClientBuilder } from "@huaweicloud/huaweicloud-sdk-core/ClientBuilder";
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

import { CheckConfigInfo } from './model/CheckConfigInfo';
import { CheckParametersRequest } from './model/CheckParametersRequest';
import { CheckParametersResponse } from './model/CheckParametersResponse';
import { CheckRecordDataInfo } from './model/CheckRecordDataInfo';
import { CheckRecordIssueCountsInfo } from './model/CheckRecordIssueCountsInfo';
import { CheckRecordRequest } from './model/CheckRecordRequest';
import { CheckRecordResponse } from './model/CheckRecordResponse';
import { CheckRulesetParametersRequest } from './model/CheckRulesetParametersRequest';
import { CheckRulesetParametersResponse } from './model/CheckRulesetParametersResponse';
import { ConfigTaskParameterBody } from './model/ConfigTaskParameterBody';
import { ConfigTemplateBasicInfo } from './model/ConfigTemplateBasicInfo';
import { ConfigTemplateRuleSetInfo } from './model/ConfigTemplateRuleSetInfo';
import { CreateRulesetRequest } from './model/CreateRulesetRequest';
import { CreateRulesetResponse } from './model/CreateRulesetResponse';
import { CreateTaskRequest } from './model/CreateTaskRequest';
import { CreateTaskRequestV2 } from './model/CreateTaskRequestV2';
import { CreateTaskResponse } from './model/CreateTaskResponse';
import { CriterionSetListV2Body } from './model/CriterionSetListV2Body';
import { CriterionSetsInfo } from './model/CriterionSetsInfo';
import { CustomAttributes } from './model/CustomAttributes';
import { CustomAttributesRule } from './model/CustomAttributesRule';
import { CustomParameter } from './model/CustomParameter';
import { DefectEvents } from './model/DefectEvents';
import { DefectFragmentV2 } from './model/DefectFragmentV2';
import { DefectInfoV2 } from './model/DefectInfoV2';
import { DefectLevelInResponse } from './model/DefectLevelInResponse';
import { DeleteRulesetRequest } from './model/DeleteRulesetRequest';
import { DeleteRulesetResponse } from './model/DeleteRulesetResponse';
import { DeleteTaskRequest } from './model/DeleteTaskRequest';
import { DeleteTaskResponse } from './model/DeleteTaskResponse';
import { HttpStatus } from './model/HttpStatus';
import { IgnorePathSettingItem } from './model/IgnorePathSettingItem';
import { IgnoreType } from './model/IgnoreType';
import { IncConfigV2 } from './model/IncConfigV2';
import { JobBasicInfo } from './model/JobBasicInfo';
import { JobBasicInfoV3 } from './model/JobBasicInfoV3';
import { JobResultInfo } from './model/JobResultInfo';
import { ListCriterionSetsByLanguageRequest } from './model/ListCriterionSetsByLanguageRequest';
import { ListCriterionSetsByLanguageResponse } from './model/ListCriterionSetsByLanguageResponse';
import { ListRulesRequest } from './model/ListRulesRequest';
import { ListRulesResponse } from './model/ListRulesResponse';
import { ListRulesetsRequest } from './model/ListRulesetsRequest';
import { ListRulesetsResponse } from './model/ListRulesetsResponse';
import { ListTaskParameterRequest } from './model/ListTaskParameterRequest';
import { ListTaskParameterResponse } from './model/ListTaskParameterResponse';
import { ListTaskRulesetRequest } from './model/ListTaskRulesetRequest';
import { ListTaskRulesetResponse } from './model/ListTaskRulesetResponse';
import { ListTemplateRulesRequest } from './model/ListTemplateRulesRequest';
import { ListTemplateRulesResponse } from './model/ListTemplateRulesResponse';
import { LogInfo } from './model/LogInfo';
import { MetricInfo } from './model/MetricInfo';
import { OldTaskIdInResponse } from './model/OldTaskIdInResponse';
import { ParamInfo } from './model/ParamInfo';
import { ProcessInfo } from './model/ProcessInfo';
import { ProgressDetailV2 } from './model/ProgressDetailV2';
import { ResultStatus } from './model/ResultStatus';
import { ReviewDataInfoRequestParam } from './model/ReviewDataInfoRequestParam';
import { ReviewDataInfoResponse } from './model/ReviewDataInfoResponse';
import { RuleConfig } from './model/RuleConfig';
import { RuleConfigParam } from './model/RuleConfigParam';
import { RuleItem } from './model/RuleItem';
import { RuleListItem } from './model/RuleListItem';
import { RuleSetV2 } from './model/RuleSetV2';
import { Ruleset } from './model/Ruleset';
import { RulesetItem } from './model/RulesetItem';
import { RunRequestV2 } from './model/RunRequestV2';
import { RunTaskRequest } from './model/RunTaskRequest';
import { RunTaskResponse } from './model/RunTaskResponse';
import { SetDefaulTemplateRequest } from './model/SetDefaulTemplateRequest';
import { SetDefaulTemplateResponse } from './model/SetDefaulTemplateResponse';
import { ShowProgressDetailRequest } from './model/ShowProgressDetailRequest';
import { ShowProgressDetailResponse } from './model/ShowProgressDetailResponse';
import { ShowTaskCmetricsRequest } from './model/ShowTaskCmetricsRequest';
import { ShowTaskCmetricsResponse } from './model/ShowTaskCmetricsResponse';
import { ShowTaskDefectsRequest } from './model/ShowTaskDefectsRequest';
import { ShowTaskDefectsResponse } from './model/ShowTaskDefectsResponse';
import { ShowTaskDefectsStatisticRequest } from './model/ShowTaskDefectsStatisticRequest';
import { ShowTaskDefectsStatisticResponse } from './model/ShowTaskDefectsStatisticResponse';
import { ShowTaskDetailRequest } from './model/ShowTaskDetailRequest';
import { ShowTaskDetailResponse } from './model/ShowTaskDetailResponse';
import { ShowTaskInfoByIdRequest } from './model/ShowTaskInfoByIdRequest';
import { ShowTaskInfoByIdResponse } from './model/ShowTaskInfoByIdResponse';
import { ShowTaskListByProjectIdRequest } from './model/ShowTaskListByProjectIdRequest';
import { ShowTaskListByProjectIdResponse } from './model/ShowTaskListByProjectIdResponse';
import { ShowTaskPathTreeRequest } from './model/ShowTaskPathTreeRequest';
import { ShowTaskPathTreeResponse } from './model/ShowTaskPathTreeResponse';
import { ShowTaskSettingsRequest } from './model/ShowTaskSettingsRequest';
import { ShowTaskSettingsResponse } from './model/ShowTaskSettingsResponse';
import { ShowTasklogRequest } from './model/ShowTasklogRequest';
import { ShowTasklogResponse } from './model/ShowTasklogResponse';
import { ShowTasksListRequest } from './model/ShowTasksListRequest';
import { ShowTasksListResponse } from './model/ShowTasksListResponse';
import { ShowTasksListResult } from './model/ShowTasksListResult';
import { ShowTasksRulesetsRequest } from './model/ShowTasksRulesetsRequest';
import { ShowTasksRulesetsResponse } from './model/ShowTasksRulesetsResponse';
import { SimpleTaskInfoV2 } from './model/SimpleTaskInfoV2';
import { StatisticSeverityV2 } from './model/StatisticSeverityV2';
import { StatisticStatusV2 } from './model/StatisticStatusV2';
import { StopTaskByIdRequest } from './model/StopTaskByIdRequest';
import { StopTaskByIdResponse } from './model/StopTaskByIdResponse';
import { TaskAdvancedSettings } from './model/TaskAdvancedSettings';
import { TaskAdvancedSettingsItem } from './model/TaskAdvancedSettingsItem';
import { TaskBasicInfo } from './model/TaskBasicInfo';
import { TaskBasicInfoV3 } from './model/TaskBasicInfoV3';
import { TaskBasicInfoV3CheckParamMap } from './model/TaskBasicInfoV3CheckParamMap';
import { TaskCheckParameters } from './model/TaskCheckParameters';
import { TaskCheckSettingsItem } from './model/TaskCheckSettingsItem';
import { TaskId } from './model/TaskId';
import { TaskRulesetInfo } from './model/TaskRulesetInfo';
import { TreeNode } from './model/TreeNode';
import { UpdateCodeGateRequest } from './model/UpdateCodeGateRequest';
import { UpdateCodeGateRequestBody } from './model/UpdateCodeGateRequestBody';
import { UpdateCodeGateResponse } from './model/UpdateCodeGateResponse';
import { UpdateDefectRequestBody } from './model/UpdateDefectRequestBody';
import { UpdateDefectStatusRequest } from './model/UpdateDefectStatusRequest';
import { UpdateDefectStatusResponse } from './model/UpdateDefectStatusResponse';
import { UpdateIgnorePathRequest } from './model/UpdateIgnorePathRequest';
import { UpdateIgnorePathRequestBody } from './model/UpdateIgnorePathRequestBody';
import { UpdateIgnorePathResponse } from './model/UpdateIgnorePathResponse';
import { UpdateTaskRulesetItem } from './model/UpdateTaskRulesetItem';
import { UpdateTaskRulesetRequest } from './model/UpdateTaskRulesetRequest';
import { UpdateTaskRulesetResponse } from './model/UpdateTaskRulesetResponse';
import { UpdateTaskSettingsRequest } from './model/UpdateTaskSettingsRequest';
import { UpdateTaskSettingsRequestBody } from './model/UpdateTaskSettingsRequestBody';
import { UpdateTaskSettingsResponse } from './model/UpdateTaskSettingsResponse';

export class CodeArtsCheckClient {
    public static newBuilder(): ClientBuilder<CodeArtsCheckClient> {
            let client = new ClientBuilder<CodeArtsCheckClient>(newClient);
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
     * 查询任务规则集的检查参数
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务规则集的检查参数
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {string} rulesetId 规则集ID
     * @param {string} language 规则集语言
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public checkParameters(checkParametersRequest?: CheckParametersRequest): Promise<CheckParametersResponse> {
        const options = ParamCreater().checkParameters(checkParametersRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 提供每次扫描的问题数量统计
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 历史扫描结果查询
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {number} [offset] 分页索引，偏移量
     * @param {number} [limit] 每页显示的数量,每页最多显示1000条
     * @param {string} [startTime] 过滤开始时间,根据任务检查开始时间过滤
     * @param {string} [endTime] 过滤结束时间,根据任务检查开始时间过滤
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public checkRecord(checkRecordRequest?: CheckRecordRequest): Promise<CheckRecordResponse> {
        const options = ParamCreater().checkRecord(checkRecordRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询任务规则集的检查参数
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务规则集的检查参数
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {string} rulesetId 规则集ID
     * @param {string} language 规则集语言
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {number} [offset] 分页索引，偏移量，非必填
     * @param {number} [limit] 每页显示的数量，非必填
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public checkRulesetParameters(checkRulesetParametersRequest?: CheckRulesetParametersRequest): Promise<CheckRulesetParametersResponse> {
        const options = ParamCreater().checkRulesetParameters(checkRulesetParametersRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 可根据需求灵活的组合规则。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建自定义规则集
     * @param {Ruleset} createRulesetRequestBody 创建规则集信息
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createRuleset(createRulesetRequest?: CreateRulesetRequest): Promise<CreateRulesetResponse> {
        const options = ParamCreater().createRuleset(createRulesetRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 新建检查任务但是不执行。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 新建检查任务
     * @param {string} projectId 项目ID
     * @param {CreateTaskRequestV2} createTaskV2RequestBody 创建仓库的相关信息,check_type只支持source,language支持cpp,java,js,python,php,css,html,go,typescript,csharp
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createTask(createTaskRequest?: CreateTaskRequest): Promise<CreateTaskResponse> {
        const options = ParamCreater().createTask(createTaskRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除自定义规则集，正在使用中的或默认规则集不能删除
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除自定义规则集
     * @param {string} projectId 项目ID
     * @param {string} rulesetId 规则集ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteRuleset(deleteRulesetRequest?: DeleteRulesetRequest): Promise<DeleteRulesetResponse> {
        const options = ParamCreater().deleteRuleset(deleteRulesetRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除检查任务，执行中的任务删除无法再查看
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除检查任务
     * @param {string} taskId 检查任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteTask(deleteTaskRequest?: DeleteTaskRequest): Promise<DeleteTaskResponse> {
        const options = ParamCreater().deleteTask(deleteTaskRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 该API用于查询项目下某一语言的规则集列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 根据语言查询规则集
     * @param {string} language **参数解释:** 规则集语言。 **约束限制:** 不涉及。 **取值范围:** 当前支持的语言有： - ARKTS - C# - CANGJIE - C++ - CSS - GO - HTML - JAVA - JAVASCRIPT - KOTLIN - LUA - PHP - PYTHON - RUST - SCALA - SHELL - SQL - TERRAFORM - TYPESCRIPT - AZURERESOURCEMANAGER - DOCKER - KUBERNETES **默认取值：** 不涉及。
     * @param {string} projectId **参数解释:** 项目的32位UUID，通过[[查询项目列表](https://support.huaweicloud.com/api-projectman/ListProjectsV4.html)](tag:hws)[[查询项目列表](https://support.huaweicloud.com/intl/zh-cn/api-projectman/ListProjectsV4.html)](tag:hws_hk)[查询项目列表](tag:hcs,hcs_sm,hcs_site,hcs_sitesm,fcs)接口获取。 **约束限制:** 不涉及。 **取值范围:** 32位UUID。 **默认取值:** 不涉及。
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {string} [search] **参数解释:** 搜索关键字。 **约束限制:** 不涉及。 **取值范围:** 不涉及。 **默认取值：** 不涉及。
     * @param {number} [pageSize] **参数解释:** 每页规则集数量。 **约束限制:** 不涉及。 **取值范围:** 1~1000 **默认取值:** 1000
     * @param {number} [page] **参数解释:** 规则集页数。 **约束限制:** 不涉及。 **取值范围:** 0-999 **默认取值:** 1
     * @param {string} [isReliable] 是否可信
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listCriterionSetsByLanguage(listCriterionSetsByLanguageRequest?: ListCriterionSetsByLanguageRequest): Promise<ListCriterionSetsByLanguageResponse> {
        const options = ParamCreater().listCriterionSetsByLanguage(listCriterionSetsByLanguageRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据语言、问题级别等条件查询规则列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 获取规则列表接口
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {string} [ruleLanguages] 规则对应的语言
     * @param {string} [ruleSeverity] 缺陷等级，0致命，1严重，2一般，3提示
     * @param {number} [offset] 分页索引，偏移量
     * @param {number} [limit] 每页显示的数量
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listRules(listRulesRequest?: ListRulesRequest): Promise<ListRulesResponse> {
        const options = ParamCreater().listRules(listRulesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据项目ID、语言等条件查询规则集列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询规则集列表
     * @param {string} projectId 项目ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {string} [category] 规则集类别  \&#39;0只查询系统规则集，1只查询当前用户自定义规则集，2只查询其他用户自定义规则集，\&#39;0,1,2\&#39;或\&#39;\&#39;查所有\&#39;
     * @param {number} [offset] 分页索引，偏移量
     * @param {number} [limit] 每页显示的数量
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listRulesets(listRulesetsRequest?: ListRulesetsRequest): Promise<ListRulesetsResponse> {
        const options = ParamCreater().listRulesets(listRulesetsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 任务配置检查参数
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 任务配置检查参数
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {ConfigTaskParameterBody} listTaskParameterRequestBody 任务配置检查参数相关信息
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listTaskParameter(listTaskParameterRequest?: ListTaskParameterRequest): Promise<ListTaskParameterResponse> {
        const options = ParamCreater().listTaskParameter(listTaskParameterRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询任务的已选规则集列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务的已选规则集列表
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listTaskRuleset(listTaskRulesetRequest?: ListTaskRulesetRequest): Promise<ListTaskRulesetResponse> {
        const options = ParamCreater().listTaskRuleset(listTaskRulesetRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据项目ID、规则集ID等条件查询规则列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查看规则集的规则列表
     * @param {string} projectId 项目ID
     * @param {string} rulesetId 规则集ID
     * @param {string} types 规则状态  \&#39;1查询全部，2已启动，3未启用\&#39;
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {string} [languages] 规则语言
     * @param {string} [tags] 规则所属标签
     * @param {number} [offset] 分页索引，偏移量
     * @param {number} [limit] 每页显示的数量
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listTemplateRules(listTemplateRulesRequest?: ListTemplateRulesRequest): Promise<ListTemplateRulesResponse> {
        const options = ParamCreater().listTemplateRules(listTemplateRulesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 执行检查任务。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 执行检查任务
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {RunRequestV2} [runTaskV2RequestBody] 代码仓相关的信息，主要是用于CodeFever临时仓库使用，不填时直接使用创建任务时已经提供的信息
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public runTask(runTaskRequest?: RunTaskRequest): Promise<RunTaskResponse> {
        const options = ParamCreater().runTask(runTaskRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 设置每个项目对应语言的默认规则集配置。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 设置每个项目对应语言的默认规则集配置
     * @param {string} projectId 项目ID
     * @param {string} rulesetId 规则集ID
     * @param {string} language 规则集语言
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public setDefaulTemplate(setDefaulTemplateRequest?: SetDefaulTemplateRequest): Promise<SetDefaulTemplateResponse> {
        const options = ParamCreater().setDefaulTemplate(setDefaulTemplateRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据任务ID查询任务执行状态。任务状态：0表示检查中，1表示检查失败，2表示检查成功，3表示任务中止。只有正在检查中才有进度的详细信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务执行状态
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showProgressDetail(showProgressDetailRequest?: ShowProgressDetailRequest): Promise<ShowProgressDetailResponse> {
        const options = ParamCreater().showProgressDetail(showProgressDetailRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据检查任务ID查询cmertrics缺陷概要。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询cmertrics缺陷概要
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTaskCmetrics(showTaskCmetricsRequest?: ShowTaskCmetricsRequest): Promise<ShowTaskCmetricsResponse> {
        const options = ParamCreater().showTaskCmetrics(showTaskCmetricsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据检查任务ID分页查询缺陷结果详情。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询缺陷详情
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {number} [offset] 分页索引，偏移量
     * @param {number} [limit] 每页显示的数量,每页最多显示100条
     * @param {string} [statusIds] 问题状态筛选
     * @param {string} [severity] 严重级别，0致命，1严重，2一般，3提示
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTaskDefects(showTaskDefectsRequest?: ShowTaskDefectsRequest): Promise<ShowTaskDefectsResponse> {
        const options = ParamCreater().showTaskDefects(showTaskDefectsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据检查任务ID查询缺陷详情的统计
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询缺陷详情的统计
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTaskDefectsStatistic(showTaskDefectsStatisticRequest?: ShowTaskDefectsStatisticRequest): Promise<ShowTaskDefectsStatisticResponse> {
        const options = ParamCreater().showTaskDefectsStatistic(showTaskDefectsStatisticRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据检查任务ID查询缺陷结果的概要。包括问题概述、问题状态、圈复杂度、代码重复率等。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询缺陷概要
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTaskDetail(showTaskDetailRequest?: ShowTaskDetailRequest): Promise<ShowTaskDetailResponse> {
        const options = ParamCreater().showTaskDetail(showTaskDetailRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据任务ID查询代码检查任务的基本信息，返回任务ID、任务名、项目ID、项目名、代码仓地址、分支和配置模板ID等信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 根据任务ID查询检查任务
     * @param {string} taskId **参数解释：** 任务ID，即新建检查任务接口的返回值，每个代码检查任务及其下的分支任务、通过API创建的增量任务都有唯一的任务ID。即[[查询任务列表](https://support.huaweicloud.com/api-codecheck/ShowTasksList.html)](tag:hws)[[查询任务列表](https://support.huaweicloud.com/intl/zh-cn/api-codecheck/ShowTasksList.html)](tag:hws_hk)[查询任务列表](tag:hcs,hcs_sm)接口响应中的id字段。 **约束限制：** 不涉及。 **取值范围：** 长度为[1~32]个字符。 **默认取值：** 不涉及。
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {string} [mergeId] **参数解释：** 合并请求ID。 **约束限制：** 不涉及。 **取值范围：** 长度为[1~128]个字符。 **默认取值：** 不涉及。
     * @param {string} [jobId] **参数解释：** 执行记录ID，即每一次执行版本级或门禁级扫描的唯一ID。通过[[执行检查任务](https://support.huaweicloud.com/api-codecheck/RunTaskV2.html)](tag:hws)[[执行检查任务](https://support.huaweicloud.com/intl/zh-cn/api-codecheck/RunTaskV2.html)](tag:hws_hk)[执行检查任务](tag:hcs,hcs_sm,hcs_site,hcs_sitesm,fcs)接口的返回值可获取执行记录ID。 **约束限制：** 不涉及。 **取值范围：** 长度为[1~64]个字符。 **默认取值：** 不涉及。
     * @param {string} [operator] **参数解释：** 操作者。 **约束限制：** 不涉及。 **取值范围：** 长度为[1~128]个字符。 **默认取值：** 不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTaskInfoById(showTaskInfoByIdRequest?: ShowTaskInfoByIdRequest): Promise<ShowTaskInfoByIdResponse> {
        const options = ParamCreater().showTaskInfoById(showTaskInfoByIdRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据DEVCLOUD_PROJECT_UUID查询该项目下的任务列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务列表
     * @param {string} projectId 项目ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {number} [offset] 分页索引，偏移量
     * @param {number} [limit] 每页显示的数量,每页最多显示100条
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTaskListByProjectId(showTaskListByProjectIdRequest?: ShowTaskListByProjectIdRequest): Promise<ShowTaskListByProjectIdResponse> {
        const options = ParamCreater().showTaskListByProjectId(showTaskListByProjectIdRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 获取任务的目录树
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 获取任务的目录树
     * @param {string} projectId 项目id
     * @param {string} taskId 任务id
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {string} [currentPath] 目录或文件的路径
     * @param {number} [offset] 分页索引，偏移量
     * @param {number} [limit] 每页显示的数量,每页最多显示1000条
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTaskPathTree(showTaskPathTreeRequest?: ShowTaskPathTreeRequest): Promise<ShowTaskPathTreeResponse> {
        const options = ParamCreater().showTaskPathTree(showTaskPathTreeRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询任务的高级选项
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务的高级选项
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {number} [offset] 分页索引，偏移量，非必填
     * @param {number} [limit] 每页显示的数量，非必填
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTaskSettings(showTaskSettingsRequest?: ShowTaskSettingsRequest): Promise<ShowTaskSettingsResponse> {
        const options = ParamCreater().showTaskSettings(showTaskSettingsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询任务检查失败日志，不传execute_id则查询最近一次的检查日志
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务检查失败日志
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {string} [executeId] 任务单次的执行ID
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTasklog(showTasklogRequest?: ShowTasklogRequest): Promise<ShowTasklogResponse> {
        const options = ParamCreater().showTasklog(showTasklogRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据项目ID、需要搜索的任务名、任务分组ID和任务执行状态分页查询项目下的代码检查任务，返回任务名称、代码仓地址、分支、配置模板ID和规则集等信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务列表
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {number} [page] **参数解释：** 分页页码。 **约束限制：** 分页页码≥1。 **取值范围:** 1-2147483647 **默认取值：**  不涉及。
     * @param {number} [pageSize] **参数解释：** 分页大小。 **约束限制：** 数字1-200之间。 **取值范围:** 1-200 **默认取值：** 不涉及。
     * @param {string} [search] **参数解释：** 需要搜索的任务名。 **约束限制：** 不涉及。 **取值范围：** 不涉及。 **默认取值：** 不涉及。
     * @param {string} [projectId] **参数解释：** 项目的32位UUID，项目唯一标识，通过[[查询项目列表](https://support.huaweicloud.com/api-projectman/ListProjectsV4.html)](tag:hws)[[查询项目列表](https://support.huaweicloud.com/intl/zh-cn/api-projectman/ListProjectsV4.html)](tag:hws_hk)[查询项目列表](tag:hcs,hcs_sm,hcs_site,hcs_sitesm,fcs)接口获取。 **约束条件：** 不涉及。 **取值范围：** 长度为[1~32]个字符。 **默认取值：** 不涉及。
     * @param {string} [reviewResultTypes] **参数解释：** 门禁结果。 **约束限制：** 不涉及。 **取值范围：** - success：门禁通过。 - error：门禁不通过。 **默认取值：** 不涉及。
     * @param {string} [jobStatusTypes] **参数解释：** 检查状态。 **约束限制：** 不涉及。 **取值范围：** - success：检查成功。 - failed：检查失败。 - aborted：检查终止。 - executing：检查中。 - never_execute：未检查。 **默认取值：** 不涉及。
     * @param {string} [orderByExecuteTime] **参数解释：** 是否按照执行时间排序。 **约束限制：** 不涉及。 **取值范围：** - up：按照执行时间升序排序。 - down：按照执行时间降序排序。 **默认取值：** 不涉及。
     * @param {string} [taskClassificationId] **参数解释：** 任务的分组ID，可通过列出项目下的分组信息接口获取任务的分组ID。 **约束限制：** 不涉及。 **取值范围：** 不涉及。 **默认取值：** 不涉及。
     * @param {number} [offset] 列表类接口参数
     * @param {number} [limit] 列表类接口参数
     * @param {string} [sortField] **参数解释：** 排序字段,任务列表每次只能根据一个字段进行排序。 **约束限制：** 不涉及。
     * @param {string} [sortOrder] **参数解释：** 排序顺序，取值范围：\&quot;up\&quot;（升序）、\&quot;down\&quot;（降序） **约束限制：** 不涉及。
     * @param {string} [operator] **参数解释：** 操作人，填写账号用户名。 **约束限制：** 不涉及。 **取值范围：** 长度为[1~128]个字符。 **默认取值：** 不涉及。
     * @param {string} [repoUrl] **参数解释：** 代码仓地址。 **约束限制：** 不涉及。 **取值范围：** 不涉及。 **默认取值：** 不涉及。
     * @param {string} [branch] **参数解释：** 分支。 **约束限制：** 不涉及。 **取值范围：** 不涉及。 **默认取值：** 不涉及。
     * @param {string} [repoUrlFullMatch] **参数解释：** 和repo_url配合使用，查询任务时是否完全匹配repo_url。 **约束限制：** 不涉及。 **取值范围：** - true：只查询代码仓地址为repo_url的任务。 - false：查询ssh协议的代码仓地址或http协议的代码仓地址和repo_url匹配的任务。 **默认取值：** false。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTasksList(showTasksListRequest?: ShowTasksListRequest): Promise<ShowTasksListResponse> {
        const options = ParamCreater().showTasksList(showTasksListRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询任务的已选规则集列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询任务的已选规则集列表
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {number} [offset] 分页索引，偏移量
     * @param {number} [limit] 每页显示的数量,每页最多显示1000条
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showTasksRulesets(showTasksRulesetsRequest?: ShowTasksRulesetsRequest): Promise<ShowTasksRulesetsResponse> {
        const options = ParamCreater().showTasksRulesets(showTasksRulesetsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据任务ID终止检查任务。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 终止检查任务
     * @param {string} taskId 任务ID
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public stopTaskById(stopTaskByIdRequest?: StopTaskByIdRequest): Promise<StopTaskByIdResponse> {
        const options = ParamCreater().stopTaskById(stopTaskByIdRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据任务ID设置任务的致命问题数、严重问题数、一般问题数和提示问题数的质量门禁，在检查完成后，超过门禁阈值将提示门禁结果为Failed。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 更新门禁配置
     * @param {UpdateCodeGateRequestBody} updateCodeGateRequestBody 任务门禁配置
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {string} [operator] **参数解释：** 操作者。 **约束限制：** 不涉及。 **取值范围：** 不涉及。 **默认取值：** 不涉及。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateCodeGate(updateCodeGateRequest?: UpdateCodeGateRequest): Promise<UpdateCodeGateResponse> {
        const options = ParamCreater().updateCodeGate(updateCodeGateRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改检查出的缺陷的状态为已解决、已忽略
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改缺陷状态
     * @param {string} taskId 任务id
     * @param {UpdateDefectRequestBody} updateDefectStatusV2RequestBody 缺陷要变更到的状态
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateDefectStatus(updateDefectStatusRequest?: UpdateDefectStatusRequest): Promise<UpdateDefectStatusResponse> {
        const options = ParamCreater().updateDefectStatus(updateDefectStatusRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 任务配置屏蔽目录
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 任务配置屏蔽目录
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {UpdateIgnorePathRequestBody} updateIgnorePathRequestBody 任务配置屏蔽目录的相关信息
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateIgnorePath(updateIgnorePathRequest?: UpdateIgnorePathRequest): Promise<UpdateIgnorePathResponse> {
        const options = ParamCreater().updateIgnorePath(updateIgnorePathRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改任务规则集。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改任务规则集
     * @param {string} taskId 任务ID
     * @param {Array<UpdateTaskRulesetItem>} updateTaskRulesetRequestBody 修改规则集信息
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateTaskRuleset(updateTaskRulesetRequest?: UpdateTaskRulesetRequest): Promise<UpdateTaskRulesetResponse> {
        const options = ParamCreater().updateTaskRuleset(updateTaskRulesetRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 任务配置高级选项，如自定义镜像
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 任务配置高级选项
     * @param {string} projectId 项目ID
     * @param {string} taskId 任务ID
     * @param {UpdateTaskSettingsRequestBody} updateTaskSettingsRequestBody 任务配置高级选项的相关信息
     * @param {string} [xLanguage] **参数解释：** 语言，决定响应以哪种语言返回。 **约束限制：** 不涉及。 **取值范围：** - zh-cn：中文。 - en-us：英文。 **默认取值：** zh-cn。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateTaskSettings(updateTaskSettingsRequest?: UpdateTaskSettingsRequest): Promise<UpdateTaskSettingsResponse> {
        const options = ParamCreater().updateTaskSettings(updateTaskSettingsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }
}

export const ParamCreater = function () {
    return {
    
        /**
         * 查询任务规则集的检查参数
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        checkParameters(checkParametersRequest?: CheckParametersRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/tasks/{task_id}/ruleset/{ruleset_id}/check-parameters",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let taskId;
            
            let rulesetId;
            
            let language;
            
            let xLanguage;

            if (checkParametersRequest !== null && checkParametersRequest !== undefined) {
                if (checkParametersRequest instanceof CheckParametersRequest) {
                    projectId = checkParametersRequest.projectId;
                    taskId = checkParametersRequest.taskId;
                    rulesetId = checkParametersRequest.rulesetId;
                    language = checkParametersRequest.language;
                    xLanguage = checkParametersRequest.xLanguage;
                } else {
                    projectId = checkParametersRequest['project_id'];
                    taskId = checkParametersRequest['task_id'];
                    rulesetId = checkParametersRequest['ruleset_id'];
                    language = checkParametersRequest['language'];
                    xLanguage = checkParametersRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling checkParameters.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling checkParameters.');
            }
            if (rulesetId === null || rulesetId === undefined) {
            throw new RequiredError('rulesetId','Required parameter rulesetId was null or undefined when calling checkParameters.');
            }
            if (language === null || language === undefined) {
                throw new RequiredError('language','Required parameter language was null or undefined when calling checkParameters.');
            }
            if (language !== null && language !== undefined) {
                localVarQueryParameter['language'] = language;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'project_id': projectId,'task_id': taskId,'ruleset_id': rulesetId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 提供每次扫描的问题数量统计
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        checkRecord(checkRecordRequest?: CheckRecordRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/tasks/{task_id}/checkrecord",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let taskId;
            
            let xLanguage;
            
            let offset;
            
            let limit;
            
            let startTime;
            
            let endTime;

            if (checkRecordRequest !== null && checkRecordRequest !== undefined) {
                if (checkRecordRequest instanceof CheckRecordRequest) {
                    projectId = checkRecordRequest.projectId;
                    taskId = checkRecordRequest.taskId;
                    xLanguage = checkRecordRequest.xLanguage;
                    offset = checkRecordRequest.offset;
                    limit = checkRecordRequest.limit;
                    startTime = checkRecordRequest.startTime;
                    endTime = checkRecordRequest.endTime;
                } else {
                    projectId = checkRecordRequest['project_id'];
                    taskId = checkRecordRequest['task_id'];
                    xLanguage = checkRecordRequest['X-Language'];
                    offset = checkRecordRequest['offset'];
                    limit = checkRecordRequest['limit'];
                    startTime = checkRecordRequest['start_time'];
                    endTime = checkRecordRequest['end_time'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling checkRecord.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling checkRecord.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (startTime !== null && startTime !== undefined) {
                localVarQueryParameter['start_time'] = startTime;
            }
            if (endTime !== null && endTime !== undefined) {
                localVarQueryParameter['end_time'] = endTime;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询任务规则集的检查参数
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        checkRulesetParameters(checkRulesetParametersRequest?: CheckRulesetParametersRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/tasks/{task_id}/ruleset/{ruleset_id}/check-parameters",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let taskId;
            
            let rulesetId;
            
            let language;
            
            let xLanguage;
            
            let offset;
            
            let limit;

            if (checkRulesetParametersRequest !== null && checkRulesetParametersRequest !== undefined) {
                if (checkRulesetParametersRequest instanceof CheckRulesetParametersRequest) {
                    projectId = checkRulesetParametersRequest.projectId;
                    taskId = checkRulesetParametersRequest.taskId;
                    rulesetId = checkRulesetParametersRequest.rulesetId;
                    language = checkRulesetParametersRequest.language;
                    xLanguage = checkRulesetParametersRequest.xLanguage;
                    offset = checkRulesetParametersRequest.offset;
                    limit = checkRulesetParametersRequest.limit;
                } else {
                    projectId = checkRulesetParametersRequest['project_id'];
                    taskId = checkRulesetParametersRequest['task_id'];
                    rulesetId = checkRulesetParametersRequest['ruleset_id'];
                    language = checkRulesetParametersRequest['language'];
                    xLanguage = checkRulesetParametersRequest['X-Language'];
                    offset = checkRulesetParametersRequest['offset'];
                    limit = checkRulesetParametersRequest['limit'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling checkRulesetParameters.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling checkRulesetParameters.');
            }
            if (rulesetId === null || rulesetId === undefined) {
            throw new RequiredError('rulesetId','Required parameter rulesetId was null or undefined when calling checkRulesetParameters.');
            }
            if (language === null || language === undefined) {
                throw new RequiredError('language','Required parameter language was null or undefined when calling checkRulesetParameters.');
            }
            if (language !== null && language !== undefined) {
                localVarQueryParameter['language'] = language;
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
            options.pathParams = { 'project_id': projectId,'task_id': taskId,'ruleset_id': rulesetId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 可根据需求灵活的组合规则。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createRuleset(createRulesetRequest?: CreateRulesetRequest) {
            const options = {
                method: "POST",
                url: "/v2/ruleset",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let xLanguage;

            if (createRulesetRequest !== null && createRulesetRequest !== undefined) {
                if (createRulesetRequest instanceof CreateRulesetRequest) {
                    body = createRulesetRequest.body
                    xLanguage = createRulesetRequest.xLanguage;
                } else {
                    body = createRulesetRequest['body'];
                    xLanguage = createRulesetRequest['X-Language'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 新建检查任务但是不执行。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createTask(createTaskRequest?: CreateTaskRequest) {
            const options = {
                method: "POST",
                url: "/v2/{project_id}/task",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let projectId;
            
            let xLanguage;

            if (createTaskRequest !== null && createTaskRequest !== undefined) {
                if (createTaskRequest instanceof CreateTaskRequest) {
                    projectId = createTaskRequest.projectId;
                    body = createTaskRequest.body
                    xLanguage = createTaskRequest.xLanguage;
                } else {
                    projectId = createTaskRequest['project_id'];
                    body = createTaskRequest['body'];
                    xLanguage = createTaskRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling createTask.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'project_id': projectId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除自定义规则集，正在使用中的或默认规则集不能删除
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteRuleset(deleteRulesetRequest?: DeleteRulesetRequest) {
            const options = {
                method: "DELETE",
                url: "/v2/{project_id}/ruleset/{ruleset_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let projectId;
            
            let rulesetId;
            
            let xLanguage;

            if (deleteRulesetRequest !== null && deleteRulesetRequest !== undefined) {
                if (deleteRulesetRequest instanceof DeleteRulesetRequest) {
                    projectId = deleteRulesetRequest.projectId;
                    rulesetId = deleteRulesetRequest.rulesetId;
                    xLanguage = deleteRulesetRequest.xLanguage;
                } else {
                    projectId = deleteRulesetRequest['project_id'];
                    rulesetId = deleteRulesetRequest['ruleset_id'];
                    xLanguage = deleteRulesetRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling deleteRuleset.');
            }
            if (rulesetId === null || rulesetId === undefined) {
            throw new RequiredError('rulesetId','Required parameter rulesetId was null or undefined when calling deleteRuleset.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'project_id': projectId,'ruleset_id': rulesetId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除检查任务，执行中的任务删除无法再查看
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteTask(deleteTaskRequest?: DeleteTaskRequest) {
            const options = {
                method: "DELETE",
                url: "/v2/tasks/{task_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let taskId;
            
            let xLanguage;

            if (deleteTaskRequest !== null && deleteTaskRequest !== undefined) {
                if (deleteTaskRequest instanceof DeleteTaskRequest) {
                    taskId = deleteTaskRequest.taskId;
                    xLanguage = deleteTaskRequest.xLanguage;
                } else {
                    taskId = deleteTaskRequest['task_id'];
                    xLanguage = deleteTaskRequest['X-Language'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling deleteTask.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 该API用于查询项目下某一语言的规则集列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listCriterionSetsByLanguage(listCriterionSetsByLanguageRequest?: ListCriterionSetsByLanguageRequest) {
            const options = {
                method: "GET",
                url: "/v1/criterionsets/language",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let language;
            
            let projectId;
            
            let xLanguage;
            
            let search;
            
            let pageSize;
            
            let page;
            
            let isReliable;

            if (listCriterionSetsByLanguageRequest !== null && listCriterionSetsByLanguageRequest !== undefined) {
                if (listCriterionSetsByLanguageRequest instanceof ListCriterionSetsByLanguageRequest) {
                    language = listCriterionSetsByLanguageRequest.language;
                    projectId = listCriterionSetsByLanguageRequest.projectId;
                    xLanguage = listCriterionSetsByLanguageRequest.xLanguage;
                    search = listCriterionSetsByLanguageRequest.search;
                    pageSize = listCriterionSetsByLanguageRequest.pageSize;
                    page = listCriterionSetsByLanguageRequest.page;
                    isReliable = listCriterionSetsByLanguageRequest.isReliable;
                } else {
                    language = listCriterionSetsByLanguageRequest['language'];
                    projectId = listCriterionSetsByLanguageRequest['project_id'];
                    xLanguage = listCriterionSetsByLanguageRequest['X-Language'];
                    search = listCriterionSetsByLanguageRequest['search'];
                    pageSize = listCriterionSetsByLanguageRequest['page_size'];
                    page = listCriterionSetsByLanguageRequest['page'];
                    isReliable = listCriterionSetsByLanguageRequest['is_reliable'];
                }
            }

        
            if (language === null || language === undefined) {
                throw new RequiredError('language','Required parameter language was null or undefined when calling listCriterionSetsByLanguage.');
            }
            if (language !== null && language !== undefined) {
                localVarQueryParameter['language'] = language;
            }
            if (projectId === null || projectId === undefined) {
                throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling listCriterionSetsByLanguage.');
            }
            if (projectId !== null && projectId !== undefined) {
                localVarQueryParameter['project_id'] = projectId;
            }
            if (search !== null && search !== undefined) {
                localVarQueryParameter['search'] = search;
            }
            if (pageSize !== null && pageSize !== undefined) {
                localVarQueryParameter['page_size'] = pageSize;
            }
            if (page !== null && page !== undefined) {
                localVarQueryParameter['page'] = page;
            }
            if (isReliable !== null && isReliable !== undefined) {
                localVarQueryParameter['is_reliable'] = isReliable;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据语言、问题级别等条件查询规则列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listRules(listRulesRequest?: ListRulesRequest) {
            const options = {
                method: "GET",
                url: "/v2/rules",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let xLanguage;
            
            let ruleLanguages;
            
            let ruleSeverity;
            
            let offset;
            
            let limit;

            if (listRulesRequest !== null && listRulesRequest !== undefined) {
                if (listRulesRequest instanceof ListRulesRequest) {
                    xLanguage = listRulesRequest.xLanguage;
                    ruleLanguages = listRulesRequest.ruleLanguages;
                    ruleSeverity = listRulesRequest.ruleSeverity;
                    offset = listRulesRequest.offset;
                    limit = listRulesRequest.limit;
                } else {
                    xLanguage = listRulesRequest['X-Language'];
                    ruleLanguages = listRulesRequest['rule_languages'];
                    ruleSeverity = listRulesRequest['rule_severity'];
                    offset = listRulesRequest['offset'];
                    limit = listRulesRequest['limit'];
                }
            }

        
            if (ruleLanguages !== null && ruleLanguages !== undefined) {
                localVarQueryParameter['rule_languages'] = ruleLanguages;
            }
            if (ruleSeverity !== null && ruleSeverity !== undefined) {
                localVarQueryParameter['rule_severity'] = ruleSeverity;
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
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据项目ID、语言等条件查询规则集列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listRulesets(listRulesetsRequest?: ListRulesetsRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/rulesets",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let xLanguage;
            
            let category;
            
            let offset;
            
            let limit;

            if (listRulesetsRequest !== null && listRulesetsRequest !== undefined) {
                if (listRulesetsRequest instanceof ListRulesetsRequest) {
                    projectId = listRulesetsRequest.projectId;
                    xLanguage = listRulesetsRequest.xLanguage;
                    category = listRulesetsRequest.category;
                    offset = listRulesetsRequest.offset;
                    limit = listRulesetsRequest.limit;
                } else {
                    projectId = listRulesetsRequest['project_id'];
                    xLanguage = listRulesetsRequest['X-Language'];
                    category = listRulesetsRequest['category'];
                    offset = listRulesetsRequest['offset'];
                    limit = listRulesetsRequest['limit'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling listRulesets.');
            }
            if (category !== null && category !== undefined) {
                localVarQueryParameter['category'] = category;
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
            options.pathParams = { 'project_id': projectId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 任务配置检查参数
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listTaskParameter(listTaskParameterRequest?: ListTaskParameterRequest) {
            const options = {
                method: "POST",
                url: "/v2/{project_id}/tasks/{task_id}/config-parameters",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let projectId;
            
            let taskId;
            
            let xLanguage;

            if (listTaskParameterRequest !== null && listTaskParameterRequest !== undefined) {
                if (listTaskParameterRequest instanceof ListTaskParameterRequest) {
                    projectId = listTaskParameterRequest.projectId;
                    taskId = listTaskParameterRequest.taskId;
                    body = listTaskParameterRequest.body
                    xLanguage = listTaskParameterRequest.xLanguage;
                } else {
                    projectId = listTaskParameterRequest['project_id'];
                    taskId = listTaskParameterRequest['task_id'];
                    body = listTaskParameterRequest['body'];
                    xLanguage = listTaskParameterRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling listTaskParameter.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling listTaskParameter.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询任务的已选规则集列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listTaskRuleset(listTaskRulesetRequest?: ListTaskRulesetRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/tasks/{task_id}/rulesets",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let projectId;
            
            let taskId;
            
            let xLanguage;

            if (listTaskRulesetRequest !== null && listTaskRulesetRequest !== undefined) {
                if (listTaskRulesetRequest instanceof ListTaskRulesetRequest) {
                    projectId = listTaskRulesetRequest.projectId;
                    taskId = listTaskRulesetRequest.taskId;
                    xLanguage = listTaskRulesetRequest.xLanguage;
                } else {
                    projectId = listTaskRulesetRequest['project_id'];
                    taskId = listTaskRulesetRequest['task_id'];
                    xLanguage = listTaskRulesetRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling listTaskRuleset.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling listTaskRuleset.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据项目ID、规则集ID等条件查询规则列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listTemplateRules(listTemplateRulesRequest?: ListTemplateRulesRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/ruleset/{ruleset_id}/rules",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let rulesetId;
            
            let types;
            
            let xLanguage;
            
            let languages;
            
            let tags;
            
            let offset;
            
            let limit;

            if (listTemplateRulesRequest !== null && listTemplateRulesRequest !== undefined) {
                if (listTemplateRulesRequest instanceof ListTemplateRulesRequest) {
                    projectId = listTemplateRulesRequest.projectId;
                    rulesetId = listTemplateRulesRequest.rulesetId;
                    types = listTemplateRulesRequest.types;
                    xLanguage = listTemplateRulesRequest.xLanguage;
                    languages = listTemplateRulesRequest.languages;
                    tags = listTemplateRulesRequest.tags;
                    offset = listTemplateRulesRequest.offset;
                    limit = listTemplateRulesRequest.limit;
                } else {
                    projectId = listTemplateRulesRequest['project_id'];
                    rulesetId = listTemplateRulesRequest['ruleset_id'];
                    types = listTemplateRulesRequest['types'];
                    xLanguage = listTemplateRulesRequest['X-Language'];
                    languages = listTemplateRulesRequest['languages'];
                    tags = listTemplateRulesRequest['tags'];
                    offset = listTemplateRulesRequest['offset'];
                    limit = listTemplateRulesRequest['limit'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling listTemplateRules.');
            }
            if (rulesetId === null || rulesetId === undefined) {
            throw new RequiredError('rulesetId','Required parameter rulesetId was null or undefined when calling listTemplateRules.');
            }
            if (types === null || types === undefined) {
                throw new RequiredError('types','Required parameter types was null or undefined when calling listTemplateRules.');
            }
            if (types !== null && types !== undefined) {
                localVarQueryParameter['types'] = types;
            }
            if (languages !== null && languages !== undefined) {
                localVarQueryParameter['languages'] = languages;
            }
            if (tags !== null && tags !== undefined) {
                localVarQueryParameter['tags'] = tags;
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
            options.pathParams = { 'project_id': projectId,'ruleset_id': rulesetId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 执行检查任务。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        runTask(runTaskRequest?: RunTaskRequest) {
            const options = {
                method: "POST",
                url: "/v2/tasks/{task_id}/run",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let taskId;
            
            let xLanguage;

            if (runTaskRequest !== null && runTaskRequest !== undefined) {
                if (runTaskRequest instanceof RunTaskRequest) {
                    taskId = runTaskRequest.taskId;
                    xLanguage = runTaskRequest.xLanguage;
                    body = runTaskRequest.body
                } else {
                    taskId = runTaskRequest['task_id'];
                    xLanguage = runTaskRequest['X-Language'];
                    body = runTaskRequest['body'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling runTask.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 设置每个项目对应语言的默认规则集配置。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        setDefaulTemplate(setDefaulTemplateRequest?: SetDefaulTemplateRequest) {
            const options = {
                method: "POST",
                url: "/v2/{project_id}/ruleset/{ruleset_id}/{language}/default",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let projectId;
            
            let rulesetId;
            
            let language;
            
            let xLanguage;

            if (setDefaulTemplateRequest !== null && setDefaulTemplateRequest !== undefined) {
                if (setDefaulTemplateRequest instanceof SetDefaulTemplateRequest) {
                    projectId = setDefaulTemplateRequest.projectId;
                    rulesetId = setDefaulTemplateRequest.rulesetId;
                    language = setDefaulTemplateRequest.language;
                    xLanguage = setDefaulTemplateRequest.xLanguage;
                } else {
                    projectId = setDefaulTemplateRequest['project_id'];
                    rulesetId = setDefaulTemplateRequest['ruleset_id'];
                    language = setDefaulTemplateRequest['language'];
                    xLanguage = setDefaulTemplateRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling setDefaulTemplate.');
            }
            if (rulesetId === null || rulesetId === undefined) {
            throw new RequiredError('rulesetId','Required parameter rulesetId was null or undefined when calling setDefaulTemplate.');
            }
            if (language === null || language === undefined) {
            throw new RequiredError('language','Required parameter language was null or undefined when calling setDefaulTemplate.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'project_id': projectId,'ruleset_id': rulesetId,'language': language, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据任务ID查询任务执行状态。任务状态：0表示检查中，1表示检查失败，2表示检查成功，3表示任务中止。只有正在检查中才有进度的详细信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showProgressDetail(showProgressDetailRequest?: ShowProgressDetailRequest) {
            const options = {
                method: "GET",
                url: "/v2/tasks/{task_id}/progress",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let taskId;
            
            let xLanguage;

            if (showProgressDetailRequest !== null && showProgressDetailRequest !== undefined) {
                if (showProgressDetailRequest instanceof ShowProgressDetailRequest) {
                    taskId = showProgressDetailRequest.taskId;
                    xLanguage = showProgressDetailRequest.xLanguage;
                } else {
                    taskId = showProgressDetailRequest['task_id'];
                    xLanguage = showProgressDetailRequest['X-Language'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showProgressDetail.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据检查任务ID查询cmertrics缺陷概要。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTaskCmetrics(showTaskCmetricsRequest?: ShowTaskCmetricsRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/tasks/{task_id}/metrics-summary",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let projectId;
            
            let taskId;
            
            let xLanguage;

            if (showTaskCmetricsRequest !== null && showTaskCmetricsRequest !== undefined) {
                if (showTaskCmetricsRequest instanceof ShowTaskCmetricsRequest) {
                    projectId = showTaskCmetricsRequest.projectId;
                    taskId = showTaskCmetricsRequest.taskId;
                    xLanguage = showTaskCmetricsRequest.xLanguage;
                } else {
                    projectId = showTaskCmetricsRequest['project_id'];
                    taskId = showTaskCmetricsRequest['task_id'];
                    xLanguage = showTaskCmetricsRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling showTaskCmetrics.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTaskCmetrics.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据检查任务ID分页查询缺陷结果详情。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTaskDefects(showTaskDefectsRequest?: ShowTaskDefectsRequest) {
            const options = {
                method: "GET",
                url: "/v2/tasks/{task_id}/defects-detail",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let taskId;
            
            let xLanguage;
            
            let offset;
            
            let limit;
            
            let statusIds;
            
            let severity;

            if (showTaskDefectsRequest !== null && showTaskDefectsRequest !== undefined) {
                if (showTaskDefectsRequest instanceof ShowTaskDefectsRequest) {
                    taskId = showTaskDefectsRequest.taskId;
                    xLanguage = showTaskDefectsRequest.xLanguage;
                    offset = showTaskDefectsRequest.offset;
                    limit = showTaskDefectsRequest.limit;
                    statusIds = showTaskDefectsRequest.statusIds;
                    severity = showTaskDefectsRequest.severity;
                } else {
                    taskId = showTaskDefectsRequest['task_id'];
                    xLanguage = showTaskDefectsRequest['X-Language'];
                    offset = showTaskDefectsRequest['offset'];
                    limit = showTaskDefectsRequest['limit'];
                    statusIds = showTaskDefectsRequest['status_ids'];
                    severity = showTaskDefectsRequest['severity'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTaskDefects.');
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (statusIds !== null && statusIds !== undefined) {
                localVarQueryParameter['status_ids'] = statusIds;
            }
            if (severity !== null && severity !== undefined) {
                localVarQueryParameter['severity'] = severity;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据检查任务ID查询缺陷详情的统计
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTaskDefectsStatistic(showTaskDefectsStatisticRequest?: ShowTaskDefectsStatisticRequest) {
            const options = {
                method: "GET",
                url: "/v2/tasks/{task_id}/defects-statistic",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let taskId;
            
            let xLanguage;

            if (showTaskDefectsStatisticRequest !== null && showTaskDefectsStatisticRequest !== undefined) {
                if (showTaskDefectsStatisticRequest instanceof ShowTaskDefectsStatisticRequest) {
                    taskId = showTaskDefectsStatisticRequest.taskId;
                    xLanguage = showTaskDefectsStatisticRequest.xLanguage;
                } else {
                    taskId = showTaskDefectsStatisticRequest['task_id'];
                    xLanguage = showTaskDefectsStatisticRequest['X-Language'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTaskDefectsStatistic.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据检查任务ID查询缺陷结果的概要。包括问题概述、问题状态、圈复杂度、代码重复率等。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTaskDetail(showTaskDetailRequest?: ShowTaskDetailRequest) {
            const options = {
                method: "GET",
                url: "/v2/tasks/{task_id}/defects-summary",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let taskId;
            
            let xLanguage;

            if (showTaskDetailRequest !== null && showTaskDetailRequest !== undefined) {
                if (showTaskDetailRequest instanceof ShowTaskDetailRequest) {
                    taskId = showTaskDetailRequest.taskId;
                    xLanguage = showTaskDetailRequest.xLanguage;
                } else {
                    taskId = showTaskDetailRequest['task_id'];
                    xLanguage = showTaskDetailRequest['X-Language'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTaskDetail.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据任务ID查询代码检查任务的基本信息，返回任务ID、任务名、项目ID、项目名、代码仓地址、分支和配置模板ID等信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTaskInfoById(showTaskInfoByIdRequest?: ShowTaskInfoByIdRequest) {
            const options = {
                method: "GET",
                url: "/v3/task/{task_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let taskId;
            
            let xLanguage;
            
            let mergeId;
            
            let jobId;
            
            let operator;

            if (showTaskInfoByIdRequest !== null && showTaskInfoByIdRequest !== undefined) {
                if (showTaskInfoByIdRequest instanceof ShowTaskInfoByIdRequest) {
                    taskId = showTaskInfoByIdRequest.taskId;
                    xLanguage = showTaskInfoByIdRequest.xLanguage;
                    mergeId = showTaskInfoByIdRequest.mergeId;
                    jobId = showTaskInfoByIdRequest.jobId;
                    operator = showTaskInfoByIdRequest.operator;
                } else {
                    taskId = showTaskInfoByIdRequest['task_id'];
                    xLanguage = showTaskInfoByIdRequest['X-Language'];
                    mergeId = showTaskInfoByIdRequest['merge_id'];
                    jobId = showTaskInfoByIdRequest['job_id'];
                    operator = showTaskInfoByIdRequest['operator'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTaskInfoById.');
            }
            if (mergeId !== null && mergeId !== undefined) {
                localVarQueryParameter['merge_id'] = mergeId;
            }
            if (jobId !== null && jobId !== undefined) {
                localVarQueryParameter['job_id'] = jobId;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (operator !== undefined && operator !== null) {
                localVarHeaderParameter['operator'] = String(operator);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据DEVCLOUD_PROJECT_UUID查询该项目下的任务列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTaskListByProjectId(showTaskListByProjectIdRequest?: ShowTaskListByProjectIdRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/tasks",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let xLanguage;
            
            let offset;
            
            let limit;

            if (showTaskListByProjectIdRequest !== null && showTaskListByProjectIdRequest !== undefined) {
                if (showTaskListByProjectIdRequest instanceof ShowTaskListByProjectIdRequest) {
                    projectId = showTaskListByProjectIdRequest.projectId;
                    xLanguage = showTaskListByProjectIdRequest.xLanguage;
                    offset = showTaskListByProjectIdRequest.offset;
                    limit = showTaskListByProjectIdRequest.limit;
                } else {
                    projectId = showTaskListByProjectIdRequest['project_id'];
                    xLanguage = showTaskListByProjectIdRequest['X-Language'];
                    offset = showTaskListByProjectIdRequest['offset'];
                    limit = showTaskListByProjectIdRequest['limit'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling showTaskListByProjectId.');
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
            options.pathParams = { 'project_id': projectId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 获取任务的目录树
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTaskPathTree(showTaskPathTreeRequest?: ShowTaskPathTreeRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/tasks/{task_id}/listpathtree",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let taskId;
            
            let xLanguage;
            
            let currentPath;
            
            let offset;
            
            let limit;

            if (showTaskPathTreeRequest !== null && showTaskPathTreeRequest !== undefined) {
                if (showTaskPathTreeRequest instanceof ShowTaskPathTreeRequest) {
                    projectId = showTaskPathTreeRequest.projectId;
                    taskId = showTaskPathTreeRequest.taskId;
                    xLanguage = showTaskPathTreeRequest.xLanguage;
                    currentPath = showTaskPathTreeRequest.currentPath;
                    offset = showTaskPathTreeRequest.offset;
                    limit = showTaskPathTreeRequest.limit;
                } else {
                    projectId = showTaskPathTreeRequest['project_id'];
                    taskId = showTaskPathTreeRequest['task_id'];
                    xLanguage = showTaskPathTreeRequest['X-Language'];
                    currentPath = showTaskPathTreeRequest['current_path'];
                    offset = showTaskPathTreeRequest['offset'];
                    limit = showTaskPathTreeRequest['limit'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling showTaskPathTree.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTaskPathTree.');
            }
            if (currentPath !== null && currentPath !== undefined) {
                localVarQueryParameter['current_path'] = currentPath;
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
            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询任务的高级选项
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTaskSettings(showTaskSettingsRequest?: ShowTaskSettingsRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/tasks/{task_id}/settings",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let taskId;
            
            let xLanguage;
            
            let offset;
            
            let limit;

            if (showTaskSettingsRequest !== null && showTaskSettingsRequest !== undefined) {
                if (showTaskSettingsRequest instanceof ShowTaskSettingsRequest) {
                    projectId = showTaskSettingsRequest.projectId;
                    taskId = showTaskSettingsRequest.taskId;
                    xLanguage = showTaskSettingsRequest.xLanguage;
                    offset = showTaskSettingsRequest.offset;
                    limit = showTaskSettingsRequest.limit;
                } else {
                    projectId = showTaskSettingsRequest['project_id'];
                    taskId = showTaskSettingsRequest['task_id'];
                    xLanguage = showTaskSettingsRequest['X-Language'];
                    offset = showTaskSettingsRequest['offset'];
                    limit = showTaskSettingsRequest['limit'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling showTaskSettings.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTaskSettings.');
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
            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询任务检查失败日志，不传execute_id则查询最近一次的检查日志
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTasklog(showTasklogRequest?: ShowTasklogRequest) {
            const options = {
                method: "GET",
                url: "/v2/{project_id}/tasks/{task_id}/log-detail",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let taskId;
            
            let xLanguage;
            
            let executeId;

            if (showTasklogRequest !== null && showTasklogRequest !== undefined) {
                if (showTasklogRequest instanceof ShowTasklogRequest) {
                    projectId = showTasklogRequest.projectId;
                    taskId = showTasklogRequest.taskId;
                    xLanguage = showTasklogRequest.xLanguage;
                    executeId = showTasklogRequest.executeId;
                } else {
                    projectId = showTasklogRequest['project_id'];
                    taskId = showTasklogRequest['task_id'];
                    xLanguage = showTasklogRequest['X-Language'];
                    executeId = showTasklogRequest['execute_id'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling showTasklog.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTasklog.');
            }
            if (executeId !== null && executeId !== undefined) {
                localVarQueryParameter['execute_id'] = executeId;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据项目ID、需要搜索的任务名、任务分组ID和任务执行状态分页查询项目下的代码检查任务，返回任务名称、代码仓地址、分支、配置模板ID和规则集等信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTasksList(showTasksListRequest?: ShowTasksListRequest) {
            const options = {
                method: "GET",
                url: "/v1/tasks",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let xLanguage;
            
            let page;
            
            let pageSize;
            
            let search;
            
            let projectId;
            
            let reviewResultTypes;
            
            let jobStatusTypes;
            
            let orderByExecuteTime;
            
            let taskClassificationId;
            
            let offset;
            
            let limit;
            
            let sortField;
            
            let sortOrder;
            
            let operator;
            
            let repoUrl;
            
            let branch;
            
            let repoUrlFullMatch;

            if (showTasksListRequest !== null && showTasksListRequest !== undefined) {
                if (showTasksListRequest instanceof ShowTasksListRequest) {
                    xLanguage = showTasksListRequest.xLanguage;
                    page = showTasksListRequest.page;
                    pageSize = showTasksListRequest.pageSize;
                    search = showTasksListRequest.search;
                    projectId = showTasksListRequest.projectId;
                    reviewResultTypes = showTasksListRequest.reviewResultTypes;
                    jobStatusTypes = showTasksListRequest.jobStatusTypes;
                    orderByExecuteTime = showTasksListRequest.orderByExecuteTime;
                    taskClassificationId = showTasksListRequest.taskClassificationId;
                    offset = showTasksListRequest.offset;
                    limit = showTasksListRequest.limit;
                    sortField = showTasksListRequest.sortField;
                    sortOrder = showTasksListRequest.sortOrder;
                    operator = showTasksListRequest.operator;
                    repoUrl = showTasksListRequest.repoUrl;
                    branch = showTasksListRequest.branch;
                    repoUrlFullMatch = showTasksListRequest.repoUrlFullMatch;
                } else {
                    xLanguage = showTasksListRequest['X-Language'];
                    page = showTasksListRequest['page'];
                    pageSize = showTasksListRequest['page_size'];
                    search = showTasksListRequest['search'];
                    projectId = showTasksListRequest['project_id'];
                    reviewResultTypes = showTasksListRequest['review_result_types'];
                    jobStatusTypes = showTasksListRequest['job_status_types'];
                    orderByExecuteTime = showTasksListRequest['order_by_execute_time'];
                    taskClassificationId = showTasksListRequest['task_classification_id'];
                    offset = showTasksListRequest['offset'];
                    limit = showTasksListRequest['limit'];
                    sortField = showTasksListRequest['sort_field'];
                    sortOrder = showTasksListRequest['sort_order'];
                    operator = showTasksListRequest['operator'];
                    repoUrl = showTasksListRequest['repo_url'];
                    branch = showTasksListRequest['branch'];
                    repoUrlFullMatch = showTasksListRequest['repo_url_full_match'];
                }
            }

        
            if (page !== null && page !== undefined) {
                localVarQueryParameter['page'] = page;
            }
            if (pageSize !== null && pageSize !== undefined) {
                localVarQueryParameter['page_size'] = pageSize;
            }
            if (search !== null && search !== undefined) {
                localVarQueryParameter['search'] = search;
            }
            if (projectId !== null && projectId !== undefined) {
                localVarQueryParameter['project_id'] = projectId;
            }
            if (reviewResultTypes !== null && reviewResultTypes !== undefined) {
                localVarQueryParameter['review_result_types'] = reviewResultTypes;
            }
            if (jobStatusTypes !== null && jobStatusTypes !== undefined) {
                localVarQueryParameter['job_status_types'] = jobStatusTypes;
            }
            if (orderByExecuteTime !== null && orderByExecuteTime !== undefined) {
                localVarQueryParameter['order_by_execute_time'] = orderByExecuteTime;
            }
            if (taskClassificationId !== null && taskClassificationId !== undefined) {
                localVarQueryParameter['task_classification_id'] = taskClassificationId;
            }
            if (offset !== null && offset !== undefined) {
                localVarQueryParameter['offset'] = offset;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (sortField !== null && sortField !== undefined) {
                localVarQueryParameter['sort_field'] = sortField;
            }
            if (sortOrder !== null && sortOrder !== undefined) {
                localVarQueryParameter['sort_order'] = sortOrder;
            }
            if (repoUrl !== null && repoUrl !== undefined) {
                localVarQueryParameter['repo_url'] = repoUrl;
            }
            if (branch !== null && branch !== undefined) {
                localVarQueryParameter['branch'] = branch;
            }
            if (repoUrlFullMatch !== null && repoUrlFullMatch !== undefined) {
                localVarQueryParameter['repo_url_full_match'] = repoUrlFullMatch;
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (operator !== undefined && operator !== null) {
                localVarHeaderParameter['operator'] = String(operator);
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询任务的已选规则集列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showTasksRulesets(showTasksRulesetsRequest?: ShowTasksRulesetsRequest) {
            const options = {
                method: "GET",
                url: "/v3/{project_id}/tasks/{task_id}/rulesets",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let projectId;
            
            let taskId;
            
            let xLanguage;
            
            let offset;
            
            let limit;

            if (showTasksRulesetsRequest !== null && showTasksRulesetsRequest !== undefined) {
                if (showTasksRulesetsRequest instanceof ShowTasksRulesetsRequest) {
                    projectId = showTasksRulesetsRequest.projectId;
                    taskId = showTasksRulesetsRequest.taskId;
                    xLanguage = showTasksRulesetsRequest.xLanguage;
                    offset = showTasksRulesetsRequest.offset;
                    limit = showTasksRulesetsRequest.limit;
                } else {
                    projectId = showTasksRulesetsRequest['project_id'];
                    taskId = showTasksRulesetsRequest['task_id'];
                    xLanguage = showTasksRulesetsRequest['X-Language'];
                    offset = showTasksRulesetsRequest['offset'];
                    limit = showTasksRulesetsRequest['limit'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling showTasksRulesets.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling showTasksRulesets.');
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
            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据任务ID终止检查任务。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        stopTaskById(stopTaskByIdRequest?: StopTaskByIdRequest) {
            const options = {
                method: "POST",
                url: "/v2/tasks/{task_id}/stop",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let taskId;
            
            let xLanguage;

            if (stopTaskByIdRequest !== null && stopTaskByIdRequest !== undefined) {
                if (stopTaskByIdRequest instanceof StopTaskByIdRequest) {
                    taskId = stopTaskByIdRequest.taskId;
                    xLanguage = stopTaskByIdRequest.xLanguage;
                } else {
                    taskId = stopTaskByIdRequest['task_id'];
                    xLanguage = stopTaskByIdRequest['X-Language'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling stopTaskById.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }

            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据任务ID设置任务的致命问题数、严重问题数、一般问题数和提示问题数的质量门禁，在检查完成后，超过门禁阈值将提示门禁结果为Failed。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateCodeGate(updateCodeGateRequest?: UpdateCodeGateRequest) {
            const options = {
                method: "PUT",
                url: "/v1/task/code-gate",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let xLanguage;
            
            let operator;

            if (updateCodeGateRequest !== null && updateCodeGateRequest !== undefined) {
                if (updateCodeGateRequest instanceof UpdateCodeGateRequest) {
                    body = updateCodeGateRequest.body
                    xLanguage = updateCodeGateRequest.xLanguage;
                    operator = updateCodeGateRequest.operator;
                } else {
                    body = updateCodeGateRequest['body'];
                    xLanguage = updateCodeGateRequest['X-Language'];
                    operator = updateCodeGateRequest['operator'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            if (operator !== undefined && operator !== null) {
                localVarHeaderParameter['operator'] = String(operator);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改检查出的缺陷的状态为已解决、已忽略
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateDefectStatus(updateDefectStatusRequest?: UpdateDefectStatusRequest) {
            const options = {
                method: "PUT",
                url: "/v2/tasks/{task_id}/defect-status",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let taskId;
            
            let xLanguage;

            if (updateDefectStatusRequest !== null && updateDefectStatusRequest !== undefined) {
                if (updateDefectStatusRequest instanceof UpdateDefectStatusRequest) {
                    taskId = updateDefectStatusRequest.taskId;
                    body = updateDefectStatusRequest.body
                    xLanguage = updateDefectStatusRequest.xLanguage;
                } else {
                    taskId = updateDefectStatusRequest['task_id'];
                    body = updateDefectStatusRequest['body'];
                    xLanguage = updateDefectStatusRequest['X-Language'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling updateDefectStatus.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 任务配置屏蔽目录
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateIgnorePath(updateIgnorePathRequest?: UpdateIgnorePathRequest) {
            const options = {
                method: "POST",
                url: "/v2/{project_id}/tasks/{task_id}/config-ignorepath",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let projectId;
            
            let taskId;
            
            let xLanguage;

            if (updateIgnorePathRequest !== null && updateIgnorePathRequest !== undefined) {
                if (updateIgnorePathRequest instanceof UpdateIgnorePathRequest) {
                    projectId = updateIgnorePathRequest.projectId;
                    taskId = updateIgnorePathRequest.taskId;
                    body = updateIgnorePathRequest.body
                    xLanguage = updateIgnorePathRequest.xLanguage;
                } else {
                    projectId = updateIgnorePathRequest['project_id'];
                    taskId = updateIgnorePathRequest['task_id'];
                    body = updateIgnorePathRequest['body'];
                    xLanguage = updateIgnorePathRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling updateIgnorePath.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling updateIgnorePath.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改任务规则集。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateTaskRuleset(updateTaskRulesetRequest?: UpdateTaskRulesetRequest) {
            const options = {
                method: "PUT",
                url: "/v2/tasks/{task_id}/ruleset",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let taskId;
            
            let xLanguage;

            if (updateTaskRulesetRequest !== null && updateTaskRulesetRequest !== undefined) {
                if (updateTaskRulesetRequest instanceof UpdateTaskRulesetRequest) {
                    taskId = updateTaskRulesetRequest.taskId;
                    body = updateTaskRulesetRequest.body
                    xLanguage = updateTaskRulesetRequest.xLanguage;
                } else {
                    taskId = updateTaskRulesetRequest['task_id'];
                    body = updateTaskRulesetRequest['body'];
                    xLanguage = updateTaskRulesetRequest['X-Language'];
                }
            }

        
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling updateTaskRuleset.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 任务配置高级选项，如自定义镜像
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateTaskSettings(updateTaskSettingsRequest?: UpdateTaskSettingsRequest) {
            const options = {
                method: "POST",
                url: "/v2/{project_id}/tasks/{task_id}/settings",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let projectId;
            
            let taskId;
            
            let xLanguage;

            if (updateTaskSettingsRequest !== null && updateTaskSettingsRequest !== undefined) {
                if (updateTaskSettingsRequest instanceof UpdateTaskSettingsRequest) {
                    projectId = updateTaskSettingsRequest.projectId;
                    taskId = updateTaskSettingsRequest.taskId;
                    body = updateTaskSettingsRequest.body
                    xLanguage = updateTaskSettingsRequest.xLanguage;
                } else {
                    projectId = updateTaskSettingsRequest['project_id'];
                    taskId = updateTaskSettingsRequest['task_id'];
                    body = updateTaskSettingsRequest['body'];
                    xLanguage = updateTaskSettingsRequest['X-Language'];
                }
            }

        
            if (projectId === null || projectId === undefined) {
            throw new RequiredError('projectId','Required parameter projectId was null or undefined when calling updateTaskSettings.');
            }
            if (taskId === null || taskId === undefined) {
            throw new RequiredError('taskId','Required parameter taskId was null or undefined when calling updateTaskSettings.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            if (xLanguage !== undefined && xLanguage !== null) {
                localVarHeaderParameter['X-Language'] = String(xLanguage);
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'project_id': projectId,'task_id': taskId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
    }
};

function newClient(client: HcClient): CodeArtsCheckClient {
    return new CodeArtsCheckClient(client);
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