

export class ListOpsEvaluatorTemplatesRequestBody {
    private 'filter_option'?: object;
    private 'page_size'?: number;
    private 'page_number'?: number;
    public constructor() { 
    }
    public withFilterOption(filterOption: object): ListOpsEvaluatorTemplatesRequestBody {
        this['filter_option'] = filterOption;
        return this;
    }
    public set filterOption(filterOption: object  | undefined) {
        this['filter_option'] = filterOption;
    }
    public get filterOption(): object | undefined {
        return this['filter_option'];
    }
    public withPageSize(pageSize: number): ListOpsEvaluatorTemplatesRequestBody {
        this['page_size'] = pageSize;
        return this;
    }
    public set pageSize(pageSize: number  | undefined) {
        this['page_size'] = pageSize;
    }
    public get pageSize(): number | undefined {
        return this['page_size'];
    }
    public withPageNumber(pageNumber: number): ListOpsEvaluatorTemplatesRequestBody {
        this['page_number'] = pageNumber;
        return this;
    }
    public set pageNumber(pageNumber: number  | undefined) {
        this['page_number'] = pageNumber;
    }
    public get pageNumber(): number | undefined {
        return this['page_number'];
    }
}