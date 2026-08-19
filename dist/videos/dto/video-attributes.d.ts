import { Resolutions } from '../types/video';
export type VideoAttributes = {
    id: number;
    title: string;
    author: string;
    canBeDownloaded: boolean;
    minAgeRestriction: number | null;
    createdAt: string;
    publicationDate: string;
    availableResolutions: Resolutions[];
};
//# sourceMappingURL=video-attributes.d.ts.map