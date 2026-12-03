import { FrontPoint } from './FrontPoint';


export class FrontLine {
    private 'point_list'?: Array<FrontPoint>;
    private 'group_by'?: string;
    public constructor(pointList?: Array<FrontPoint>) { 
        this['point_list'] = pointList;
    }
    public withPointList(pointList: Array<FrontPoint>): FrontLine {
        this['point_list'] = pointList;
        return this;
    }
    public set pointList(pointList: Array<FrontPoint>  | undefined) {
        this['point_list'] = pointList;
    }
    public get pointList(): Array<FrontPoint> | undefined {
        return this['point_list'];
    }
    public withGroupBy(groupBy: string): FrontLine {
        this['group_by'] = groupBy;
        return this;
    }
    public set groupBy(groupBy: string  | undefined) {
        this['group_by'] = groupBy;
    }
    public get groupBy(): string | undefined {
        return this['group_by'];
    }
}