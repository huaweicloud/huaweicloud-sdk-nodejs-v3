import { HierarchicalValueResp } from './HierarchicalValueResp';
import { Period } from './Period';
import { SuppressDurationResp } from './SuppressDurationResp';


export class OneClickAlarmPolicyResp {
    private 'alarm_policy_id'?: string;
    private 'metric_name'?: string;
    public period?: Period;
    public filter?: string;
    private 'comparison_operator'?: string;
    public value?: number;
    private 'hierarchical_value'?: HierarchicalValueResp;
    public unit?: string;
    public count?: number;
    private 'suppress_duration'?: SuppressDurationResp;
    public level?: number;
    public enabled?: boolean;
    private 'selected_unit'?: string;
    public constructor() { 
    }
    public withAlarmPolicyId(alarmPolicyId: string): OneClickAlarmPolicyResp {
        this['alarm_policy_id'] = alarmPolicyId;
        return this;
    }
    public set alarmPolicyId(alarmPolicyId: string  | undefined) {
        this['alarm_policy_id'] = alarmPolicyId;
    }
    public get alarmPolicyId(): string | undefined {
        return this['alarm_policy_id'];
    }
    public withMetricName(metricName: string): OneClickAlarmPolicyResp {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withPeriod(period: Period): OneClickAlarmPolicyResp {
        this['period'] = period;
        return this;
    }
    public withFilter(filter: string): OneClickAlarmPolicyResp {
        this['filter'] = filter;
        return this;
    }
    public withComparisonOperator(comparisonOperator: string): OneClickAlarmPolicyResp {
        this['comparison_operator'] = comparisonOperator;
        return this;
    }
    public set comparisonOperator(comparisonOperator: string  | undefined) {
        this['comparison_operator'] = comparisonOperator;
    }
    public get comparisonOperator(): string | undefined {
        return this['comparison_operator'];
    }
    public withValue(value: number): OneClickAlarmPolicyResp {
        this['value'] = value;
        return this;
    }
    public withHierarchicalValue(hierarchicalValue: HierarchicalValueResp): OneClickAlarmPolicyResp {
        this['hierarchical_value'] = hierarchicalValue;
        return this;
    }
    public set hierarchicalValue(hierarchicalValue: HierarchicalValueResp  | undefined) {
        this['hierarchical_value'] = hierarchicalValue;
    }
    public get hierarchicalValue(): HierarchicalValueResp | undefined {
        return this['hierarchical_value'];
    }
    public withUnit(unit: string): OneClickAlarmPolicyResp {
        this['unit'] = unit;
        return this;
    }
    public withCount(count: number): OneClickAlarmPolicyResp {
        this['count'] = count;
        return this;
    }
    public withSuppressDuration(suppressDuration: SuppressDurationResp): OneClickAlarmPolicyResp {
        this['suppress_duration'] = suppressDuration;
        return this;
    }
    public set suppressDuration(suppressDuration: SuppressDurationResp  | undefined) {
        this['suppress_duration'] = suppressDuration;
    }
    public get suppressDuration(): SuppressDurationResp | undefined {
        return this['suppress_duration'];
    }
    public withLevel(level: number): OneClickAlarmPolicyResp {
        this['level'] = level;
        return this;
    }
    public withEnabled(enabled: boolean): OneClickAlarmPolicyResp {
        this['enabled'] = enabled;
        return this;
    }
    public withSelectedUnit(selectedUnit: string): OneClickAlarmPolicyResp {
        this['selected_unit'] = selectedUnit;
        return this;
    }
    public set selectedUnit(selectedUnit: string  | undefined) {
        this['selected_unit'] = selectedUnit;
    }
    public get selectedUnit(): string | undefined {
        return this['selected_unit'];
    }
}