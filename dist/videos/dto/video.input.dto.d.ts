import { Resolutions } from '../types/video';
export type VideoInputDto = {
    title: string;
    author: string;
    canBeDownloaded: boolean;
    minAgeRestriction: number | null;
    publicationDate: string;
    availableResolutions: Resolutions[];
};
//# sourceMappingURL=video.input.dto.d.ts.map