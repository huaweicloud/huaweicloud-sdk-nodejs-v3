import { FilterParam } from './FilterParam';
import { ListFilterParam } from './ListFilterParam';


export class ListOpsSessionRequestBody {
    private 'start_time'?: number;
    private 'end_time'?: number;
    private 'resource_id'?: string;
    private 'resource_type'?: string;
    public filter?: Array<ListFilterParam>;
    private 'label_filter'?: Array<FilterParam>;
    private 'page_no'?: number;
    private 'page_size'?: number;
    public constructor() { 
    }
    public withStartTime(startTime: number): ListOpsSessionRequestBody {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: number): ListOpsSessionRequestBody {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: number  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): number | undefined {
        return this['end_time'];
    }
    public withResourceId(resourceId: string): ListOpsSessionRequestBody {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceType(resourceType: string): ListOpsSessionRequestBody {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): string | undefined {
        return this['resource_type'];
    }
    public withFilter(filter: Array<ListFilterParam>): ListOpsSessionRequestBody {
        this['filter'] = filter;
        return this;
    }
    public withLabelFilter(labelFilter: Array<FilterParam>): ListOpsSessionRequestBody {
        this['label_filter'] = labelFilter;
        return this;
    }
    public set labelFilter(labelFilter: Array<FilterParam>  | undefined) {
        this['label_filter'] = labelFilter;
    }
    public get labelFilter(): Array<FilterParam> | undefined {
        return this['label_filter'];
    }
    public withPageNo(pageNo: number): ListOpsSessionRequestBody {
        this['page_no'] = pageNo;
        return this;
    }
    public set pageNo(pageNo: number  | undefined) {
        this['page_no'] = pageNo;
    }
    public get pageNo(): number | undefined {
        return this['page_no'];
    }
    public withPageSize(pageSize: number): ListOpsSessionRequestBody {
        this['page_size'] = pageSize;
        return this;
    }
    public set pageSize(pageSize: number  | undefined) {
        this['page_size'] = pageSize;
    }
    public get pageSize(): number | undefined {
        return this['page_size'];
    }
}