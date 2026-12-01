export type AssetManifest = {
  [assetId: string]: {
    name: string;
    type: 'model' | 'sprite' | 'texture';
    variants: {
      lowpoly: string;
      chickxel?: string;
    };
    metadata: Record<string, any>;
  };
};
