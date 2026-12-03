import { OpsListEvaluatorsInfo } from './OpsListEvaluatorsInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluatorsResponse extends SdkResponse {
    private 'page_number'?: number;
    private 'page_size'?: number;
    public evaluators?: Array<OpsListEvaluatorsInfo>;
    public total?: number;
    private 'total_pages'?: number;
    public constructor() { 
        super();
    }
    public withPageNumber(pageNumber: number): ListOpsEvaluatorsResponse {
        this['page_number'] = pageNumber;
        return this;
    }
    public set pageNumber(pageNumber: number  | undefined) {
        this['page_number'] = pageNumber;
    }
    public get pageNumber(): number | undefined {
        return this['page_number'];
    }
    public withPageSize(pageSize: number): ListOpsEvaluatorsResponse {
        this['page_size'] = pageSize;
        return this;
    }
    public set pageSize(pageSize: number  | undefined) {
        this['page_size'] = pageSize;
    }
    public get pageSize(): number | undefined {
        return this['page_size'];
    }
    public withEvaluators(evaluators: Array<OpsListEvaluatorsInfo>): ListOpsEvaluatorsResponse {
        this['evaluators'] = evaluators;
        return this;
    }
    public withTotal(total: number): ListOpsEvaluatorsResponse {
        this['total'] = total;
        return this;
    }
    public withTotalPages(totalPages: number): ListOpsEvaluatorsResponse {
        this['total_pages'] = totalPages;
        return this;
    }
    public set totalPages(totalPages: number  | undefined) {
        this['total_pages'] = totalPages;
    }
    public get totalPages(): number | undefined {
        return this['total_pages'];
    }
}