import { HierarchicalValueResp } from './HierarchicalValueResp';
import { PeriodResp } from './PeriodResp';
import { SuppressDurationResp } from './SuppressDurationResp';


export class AlarmTemplatePolicies {
    public namespace?: string;
    private 'dimension_name'?: string;
    private 'metric_name'?: string;
    public period?: PeriodResp;
    public filter?: string;
    private 'comparison_operator'?: string;
    public value?: number;
    private 'hierarchical_value'?: HierarchicalValueResp;
    public unit?: string;
    private 'selected_unit'?: string;
    public count?: number;
    private 'suppress_duration'?: SuppressDurationResp;
    private 'alarm_level'?: number;
    public constructor(namespace?: string, metricName?: string, period?: PeriodResp, filter?: string, comparisonOperator?: string, count?: number) { 
        this['namespace'] = namespace;
        this['metric_name'] = metricName;
        this['period'] = period;
        this['filter'] = filter;
        this['comparison_operator'] = comparisonOperator;
        this['count'] = count;
    }
    public withNamespace(namespace: string): AlarmTemplatePolicies {
        this['namespace'] = namespace;
        return this;
    }
    public withDimensionName(dimensionName: string): AlarmTemplatePolicies {
        this['dimension_name'] = dimensionName;
        return this;
    }
    public set dimensionName(dimensionName: string  | undefined) {
        this['dimension_name'] = dimensionName;
    }
    public get dimensionName(): string | undefined {
        return this['dimension_name'];
    }
    public withMetricName(metricName: string): AlarmTemplatePolicies {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withPeriod(period: PeriodResp): AlarmTemplatePolicies {
        this['period'] = period;
        return this;
    }
    public withFilter(filter: string): AlarmTemplatePolicies {
        this['filter'] = filter;
        return this;
    }
    public withComparisonOperator(comparisonOperator: string): AlarmTemplatePolicies {
        this['comparison_operator'] = comparisonOperator;
        return this;
    }
    public set comparisonOperator(comparisonOperator: string  | undefined) {
        this['comparison_operator'] = comparisonOperator;
    }
    public get comparisonOperator(): string | undefined {
        return this['comparison_operator'];
    }
    public withValue(value: number): AlarmTemplatePolicies {
        this['value'] = value;
        return this;
    }
    public withHierarchicalValue(hierarchicalValue: HierarchicalValueResp): AlarmTemplatePolicies {
        this['hierarchical_value'] = hierarchicalValue;
        return this;
    }
    public set hierarchicalValue(hierarchicalValue: HierarchicalValueResp  | undefined) {
        this['hierarchical_value'] = hierarchicalValue;
    }
    public get hierarchicalValue(): HierarchicalValueResp | undefined {
        return this['hierarchical_value'];
    }
    public withUnit(unit: string): AlarmTemplatePolicies {
        this['unit'] = unit;
        return this;
    }
    public withSelectedUnit(selectedUnit: string): AlarmTemplatePolicies {
        this['selected_unit'] = selectedUnit;
        return this;
    }
    public set selectedUnit(selectedUnit: string  | undefined) {
        this['selected_unit'] = selectedUnit;
    }
    public get selectedUnit(): string | undefined {
        return this['selected_unit'];
    }
    public withCount(count: number): AlarmTemplatePolicies {
        this['count'] = count;
        return this;
    }
    public withSuppressDuration(suppressDuration: SuppressDurationResp): AlarmTemplatePolicies {
        this['suppress_duration'] = suppressDuration;
        return this;
    }
    public set suppressDuration(suppressDuration: SuppressDurationResp  | undefined) {
        this['suppress_duration'] = suppressDuration;
    }
    public get suppressDuration(): SuppressDurationResp | undefined {
        return this['suppress_duration'];
    }
    public withAlarmLevel(alarmLevel: number): AlarmTemplatePolicies {
        this['alarm_level'] = alarmLevel;
        return this;
    }
    public set alarmLevel(alarmLevel: number  | undefined) {
        this['alarm_level'] = alarmLevel;
    }
    public get alarmLevel(): number | undefined {
        return this['alarm_level'];
    }
}