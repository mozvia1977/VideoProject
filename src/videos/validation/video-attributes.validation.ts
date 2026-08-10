import { VideoAttributes } from '../dto/video-attributes';

import { ValidationError } from '../../core/types/validation-error';
import { Resolutions } from '../types/video';

//базовая проверка е-мэйл адресов

//const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Строка считается некорректной, если это не строка или её длина (после trim)
// выходит за границы [min, max]. Вынесено отдельно, чтобы не дублировать проверку.
const isInvalidString = (value: unknown, min: number, max: number): boolean =>
  typeof value !== 'string' ||
  value.trim().length < min ||
  value.trim().length > max;

// Ручная валидация атрибутов видео (data.attributes из JSON:API-запроса).
// Возвращает список ошибок; пустой список означает, что данные корректны.
export const validateVideoAttributes = (
  data: VideoAttributes,
): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (isInvalidString(data.title, 0, 40)) {
    errors.push({ field: 'title', message: 'Invalid title' });
  }

  if (isInvalidString(data.author, 0, 20)) {
    errors.push({ field: 'author', message: 'Invalid author' });
  }

  

  if (isInvalidString(data.minAgeRestriction, 1, 18)) {
    errors.push({ field: 'minAgeRestriction', message: 'Invalid minAgeRestriction' });
  }

  
      
  if (!Array.isArray(data.availableResolutions)) {
    errors.push({
      field: 'availableResolutions',
      message: 'availableResolutions must be an array',
    });
  } else {
    const availableResolutions = Object.values(Resolutions);
    const hasInvalidResolutions = data.availableResolutions.some(
      (Resolutions) => !availableResolutions.includes(Resolutions),
    );

    if (hasInvalidResolutions) {
      errors.push({
        field: 'vehicleFeatures',
        message: 'Invalid vehicleFeatures',
      });
    }
  }

  return errors;
};