

export class ImageContainerConfig {
    private 'Hostname'?: string;
    private 'Domainname'?: string;
    private 'User'?: string;
    private 'AttachStdin'?: boolean;
    private 'AttachStdout'?: boolean;
    private 'AttachStderr'?: boolean;
    private 'Tty'?: boolean;
    private 'OpenStdin'?: boolean;
    private 'StdinOnce'?: boolean;
    private 'Env'?: Array<string>;
    private 'Cmd'?: Array<string>;
    private 'Image'?: string;
    private 'Volumes'?: object;
    private 'WorkingDir'?: string;
    private 'Entrypoint'?: Array<string>;
    private 'OnBuild'?: Array<string>;
    private 'Labels'?: object;
    public constructor() { 
    }
    public withHostname(hostname: string): ImageContainerConfig {
        this['Hostname'] = hostname;
        return this;
    }
    public set hostname(hostname: string  | undefined) {
        this['Hostname'] = hostname;
    }
    public get hostname(): string | undefined {
        return this['Hostname'];
    }
    public withDomainname(domainname: string): ImageContainerConfig {
        this['Domainname'] = domainname;
        return this;
    }
    public set domainname(domainname: string  | undefined) {
        this['Domainname'] = domainname;
    }
    public get domainname(): string | undefined {
        return this['Domainname'];
    }
    public withUser(user: string): ImageContainerConfig {
        this['User'] = user;
        return this;
    }
    public set user(user: string  | undefined) {
        this['User'] = user;
    }
    public get user(): string | undefined {
        return this['User'];
    }
    public withAttachStdin(attachStdin: boolean): ImageContainerConfig {
        this['AttachStdin'] = attachStdin;
        return this;
    }
    public set attachStdin(attachStdin: boolean  | undefined) {
        this['AttachStdin'] = attachStdin;
    }
    public get attachStdin(): boolean | undefined {
        return this['AttachStdin'];
    }
    public withAttachStdout(attachStdout: boolean): ImageContainerConfig {
        this['AttachStdout'] = attachStdout;
        return this;
    }
    public set attachStdout(attachStdout: boolean  | undefined) {
        this['AttachStdout'] = attachStdout;
    }
    public get attachStdout(): boolean | undefined {
        return this['AttachStdout'];
    }
    public withAttachStderr(attachStderr: boolean): ImageContainerConfig {
        this['AttachStderr'] = attachStderr;
        return this;
    }
    public set attachStderr(attachStderr: boolean  | undefined) {
        this['AttachStderr'] = attachStderr;
    }
    public get attachStderr(): boolean | undefined {
        return this['AttachStderr'];
    }
    public withTty(tty: boolean): ImageContainerConfig {
        this['Tty'] = tty;
        return this;
    }
    public set tty(tty: boolean  | undefined) {
        this['Tty'] = tty;
    }
    public get tty(): boolean | undefined {
        return this['Tty'];
    }
    public withOpenStdin(openStdin: boolean): ImageContainerConfig {
        this['OpenStdin'] = openStdin;
        return this;
    }
    public set openStdin(openStdin: boolean  | undefined) {
        this['OpenStdin'] = openStdin;
    }
    public get openStdin(): boolean | undefined {
        return this['OpenStdin'];
    }
    public withStdinOnce(stdinOnce: boolean): ImageContainerConfig {
        this['StdinOnce'] = stdinOnce;
        return this;
    }
    public set stdinOnce(stdinOnce: boolean  | undefined) {
        this['StdinOnce'] = stdinOnce;
    }
    public get stdinOnce(): boolean | undefined {
        return this['StdinOnce'];
    }
    public withEnv(env: Array<string>): ImageContainerConfig {
        this['Env'] = env;
        return this;
    }
    public set env(env: Array<string>  | undefined) {
        this['Env'] = env;
    }
    public get env(): Array<string> | undefined {
        return this['Env'];
    }
    public withCmd(cmd: Array<string>): ImageContainerConfig {
        this['Cmd'] = cmd;
        return this;
    }
    public set cmd(cmd: Array<string>  | undefined) {
        this['Cmd'] = cmd;
    }
    public get cmd(): Array<string> | undefined {
        return this['Cmd'];
    }
    public withImage(image: string): ImageContainerConfig {
        this['Image'] = image;
        return this;
    }
    public set image(image: string  | undefined) {
        this['Image'] = image;
    }
    public get image(): string | undefined {
        return this['Image'];
    }
    public withVolumes(volumes: object): ImageContainerConfig {
        this['Volumes'] = volumes;
        return this;
    }
    public set volumes(volumes: object  | undefined) {
        this['Volumes'] = volumes;
    }
    public get volumes(): object | undefined {
        return this['Volumes'];
    }
    public withWorkingDir(workingDir: string): ImageContainerConfig {
        this['WorkingDir'] = workingDir;
        return this;
    }
    public set workingDir(workingDir: string  | undefined) {
        this['WorkingDir'] = workingDir;
    }
    public get workingDir(): string | undefined {
        return this['WorkingDir'];
    }
    public withEntrypoint(entrypoint: Array<string>): ImageContainerConfig {
        this['Entrypoint'] = entrypoint;
        return this;
    }
    public set entrypoint(entrypoint: Array<string>  | undefined) {
        this['Entrypoint'] = entrypoint;
    }
    public get entrypoint(): Array<string> | undefined {
        return this['Entrypoint'];
    }
    public withOnBuild(onBuild: Array<string>): ImageContainerConfig {
        this['OnBuild'] = onBuild;
        return this;
    }
    public set onBuild(onBuild: Array<string>  | undefined) {
        this['OnBuild'] = onBuild;
    }
    public get onBuild(): Array<string> | undefined {
        return this['OnBuild'];
    }
    public withLabels(labels: object): ImageContainerConfig {
        this['Labels'] = labels;
        return this;
    }
    public set labels(labels: object  | undefined) {
        this['Labels'] = labels;
    }
    public get labels(): object | undefined {
        return this['Labels'];
    }
}