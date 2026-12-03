import { CompareGroupItem } from './CompareGroupItem';


export class CompareResultItem {
    private 'benchmark_group'?: Array<CompareGroupItem>;
    private 'control_group'?: Array<CompareGroupItem>;
    public constructor() { 
    }
    public withBenchmarkGroup(benchmarkGroup: Array<CompareGroupItem>): CompareResultItem {
        this['benchmark_group'] = benchmarkGroup;
        return this;
    }
    public set benchmarkGroup(benchmarkGroup: Array<CompareGroupItem>  | undefined) {
        this['benchmark_group'] = benchmarkGroup;
    }
    public get benchmarkGroup(): Array<CompareGroupItem> | undefined {
        return this['benchmark_group'];
    }
    public withControlGroup(controlGroup: Array<CompareGroupItem>): CompareResultItem {
        this['control_group'] = controlGroup;
        return this;
    }
    public set controlGroup(controlGroup: Array<CompareGroupItem>  | undefined) {
        this['control_group'] = controlGroup;
    }
    public get controlGroup(): Array<CompareGroupItem> | undefined {
        return this['control_group'];
    }
}