import { OpsSampleFilter } from './OpsSampleFilter';


export class OpsSampleStrategy {
    private 'sample_ratio'?: number;
    private 'max_sample_count'?: number;
    public filters?: Array<OpsSampleFilter>;
    private 'filter_sign'?: OpsSampleStrategyFilterSignEnum | string;
    public constructor() { 
    }
    public withSampleRatio(sampleRatio: number): OpsSampleStrategy {
        this['sample_ratio'] = sampleRatio;
        return this;
    }
    public set sampleRatio(sampleRatio: number  | undefined) {
        this['sample_ratio'] = sampleRatio;
    }
    public get sampleRatio(): number | undefined {
        return this['sample_ratio'];
    }
    public withMaxSampleCount(maxSampleCount: number): OpsSampleStrategy {
        this['max_sample_count'] = maxSampleCount;
        return this;
    }
    public set maxSampleCount(maxSampleCount: number  | undefined) {
        this['max_sample_count'] = maxSampleCount;
    }
    public get maxSampleCount(): number | undefined {
        return this['max_sample_count'];
    }
    public withFilters(filters: Array<OpsSampleFilter>): OpsSampleStrategy {
        this['filters'] = filters;
        return this;
    }
    public withFilterSign(filterSign: OpsSampleStrategyFilterSignEnum | string): OpsSampleStrategy {
        this['filter_sign'] = filterSign;
        return this;
    }
    public set filterSign(filterSign: OpsSampleStrategyFilterSignEnum | string  | undefined) {
        this['filter_sign'] = filterSign;
    }
    public get filterSign(): OpsSampleStrategyFilterSignEnum | string | undefined {
        return this['filter_sign'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsSampleStrategyFilterSignEnum {
    AND = 'and',
    OR = 'or'
}
