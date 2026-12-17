import { ActionInfo } from './ActionInfo';
import { FrequencyControlCondition } from './FrequencyControlCondition';
import { TagCondition } from './TagCondition';


export class AddFrequencyControlRuleRequestBody {
    public name?: string;
    private 'limit_num'?: number;
    private 'limit_period'?: number;
    private 'lock_time'?: number;
    private 'tag_type'?: string;
    private 'tag_index'?: string;
    private 'tag_condition'?: TagCondition;
    public action?: ActionInfo;
    public conditions?: Array<FrequencyControlCondition>;
    private 'unlock_num'?: number;
    private 'domain_aggregation'?: boolean;
    private 'region_aggregation'?: boolean;
    private 'captcha_lock_time'?: number;
    public constructor(name?: string, limitNum?: number, limitPeriod?: number, tagType?: string, action?: ActionInfo, conditions?: Array<FrequencyControlCondition>) { 
        this['name'] = name;
        this['limit_num'] = limitNum;
        this['limit_period'] = limitPeriod;
        this['tag_type'] = tagType;
        this['action'] = action;
        this['conditions'] = conditions;
    }
    public withName(name: string): AddFrequencyControlRuleRequestBody {
        this['name'] = name;
        return this;
    }
    public withLimitNum(limitNum: number): AddFrequencyControlRuleRequestBody {
        this['limit_num'] = limitNum;
        return this;
    }
    public set limitNum(limitNum: number  | undefined) {
        this['limit_num'] = limitNum;
    }
    public get limitNum(): number | undefined {
        return this['limit_num'];
    }
    public withLimitPeriod(limitPeriod: number): AddFrequencyControlRuleRequestBody {
        this['limit_period'] = limitPeriod;
        return this;
    }
    public set limitPeriod(limitPeriod: number  | undefined) {
        this['limit_period'] = limitPeriod;
    }
    public get limitPeriod(): number | undefined {
        return this['limit_period'];
    }
    public withLockTime(lockTime: number): AddFrequencyControlRuleRequestBody {
        this['lock_time'] = lockTime;
        return this;
    }
    public set lockTime(lockTime: number  | undefined) {
        this['lock_time'] = lockTime;
    }
    public get lockTime(): number | undefined {
        return this['lock_time'];
    }
    public withTagType(tagType: string): AddFrequencyControlRuleRequestBody {
        this['tag_type'] = tagType;
        return this;
    }
    public set tagType(tagType: string  | undefined) {
        this['tag_type'] = tagType;
    }
    public get tagType(): string | undefined {
        return this['tag_type'];
    }
    public withTagIndex(tagIndex: string): AddFrequencyControlRuleRequestBody {
        this['tag_index'] = tagIndex;
        return this;
    }
    public set tagIndex(tagIndex: string  | undefined) {
        this['tag_index'] = tagIndex;
    }
    public get tagIndex(): string | undefined {
        return this['tag_index'];
    }
    public withTagCondition(tagCondition: TagCondition): AddFrequencyControlRuleRequestBody {
        this['tag_condition'] = tagCondition;
        return this;
    }
    public set tagCondition(tagCondition: TagCondition  | undefined) {
        this['tag_condition'] = tagCondition;
    }
    public get tagCondition(): TagCondition | undefined {
        return this['tag_condition'];
    }
    public withAction(action: ActionInfo): AddFrequencyControlRuleRequestBody {
        this['action'] = action;
        return this;
    }
    public withConditions(conditions: Array<FrequencyControlCondition>): AddFrequencyControlRuleRequestBody {
        this['conditions'] = conditions;
        return this;
    }
    public withUnlockNum(unlockNum: number): AddFrequencyControlRuleRequestBody {
        this['unlock_num'] = unlockNum;
        return this;
    }
    public set unlockNum(unlockNum: number  | undefined) {
        this['unlock_num'] = unlockNum;
    }
    public get unlockNum(): number | undefined {
        return this['unlock_num'];
    }
    public withDomainAggregation(domainAggregation: boolean): AddFrequencyControlRuleRequestBody {
        this['domain_aggregation'] = domainAggregation;
        return this;
    }
    public set domainAggregation(domainAggregation: boolean  | undefined) {
        this['domain_aggregation'] = domainAggregation;
    }
    public get domainAggregation(): boolean | undefined {
        return this['domain_aggregation'];
    }
    public withRegionAggregation(regionAggregation: boolean): AddFrequencyControlRuleRequestBody {
        this['region_aggregation'] = regionAggregation;
        return this;
    }
    public set regionAggregation(regionAggregation: boolean  | undefined) {
        this['region_aggregation'] = regionAggregation;
    }
    public get regionAggregation(): boolean | undefined {
        return this['region_aggregation'];
    }
    public withCaptchaLockTime(captchaLockTime: number): AddFrequencyControlRuleRequestBody {
        this['captcha_lock_time'] = captchaLockTime;
        return this;
    }
    public set captchaLockTime(captchaLockTime: number  | undefined) {
        this['captcha_lock_time'] = captchaLockTime;
    }
    public get captchaLockTime(): number | undefined {
        return this['captcha_lock_time'];
    }
}