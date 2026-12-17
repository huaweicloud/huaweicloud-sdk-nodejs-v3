import { HcClient } from "@huaweicloud/huaweicloud-sdk-core/HcClient";
import { ClientBuilder } from "@huaweicloud/huaweicloud-sdk-core/ClientBuilder";
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

import { APIVersionResp } from './model/APIVersionResp';
import { AdditionalInfoResp } from './model/AdditionalInfoResp';
import { AlarmActionEnabledResp } from './model/AlarmActionEnabledResp';
import { AlarmDescription } from './model/AlarmDescription';
import { AlarmDescriptionResp } from './model/AlarmDescriptionResp';
import { AlarmEnabledResp } from './model/AlarmEnabledResp';
import { AlarmHistoryInfoResp } from './model/AlarmHistoryInfoResp';
import { AlarmLevelResp } from './model/AlarmLevelResp';
import { AlarmName } from './model/AlarmName';
import { AlarmNameResp } from './model/AlarmNameResp';
import { AlarmRuleConditionResp } from './model/AlarmRuleConditionResp';
import { AlarmStateResp } from './model/AlarmStateResp';
import { AlarmTemplate } from './model/AlarmTemplate';
import { AlarmTemplateCondition } from './model/AlarmTemplateCondition';
import { AlarmTypeResp } from './model/AlarmTypeResp';
import { BatchListMetricDataRequest } from './model/BatchListMetricDataRequest';
import { BatchListMetricDataRequestBody } from './model/BatchListMetricDataRequestBody';
import { BatchListMetricDataResponse } from './model/BatchListMetricDataResponse';
import { BatchMetricData } from './model/BatchMetricData';
import { BatchPeriod } from './model/BatchPeriod';
import { ComparisonOperator } from './model/ComparisonOperator';
import { ComparisonOperatorResp } from './model/ComparisonOperatorResp';
import { Condition } from './model/Condition';
import { ConditionResp } from './model/ConditionResp';
import { CreateAlarmMetric } from './model/CreateAlarmMetric';
import { CreateAlarmRequest } from './model/CreateAlarmRequest';
import { CreateAlarmRequestBody } from './model/CreateAlarmRequestBody';
import { CreateAlarmResponse } from './model/CreateAlarmResponse';
import { CreateAlarmTemplateRequest } from './model/CreateAlarmTemplateRequest';
import { CreateAlarmTemplateRequestBody } from './model/CreateAlarmTemplateRequestBody';
import { CreateAlarmTemplateResponse } from './model/CreateAlarmTemplateResponse';
import { CreateEventsRequest } from './model/CreateEventsRequest';
import { CreateEventsRequestBody } from './model/CreateEventsRequestBody';
import { CreateEventsResponse } from './model/CreateEventsResponse';
import { CreateMetricDataRequest } from './model/CreateMetricDataRequest';
import { CreateMetricDataRequestBody } from './model/CreateMetricDataRequestBody';
import { CreateMetricDataResponse } from './model/CreateMetricDataResponse';
import { CreateMetricDimension } from './model/CreateMetricDimension';
import { CreateResourceGroup } from './model/CreateResourceGroup';
import { CreateResourceGroupRequest } from './model/CreateResourceGroupRequest';
import { CreateResourceGroupRequestBody } from './model/CreateResourceGroupRequestBody';
import { CreateResourceGroupResponse } from './model/CreateResourceGroupResponse';
import { DataPointForAlarmHistoryResp } from './model/DataPointForAlarmHistoryResp';
import { Datapoint } from './model/Datapoint';
import { DatapointForBatchMetric } from './model/DatapointForBatchMetric';
import { DeleteAlarmRequest } from './model/DeleteAlarmRequest';
import { DeleteAlarmResponse } from './model/DeleteAlarmResponse';
import { DeleteAlarmTemplateRequest } from './model/DeleteAlarmTemplateRequest';
import { DeleteAlarmTemplateResponse } from './model/DeleteAlarmTemplateResponse';
import { DeleteResourceGroupRequest } from './model/DeleteResourceGroupRequest';
import { DeleteResourceGroupResponse } from './model/DeleteResourceGroupResponse';
import { DimensionResp } from './model/DimensionResp';
import { Event } from './model/Event';
import { EventDataInfo } from './model/EventDataInfo';
import { EventInfo } from './model/EventInfo';
import { EventInfoDetailResp } from './model/EventInfoDetailResp';
import { EventItemDetail } from './model/EventItemDetail';
import { Filter } from './model/Filter';
import { FilterResp } from './model/FilterResp';
import { FromTimeStampSchema } from './model/FromTimeStampSchema';
import { HierarchicalValueResp } from './model/HierarchicalValueResp';
import { InstanceStatistics } from './model/InstanceStatistics';
import { LinkResp } from './model/LinkResp';
import { ListAlarmHistoriesRequest } from './model/ListAlarmHistoriesRequest';
import { ListAlarmHistoriesResponse } from './model/ListAlarmHistoriesResponse';
import { ListAlarmMetricResp } from './model/ListAlarmMetricResp';
import { ListAlarmTemplatesRequest } from './model/ListAlarmTemplatesRequest';
import { ListAlarmTemplatesResponse } from './model/ListAlarmTemplatesResponse';
import { ListAlarmsRequest } from './model/ListAlarmsRequest';
import { ListAlarmsResponse } from './model/ListAlarmsResponse';
import { ListAllVersionRequest } from './model/ListAllVersionRequest';
import { ListAllVersionResponse } from './model/ListAllVersionResponse';
import { ListEventDetailRequest } from './model/ListEventDetailRequest';
import { ListEventDetailResponse } from './model/ListEventDetailResponse';
import { ListEventsRequest } from './model/ListEventsRequest';
import { ListEventsResponse } from './model/ListEventsResponse';
import { ListMetricsRequest } from './model/ListMetricsRequest';
import { ListMetricsResponse } from './model/ListMetricsResponse';
import { ListResourceGroupRequest } from './model/ListResourceGroupRequest';
import { ListResourceGroupResponse } from './model/ListResourceGroupResponse';
import { MetaData } from './model/MetaData';
import { MetaDataForAlarmHistoryResp } from './model/MetaDataForAlarmHistoryResp';
import { MetaDataResp } from './model/MetaDataResp';
import { MetricAlarmsResp } from './model/MetricAlarmsResp';
import { MetricInfo } from './model/MetricInfo';
import { MetricInfoList } from './model/MetricInfoList';
import { MetricInfoResp } from './model/MetricInfoResp';
import { MetricListMetaDataResp } from './model/MetricListMetaDataResp';
import { MetricName } from './model/MetricName';
import { MetricNameResp } from './model/MetricNameResp';
import { MetricNameSchema } from './model/MetricNameSchema';
import { MetricsDimension } from './model/MetricsDimension';
import { MetricsDimensionResp } from './model/MetricsDimensionResp';
import { Namespace } from './model/Namespace';
import { NamespaceResp } from './model/NamespaceResp';
import { NamespaceSchema } from './model/NamespaceSchema';
import { Notification } from './model/Notification';
import { NotificationResp } from './model/NotificationResp';
import { PeriodResp } from './model/PeriodResp';
import { QuotasResp } from './model/QuotasResp';
import { Resource } from './model/Resource';
import { ResourceGroup } from './model/ResourceGroup';
import { ResourceGroupInfo } from './model/ResourceGroupInfo';
import { ResourceGroupTagRelation } from './model/ResourceGroupTagRelation';
import { ResourceGroupTagRelationResp } from './model/ResourceGroupTagRelationResp';
import { ResourceNamespace } from './model/ResourceNamespace';
import { ResourceQuotasResp } from './model/ResourceQuotasResp';
import { SMNUrn } from './model/SMNUrn';
import { SMNUrnResp } from './model/SMNUrnResp';
import { ShowAlarmRequest } from './model/ShowAlarmRequest';
import { ShowAlarmResponse } from './model/ShowAlarmResponse';
import { ShowEventDataRequest } from './model/ShowEventDataRequest';
import { ShowEventDataResponse } from './model/ShowEventDataResponse';
import { ShowEventItemDetailResp } from './model/ShowEventItemDetailResp';
import { ShowEventItemResp } from './model/ShowEventItemResp';
import { ShowMetricDataRequest } from './model/ShowMetricDataRequest';
import { ShowMetricDataResponse } from './model/ShowMetricDataResponse';
import { ShowQuotasRequest } from './model/ShowQuotasRequest';
import { ShowQuotasResponse } from './model/ShowQuotasResponse';
import { ShowResourceGroupRequest } from './model/ShowResourceGroupRequest';
import { ShowResourceGroupResponse } from './model/ShowResourceGroupResponse';
import { ShowSpecificVersionRequest } from './model/ShowSpecificVersionRequest';
import { ShowSpecificVersionResponse } from './model/ShowSpecificVersionResponse';
import { StatusSchemaResp } from './model/StatusSchemaResp';
import { SuppressDuration } from './model/SuppressDuration';
import { SuppressDurationResp } from './model/SuppressDurationResp';
import { TMSKey } from './model/TMSKey';
import { TMSKeyResp } from './model/TMSKeyResp';
import { TMSValue } from './model/TMSValue';
import { TMSValueResp } from './model/TMSValueResp';
import { TemplateItem } from './model/TemplateItem';
import { ToTimeStampSchema } from './model/ToTimeStampSchema';
import { TotalMetaData } from './model/TotalMetaData';
import { UpdateAlarmActionRequest } from './model/UpdateAlarmActionRequest';
import { UpdateAlarmActionRequestBody } from './model/UpdateAlarmActionRequestBody';
import { UpdateAlarmActionResponse } from './model/UpdateAlarmActionResponse';
import { UpdateAlarmRequest } from './model/UpdateAlarmRequest';
import { UpdateAlarmRequestBody } from './model/UpdateAlarmRequestBody';
import { UpdateAlarmResponse } from './model/UpdateAlarmResponse';
import { UpdateAlarmTemplateRequest } from './model/UpdateAlarmTemplateRequest';
import { UpdateAlarmTemplateRequestBody } from './model/UpdateAlarmTemplateRequestBody';
import { UpdateAlarmTemplateResponse } from './model/UpdateAlarmTemplateResponse';
import { UpdateResourceGroupRequest } from './model/UpdateResourceGroupRequest';
import { UpdateResourceGroupRequestBody } from './model/UpdateResourceGroupRequestBody';
import { UpdateResourceGroupResponse } from './model/UpdateResourceGroupResponse';
import { Value } from './model/Value';
import { ValueResp } from './model/ValueResp';

export class CesClient {
    public static newBuilder(): ClientBuilder<CesClient> {
            let client = new ClientBuilder<CesClient>(newClient);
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
     * 批量查询指定时间范围内指定指标的指定粒度的监控数据，目前最多支持500指标的批量查询。 对于不同的period取值和查询的指标数量，默认的最大查询区间(to-from)不同。 规则为\&quot;指标数量*(to-from)/监控周期&lt;&#x3D;3000\&quot;，若超出阈值，会自动调整from以满足规则。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 批量查询监控数据
     * @param {BatchListMetricDataRequestBody} batchListMetricDataRequestBody 批量查询监控数据，请求参数。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public batchListMetricData(batchListMetricDataRequest?: BatchListMetricDataRequest): Promise<BatchListMetricDataResponse> {
        const options = ParamCreater().batchListMetricData(batchListMetricDataRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建一条告警规则。
     * 告警规则V1接口只支持配置监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[创建告警规则（推荐）](CreateAlarmRules.xml)。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建告警规则（V1）
     * @param {CreateAlarmRequestBody} createAlarmRequestBody 创建一条告警规则，请求参数。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createAlarm(createAlarmRequest?: CreateAlarmRequest): Promise<CreateAlarmResponse> {
        const options = ParamCreater().createAlarm(createAlarmRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建自定义告警模板。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建自定义告警模板
     * @param {CreateAlarmTemplateRequestBody} createAlarmTemplateRequestBody 创建自定义告警模板，请求参数。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createAlarmTemplate(createAlarmTemplateRequest?: CreateAlarmTemplateRequest): Promise<CreateAlarmTemplateResponse> {
        const options = ParamCreater().createAlarmTemplate(createAlarmTemplateRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 上报自定义事件。事件的time、project_id、event_source、event_name、event_type、sub_event_type、event_state、event_level、event_user、resource_id、resource_name字段相同时，则视为同一条事件。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 上报事件
     * @param {Array<CreateEventsRequestBody>} createEventsRequestBody 请求参数
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createEvents(createEventsRequest?: CreateEventsRequest): Promise<CreateEventsResponse> {
        const options = ParamCreater().createEvents(createEventsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 添加一条或多条指标监控数据。约束与限制：
     * 1. 单次POST请求消息体大小不能超过512KB，否则请求会被服务端拒绝。
     * 2. POST请求发送周期应小于最小聚合周期，否则会出现聚合数据点不连续。例如：聚合周期为5分钟，发送周期为7分钟，则5分钟情况的聚合数据会出现每10分钟才出现一个点。
     * 3. POST请求体中数据收集时间（collect_time）的值必须从当前时间的前三天到当前时间后的十分钟之内某一时间，如果不在这个范围内，则不允许插入指标数据。
     * 4. 如果指标上报时间（即调用指标上报接口的时间）与数据收集时间（collect_time）之间的延迟超过10分钟，CES在聚合数据时会丢弃此指标数据。您只能查看近2天的原始指标数据，聚合数据中不会显示这些延迟上报的指标。例如，14:20:00调用CES接口上报数据，请求体中的collect_time字段为14:05:00，表示延迟上报了15分钟。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 添加监控数据
     * @param {Array<CreateMetricDataRequestBody>} createMetricDataRequestBody 添加一条或多条自定义指标监控数据，请求参数。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createMetricData(createMetricDataRequest?: CreateMetricDataRequest): Promise<CreateMetricDataResponse> {
        const options = ParamCreater().createMetricData(createMetricDataRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 创建资源分组，资源分组支持将各类资源按照业务集中进行分组管理，可以从分组角度查看监控与告警信息，以提升运维效率。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 创建资源分组
     * @param {CreateResourceGroupRequestBody} createResourceGroupRequestBody **参数解释**： 创建资源分组，请求参数 **约束限制**： 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public createResourceGroup(createResourceGroupRequest?: CreateResourceGroupRequest): Promise<CreateResourceGroupResponse> {
        const options = ParamCreater().createResourceGroup(createResourceGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除一条告警规则。
     * 告警规则V1接口只支持配置监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[批量删除告警规则](BatchDeleteAlarmRules.xml)。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除告警规则
     * @param {string} alarmId **参数解释**： 告警规则ID，通过[[查询告警规则列表（推荐）](https://support.huaweicloud.com/api-ces/ListAlarmRules.html)](tag:hc)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/intl/zh-cn/api-ces/ListAlarmRules.html)](tag:hk)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/eu/api-ces/ListAlarmRules.html)](tag:hws_eu)[[查询告警规则列表（推荐）](ListAlarmRules.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)接口获取告警规则ID。 **约束限制**： 不涉及 **取值范围**： 以al开头，后跟22位由字母或数字组成的字符串。长度为24个字符。 **默认取值**： 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteAlarm(deleteAlarmRequest?: DeleteAlarmRequest): Promise<DeleteAlarmResponse> {
        const options = ParamCreater().deleteAlarm(deleteAlarmRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据ID删除自定义告警模板。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除自定义告警模板
     * @param {string} templateId **参数解释**： 自定义告警模板的ID，如：at1603330892378wkDm77y6B。 **约束限制**： 不涉及 **取值范围**： 以at开头，后跟字母、数字，长度最长为64 **默认取值**： 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteAlarmTemplate(deleteAlarmTemplateRequest?: DeleteAlarmTemplateRequest): Promise<DeleteAlarmTemplateResponse> {
        const options = ParamCreater().deleteAlarmTemplate(deleteAlarmTemplateRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 删除一条资源分组。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 删除资源分组
     * @param {string} groupId **参数解释**： 资源分组ID。 **约束限制**： 不涉及 **取值范围**： 以\&quot;rg\&quot;开头，后面跟着22个字母或数字。 **默认取值**： 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public deleteResourceGroup(deleteResourceGroupRequest?: DeleteResourceGroupRequest): Promise<DeleteResourceGroupResponse> {
        const options = ParamCreater().deleteResourceGroup(deleteResourceGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询告警历史列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询告警历史
     * @param {string} [groupId] **参数解释**： 当前资源所在分组信息。 **约束限制**： 不涉及 **取值范围**： 以rg开头，后跟22位由字母或数字组成的字符串，字符长度为24。 **默认取值**： 不涉及 
     * @param {string} [alarmId] **参数解释**： 告警规则ID，通过[[查询告警规则列表（推荐）](https://support.huaweicloud.com/api-ces/ListAlarmRules.html)](tag:hc)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/intl/zh-cn/api-ces/ListAlarmRules.html)](tag:hk)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/eu/api-ces/ListAlarmRules.html)](tag:hws_eu)[[查询告警规则列表（推荐）](ListAlarmRules.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)接口获取告警规则ID。 **约束限制**： 不涉及 **取值范围**： 以al开头，后跟22位由字母或数字组成的字符串，字符长度为24。 **默认取值**： 不涉及 
     * @param {string} [alarmName] **参数解释**： 告警规则名称。 **约束限制**： 不涉及 **取值范围**： 只能包含0-9/a-z/A-Z/_/-或汉字，长度为1~128个字符。 **默认取值**： 不涉及 
     * @param {'ok' | 'alarm' | 'insufficient_data' | 'invalid'} [alarmStatus] **参数解释**： 告警状态。 **约束限制**： 不涉及 **取值范围**： 枚举值 - ok：正常 - alarm：告警 - insufficient_data：数据不足 - invalid：已失效 **默认取值**： 不涉及 
     * @param {1 | 2 | 3 | 4} [alarmLevel] **参数解释**： 告警历史的告警级别，值为1,2,3,4。 **约束限制**： 不涉及 **取值范围**： 枚举值 - 1：紧急 - 2：重要 - 3：次要 - 4：提示 **默认取值**： 不涉及 
     * @param {string} [namespace] **参数解释**： 查询服务的命名空间，各服务命名空间请参阅[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 格式为service.item，如SYS.ECS（弹性云服务器）；service和item必须是字符串，必须以字母开头，只能包含0-9/a-z/A-Z/_。字符串的长度必须在3到32个字符之间。 **默认取值**： 不涉及 
     * @param {string} [from] **参数解释**： 通过时间筛选traces的起始时间(包括传入时间)，为timestamp。 **约束限制**： 不涉及 **取值范围**： 长度为1~13个字符。 **默认取值**： 不涉及 
     * @param {string} [to] **参数解释**： 通过时间筛选traces的终止时间(包括传入时间)，为timestamp。 **约束限制**： 不涉及 **取值范围**： 长度为1~13个字符。 **默认取值**： 不涉及 
     * @param {string} [start] **参数解释**： 分页查询时查询的起始位置，表示从第几条数据开始。 **约束限制**： 不涉及 **取值范围**： 大于等于0的整数。 **默认取值**： 0 
     * @param {string} [limit] **参数解释**： 本次查询的最大条目数。 **约束限制**： 不涉及 **取值范围**： 取值范围1~100。 **默认取值**： 100 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listAlarmHistories(listAlarmHistoriesRequest?: ListAlarmHistoriesRequest): Promise<ListAlarmHistoriesResponse> {
        const options = ParamCreater().listAlarmHistories(listAlarmHistoriesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询自定义告警模板列表。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询自定义告警模板列表
     * @param {string} [alarmTemplateId] **参数解释**： 自定义告警模板的ID，如：at1603330892378wkDm77y6B。 **约束限制**： 不涉及 **取值范围**： 以at开头，后跟字母、数字，长度最长为64 **默认取值**： 不涉及
     * @param {string} [namespace] **参数解释**： 自定义告警模板选择的资源类型。即命名空间，如弹性云服务器的资源命名空间为：SYS.ECS；各服务命名空间请参阅[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 格式为service.item，如SYS.ECS（弹性云服务器）；service和item必须是字符串，必须以字母开头，只能包含0-9/a-z/A-Z/_。字符串的长度必须在3到32个字符之间。 **默认取值**： 不涉及
     * @param {string} [dname] **参数解释**： 自定义告警模板选择的资源维度，如：弹性云服务器，则维度为instance_id，各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： 必须以字母开头，多维度用\&quot;,\&quot;分隔，只能包含0-9/a-z/A-Z/_/-，每个维度的最大长度为32。目前最大支持4个维度。字符串总最大长度为131。举例：单维度场景：instance_id；多维度场景：instance_id,disk。 **默认取值**： 不涉及
     * @param {string} [start] **参数解释**： 分页起始位置，值为告警模板的ID，如：at1603330892378wkDm77y6B。 **约束限制**： 不涉及 **取值范围**： 以at开头，后跟字母、数字，长度最长为64。 **默认取值**： 不涉及
     * @param {string} [limit] **参数解释**： 单次查询的条数限制，取值范围(0,100]，默认值为100， 用于限制结果数据条数。 **约束限制**： 不涉及 **取值范围**： 整数，最小值为1，最大值为100。 **默认取值**： 不涉及
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listAlarmTemplates(listAlarmTemplatesRequest?: ListAlarmTemplatesRequest): Promise<ListAlarmTemplatesResponse> {
        const options = ParamCreater().listAlarmTemplates(listAlarmTemplatesRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询告警规则列表，可以指定分页条件限制结果数量，可以指定排序规则。
     * 如果用本接口去查询多资源多策略的告警规则，也只能返回告警规则的某个策略，建议使用[查询告警规则列表（推荐）](ListAlarmRules.xml)。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询告警规则列表（V1）
     * @param {string} [start] **参数解释**： 分页起始值，内容为alarm_id。 **约束限制**： 不涉及 **取值范围**： 以al开头，后跟22位字母或数字。字符长度为24。 **默认取值**： 不涉及 
     * @param {number} [limit] **参数解释**： 用于限制结果数据条数。 **约束限制**： 不涉及 **取值范围**： 取值范围(0,100]。 **默认取值**： 默认值为100 
     * @param {string} [order] **参数解释**： 用于标识结果排序方法，按创建时间排序。 **约束限制**： 不涉及 **取值范围**： 枚举值 - asc：升序 - desc：降序 **默认取值**： desc 
     * @param {string} [enterpriseProjectId] **参数解释**： 企业项目ID，当查询所有企业项目时，配置为：all_granted_eps。 当需要查询某个企业项目时，配置为对应的企业项目ID，请参考获[[获取项目ID](https://support.huaweicloud.com/api-ces/ces_03_0061.html)](tag:hc)[[获取项目ID](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0061.html)](tag:hk)[[获取项目ID](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0061.html)](tag:hws_eu)[[获取项目ID](ces_03_0061.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 只能包含小写字母、数字、“-”、“_”，长度为36个字符。也可取值0或all_granted_eps。0：代表默认企业项目ID，all_granted_eps：代表所有企业项目ID。 **默认取值**： all_granted_eps 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listAlarms(listAlarmsRequest?: ListAlarmsRequest): Promise<ListAlarmsResponse> {
        const options = ParamCreater().listAlarms(listAlarmsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据事件监控名称，查询该事件发生的详细信息。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询某一事件监控详情
     * @param {string} eventName **参数解释**： 事件名称，输入自定义事件名称，或输入系统事件的事件ID。例如弹性云服务器的系统事件删除虚拟机，对应的event_name为deleteServer。各云服务支持的系统事件请参阅事件监控支持的事件说明[[支持事件的服务列表](https://support.huaweicloud.com/api-ces/ces_01_0054.html)](tag:hc)[[支持事件的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_01_0054.html)](tag:hk)[[支持事件的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_01_0054.html)](tag:hws_eu)[[支持事件的服务列表](ces_01_0054.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 长度为1~64个字符。 **默认取值**： 不涉及 
     * @param {'EVENT.SYS' | 'EVENT.CUSTOM'} eventType **参数解释**： 事件类型。 **约束限制**： 不涉及 **取值范围**： - EVENT.SYS：系统事件。 - EVENT.CUSTOM：自定义事件。 **默认取值**： 不涉及 
     * @param {'SUB_EVENT.OPS' | 'SUB_EVENT.PLAN' | 'SUB_EVENT.CUSTOM'} [subEventType] **参数解释**： 事件子类。 **约束限制**： 当事件类型为系统事件时，参数值为SUB_EVENT.OPS或SUB_EVENT.PLAN。 当事件类型为自定义事件时，参数值为SUB_EVENT.CUSTOM。 **取值范围**： - SUB_EVENT.OPS: 运维事件 - SUB_EVENT.PLAN: 计划事件 - SUB_EVENT.CUSTOM: 自定义事件 **默认取值**： 不涉及 
     * @param {string} [eventSource] **参数解释**： 事件来源。 如果是自定义事件，参数值格式为service.item，如SYS.ECS（弹性云服务器），用户根据需要自行配置，中间使用“.”符号隔开。 如果是系统事件，事件来源为云服务的命名空间，各云服务的命名空间请参阅事件监控支持的事件说明[[支持事件的服务列表](https://support.huaweicloud.com/api-ces/ces_01_0054.html)](tag:hc)[[支持事件的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_01_0054.html)](tag:hk)[[支持事件的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_01_0054.html)](tag:hws_eu)[[支持事件的服务列表](ces_01_0054.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 长度为[0,32]个字符。 正则匹配：以字母开头，中间有一个点，包含字母、数字、下划线的字符串。 **默认取值**： 不涉及 
     * @param {'Critical' | 'Major' | 'Info' | 'Minor'} [eventLevel] **参数解释**： 事件的严重级别，用于标识事件的严重程度。 **约束限制**： 不涉及 **取值范围**： - Critical: 紧急 - Major: 重要 - Minor: 次要 - Info: 提示 **默认取值**： 不涉及 
     * @param {string} [eventUser] **参数解释**： 上报事件监控数据时用户的名称，也可为projectID。 **约束限制**： 不涉及 **取值范围**： 长度为[0,64]个字符。 正则匹配：由零个或多个字母、数字、下划线、横线、斜杠、空格、@ 符号或点号组成的字符串。 **默认取值**： 不涉及 
     * @param {'normal' | 'warning' | 'incident'} [eventState] **参数解释**： 事件的发生状态，用于标识事件影响程度。 **约束限制**： 不涉及 **取值范围**： - normal: 正常 - warning: 警告 - incident: 故障 **默认取值**： 不涉及 
     * @param {number} [from] **参数解释**： 查询数据起始时间，UNIX时间戳，单位毫秒。例如：1605952700911。 **约束限制**： 不涉及 **取值范围**： 毫秒级时间戳，范围为[0,9999999999999] **默认取值**： 不涉及 
     * @param {number} [to] **参数解释**： 查询数据截止时间，UNIX时间戳，单位毫秒。 **约束限制**： 其中from必须小于to。 **取值范围**： 毫秒级时间戳，范围为[0,9999999999999] **默认取值**： 不涉及 
     * @param {number} [start] **参数解释**： 分页起始值。 **约束限制**： 不涉及 **取值范围**： 不涉及 **默认取值**： 0 
     * @param {number} [limit] **参数解释**： 单次查询的条数限制，用于限制结果数据条数。 **约束限制**： 不涉及 **取值范围**： 大小为1~100的整数 **默认取值**： 100 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listEventDetail(listEventDetailRequest?: ListEventDetailRequest): Promise<ListEventDetailResponse> {
        const options = ParamCreater().listEventDetail(listEventDetailRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询事件监控列表，包括系统事件和自定义事件。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询事件监控列表
     * @param {'EVENT.SYS' | 'EVENT.CUSTOM'} [eventType] **参数解释**： 事件类型 **约束限制**： 不涉及 **取值范围**： - EVENT.SYS 系统事件 - EVENT.CUSTOM 自定义事件 **默认取值**： 不涉及 
     * @param {'SUB_EVENT.OPS' | 'SUB_EVENT.PLAN' | 'SUB_EVENT.CUSTOM'} [subEventType] **参数解释**： 事件子类型 **约束限制**： 当事件类型为系统事件时，参数值为SUB_EVENT.OPS或SUB_EVENT.PLAN。 当事件类型为自定义事件时，参数值为SUB_EVENT.CUSTOM。 **取值范围**： - SUB_EVENT.OPS：运维事件 - SUB_EVENT.PLAN：计划事件 - SUB_EVENT.CUSTOM：自定义事件 **默认取值**： 不涉及 
     * @param {string} [eventName] **参数解释**： 事件名称，输入自定义事件名称，或输入系统事件的事件ID。例如弹性云服务器的系统事件删除虚拟机，对应的event_name为deleteServer。各云服务支持的系统事件请参阅事件监控支持的事件说明[[支持事件的服务列表](https://support.huaweicloud.com/api-ces/ces_01_0054.html)](tag:hc)[[支持事件的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_01_0054.html)](tag:hk)[[支持事件的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_01_0054.html)](tag:hws_eu)[[支持事件的服务列表](ces_01_0054.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（_），长度为1~64个字符。 **默认取值**： 不涉及 
     * @param {number} [from] **参数解释**： 查询数据起始时间，UNIX时间戳，单位毫秒。 例如：当起始时间是2025-01-01 01:00:00时，传入1735664400000。 **约束限制**： 不涉及 **取值范围**： 毫秒级时间戳，范围为[0,9999999999999]。 **默认取值**： 不涉及 
     * @param {number} [to] **参数解释**： 查询数据截止时间，UNIX时间戳，单位毫秒。 例如：当起始时间是2025-01-01 01:10:00时，传入1735665000000。 **约束限制**： from必须小于to。 **取值范围**： 毫秒级时间戳，范围为[0,9999999999999]。 **默认取值**： 不涉及 
     * @param {string} [start] **参数解释**： 分页起始值 **约束限制**： 不涉及 **取值范围**： 非负整数 **默认取值**： 0 
     * @param {number} [limit] **参数解释**： 单次查询的条数限制 **约束限制**： 不涉及 **取值范围**： 条数限制为1~100 **默认取值**： 100 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listEvents(listEventsRequest?: ListEventsRequest): Promise<ListEventsResponse> {
        const options = ParamCreater().listEvents(listEventsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询系统当前可监控指标列表，可以指定指标命名空间、指标名称、维度、排序方式，起始记录和最大记录条数过滤查询结果。
     * 
     * 须知：
     * 云服务资源删除后，会保留3个小时的数据缓存，在3小时之内还能查到资源对应的监控指标，属于正常现象。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询指标列表
     * @param {string} [namespace] **参数解释**： 服务命名空间，样例：弹性云服务器的命名空间为SYS.ECS。 各服务命名空间请参阅[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 格式为service.item，如SYS.ECS（弹性云服务器），service和item以点号拼接组成。 service和item必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（_），长度为3~32个字符。 **默认取值**： 不涉及 
     * @param {string} [metricName] **参数解释**： 资源的监控指标名称，样例：弹性云服务器监控指标中的cpu_util。 各服务资源的指标名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： 必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（_）、连字符 （-），长度为1~96个字符。 **默认取值**： 不涉及 
     * @param {string} [dim0] **参数解释**： 指标的第一个维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： dim.0&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} [dim1] **参数解释**： 指标的第二个维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： dim.1&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} [dim2] **参数解释**： 指标的第三个维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： dim.2&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} [dim3] **参数解释**： 指标的第四个维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： dim.3&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} [start] **参数解释**： 分页起始值，格式为：namespace.metric_name.key:value 例如：start&#x3D;SYS.ECS.cpu_util.instance_id:d9112af5-6913-4f3b-bd0a-3f96711e004d **约束限制**： 不涉及 **取值范围**： 首次传空字符串，后续请求传递上一页返回值内的marker字段，作为下一页请求的分页起始值 **默认取值**： 不涉及 
     * @param {number} [limit] **参数解释**： 单次查询的条数限制 **约束限制**： 不涉及 **取值范围**： 条数限制为1~1000 **默认取值**： 1000 
     * @param {'asc' | 'desc'} [order] **参数解释**： 用于标识结果的排序方法 **约束限制**： 不涉及 **取值范围**： - asc 升序 - desc 降序 **默认取值**： asc 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listMetrics(listMetricsRequest?: ListMetricsRequest): Promise<ListMetricsResponse> {
        const options = ParamCreater().listMetrics(listMetricsRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询所创建的所有资源分组。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询所有资源分组
     * @param {string} [groupName] **参数解释**： 资源分组名称。 **约束限制**： 不涉及 **取值范围**： 包含字母、数字、_、-或汉字，长度为1~128个字符。 **默认取值**： 不涉及 
     * @param {string} [groupId] **参数解释**： 资源分组ID。 **约束限制**： 不涉及 **取值范围**： 以\&quot;rg\&quot;开头，后面跟着22个字母或数字。 **默认取值**： 不涉及 
     * @param {'health' | 'unhealth' | 'no_alarm_rule'} [status] **参数解释**： 资源分组健康状态。 **约束限制**： 不涉及 **取值范围**： - health: 表示无告警 - unhealth: 表示告警中 - no_alarm_rule: 表示未设置告警规则 **默认取值**： 不涉及 
     * @param {number} [start] **参数解释**： 分页起始值。 **约束限制**： 不涉及 **取值范围**： 在0~9999999区间内。 **默认取值**： 0 
     * @param {number} [limit] **参数解释**： 单次查询的条数限制。 **约束限制**： 不涉及 **取值范围**： 在1~100区间内。 **默认取值**： 100 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listResourceGroup(listResourceGroupRequest?: ListResourceGroupRequest): Promise<ListResourceGroupResponse> {
        const options = ParamCreater().listResourceGroup(listResourceGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据告警ID查询告警规则信息。
     * 告警规则V1接口只支持查询监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[查询告警规则列表（推荐）](ListAlarmRules.xml)、[查询告警规则资源列表](ListAlarmRuleResources.xml)。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询单条告警规则信息
     * @param {string} alarmId **参数解释**： 告警规则ID，通过[[查询告警规则列表（推荐）](https://support.huaweicloud.com/api-ces/ListAlarmRules.html)](tag:hc)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/intl/zh-cn/api-ces/ListAlarmRules.html)](tag:hk)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/eu/api-ces/ListAlarmRules.html)](tag:hws_eu)[[查询告警规则列表（推荐）](ListAlarmRules.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)接口获取告警规则ID。 **约束限制**： 不涉及 **取值范围**： 以al开头，后跟22位由字母或数字组成的字符串。长度为24个字符。 **默认取值**： 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showAlarm(showAlarmRequest?: ShowAlarmRequest): Promise<ShowAlarmResponse> {
        const options = ParamCreater().showAlarm(showAlarmRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询指定时间范围指定事件类型的主机配置数据，可以通过参数指定需要查询的数据维度。注意：该接口提供给HANA场景下SAP Monitor查询主机配置数据，其他场景下查不到主机配置数据。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询主机配置数据
     * @param {string} namespace **参数解释**： 服务命名空间，样例：弹性云服务器的命名空间为SYS.ECS。 各服务命名空间请参阅[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 格式为service.item，如SYS.ECS（弹性云服务器），service和item以点号拼接组成。 service和item必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_），长度为3~32个字符。 **默认取值**： 不涉及 
     * @param {string} dim0 **参数解释**： 指标的第一层维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： dim.0&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} type **参数解释**： 事件类型 **约束限制**： 不涉及 **取值范围**： 必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~64个字符。 **默认取值**： 不涉及 
     * @param {number} from **参数解释**： 查询数据起始时间，UNIX时间戳，单位毫秒 **约束限制**： 不涉及 **取值范围**： 毫秒级时间戳，范围为[1000000000000,9999999999999] **默认取值**： 不涉及 
     * @param {number} to **参数解释**： 查询数据截止时间,UNIX时间戳，单位毫秒 **约束限制**： from必须小于to **取值范围**： 毫秒级时间戳，范围为[1000000000000,9999999999999] **默认取值**： 不涉及 
     * @param {string} [dim1] **参数解释**： 指标的第二层维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： dim.1&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} [dim2] **参数解释**： 指标的第三层维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档 **约束限制**： 不涉及 **取值范围**： dim.2&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} [dim3] **参数解释**： 指标的第四层维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档 **约束限制**： 不涉及 **取值范围**： dim.3&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showEventData(showEventDataRequest?: ShowEventDataRequest): Promise<ShowEventDataResponse> {
        const options = ParamCreater().showEventData(showEventDataRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询指定时间范围指定指标的指定粒度的监控数据，可以通过参数指定需要查询的数据维度。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询监控数据
     * @param {string} namespace **参数解释**： 服务命名空间，样例：弹性云服务器的命名空间为SYS.ECS。 各服务命名空间请参阅[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 不涉及 **取值范围**： 格式为service.item，如SYS.ECS（弹性云服务器），service和item以点号拼接组成。 service和item必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_），长度为3~32个字符。 **默认取值**： 不涉及 
     * @param {string} metricName **参数解释**： 资源的监控指标名称，样例：弹性云服务器监控指标中的cpu_util。 各服务资源的指标名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档 **约束限制**： 不涉及 **取值范围**： 必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符 （-），长度为1~96个字符。 **默认取值**： 不涉及 
     * @param {string} dim0 **参数解释**： 指标的第一层维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： dim.0&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（\\-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {'average' | 'variance' | 'min' | 'max' | 'sum'} filter **参数解释**： 聚合方式 **约束限制**： 不涉及 **取值范围**： - average 平均值 - variance 方差 - min 最小值 - max 最大值 - sum 求和值 **默认取值**： 不涉及 
     * @param {1 | 60 | 300 | 1200 | 3600 | 14400 | 86400} period **参数解释**： 监控数据的聚合粒度，聚合解释可查看：“[[聚合含义](https://support.huaweicloud.com/ces_faq/ces_faq_0009.html)](tag:hc)[[聚合含义](https://support.huaweicloud.com/intl/zh-cn/ces_faq/ces_faq_0009.html)](tag:hk)[[聚合含义](https://support.huaweicloud.com/eu/ces_faq/ces_faq_0009.html)](tag:hws_eu)[[聚合含义](https://docs.otc.t-systems.com/usermanual/ces/ces_faq_0009.html)](tag:dt,dt_test)[《云监控服务用户指南》中“什么是聚合？”章节](tag:ax,cmcc,ctc,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)”。  **约束限制**： 不涉及  **取值范围**： - 1：监控资源的实时数据。 - 60：聚合1分钟粒度数据，表示1分钟一个数据点。 - 300：聚合5分钟粒度数据，表示5分钟一个数据点。 - 1200：聚合20分钟粒度数据，表示20分钟一个数据点。 - 3600：聚合1小时粒度数据，表示1小时一个数据点。 - 14400：聚合4小时粒度数据，表示4小时一个数据点。 - 86400：聚合1天粒度数据，表示1天一个数据点。  **默认取值**： 不涉及 
     * @param {number} from **参数解释**： 查询数据起始时间，UNIX时间戳，单位毫秒。建议from的值相对于当前时间向前偏移至少1个周期。由于聚合运算的过程是将一个聚合周期范围内的数据点聚合到周期起始边界上，如果将from和to的范围设置在聚合周期内，会因为聚合未完成而造成查询数据为空，所以建议from参数相对于当前时间向前偏移至少1个周期。以5分钟聚合周期为例：假设当前时间点为10:35，10:30~10:35之间的原始数据会被聚合到10:30这个点上，所以查询5分钟数据点时from参数应为10:30或之前。云监控会根据所选择的聚合粒度向前取整from参数；如：1607146998177。 **约束限制**： 不涉及 **取值范围**： 毫秒级时间戳，范围为[0,9999999999999]。 **默认取值**： 不涉及 
     * @param {number} to **参数解释**： 查询数据截止时间UNIX时间戳，单位毫秒 **约束限制**： from必须小于to **取值范围**： 毫秒级时间戳，范围为[0,9999999999999] **默认取值**： 不涉及 
     * @param {string} [dim1] **参数解释**： 指标的第二层维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 不涉及 **取值范围**： dim.1&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} [dim2] **参数解释**： 指标的第三层维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档 **约束限制**： 不涉及 **取值范围**： dim.2&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {string} [dim3] **参数解释**： 指标的第四层维度，目前最多支持4个维度，维度格式为dim.{i}&#x3D;key,value。样例：instance_id,6f3c6f91-4b24-4e1b-b7d1-a94ac1cb011d 各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档 **约束限制**： 不涉及 **取值范围**： dim.3&#x3D;key,value，由key、value以逗号拼接组成。 key必须以字母（大写或小写）开头，后面可以跟零个或多个字母（大写或小写）、数字、下划线（\\_）、连字符（-），长度为1~32个字符。 value由多个字母（大写或小写）、数字、下划线（\\_）、连字符（-）、点（.）、斜杠（/）、井号（#）、英文左括号（(）、英文右括号（)）组合而成，首个字符。可以包含星号（*），但不能以连字符（-）开头，长度为1~256个字符。 **默认取值**： 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showMetricData(showMetricDataRequest?: ShowMetricDataRequest): Promise<ShowMetricDataResponse> {
        const options = ParamCreater().showMetricData(showMetricDataRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询用户可以创建的资源配额总数及当前使用量，当前仅有告警规则一种资源类型。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询配额
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showQuotas(showQuotasRequest?: ShowQuotasRequest): Promise<ShowQuotasResponse> {
        const options = ParamCreater().showQuotas();

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 根据资源分组ID查询资源分组下的资源。此接口已过时，建议使用v2接口 [查询资源分组下指定服务类别特定维度的资源列表](ListResourceGroupsServicesResources.xml)。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询资源分组下的资源
     * @param {string} groupId **参数解释**： 资源分组ID，用于唯一标识一个资源分组。 通过[[查询资源分组列表](https://support.huaweicloud.com/api-ces/ListResourceGroups.html)](tag:hc)[[查询资源分组列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ListResourceGroups.html)](tag:hk)[[查询资源分组列表](https://support.huaweicloud.com/eu/api-ces/ListResourceGroups.html)](tag:hws_eu)[[查询资源分组列表](ListResourceGroups.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)接口获取资源分组ID。 **约束限制**： 不涉及 **取值范围**： 以\&quot;rg\&quot;开头，后面跟着22个字母或数字。 **默认取值**： 不涉及
     * @param {'health' | 'unhealth' | 'no_alarm_rule'} [status] **参数解释**： 资源分组健康状态。 **约束限制**： 不涉及 **取值范围**： - health: 表示无告警。 - unhealth: 表示告警中。 - no_alarm_rule: 表示未设置告警规则。 **默认取值**： 不涉及
     * @param {string} [namespace] **参数解释**： 资源类型，即命名空间，如弹性云服务器的资源命名空间为：SYS.ECS；各服务命名空间请参阅[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)。 **约束限制**： 需要和dname配合使用。 **取值范围**： 格式为service.item，如SYS.ECS（弹性云服务器）；service和item必须是字符串，必须以字母开头，只能包含0-9/a-z/A-Z/_。字符串的长度为3~32个字符。 **默认取值**： 不涉及
     * @param {string} [dname] **参数解释**： 资源维度，需结合参数namespace一起使用，如：弹性云服务器，则维度为instance_id，各服务资源的维度名称，请参阅具体云服务的文档。您可以直接从[[支持监控的服务列表](https://support.huaweicloud.com/api-ces/ces_03_0059.html)](tag:hc)[[支持监控的服务列表](https://support.huaweicloud.com/intl/zh-cn/api-ces/ces_03_0059.html)](tag:hk)[[支持监控的服务列表](https://support.huaweicloud.com/eu/en-us/api-ces/ces_03_0059.html)](tag:hws_eu)[[支持监控的服务列表](ces_03_0059.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)页面导航至相应文档。 **约束限制**： 需要和namespace配合使用。 **取值范围**： 包含字母、数字、_、-、/、#、\\或括号，长度为1~131个字符。 **默认取值**： 不涉及
     * @param {string} [start] **参数解释**： 分页起始值 **约束限制**： 不涉及 **取值范围**： 0~9999999 **默认取值**： 0
     * @param {string} [limit] **参数解释**： 单次查询的条数限制 **约束限制**： 不涉及 **取值范围**： 1~100 **默认取值**： 100
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showResourceGroup(showResourceGroupRequest?: ShowResourceGroupRequest): Promise<ShowResourceGroupResponse> {
        const options = ParamCreater().showResourceGroup(showResourceGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 修改告警规则。
     * 告警规则V1接口只支持配置监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[批量增加告警规则资源](AddAlarmRuleResources.xml)、[批量删除告警规则资源](DeleteAlarmRuleResources.xml)和[修改告警规则策略(全量修改)](UpdateAlarmRulePolicies.xml)。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 修改告警规则
     * @param {string} alarmId **参数解释**： 告警规则ID，通过[[查询告警规则列表（推荐）](https://support.huaweicloud.com/api-ces/ListAlarmRules.html)](tag:hc)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/intl/zh-cn/api-ces/ListAlarmRules.html)](tag:hk)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/eu/api-ces/ListAlarmRules.html)](tag:hws_eu)[[查询告警规则列表（推荐）](ListAlarmRules.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)接口获取告警规则ID。 **约束限制**： 不涉及 **取值范围**： 以al开头，后跟22位由字母或数字组成的字符串。长度为24个字符。 **默认取值**： 不涉及 
     * @param {UpdateAlarmRequestBody} updateAlarmRequestBody 请求参数。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateAlarm(updateAlarmRequest?: UpdateAlarmRequest): Promise<UpdateAlarmResponse> {
        const options = ParamCreater().updateAlarm(updateAlarmRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 启动或停止一条告警规则。
     * 告警规则V1接口只支持配置监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[批量启停告警规则](BatchEnableAlarmRules.xml)。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 启停告警规则
     * @param {string} alarmId **参数解释**： 告警规则ID，通过[[查询告警规则列表（推荐）](https://support.huaweicloud.com/api-ces/ListAlarmRules.html)](tag:hc)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/intl/zh-cn/api-ces/ListAlarmRules.html)](tag:hk)[[查询告警规则列表（推荐）](https://support.huaweicloud.com/eu/api-ces/ListAlarmRules.html)](tag:hws_eu)[[查询告警规则列表（推荐）](ListAlarmRules.xml)](tag:ax,cmcc,ctc,dt,dt_test,hcso_dt,fcs,fcs_vm,mix,g42,hk_g42,hk_sbc,hk_tm,hk_vdf,hws_ocb,ocb,sbc,srg)接口获取告警规则ID。 **约束限制**： 不涉及 **取值范围**： 以al开头，后跟22位由字母或数字组成的字符串。长度为24个字符。 **默认取值**： 不涉及 
     * @param {UpdateAlarmActionRequestBody} updateAlarmActionRequestBody 请求参数。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateAlarmAction(updateAlarmActionRequest?: UpdateAlarmActionRequest): Promise<UpdateAlarmActionResponse> {
        const options = ParamCreater().updateAlarmAction(updateAlarmActionRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 更新自定义告警模板。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 更新自定义告警模板
     * @param {string} templateId **参数解释**： 需要更新的自定义告警模板ID，如：at1603330892378wkDm77y6B。 **约束限制**： 不涉及 **取值范围**： 以at开头，后跟字母、数字，长度最长为64。 **默认取值**： 不涉及 
     * @param {UpdateAlarmTemplateRequestBody} updateAlarmTemplateRequestBody 创建自定义告警模板，请求参数。
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateAlarmTemplate(updateAlarmTemplateRequest?: UpdateAlarmTemplateRequest): Promise<UpdateAlarmTemplateResponse> {
        const options = ParamCreater().updateAlarmTemplate(updateAlarmTemplateRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 更新资源分组，资源分组支持将各类资源按照业务集中进行分组管理，可以从分组角度查看监控与告警信息，以提升运维效率。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 更新资源分组
     * @param {string} groupId **参数解释**: 资源分组ID **约束限制**: 不涉及 **取值范围**: 以rg开头，后跟22位由字母或数字组成的字符串 **默认取值**: 不涉及 
     * @param {UpdateResourceGroupRequestBody} updateResourceGroupRequestBody **参数解释**: 创建资源分组，请求参数。 **约束限制**: 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public updateResourceGroup(updateResourceGroupRequest?: UpdateResourceGroupRequest): Promise<UpdateResourceGroupResponse> {
        const options = ParamCreater().updateResourceGroup(updateResourceGroupRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询云监控支持的API所有版本号。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询API所有版本
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public listAllVersion(listAllVersionRequest?: ListAllVersionRequest): Promise<ListAllVersionResponse> {
        const options = ParamCreater().listAllVersion();

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }

    /**
     * 查询云监控API指定版本号。
     * 
     * Please refer to HUAWEI cloud API Explorer for details.
     *
     * @summary 查询API指定版本号
     * @param {string} apiVersion **参数解释**： API版本号。 **约束限制**： 不涉及 **取值范围**： 长度为0到10的字符串，例如:V1.0。 **默认取值**： 不涉及 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     */
    public showSpecificVersion(showSpecificVersionRequest?: ShowSpecificVersionRequest): Promise<ShowSpecificVersionResponse> {
        const options = ParamCreater().showSpecificVersion(showSpecificVersionRequest);

         // @ts-ignore
        options['responseHeaders'] = [''];

        return this.hcClient.sendRequest(options);
    }
}

export const ParamCreater = function () {
    return {
    
        /**
         * 批量查询指定时间范围内指定指标的指定粒度的监控数据，目前最多支持500指标的批量查询。 对于不同的period取值和查询的指标数量，默认的最大查询区间(to-from)不同。 规则为\&quot;指标数量*(to-from)/监控周期&lt;&#x3D;3000\&quot;，若超出阈值，会自动调整from以满足规则。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        batchListMetricData(batchListMetricDataRequest?: BatchListMetricDataRequest) {
            const options = {
                method: "POST",
                url: "/V1.0/{project_id}/batch-query-metric-data",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (batchListMetricDataRequest !== null && batchListMetricDataRequest !== undefined) {
                if (batchListMetricDataRequest instanceof BatchListMetricDataRequest) {
                    body = batchListMetricDataRequest.body
                } else {
                    body = batchListMetricDataRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建一条告警规则。
         * 告警规则V1接口只支持配置监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[创建告警规则（推荐）](CreateAlarmRules.xml)。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createAlarm(createAlarmRequest?: CreateAlarmRequest) {
            const options = {
                method: "POST",
                url: "/V1.0/{project_id}/alarms",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (createAlarmRequest !== null && createAlarmRequest !== undefined) {
                if (createAlarmRequest instanceof CreateAlarmRequest) {
                    body = createAlarmRequest.body
                } else {
                    body = createAlarmRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建自定义告警模板。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createAlarmTemplate(createAlarmTemplateRequest?: CreateAlarmTemplateRequest) {
            const options = {
                method: "POST",
                url: "/V1.0/{project_id}/alarm-template",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (createAlarmTemplateRequest !== null && createAlarmTemplateRequest !== undefined) {
                if (createAlarmTemplateRequest instanceof CreateAlarmTemplateRequest) {
                    body = createAlarmTemplateRequest.body
                } else {
                    body = createAlarmTemplateRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 上报自定义事件。事件的time、project_id、event_source、event_name、event_type、sub_event_type、event_state、event_level、event_user、resource_id、resource_name字段相同时，则视为同一条事件。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createEvents(createEventsRequest?: CreateEventsRequest) {
            const options = {
                method: "POST",
                url: "/V1.0/{project_id}/events",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (createEventsRequest !== null && createEventsRequest !== undefined) {
                if (createEventsRequest instanceof CreateEventsRequest) {
                    body = createEventsRequest.body
                } else {
                    body = createEventsRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 添加一条或多条指标监控数据。约束与限制：
         * 1. 单次POST请求消息体大小不能超过512KB，否则请求会被服务端拒绝。
         * 2. POST请求发送周期应小于最小聚合周期，否则会出现聚合数据点不连续。例如：聚合周期为5分钟，发送周期为7分钟，则5分钟情况的聚合数据会出现每10分钟才出现一个点。
         * 3. POST请求体中数据收集时间（collect_time）的值必须从当前时间的前三天到当前时间后的十分钟之内某一时间，如果不在这个范围内，则不允许插入指标数据。
         * 4. 如果指标上报时间（即调用指标上报接口的时间）与数据收集时间（collect_time）之间的延迟超过10分钟，CES在聚合数据时会丢弃此指标数据。您只能查看近2天的原始指标数据，聚合数据中不会显示这些延迟上报的指标。例如，14:20:00调用CES接口上报数据，请求体中的collect_time字段为14:05:00，表示延迟上报了15分钟。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createMetricData(createMetricDataRequest?: CreateMetricDataRequest) {
            const options = {
                method: "POST",
                url: "/V1.0/{project_id}/metric-data",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (createMetricDataRequest !== null && createMetricDataRequest !== undefined) {
                if (createMetricDataRequest instanceof CreateMetricDataRequest) {
                    body = createMetricDataRequest.body
                } else {
                    body = createMetricDataRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 创建资源分组，资源分组支持将各类资源按照业务集中进行分组管理，可以从分组角度查看监控与告警信息，以提升运维效率。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        createResourceGroup(createResourceGroupRequest?: CreateResourceGroupRequest) {
            const options = {
                method: "POST",
                url: "/V1.0/{project_id}/resource-groups",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;

            if (createResourceGroupRequest !== null && createResourceGroupRequest !== undefined) {
                if (createResourceGroupRequest instanceof CreateResourceGroupRequest) {
                    body = createResourceGroupRequest.body
                } else {
                    body = createResourceGroupRequest['body'];
                }
            }

        
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除一条告警规则。
         * 告警规则V1接口只支持配置监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[批量删除告警规则](BatchDeleteAlarmRules.xml)。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteAlarm(deleteAlarmRequest?: DeleteAlarmRequest) {
            const options = {
                method: "DELETE",
                url: "/V1.0/{project_id}/alarms/{alarm_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let alarmId;

            if (deleteAlarmRequest !== null && deleteAlarmRequest !== undefined) {
                if (deleteAlarmRequest instanceof DeleteAlarmRequest) {
                    alarmId = deleteAlarmRequest.alarmId;
                } else {
                    alarmId = deleteAlarmRequest['alarm_id'];
                }
            }

        
            if (alarmId === null || alarmId === undefined) {
            throw new RequiredError('alarmId','Required parameter alarmId was null or undefined when calling deleteAlarm.');
            }

            options.pathParams = { 'alarm_id': alarmId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据ID删除自定义告警模板。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteAlarmTemplate(deleteAlarmTemplateRequest?: DeleteAlarmTemplateRequest) {
            const options = {
                method: "DELETE",
                url: "/V1.0/{project_id}/alarm-template/{template_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let templateId;

            if (deleteAlarmTemplateRequest !== null && deleteAlarmTemplateRequest !== undefined) {
                if (deleteAlarmTemplateRequest instanceof DeleteAlarmTemplateRequest) {
                    templateId = deleteAlarmTemplateRequest.templateId;
                } else {
                    templateId = deleteAlarmTemplateRequest['template_id'];
                }
            }

        
            if (templateId === null || templateId === undefined) {
            throw new RequiredError('templateId','Required parameter templateId was null or undefined when calling deleteAlarmTemplate.');
            }

            options.pathParams = { 'template_id': templateId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 删除一条资源分组。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        deleteResourceGroup(deleteResourceGroupRequest?: DeleteResourceGroupRequest) {
            const options = {
                method: "DELETE",
                url: "/V1.0/{project_id}/resource-groups/{group_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let groupId;

            if (deleteResourceGroupRequest !== null && deleteResourceGroupRequest !== undefined) {
                if (deleteResourceGroupRequest instanceof DeleteResourceGroupRequest) {
                    groupId = deleteResourceGroupRequest.groupId;
                } else {
                    groupId = deleteResourceGroupRequest['group_id'];
                }
            }

        
            if (groupId === null || groupId === undefined) {
            throw new RequiredError('groupId','Required parameter groupId was null or undefined when calling deleteResourceGroup.');
            }

            options.pathParams = { 'group_id': groupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询告警历史列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listAlarmHistories(listAlarmHistoriesRequest?: ListAlarmHistoriesRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/alarm-histories",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let groupId;
            
            let alarmId;
            
            let alarmName;
            
            let alarmStatus;
            
            let alarmLevel;
            
            let namespace;
            
            let from;
            
            let to;
            
            let start;
            
            let limit;

            if (listAlarmHistoriesRequest !== null && listAlarmHistoriesRequest !== undefined) {
                if (listAlarmHistoriesRequest instanceof ListAlarmHistoriesRequest) {
                    groupId = listAlarmHistoriesRequest.groupId;
                    alarmId = listAlarmHistoriesRequest.alarmId;
                    alarmName = listAlarmHistoriesRequest.alarmName;
                    alarmStatus = listAlarmHistoriesRequest.alarmStatus;
                    alarmLevel = listAlarmHistoriesRequest.alarmLevel;
                    namespace = listAlarmHistoriesRequest.namespace;
                    from = listAlarmHistoriesRequest.from;
                    to = listAlarmHistoriesRequest.to;
                    start = listAlarmHistoriesRequest.start;
                    limit = listAlarmHistoriesRequest.limit;
                } else {
                    groupId = listAlarmHistoriesRequest['group_id'];
                    alarmId = listAlarmHistoriesRequest['alarm_id'];
                    alarmName = listAlarmHistoriesRequest['alarm_name'];
                    alarmStatus = listAlarmHistoriesRequest['alarm_status'];
                    alarmLevel = listAlarmHistoriesRequest['alarm_level'];
                    namespace = listAlarmHistoriesRequest['namespace'];
                    from = listAlarmHistoriesRequest['from'];
                    to = listAlarmHistoriesRequest['to'];
                    start = listAlarmHistoriesRequest['start'];
                    limit = listAlarmHistoriesRequest['limit'];
                }
            }

        
            if (groupId !== null && groupId !== undefined) {
                localVarQueryParameter['group_id'] = groupId;
            }
            if (alarmId !== null && alarmId !== undefined) {
                localVarQueryParameter['alarm_id'] = alarmId;
            }
            if (alarmName !== null && alarmName !== undefined) {
                localVarQueryParameter['alarm_name'] = alarmName;
            }
            if (alarmStatus !== null && alarmStatus !== undefined) {
                localVarQueryParameter['alarm_status'] = alarmStatus;
            }
            if (alarmLevel !== null && alarmLevel !== undefined) {
                localVarQueryParameter['alarm_level'] = alarmLevel;
            }
            if (namespace !== null && namespace !== undefined) {
                localVarQueryParameter['namespace'] = namespace;
            }
            if (from !== null && from !== undefined) {
                localVarQueryParameter['from'] = from;
            }
            if (to !== null && to !== undefined) {
                localVarQueryParameter['to'] = to;
            }
            if (start !== null && start !== undefined) {
                localVarQueryParameter['start'] = start;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询自定义告警模板列表。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listAlarmTemplates(listAlarmTemplatesRequest?: ListAlarmTemplatesRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/alarm-template",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let alarmTemplateId;
            
            let namespace;
            
            let dname;
            
            let start;
            
            let limit;

            if (listAlarmTemplatesRequest !== null && listAlarmTemplatesRequest !== undefined) {
                if (listAlarmTemplatesRequest instanceof ListAlarmTemplatesRequest) {
                    alarmTemplateId = listAlarmTemplatesRequest.alarmTemplateId;
                    namespace = listAlarmTemplatesRequest.namespace;
                    dname = listAlarmTemplatesRequest.dname;
                    start = listAlarmTemplatesRequest.start;
                    limit = listAlarmTemplatesRequest.limit;
                } else {
                    alarmTemplateId = listAlarmTemplatesRequest['alarmTemplateId'];
                    namespace = listAlarmTemplatesRequest['namespace'];
                    dname = listAlarmTemplatesRequest['dname'];
                    start = listAlarmTemplatesRequest['start'];
                    limit = listAlarmTemplatesRequest['limit'];
                }
            }

        
            if (alarmTemplateId !== null && alarmTemplateId !== undefined) {
                localVarQueryParameter['alarmTemplateId'] = alarmTemplateId;
            }
            if (namespace !== null && namespace !== undefined) {
                localVarQueryParameter['namespace'] = namespace;
            }
            if (dname !== null && dname !== undefined) {
                localVarQueryParameter['dname'] = dname;
            }
            if (start !== null && start !== undefined) {
                localVarQueryParameter['start'] = start;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询告警规则列表，可以指定分页条件限制结果数量，可以指定排序规则。
         * 如果用本接口去查询多资源多策略的告警规则，也只能返回告警规则的某个策略，建议使用[查询告警规则列表（推荐）](ListAlarmRules.xml)。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listAlarms(listAlarmsRequest?: ListAlarmsRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/alarms",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let start;
            
            let limit;
            
            let order;
            
            let enterpriseProjectId;

            if (listAlarmsRequest !== null && listAlarmsRequest !== undefined) {
                if (listAlarmsRequest instanceof ListAlarmsRequest) {
                    start = listAlarmsRequest.start;
                    limit = listAlarmsRequest.limit;
                    order = listAlarmsRequest.order;
                    enterpriseProjectId = listAlarmsRequest.enterpriseProjectId;
                } else {
                    start = listAlarmsRequest['start'];
                    limit = listAlarmsRequest['limit'];
                    order = listAlarmsRequest['order'];
                    enterpriseProjectId = listAlarmsRequest['enterprise_project_id'];
                }
            }

        
            if (start !== null && start !== undefined) {
                localVarQueryParameter['start'] = start;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (order !== null && order !== undefined) {
                localVarQueryParameter['order'] = order;
            }
            if (enterpriseProjectId !== null && enterpriseProjectId !== undefined) {
                localVarQueryParameter['enterprise_project_id'] = enterpriseProjectId;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据事件监控名称，查询该事件发生的详细信息。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listEventDetail(listEventDetailRequest?: ListEventDetailRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/event/{event_name}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let eventName;
            
            let eventType;
            
            let subEventType;
            
            let eventSource;
            
            let eventLevel;
            
            let eventUser;
            
            let eventState;
            
            let from;
            
            let to;
            
            let start;
            
            let limit;

            if (listEventDetailRequest !== null && listEventDetailRequest !== undefined) {
                if (listEventDetailRequest instanceof ListEventDetailRequest) {
                    eventName = listEventDetailRequest.eventName;
                    eventType = listEventDetailRequest.eventType;
                    subEventType = listEventDetailRequest.subEventType;
                    eventSource = listEventDetailRequest.eventSource;
                    eventLevel = listEventDetailRequest.eventLevel;
                    eventUser = listEventDetailRequest.eventUser;
                    eventState = listEventDetailRequest.eventState;
                    from = listEventDetailRequest.from;
                    to = listEventDetailRequest.to;
                    start = listEventDetailRequest.start;
                    limit = listEventDetailRequest.limit;
                } else {
                    eventName = listEventDetailRequest['event_name'];
                    eventType = listEventDetailRequest['event_type'];
                    subEventType = listEventDetailRequest['sub_event_type'];
                    eventSource = listEventDetailRequest['event_source'];
                    eventLevel = listEventDetailRequest['event_level'];
                    eventUser = listEventDetailRequest['event_user'];
                    eventState = listEventDetailRequest['event_state'];
                    from = listEventDetailRequest['from'];
                    to = listEventDetailRequest['to'];
                    start = listEventDetailRequest['start'];
                    limit = listEventDetailRequest['limit'];
                }
            }

        
            if (eventName === null || eventName === undefined) {
            throw new RequiredError('eventName','Required parameter eventName was null or undefined when calling listEventDetail.');
            }
            if (eventType === null || eventType === undefined) {
                throw new RequiredError('eventType','Required parameter eventType was null or undefined when calling listEventDetail.');
            }
            if (eventType !== null && eventType !== undefined) {
                localVarQueryParameter['event_type'] = eventType;
            }
            if (subEventType !== null && subEventType !== undefined) {
                localVarQueryParameter['sub_event_type'] = subEventType;
            }
            if (eventSource !== null && eventSource !== undefined) {
                localVarQueryParameter['event_source'] = eventSource;
            }
            if (eventLevel !== null && eventLevel !== undefined) {
                localVarQueryParameter['event_level'] = eventLevel;
            }
            if (eventUser !== null && eventUser !== undefined) {
                localVarQueryParameter['event_user'] = eventUser;
            }
            if (eventState !== null && eventState !== undefined) {
                localVarQueryParameter['event_state'] = eventState;
            }
            if (from !== null && from !== undefined) {
                localVarQueryParameter['from'] = from;
            }
            if (to !== null && to !== undefined) {
                localVarQueryParameter['to'] = to;
            }
            if (start !== null && start !== undefined) {
                localVarQueryParameter['start'] = start;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'event_name': eventName, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询事件监控列表，包括系统事件和自定义事件。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listEvents(listEventsRequest?: ListEventsRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/events",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let eventType;
            
            let subEventType;
            
            let eventName;
            
            let from;
            
            let to;
            
            let start;
            
            let limit;

            if (listEventsRequest !== null && listEventsRequest !== undefined) {
                if (listEventsRequest instanceof ListEventsRequest) {
                    eventType = listEventsRequest.eventType;
                    subEventType = listEventsRequest.subEventType;
                    eventName = listEventsRequest.eventName;
                    from = listEventsRequest.from;
                    to = listEventsRequest.to;
                    start = listEventsRequest.start;
                    limit = listEventsRequest.limit;
                } else {
                    eventType = listEventsRequest['event_type'];
                    subEventType = listEventsRequest['sub_event_type'];
                    eventName = listEventsRequest['event_name'];
                    from = listEventsRequest['from'];
                    to = listEventsRequest['to'];
                    start = listEventsRequest['start'];
                    limit = listEventsRequest['limit'];
                }
            }

        
            if (eventType !== null && eventType !== undefined) {
                localVarQueryParameter['event_type'] = eventType;
            }
            if (subEventType !== null && subEventType !== undefined) {
                localVarQueryParameter['sub_event_type'] = subEventType;
            }
            if (eventName !== null && eventName !== undefined) {
                localVarQueryParameter['event_name'] = eventName;
            }
            if (from !== null && from !== undefined) {
                localVarQueryParameter['from'] = from;
            }
            if (to !== null && to !== undefined) {
                localVarQueryParameter['to'] = to;
            }
            if (start !== null && start !== undefined) {
                localVarQueryParameter['start'] = start;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询系统当前可监控指标列表，可以指定指标命名空间、指标名称、维度、排序方式，起始记录和最大记录条数过滤查询结果。
         * 
         * 须知：
         * 云服务资源删除后，会保留3个小时的数据缓存，在3小时之内还能查到资源对应的监控指标，属于正常现象。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listMetrics(listMetricsRequest?: ListMetricsRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/metrics",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let namespace;
            
            let metricName;
            
            let dim0;
            
            let dim1;
            
            let dim2;
            
            let dim3;
            
            let start;
            
            let limit;
            
            let order;

            if (listMetricsRequest !== null && listMetricsRequest !== undefined) {
                if (listMetricsRequest instanceof ListMetricsRequest) {
                    namespace = listMetricsRequest.namespace;
                    metricName = listMetricsRequest.metricName;
                    dim0 = listMetricsRequest.dim0;
                    dim1 = listMetricsRequest.dim1;
                    dim2 = listMetricsRequest.dim2;
                    dim3 = listMetricsRequest.dim3;
                    start = listMetricsRequest.start;
                    limit = listMetricsRequest.limit;
                    order = listMetricsRequest.order;
                } else {
                    namespace = listMetricsRequest['namespace'];
                    metricName = listMetricsRequest['metric_name'];
                    dim0 = listMetricsRequest['dim.0'];
                    dim1 = listMetricsRequest['dim.1'];
                    dim2 = listMetricsRequest['dim.2'];
                    dim3 = listMetricsRequest['dim.3'];
                    start = listMetricsRequest['start'];
                    limit = listMetricsRequest['limit'];
                    order = listMetricsRequest['order'];
                }
            }

        
            if (namespace !== null && namespace !== undefined) {
                localVarQueryParameter['namespace'] = namespace;
            }
            if (metricName !== null && metricName !== undefined) {
                localVarQueryParameter['metric_name'] = metricName;
            }
            if (dim0 !== null && dim0 !== undefined) {
                localVarQueryParameter['dim.0'] = dim0;
            }
            if (dim1 !== null && dim1 !== undefined) {
                localVarQueryParameter['dim.1'] = dim1;
            }
            if (dim2 !== null && dim2 !== undefined) {
                localVarQueryParameter['dim.2'] = dim2;
            }
            if (dim3 !== null && dim3 !== undefined) {
                localVarQueryParameter['dim.3'] = dim3;
            }
            if (start !== null && start !== undefined) {
                localVarQueryParameter['start'] = start;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }
            if (order !== null && order !== undefined) {
                localVarQueryParameter['order'] = order;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询所创建的所有资源分组。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listResourceGroup(listResourceGroupRequest?: ListResourceGroupRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/resource-groups",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let groupName;
            
            let groupId;
            
            let status;
            
            let start;
            
            let limit;

            if (listResourceGroupRequest !== null && listResourceGroupRequest !== undefined) {
                if (listResourceGroupRequest instanceof ListResourceGroupRequest) {
                    groupName = listResourceGroupRequest.groupName;
                    groupId = listResourceGroupRequest.groupId;
                    status = listResourceGroupRequest.status;
                    start = listResourceGroupRequest.start;
                    limit = listResourceGroupRequest.limit;
                } else {
                    groupName = listResourceGroupRequest['group_name'];
                    groupId = listResourceGroupRequest['group_id'];
                    status = listResourceGroupRequest['status'];
                    start = listResourceGroupRequest['start'];
                    limit = listResourceGroupRequest['limit'];
                }
            }

        
            if (groupName !== null && groupName !== undefined) {
                localVarQueryParameter['group_name'] = groupName;
            }
            if (groupId !== null && groupId !== undefined) {
                localVarQueryParameter['group_id'] = groupId;
            }
            if (status !== null && status !== undefined) {
                localVarQueryParameter['status'] = status;
            }
            if (start !== null && start !== undefined) {
                localVarQueryParameter['start'] = start;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 根据告警ID查询告警规则信息。
         * 告警规则V1接口只支持查询监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[查询告警规则列表（推荐）](ListAlarmRules.xml)、[查询告警规则资源列表](ListAlarmRuleResources.xml)。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showAlarm(showAlarmRequest?: ShowAlarmRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/alarms/{alarm_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let alarmId;

            if (showAlarmRequest !== null && showAlarmRequest !== undefined) {
                if (showAlarmRequest instanceof ShowAlarmRequest) {
                    alarmId = showAlarmRequest.alarmId;
                } else {
                    alarmId = showAlarmRequest['alarm_id'];
                }
            }

        
            if (alarmId === null || alarmId === undefined) {
            throw new RequiredError('alarmId','Required parameter alarmId was null or undefined when calling showAlarm.');
            }

            options.pathParams = { 'alarm_id': alarmId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询指定时间范围指定事件类型的主机配置数据，可以通过参数指定需要查询的数据维度。注意：该接口提供给HANA场景下SAP Monitor查询主机配置数据，其他场景下查不到主机配置数据。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showEventData(showEventDataRequest?: ShowEventDataRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/event-data",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let namespace;
            
            let dim0;
            
            let type;
            
            let from;
            
            let to;
            
            let dim1;
            
            let dim2;
            
            let dim3;

            if (showEventDataRequest !== null && showEventDataRequest !== undefined) {
                if (showEventDataRequest instanceof ShowEventDataRequest) {
                    namespace = showEventDataRequest.namespace;
                    dim0 = showEventDataRequest.dim0;
                    type = showEventDataRequest.type;
                    from = showEventDataRequest.from;
                    to = showEventDataRequest.to;
                    dim1 = showEventDataRequest.dim1;
                    dim2 = showEventDataRequest.dim2;
                    dim3 = showEventDataRequest.dim3;
                } else {
                    namespace = showEventDataRequest['namespace'];
                    dim0 = showEventDataRequest['dim.0'];
                    type = showEventDataRequest['type'];
                    from = showEventDataRequest['from'];
                    to = showEventDataRequest['to'];
                    dim1 = showEventDataRequest['dim.1'];
                    dim2 = showEventDataRequest['dim.2'];
                    dim3 = showEventDataRequest['dim.3'];
                }
            }

        
            if (namespace === null || namespace === undefined) {
                throw new RequiredError('namespace','Required parameter namespace was null or undefined when calling showEventData.');
            }
            if (namespace !== null && namespace !== undefined) {
                localVarQueryParameter['namespace'] = namespace;
            }
            if (dim0 === null || dim0 === undefined) {
                throw new RequiredError('dim0','Required parameter dim0 was null or undefined when calling showEventData.');
            }
            if (dim0 !== null && dim0 !== undefined) {
                localVarQueryParameter['dim.0'] = dim0;
            }
            if (type === null || type === undefined) {
                throw new RequiredError('type','Required parameter type was null or undefined when calling showEventData.');
            }
            if (type !== null && type !== undefined) {
                localVarQueryParameter['type'] = type;
            }
            if (from === null || from === undefined) {
                throw new RequiredError('from','Required parameter from was null or undefined when calling showEventData.');
            }
            if (from !== null && from !== undefined) {
                localVarQueryParameter['from'] = from;
            }
            if (to === null || to === undefined) {
                throw new RequiredError('to','Required parameter to was null or undefined when calling showEventData.');
            }
            if (to !== null && to !== undefined) {
                localVarQueryParameter['to'] = to;
            }
            if (dim1 !== null && dim1 !== undefined) {
                localVarQueryParameter['dim.1'] = dim1;
            }
            if (dim2 !== null && dim2 !== undefined) {
                localVarQueryParameter['dim.2'] = dim2;
            }
            if (dim3 !== null && dim3 !== undefined) {
                localVarQueryParameter['dim.3'] = dim3;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询指定时间范围指定指标的指定粒度的监控数据，可以通过参数指定需要查询的数据维度。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showMetricData(showMetricDataRequest?: ShowMetricDataRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/metric-data",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let namespace;
            
            let metricName;
            
            let dim0;
            
            let filter;
            
            let period;
            
            let from;
            
            let to;
            
            let dim1;
            
            let dim2;
            
            let dim3;

            if (showMetricDataRequest !== null && showMetricDataRequest !== undefined) {
                if (showMetricDataRequest instanceof ShowMetricDataRequest) {
                    namespace = showMetricDataRequest.namespace;
                    metricName = showMetricDataRequest.metricName;
                    dim0 = showMetricDataRequest.dim0;
                    filter = showMetricDataRequest.filter;
                    period = showMetricDataRequest.period;
                    from = showMetricDataRequest.from;
                    to = showMetricDataRequest.to;
                    dim1 = showMetricDataRequest.dim1;
                    dim2 = showMetricDataRequest.dim2;
                    dim3 = showMetricDataRequest.dim3;
                } else {
                    namespace = showMetricDataRequest['namespace'];
                    metricName = showMetricDataRequest['metric_name'];
                    dim0 = showMetricDataRequest['dim.0'];
                    filter = showMetricDataRequest['filter'];
                    period = showMetricDataRequest['period'];
                    from = showMetricDataRequest['from'];
                    to = showMetricDataRequest['to'];
                    dim1 = showMetricDataRequest['dim.1'];
                    dim2 = showMetricDataRequest['dim.2'];
                    dim3 = showMetricDataRequest['dim.3'];
                }
            }

        
            if (namespace === null || namespace === undefined) {
                throw new RequiredError('namespace','Required parameter namespace was null or undefined when calling showMetricData.');
            }
            if (namespace !== null && namespace !== undefined) {
                localVarQueryParameter['namespace'] = namespace;
            }
            if (metricName === null || metricName === undefined) {
                throw new RequiredError('metricName','Required parameter metricName was null or undefined when calling showMetricData.');
            }
            if (metricName !== null && metricName !== undefined) {
                localVarQueryParameter['metric_name'] = metricName;
            }
            if (dim0 === null || dim0 === undefined) {
                throw new RequiredError('dim0','Required parameter dim0 was null or undefined when calling showMetricData.');
            }
            if (dim0 !== null && dim0 !== undefined) {
                localVarQueryParameter['dim.0'] = dim0;
            }
            if (filter === null || filter === undefined) {
                throw new RequiredError('filter','Required parameter filter was null or undefined when calling showMetricData.');
            }
            if (filter !== null && filter !== undefined) {
                localVarQueryParameter['filter'] = filter;
            }
            if (period === null || period === undefined) {
                throw new RequiredError('period','Required parameter period was null or undefined when calling showMetricData.');
            }
            if (period !== null && period !== undefined) {
                localVarQueryParameter['period'] = period;
            }
            if (from === null || from === undefined) {
                throw new RequiredError('from','Required parameter from was null or undefined when calling showMetricData.');
            }
            if (from !== null && from !== undefined) {
                localVarQueryParameter['from'] = from;
            }
            if (to === null || to === undefined) {
                throw new RequiredError('to','Required parameter to was null or undefined when calling showMetricData.');
            }
            if (to !== null && to !== undefined) {
                localVarQueryParameter['to'] = to;
            }
            if (dim1 !== null && dim1 !== undefined) {
                localVarQueryParameter['dim.1'] = dim1;
            }
            if (dim2 !== null && dim2 !== undefined) {
                localVarQueryParameter['dim.2'] = dim2;
            }
            if (dim3 !== null && dim3 !== undefined) {
                localVarQueryParameter['dim.3'] = dim3;
            }

            options.queryParams = localVarQueryParameter;
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询用户可以创建的资源配额总数及当前使用量，当前仅有告警规则一种资源类型。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showQuotas() {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/quotas",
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
         * 根据资源分组ID查询资源分组下的资源。此接口已过时，建议使用v2接口 [查询资源分组下指定服务类别特定维度的资源列表](ListResourceGroupsServicesResources.xml)。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showResourceGroup(showResourceGroupRequest?: ShowResourceGroupRequest) {
            const options = {
                method: "GET",
                url: "/V1.0/{project_id}/resource-groups/{group_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;
            
            let groupId;
            
            let status;
            
            let namespace;
            
            let dname;
            
            let start;
            
            let limit;

            if (showResourceGroupRequest !== null && showResourceGroupRequest !== undefined) {
                if (showResourceGroupRequest instanceof ShowResourceGroupRequest) {
                    groupId = showResourceGroupRequest.groupId;
                    status = showResourceGroupRequest.status;
                    namespace = showResourceGroupRequest.namespace;
                    dname = showResourceGroupRequest.dname;
                    start = showResourceGroupRequest.start;
                    limit = showResourceGroupRequest.limit;
                } else {
                    groupId = showResourceGroupRequest['group_id'];
                    status = showResourceGroupRequest['status'];
                    namespace = showResourceGroupRequest['namespace'];
                    dname = showResourceGroupRequest['dname'];
                    start = showResourceGroupRequest['start'];
                    limit = showResourceGroupRequest['limit'];
                }
            }

        
            if (groupId === null || groupId === undefined) {
            throw new RequiredError('groupId','Required parameter groupId was null or undefined when calling showResourceGroup.');
            }
            if (status !== null && status !== undefined) {
                localVarQueryParameter['status'] = status;
            }
            if (namespace !== null && namespace !== undefined) {
                localVarQueryParameter['namespace'] = namespace;
            }
            if (dname !== null && dname !== undefined) {
                localVarQueryParameter['dname'] = dname;
            }
            if (start !== null && start !== undefined) {
                localVarQueryParameter['start'] = start;
            }
            if (limit !== null && limit !== undefined) {
                localVarQueryParameter['limit'] = limit;
            }

            options.queryParams = localVarQueryParameter;
            options.pathParams = { 'group_id': groupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 修改告警规则。
         * 告警规则V1接口只支持配置监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[批量增加告警规则资源](AddAlarmRuleResources.xml)、[批量删除告警规则资源](DeleteAlarmRuleResources.xml)和[修改告警规则策略(全量修改)](UpdateAlarmRulePolicies.xml)。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateAlarm(updateAlarmRequest?: UpdateAlarmRequest) {
            const options = {
                method: "PUT",
                url: "/V1.0/{project_id}/alarms/{alarm_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let alarmId;

            if (updateAlarmRequest !== null && updateAlarmRequest !== undefined) {
                if (updateAlarmRequest instanceof UpdateAlarmRequest) {
                    alarmId = updateAlarmRequest.alarmId;
                    body = updateAlarmRequest.body
                } else {
                    alarmId = updateAlarmRequest['alarm_id'];
                    body = updateAlarmRequest['body'];
                }
            }

        
            if (alarmId === null || alarmId === undefined) {
            throw new RequiredError('alarmId','Required parameter alarmId was null or undefined when calling updateAlarm.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'alarm_id': alarmId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 启动或停止一条告警规则。
         * 告警规则V1接口只支持配置监控范围为单个资源或只包含单个告警策略的告警规则，当告警规则中监控范围为多个资源且有多个告警策略的告警规则时，建议使用[批量启停告警规则](BatchEnableAlarmRules.xml)。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateAlarmAction(updateAlarmActionRequest?: UpdateAlarmActionRequest) {
            const options = {
                method: "PUT",
                url: "/V1.0/{project_id}/alarms/{alarm_id}/action",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let alarmId;

            if (updateAlarmActionRequest !== null && updateAlarmActionRequest !== undefined) {
                if (updateAlarmActionRequest instanceof UpdateAlarmActionRequest) {
                    alarmId = updateAlarmActionRequest.alarmId;
                    body = updateAlarmActionRequest.body
                } else {
                    alarmId = updateAlarmActionRequest['alarm_id'];
                    body = updateAlarmActionRequest['body'];
                }
            }

        
            if (alarmId === null || alarmId === undefined) {
            throw new RequiredError('alarmId','Required parameter alarmId was null or undefined when calling updateAlarmAction.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'alarm_id': alarmId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 更新自定义告警模板。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateAlarmTemplate(updateAlarmTemplateRequest?: UpdateAlarmTemplateRequest) {
            const options = {
                method: "PUT",
                url: "/V1.0/{project_id}/alarm-template/{template_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let templateId;

            if (updateAlarmTemplateRequest !== null && updateAlarmTemplateRequest !== undefined) {
                if (updateAlarmTemplateRequest instanceof UpdateAlarmTemplateRequest) {
                    templateId = updateAlarmTemplateRequest.templateId;
                    body = updateAlarmTemplateRequest.body
                } else {
                    templateId = updateAlarmTemplateRequest['template_id'];
                    body = updateAlarmTemplateRequest['body'];
                }
            }

        
            if (templateId === null || templateId === undefined) {
            throw new RequiredError('templateId','Required parameter templateId was null or undefined when calling updateAlarmTemplate.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'template_id': templateId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 更新资源分组，资源分组支持将各类资源按照业务集中进行分组管理，可以从分组角度查看监控与告警信息，以提升运维效率。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        updateResourceGroup(updateResourceGroupRequest?: UpdateResourceGroupRequest) {
            const options = {
                method: "PUT",
                url: "/V1.0/{project_id}/resource-groups/{group_id}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {},
                data: {}
            };
            const localVarHeaderParameter = {} as any;

            let body: any;
            
            let groupId;

            if (updateResourceGroupRequest !== null && updateResourceGroupRequest !== undefined) {
                if (updateResourceGroupRequest instanceof UpdateResourceGroupRequest) {
                    groupId = updateResourceGroupRequest.groupId;
                    body = updateResourceGroupRequest.body
                } else {
                    groupId = updateResourceGroupRequest['group_id'];
                    body = updateResourceGroupRequest['body'];
                }
            }

        
            if (groupId === null || groupId === undefined) {
            throw new RequiredError('groupId','Required parameter groupId was null or undefined when calling updateResourceGroup.');
            }
            if (body === null || body === undefined) {
                throw new RequiredError('body','Required parameter body was null or undefined when calling body.');
            }
            localVarHeaderParameter['Content-Type'] = 'application/json';

            options.data = body !== undefined ? body : {};
            options.pathParams = { 'group_id': groupId, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
        /**
         * 查询云监控支持的API所有版本号。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        listAllVersion() {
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
         * 查询云监控API指定版本号。
         * 
         * Please refer to HUAWEI cloud API Explorer for details.
         */
        showSpecificVersion(showSpecificVersionRequest?: ShowSpecificVersionRequest) {
            const options = {
                method: "GET",
                url: "/{api_version}",
                contentType: "application/json",
                queryParams: {},
                pathParams: {},
                headers: {}
            };
            const localVarHeaderParameter = {} as any;

            
            let apiVersion;

            if (showSpecificVersionRequest !== null && showSpecificVersionRequest !== undefined) {
                if (showSpecificVersionRequest instanceof ShowSpecificVersionRequest) {
                    apiVersion = showSpecificVersionRequest.apiVersion;
                } else {
                    apiVersion = showSpecificVersionRequest['api_version'];
                }
            }

        
            if (apiVersion === null || apiVersion === undefined) {
            throw new RequiredError('apiVersion','Required parameter apiVersion was null or undefined when calling showSpecificVersion.');
            }

            options.pathParams = { 'api_version': apiVersion, };
            options.headers = localVarHeaderParameter;
            return options;
        },
    
    }
};

function newClient(client: HcClient): CesClient {
    return new CesClient(client);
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