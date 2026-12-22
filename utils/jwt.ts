import jwt from 'jsonwebtoken';

import { UserStoreUserType } from '@/constants/types';


export const generateUserToken = (user: UserStoreUserType) => {
  return jwt.sign({ user }, process.env.JWT_SECRET as string, {
    expiresIn: '48h',
  });
};
