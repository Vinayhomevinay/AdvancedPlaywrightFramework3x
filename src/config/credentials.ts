import { envOr } from './env';

export const credentials = {
    username: envOr('STANDARD_USER', 'standard_user'),
    password: envOr('TTA_SECRET', 'tta_secret'),
};