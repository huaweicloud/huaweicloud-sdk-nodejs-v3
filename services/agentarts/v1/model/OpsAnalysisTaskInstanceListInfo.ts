

export class OpsAnalysisTaskInstanceListInfo {
    public id?: string;
    public status?: OpsAnalysisTaskInstanceListInfoStatusEnum | string;
    private 'planned_start_time'?: number;
    private 'instance_start_time'?: number;
    private 'instance_end_time'?: number;
    private 'data_start_time'?: number;
    private 'data_end_time'?: number;
    public reason?: string;
    public constructor() { 
    }
    public withId(id: string): OpsAnalysisTaskInstanceListInfo {
        this['id'] = id;
        return this;
    }
    public withStatus(status: OpsAnalysisTaskInstanceListInfoStatusEnum | string): OpsAnalysisTaskInstanceListInfo {
        this['status'] = status;
        return this;
    }
    public withPlannedStartTime(plannedStartTime: number): OpsAnalysisTaskInstanceListInfo {
        this['planned_start_time'] = plannedStartTime;
        return this;
    }
    public set plannedStartTime(plannedStartTime: number  | undefined) {
        this['planned_start_time'] = plannedStartTime;
    }
    public get plannedStartTime(): number | undefined {
        return this['planned_start_time'];
    }
    public withInstanceStartTime(instanceStartTime: number): OpsAnalysisTaskInstanceListInfo {
        this['instance_start_time'] = instanceStartTime;
        return this;
    }
    public set instanceStartTime(instanceStartTime: number  | undefined) {
        this['instance_start_time'] = instanceStartTime;
    }
    public get instanceStartTime(): number | undefined {
        return this['instance_start_time'];
    }
    public withInstanceEndTime(instanceEndTime: number): OpsAnalysisTaskInstanceListInfo {
        this['instance_end_time'] = instanceEndTime;
        return this;
    }
    public set instanceEndTime(instanceEndTime: number  | undefined) {
        this['instance_end_time'] = instanceEndTime;
    }
    public get instanceEndTime(): number | undefined {
        return this['instance_end_time'];
    }
    public withDataStartTime(dataStartTime: number): OpsAnalysisTaskInstanceListInfo {
        this['data_start_time'] = dataStartTime;
        return this;
    }
    public set dataStartTime(dataStartTime: number  | undefined) {
        this['data_start_time'] = dataStartTime;
    }
    public get dataStartTime(): number | undefined {
        return this['data_start_time'];
    }
    public withDataEndTime(dataEndTime: number): OpsAnalysisTaskInstanceListInfo {
        this['data_end_time'] = dataEndTime;
        return this;
    }
    public set dataEndTime(dataEndTime: number  | undefined) {
        this['data_end_time'] = dataEndTime;
    }
    public get dataEndTime(): number | undefined {
        return this['data_end_time'];
    }
    public withReason(reason: string): OpsAnalysisTaskInstanceListInfo {
        this['reason'] = reason;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsAnalysisTaskInstanceListInfoStatusEnum {
    SCHEDULED = 'scheduled',
    RUNNING = 'running',
    SKIPPED = 'skipped',
    SUCCESS = 'success',
    FAIL = 'fail',
    STOPPED = 'stopped'
}
