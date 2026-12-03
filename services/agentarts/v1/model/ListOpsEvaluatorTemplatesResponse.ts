import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluatorTemplatesResponse extends SdkResponse {
    private 'evaluator_templates'?: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates>;
    public total?: number;
    public code?: number;
    public msg?: string;
    private 'page_number'?: number;
    private 'page_size'?: number;
    private 'total_pages'?: number;
    public constructor() { 
        super();
    }
    public withEvaluatorTemplates(evaluatorTemplates: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates>): ListOpsEvaluatorTemplatesResponse {
        this['evaluator_templates'] = evaluatorTemplates;
        return this;
    }
    public set evaluatorTemplates(evaluatorTemplates: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates>  | undefined) {
        this['evaluator_templates'] = evaluatorTemplates;
    }
    public get evaluatorTemplates(): Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates> | undefined {
        return this['evaluator_templates'];
    }
    public withTotal(total: number): ListOpsEvaluatorTemplatesResponse {
        this['total'] = total;
        return this;
    }
    public withCode(code: number): ListOpsEvaluatorTemplatesResponse {
        this['code'] = code;
        return this;
    }
    public withMsg(msg: string): ListOpsEvaluatorTemplatesResponse {
        this['msg'] = msg;
        return this;
    }
    public withPageNumber(pageNumber: number): ListOpsEvaluatorTemplatesResponse {
        this['page_number'] = pageNumber;
        return this;
    }
    public set pageNumber(pageNumber: number  | undefined) {
        this['page_number'] = pageNumber;
    }
    public get pageNumber(): number | undefined {
        return this['page_number'];
    }
    public withPageSize(pageSize: number): ListOpsEvaluatorTemplatesResponse {
        this['page_size'] = pageSize;
        return this;
    }
    public set pageSize(pageSize: number  | undefined) {
        this['page_size'] = pageSize;
    }
    public get pageSize(): number | undefined {
        return this['page_size'];
    }
    public withTotalPages(totalPages: number): ListOpsEvaluatorTemplatesResponse {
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