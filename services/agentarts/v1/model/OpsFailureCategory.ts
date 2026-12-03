import { OpsFailureSubCategory } from './OpsFailureSubCategory';


export class OpsFailureCategory {
    private 'error_category_name'?: string;
    private 'affected_session_count'?: number;
    private 'sub_categories'?: Array<OpsFailureSubCategory>;
    public constructor() { 
    }
    public withErrorCategoryName(errorCategoryName: string): OpsFailureCategory {
        this['error_category_name'] = errorCategoryName;
        return this;
    }
    public set errorCategoryName(errorCategoryName: string  | undefined) {
        this['error_category_name'] = errorCategoryName;
    }
    public get errorCategoryName(): string | undefined {
        return this['error_category_name'];
    }
    public withAffectedSessionCount(affectedSessionCount: number): OpsFailureCategory {
        this['affected_session_count'] = affectedSessionCount;
        return this;
    }
    public set affectedSessionCount(affectedSessionCount: number  | undefined) {
        this['affected_session_count'] = affectedSessionCount;
    }
    public get affectedSessionCount(): number | undefined {
        return this['affected_session_count'];
    }
    public withSubCategories(subCategories: Array<OpsFailureSubCategory>): OpsFailureCategory {
        this['sub_categories'] = subCategories;
        return this;
    }
    public set subCategories(subCategories: Array<OpsFailureSubCategory>  | undefined) {
        this['sub_categories'] = subCategories;
    }
    public get subCategories(): Array<OpsFailureSubCategory> | undefined {
        return this['sub_categories'];
    }
}