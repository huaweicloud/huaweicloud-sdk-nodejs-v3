

export class InlineResponse204Data {
    private 'success_ids'?: Array<string>;
    private 'failed_ids'?: Array<string>;
    private 'total_requested'?: number;
    private 'total_deleted'?: number;
    public constructor(successIds?: Array<string>, failedIds?: Array<string>, totalRequested?: number, totalDeleted?: number) { 
        this['success_ids'] = successIds;
        this['failed_ids'] = failedIds;
        this['total_requested'] = totalRequested;
        this['total_deleted'] = totalDeleted;
    }
    public withSuccessIds(successIds: Array<string>): InlineResponse204Data {
        this['success_ids'] = successIds;
        return this;
    }
    public set successIds(successIds: Array<string>  | undefined) {
        this['success_ids'] = successIds;
    }
    public get successIds(): Array<string> | undefined {
        return this['success_ids'];
    }
    public withFailedIds(failedIds: Array<string>): InlineResponse204Data {
        this['failed_ids'] = failedIds;
        return this;
    }
    public set failedIds(failedIds: Array<string>  | undefined) {
        this['failed_ids'] = failedIds;
    }
    public get failedIds(): Array<string> | undefined {
        return this['failed_ids'];
    }
    public withTotalRequested(totalRequested: number): InlineResponse204Data {
        this['total_requested'] = totalRequested;
        return this;
    }
    public set totalRequested(totalRequested: number  | undefined) {
        this['total_requested'] = totalRequested;
    }
    public get totalRequested(): number | undefined {
        return this['total_requested'];
    }
    public withTotalDeleted(totalDeleted: number): InlineResponse204Data {
        this['total_deleted'] = totalDeleted;
        return this;
    }
    public set totalDeleted(totalDeleted: number  | undefined) {
        this['total_deleted'] = totalDeleted;
    }
    public get totalDeleted(): number | undefined {
        return this['total_deleted'];
    }
}