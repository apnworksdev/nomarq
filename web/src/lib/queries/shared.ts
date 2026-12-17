import type { SanityImageSource } from '@sanity/image-url';

import type { ImageWithAlt } from '../alt';
import type { Location } from '../location';
import type { LocalizedUse } from '../use';

export type ImageField = ImageWithAlt & {
  image?: SanityImageSource;
};

export type DeeperSection = {
  name: string;
  description?: string;
  images: ImageField[];
};

export type ProjectCard = {
  title: string;
  slug: string;
  location?: Location;
  coverImage?: ImageField;
  translated?: ProjectCard | null;
};

export type Project = ProjectCard & {
  description?: string;
  shortDescription?: string;
  use?: LocalizedUse[];
  year?: string | number;
  collaborators?: string;
  photography?: string;
  images?: ImageField[];
  deeperSections?: DeeperSection[];
  relatedProjects?: ProjectCard[];
  useRefIds?: string[];
  selected?: boolean;
  mobileTextColor?: MobileTextColor;
};

/** Text colour over the cover photo on phones; `auto` keeps the inverted (difference) look. */
export type MobileTextColor = 'auto' | 'white' | 'black';

/** Only explicit white/black become a data attribute; anything else stays automatic. */
export function mobileTextAttr(color?: string): 'white' | 'black' | undefined {
  return color === 'white' || color === 'black' ? color : undefined;
}

export const imageProjection = `{
  alt,
  image
}`;

export const sanityImageProjection = `{
  alt,
  asset
}`;
