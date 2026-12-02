export interface AssetEntry {
  name: string;
  type: 'model' | 'sprite' | 'texture';
  variants: {
    lowpoly: string;
    chickxel?: string;
  };
  metadata: Record<string, string | number | boolean>;
}

export type AssetManifest = Record<string, AssetEntry>;