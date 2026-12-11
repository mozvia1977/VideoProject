import { VideoInputDto } from '../dto/video.input.dto';
import { Resolutions } from '../types/video';
import { ValidationError } from '../../core/types/validation-error';

const isInvalidString = (value: unknown, min: number, max: number): boolean =>
  typeof value !== 'string' ||
  value.trim().length < min ||
  value.trim().length > max;

// Базовая валидация (используется в POST /videos)
export const validateCreateVideoDto = (
  data: VideoInputDto,
): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!data || typeof data !== 'object') {
    errors.push({ field: 'body', message: 'Invalid body' });
    return errors;
  }

  if (isInvalidString(data.title, 1, 40)) {
    errors.push({ field: 'title', message: 'Invalid title' });
  }

  if (isInvalidString(data.author, 1, 20)) {
    errors.push({ field: 'author', message: 'Invalid author' });
  }

  // Проверяем, что это непустой массив и все значения валидны
  if (
    !Array.isArray(data.availableResolutions) ||
    data.availableResolutions.length === 0
  ) {
    errors.push({
      field: 'availableResolutions',
      message: 'availableResolutions must be a non-empty array',
    });
  } else {
    const validResolutions = Object.values(Resolutions);
    const hasInvalidResolution = data.availableResolutions.some(
      (res) => !validResolutions.includes(res),
    );

    if (hasInvalidResolution) {
      errors.push({
        field: 'availableResolutions',
        message: 'Invalid resolutions',
      });
    }
  }

  return errors;
};

// Полная валидация (используется в PUT /videos/:id)
export const validateUpdateVideoDto = (data: any): ValidationError[] => {
  // Сначала собираем ошибки по базовым 3 полям
  const errors: ValidationError[] = validateCreateVideoDto(data);

  // 4. Проверка canBeDownloaded (обязательный boolean)
  if (typeof data.canBeDownloaded !== 'boolean') {
    errors.push({
      field: 'canBeDownloaded',
      message: 'canBeDownloaded must be a boolean',
    });
  }

  // 5. Проверка minAgeRestriction (число от 1 до 18 или null)
  const isNullAge = data.minAgeRestriction === null;
  const isValidNumberAge =
    typeof data.minAgeRestriction === 'number' &&
    Number.isInteger(data.minAgeRestriction) &&
    data.minAgeRestriction >= 1 &&
    data.minAgeRestriction <= 18;

  if (!isNullAge && !isValidNumberAge) {
    errors.push({
      field: 'minAgeRestriction',
      message: 'minAgeRestriction must be between 1 and 18 or null',
    });
  }

  // 6. Проверка publicationDate (строка в ISO-формате)
  const isoDateRegex =
    /^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d(\.\d+)?([+-][0-2]\d:[0-5]\d|Z)$/;

  if (
    typeof data.publicationDate !== 'string' ||
    !isoDateRegex.test(data.publicationDate) ||
    Number.isNaN(Date.parse(data.publicationDate))
  ) {
    errors.push({
      field: 'publicationDate',
      message: 'publicationDate must be a valid ISO date string',
    });
  }

  return errors;
};
