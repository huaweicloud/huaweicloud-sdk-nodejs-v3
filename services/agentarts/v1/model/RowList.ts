

export class RowList {
    private 'group_by'?: string;
    public value?: string;
    public constructor(groupBy?: string, value?: string) { 
        this['group_by'] = groupBy;
        this['value'] = value;
    }
    public withGroupBy(groupBy: string): RowList {
        this['group_by'] = groupBy;
        return this;
    }
    public set groupBy(groupBy: string  | undefined) {
        this['group_by'] = groupBy;
    }
    public get groupBy(): string | undefined {
        return this['group_by'];
    }
    public withValue(value: string): RowList {
        this['value'] = value;
        return this;
    }
}