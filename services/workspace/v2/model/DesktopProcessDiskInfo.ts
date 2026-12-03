

export class DesktopProcessDiskInfo {
    private 'io_read_bytes_per_sec'?: number;
    private 'io_write_bytes_per_sec'?: number;
    public constructor() { 
    }
    public withIoReadBytesPerSec(ioReadBytesPerSec: number): DesktopProcessDiskInfo {
        this['io_read_bytes_per_sec'] = ioReadBytesPerSec;
        return this;
    }
    public set ioReadBytesPerSec(ioReadBytesPerSec: number  | undefined) {
        this['io_read_bytes_per_sec'] = ioReadBytesPerSec;
    }
    public get ioReadBytesPerSec(): number | undefined {
        return this['io_read_bytes_per_sec'];
    }
    public withIoWriteBytesPerSec(ioWriteBytesPerSec: number): DesktopProcessDiskInfo {
        this['io_write_bytes_per_sec'] = ioWriteBytesPerSec;
        return this;
    }
    public set ioWriteBytesPerSec(ioWriteBytesPerSec: number  | undefined) {
        this['io_write_bytes_per_sec'] = ioWriteBytesPerSec;
    }
    public get ioWriteBytesPerSec(): number | undefined {
        return this['io_write_bytes_per_sec'];
    }
}