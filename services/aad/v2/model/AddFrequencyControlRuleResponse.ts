import { ActionInfo } from './ActionInfo';
import { FrequencyControlCondition } from './FrequencyControlCondition';
import { TagCondition } from './TagCondition';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class AddFrequencyControlRuleResponse extends SdkResponse {
    public name?: string;
    private 'limit_num'?: string;
    private 'limit_period'?: string;
    private 'lock_time'?: string;
    private 'tag_type'?: string;
    private 'tag_index'?: string;
    public action?: ActionInfo;
    private 'tag_condition'?: TagCondition;
    public id?: string;
    public conditions?: Array<FrequencyControlCondition>;
    private 'domain_aggregation'?: boolean;
    private 'region_aggregation'?: boolean;
    private 'captcha_lock_time'?: number;
    private 'grayscale_time'?: boolean;
    public constructor() { 
        super();
    }
    public withName(name: string): AddFrequencyControlRuleResponse {
        this['name'] = name;
        return this;
    }
    public withLimitNum(limitNum: string): AddFrequencyControlRuleResponse {
        this['limit_num'] = limitNum;
        return this;
    }
    public set limitNum(limitNum: string  | undefined) {
        this['limit_num'] = limitNum;
    }
    public get limitNum(): string | undefined {
        return this['limit_num'];
    }
    public withLimitPeriod(limitPeriod: string): AddFrequencyControlRuleResponse {
        this['limit_period'] = limitPeriod;
        return this;
    }
    public set limitPeriod(limitPeriod: string  | undefined) {
        this['limit_period'] = limitPeriod;
    }
    public get limitPeriod(): string | undefined {
        return this['limit_period'];
    }
    public withLockTime(lockTime: string): AddFrequencyControlRuleResponse {
        this['lock_time'] = lockTime;
        return this;
    }
    public set lockTime(lockTime: string  | undefined) {
        this['lock_time'] = lockTime;
    }
    public get lockTime(): string | undefined {
        return this['lock_time'];
    }
    public withTagType(tagType: string): AddFrequencyControlRuleResponse {
        this['tag_type'] = tagType;
        return this;
    }
    public set tagType(tagType: string  | undefined) {
        this['tag_type'] = tagType;
    }
    public get tagType(): string | undefined {
        return this['tag_type'];
    }
    public withTagIndex(tagIndex: string): AddFrequencyControlRuleResponse {
        this['tag_index'] = tagIndex;
        return this;
    }
    public set tagIndex(tagIndex: string  | undefined) {
        this['tag_index'] = tagIndex;
    }
    public get tagIndex(): string | undefined {
        return this['tag_index'];
    }
    public withAction(action: ActionInfo): AddFrequencyControlRuleResponse {
        this['action'] = action;
        return this;
    }
    public withTagCondition(tagCondition: TagCondition): AddFrequencyControlRuleResponse {
        this['tag_condition'] = tagCondition;
        return this;
    }
    public set tagCondition(tagCondition: TagCondition  | undefined) {
        this['tag_condition'] = tagCondition;
    }
    public get tagCondition(): TagCondition | undefined {
        return this['tag_condition'];
    }
    public withId(id: string): AddFrequencyControlRuleResponse {
        this['id'] = id;
        return this;
    }
    public withConditions(conditions: Array<FrequencyControlCondition>): AddFrequencyControlRuleResponse {
        this['conditions'] = conditions;
        return this;
    }
    public withDomainAggregation(domainAggregation: boolean): AddFrequencyControlRuleResponse {
        this['domain_aggregation'] = domainAggregation;
        return this;
    }
    public set domainAggregation(domainAggregation: boolean  | undefined) {
        this['domain_aggregation'] = domainAggregation;
    }
    public get domainAggregation(): boolean | undefined {
        return this['domain_aggregation'];
    }
    public withRegionAggregation(regionAggregation: boolean): AddFrequencyControlRuleResponse {
        this['region_aggregation'] = regionAggregation;
        return this;
    }
    public set regionAggregation(regionAggregation: boolean  | undefined) {
        this['region_aggregation'] = regionAggregation;
    }
    public get regionAggregation(): boolean | undefined {
        return this['region_aggregation'];
    }
    public withCaptchaLockTime(captchaLockTime: number): AddFrequencyControlRuleResponse {
        this['captcha_lock_time'] = captchaLockTime;
        return this;
    }
    public set captchaLockTime(captchaLockTime: number  | undefined) {
        this['captcha_lock_time'] = captchaLockTime;
    }
    public get captchaLockTime(): number | undefined {
        return this['captcha_lock_time'];
    }
    public withGrayscaleTime(grayscaleTime: boolean): AddFrequencyControlRuleResponse {
        this['grayscale_time'] = grayscaleTime;
        return this;
    }
    public set grayscaleTime(grayscaleTime: boolean  | undefined) {
        this['grayscale_time'] = grayscaleTime;
    }
    public get grayscaleTime(): boolean | undefined {
        return this['grayscale_time'];
    }
}