

export class ApprovalBatchApproveResult {
    public id?: string;
    private 'ret_status'?: string;
    private 'error_msg'?: string;
    public constructor() { 
    }
    public withId(id: string): ApprovalBatchApproveResult {
        this['id'] = id;
        return this;
    }
    public withRetStatus(retStatus: string): ApprovalBatchApproveResult {
        this['ret_status'] = retStatus;
        return this;
    }
    public set retStatus(retStatus: string  | undefined) {
        this['ret_status'] = retStatus;
    }
    public get retStatus(): string | undefined {
        return this['ret_status'];
    }
    public withErrorMsg(errorMsg: string): ApprovalBatchApproveResult {
        this['error_msg'] = errorMsg;
        return this;
    }
    public set errorMsg(errorMsg: string  | undefined) {
        this['error_msg'] = errorMsg;
    }
    public get errorMsg(): string | undefined {
        return this['error_msg'];
    }
}