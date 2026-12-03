import { DesktopProcessDiskInfo } from './DesktopProcessDiskInfo';
import { DesktopProcessGpuInfo } from './DesktopProcessGpuInfo';
import { DesktopProcessMemoryInfo } from './DesktopProcessMemoryInfo';
import { DesktopProcessNetworkInfo } from './DesktopProcessNetworkInfo';


export class DesktopProcessInfo {
    public pid?: number;
    public name?: string;
    public status?: string;
    public commandline?: string;
    private 'session_id'?: number;
    private 'cpu_percent'?: number;
    public arch?: string;
    private 'group_id'?: number;
    private 'group_name'?: string;
    private 'huawei_cloud_process'?: number;
    public memory?: DesktopProcessMemoryInfo;
    public disk?: DesktopProcessDiskInfo;
    public network?: DesktopProcessNetworkInfo;
    public gpu?: DesktopProcessGpuInfo;
    private 'thread_count'?: number;
    private 'handle_count'?: number;
    public user?: string;
    private 'start_time'?: number;
    public constructor() { 
    }
    public withPid(pid: number): DesktopProcessInfo {
        this['pid'] = pid;
        return this;
    }
    public withName(name: string): DesktopProcessInfo {
        this['name'] = name;
        return this;
    }
    public withStatus(status: string): DesktopProcessInfo {
        this['status'] = status;
        return this;
    }
    public withCommandline(commandline: string): DesktopProcessInfo {
        this['commandline'] = commandline;
        return this;
    }
    public withSessionId(sessionId: number): DesktopProcessInfo {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: number  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): number | undefined {
        return this['session_id'];
    }
    public withCpuPercent(cpuPercent: number): DesktopProcessInfo {
        this['cpu_percent'] = cpuPercent;
        return this;
    }
    public set cpuPercent(cpuPercent: number  | undefined) {
        this['cpu_percent'] = cpuPercent;
    }
    public get cpuPercent(): number | undefined {
        return this['cpu_percent'];
    }
    public withArch(arch: string): DesktopProcessInfo {
        this['arch'] = arch;
        return this;
    }
    public withGroupId(groupId: number): DesktopProcessInfo {
        this['group_id'] = groupId;
        return this;
    }
    public set groupId(groupId: number  | undefined) {
        this['group_id'] = groupId;
    }
    public get groupId(): number | undefined {
        return this['group_id'];
    }
    public withGroupName(groupName: string): DesktopProcessInfo {
        this['group_name'] = groupName;
        return this;
    }
    public set groupName(groupName: string  | undefined) {
        this['group_name'] = groupName;
    }
    public get groupName(): string | undefined {
        return this['group_name'];
    }
    public withHuaweiCloudProcess(huaweiCloudProcess: number): DesktopProcessInfo {
        this['huawei_cloud_process'] = huaweiCloudProcess;
        return this;
    }
    public set huaweiCloudProcess(huaweiCloudProcess: number  | undefined) {
        this['huawei_cloud_process'] = huaweiCloudProcess;
    }
    public get huaweiCloudProcess(): number | undefined {
        return this['huawei_cloud_process'];
    }
    public withMemory(memory: DesktopProcessMemoryInfo): DesktopProcessInfo {
        this['memory'] = memory;
        return this;
    }
    public withDisk(disk: DesktopProcessDiskInfo): DesktopProcessInfo {
        this['disk'] = disk;
        return this;
    }
    public withNetwork(network: DesktopProcessNetworkInfo): DesktopProcessInfo {
        this['network'] = network;
        return this;
    }
    public withGpu(gpu: DesktopProcessGpuInfo): DesktopProcessInfo {
        this['gpu'] = gpu;
        return this;
    }
    public withThreadCount(threadCount: number): DesktopProcessInfo {
        this['thread_count'] = threadCount;
        return this;
    }
    public set threadCount(threadCount: number  | undefined) {
        this['thread_count'] = threadCount;
    }
    public get threadCount(): number | undefined {
        return this['thread_count'];
    }
    public withHandleCount(handleCount: number): DesktopProcessInfo {
        this['handle_count'] = handleCount;
        return this;
    }
    public set handleCount(handleCount: number  | undefined) {
        this['handle_count'] = handleCount;
    }
    public get handleCount(): number | undefined {
        return this['handle_count'];
    }
    public withUser(user: string): DesktopProcessInfo {
        this['user'] = user;
        return this;
    }
    public withStartTime(startTime: number): DesktopProcessInfo {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
}