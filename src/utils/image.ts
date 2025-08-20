/* Image utilities */

import sharp from 'sharp';

export const resizeImage = async (buffer: Buffer, width: number, height: number): Promise<Buffer> => {
  return await sharp(buffer).resize(width, height).toBuffer();
};

export const convertToFormat = async (buffer: Buffer, format: 'jpeg' | 'png' | 'webp'): Promise<Buffer> => {
  return await sharp(buffer).toFormat(format).toBuffer();
};