

export class ListOpsEvaluatorTemplatesResponseBodyTagsZhCN {
    private 'BusinessScenario'?: Array<string>;
    private 'Category'?: Array<string>;
    public constructor() { 
    }
    public withBusinessScenario(businessScenario: Array<string>): ListOpsEvaluatorTemplatesResponseBodyTagsZhCN {
        this['BusinessScenario'] = businessScenario;
        return this;
    }
    public set businessScenario(businessScenario: Array<string>  | undefined) {
        this['BusinessScenario'] = businessScenario;
    }
    public get businessScenario(): Array<string> | undefined {
        return this['BusinessScenario'];
    }
    public withCategory(category: Array<string>): ListOpsEvaluatorTemplatesResponseBodyTagsZhCN {
        this['Category'] = category;
        return this;
    }
    public set category(category: Array<string>  | undefined) {
        this['Category'] = category;
    }
    public get category(): Array<string> | undefined {
        return this['Category'];
    }
}