

export class OpsExecutionStrategy {
    private 'start_time'?: number;
    private 'end_time'?: number;
    public repeat?: boolean;
    private 'repeat_type'?: OpsExecutionStrategyRepeatTypeEnum | string;
    private 'repeat_interval'?: number;
    private 'day_of_week'?: number;
    public constructor(startTime?: number, endTime?: number, repeat?: boolean) { 
        this['start_time'] = startTime;
        this['end_time'] = endTime;
        this['repeat'] = repeat;
    }
    public withStartTime(startTime: number): OpsExecutionStrategy {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: number): OpsExecutionStrategy {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: number  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): number | undefined {
        return this['end_time'];
    }
    public withRepeat(repeat: boolean): OpsExecutionStrategy {
        this['repeat'] = repeat;
        return this;
    }
    public withRepeatType(repeatType: OpsExecutionStrategyRepeatTypeEnum | string): OpsExecutionStrategy {
        this['repeat_type'] = repeatType;
        return this;
    }
    public set repeatType(repeatType: OpsExecutionStrategyRepeatTypeEnum | string  | undefined) {
        this['repeat_type'] = repeatType;
    }
    public get repeatType(): OpsExecutionStrategyRepeatTypeEnum | string | undefined {
        return this['repeat_type'];
    }
    public withRepeatInterval(repeatInterval: number): OpsExecutionStrategy {
        this['repeat_interval'] = repeatInterval;
        return this;
    }
    public set repeatInterval(repeatInterval: number  | undefined) {
        this['repeat_interval'] = repeatInterval;
    }
    public get repeatInterval(): number | undefined {
        return this['repeat_interval'];
    }
    public withDayOfWeek(dayOfWeek: number): OpsExecutionStrategy {
        this['day_of_week'] = dayOfWeek;
        return this;
    }
    public set dayOfWeek(dayOfWeek: number  | undefined) {
        this['day_of_week'] = dayOfWeek;
    }
    public get dayOfWeek(): number | undefined {
        return this['day_of_week'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsExecutionStrategyRepeatTypeEnum {
    DAILY = 'daily',
    WEEKLY = 'weekly'
}
