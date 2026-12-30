import { Region } from "@huaweicloud/huaweicloud-sdk-core/region/region";


interface RegionMap {
    [key: string]: Region;
}

export class CloudtestRegion {
    public static CN_NORTH_1 = new Region("cn-north-1", ["https://cloudtest-ext.cn-north-1.myhuaweicloud.com"]);
    public static CN_NORTH_4 = new Region("cn-north-4", ["https://cloudtest-ext.cn-north-4.myhuaweicloud.com"]);
    public static CN_SOUTH_1 = new Region("cn-south-1", ["https://cloudtest-ext.cn-south-1.myhuaweicloud.com"]);
    public static CN_EAST_2 = new Region("cn-east-2", ["https://cloudtest-ext.cn-east-2.myhuaweicloud.cn"]);
    public static CN_EAST_3 = new Region("cn-east-3", ["https://cloudtest-ext.cn-east-3.myhuaweicloud.com"]);
    public static LA_NORTH_2 = new Region("la-north-2", ["https://cloudtest-ext.la-north-2.myhuaweicloud.com"]);
    public static SA_BRAZIL_1 = new Region("sa-brazil-1", ["https://cloudtest-ext.sa-brazil-1.myhuaweicloud.com"]);
    public static AP_SOUTHEAST_3 = new Region("ap-southeast-3", ["https://cloudtest-ext.ap-southeast-3.myhuaweicloud.com"]);
    public static ME_EAST_1 = new Region("me-east-1", ["https://testplan.me-east-1.myhuaweicloud.com"]);
    public static AF_SOUTH_1 = new Region("af-south-1", ["https://testplan.af-south-1.myhuaweicloud.com"]);
    public static LA_SOUTH_2 = new Region("la-south-2", ["https://cloudtest-ext.la-south-2.myhuaweicloud.com"]);
    public static TR_WEST_1 = new Region("tr-west-1", ["https://testplan.tr-west-1.myhuaweicloud.com"]);
    public static AF_NORTH_1 = new Region("af-north-1", ["https://testplan.af-north-1.myhuaweicloud.com"]);
    

    private static REGION_MAP: RegionMap = {
        "cn-north-1":CloudtestRegion.CN_NORTH_1,
        "cn-north-4":CloudtestRegion.CN_NORTH_4,
        "cn-south-1":CloudtestRegion.CN_SOUTH_1,
        "cn-east-2":CloudtestRegion.CN_EAST_2,
        "cn-east-3":CloudtestRegion.CN_EAST_3,
        "la-north-2":CloudtestRegion.LA_NORTH_2,
        "sa-brazil-1":CloudtestRegion.SA_BRAZIL_1,
        "ap-southeast-3":CloudtestRegion.AP_SOUTHEAST_3,
        "me-east-1":CloudtestRegion.ME_EAST_1,
        "af-south-1":CloudtestRegion.AF_SOUTH_1,
        "la-south-2":CloudtestRegion.LA_SOUTH_2,
        "tr-west-1":CloudtestRegion.TR_WEST_1,
        "af-north-1":CloudtestRegion.AF_NORTH_1
    };
  
    public static valueOf(regionId: string) {
        if (!regionId) {  
          throw new Error("Unexpected empty parameter: regionId.");
        }
        const result = this.REGION_MAP[regionId];
        if (result) {
          return result;
        }
        throw new Error(`Unexpected regionId: ${regionId}.`)
    }
}
