

export class OpsFailureSubCategory {
    private 'error_sub_category_name'?: string;
    private 'affected_session_count'?: number;
    public constructor() { 
    }
    public withErrorSubCategoryName(errorSubCategoryName: string): OpsFailureSubCategory {
        this['error_sub_category_name'] = errorSubCategoryName;
        return this;
    }
    public set errorSubCategoryName(errorSubCategoryName: string  | undefined) {
        this['error_sub_category_name'] = errorSubCategoryName;
    }
    public get errorSubCategoryName(): string | undefined {
        return this['error_sub_category_name'];
    }
    public withAffectedSessionCount(affectedSessionCount: number): OpsFailureSubCategory {
        this['affected_session_count'] = affectedSessionCount;
        return this;
    }
    public set affectedSessionCount(affectedSessionCount: number  | undefined) {
        this['affected_session_count'] = affectedSessionCount;
    }
    public get affectedSessionCount(): number | undefined {
        return this['affected_session_count'];
    }
}