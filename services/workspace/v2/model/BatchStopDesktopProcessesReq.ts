import { BatchStopProcessReqItem } from './BatchStopProcessReqItem';


export class BatchStopDesktopProcessesReq {
    private 'process_list'?: Array<BatchStopProcessReqItem>;
    public constructor() { 
    }
    public withProcessList(processList: Array<BatchStopProcessReqItem>): BatchStopDesktopProcessesReq {
        this['process_list'] = processList;
        return this;
    }
    public set processList(processList: Array<BatchStopProcessReqItem>  | undefined) {
        this['process_list'] = processList;
    }
    public get processList(): Array<BatchStopProcessReqItem> | undefined {
        return this['process_list'];
    }
}