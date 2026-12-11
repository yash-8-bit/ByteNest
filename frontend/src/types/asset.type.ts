export interface AssetInterface {
    _id: string;
    name: string,
    url: string,
    type: string
    extension: string | null
}

export interface AssetShareInterface {
    _id: string;
    assetId: string;
    token: string;
    expiresIn: string;

}


export interface AssetSharedInterface {
    assetId: {
        _id: string;
        name: string;
        UserId: {
            name: string;
        };
        url: string;
        type: string;
        extension?: string;
    },
    expiresIn: string
}