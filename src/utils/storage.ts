import { S3 } from 'aws-sdk';

const s3 = new S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer | string) => {
  try {
    await s3.putObject({ Bucket: bucket, Key: key, Body: body }).promise();
  } catch (error) {
    console.error('Error uploading file:', error);
  }
};

export const getFile = async (bucket: string, key: string): Promise<Buffer | null> => {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    return data.Body as Buffer;
  } catch (error) {
    console.error('Error retrieving file:', error);
    return null;
  }
};