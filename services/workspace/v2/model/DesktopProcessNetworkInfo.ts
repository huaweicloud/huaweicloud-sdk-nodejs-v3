

export class DesktopProcessNetworkInfo {
    private 'send_bytes_per_sec'?: number;
    private 'recv_bytes_per_sec'?: number;
    public constructor() { 
    }
    public withSendBytesPerSec(sendBytesPerSec: number): DesktopProcessNetworkInfo {
        this['send_bytes_per_sec'] = sendBytesPerSec;
        return this;
    }
    public set sendBytesPerSec(sendBytesPerSec: number  | undefined) {
        this['send_bytes_per_sec'] = sendBytesPerSec;
    }
    public get sendBytesPerSec(): number | undefined {
        return this['send_bytes_per_sec'];
    }
    public withRecvBytesPerSec(recvBytesPerSec: number): DesktopProcessNetworkInfo {
        this['recv_bytes_per_sec'] = recvBytesPerSec;
        return this;
    }
    public set recvBytesPerSec(recvBytesPerSec: number  | undefined) {
        this['recv_bytes_per_sec'] = recvBytesPerSec;
    }
    public get recvBytesPerSec(): number | undefined {
        return this['recv_bytes_per_sec'];
    }
}