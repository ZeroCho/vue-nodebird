const { S3Client, GetObjectCommand, PutObjectCommand } = require('@aws-sdk/client-s3');
const Sharp = require('sharp');

const S3 = new S3Client({ region: 'ap-northeast-2' });

exports.handler = async (event, context, callback) => {
  const Bucket = event.Records[0].s3.bucket.name;
  const Key = event.Records[0].s3.object.key;
  const filename = Key.split('/')[Key.split('/').length - 1];
  const ext = Key.split('.')[Key.split('.').length - 1];
  console.log(Key, filename, ext);
  const requiredFormat = ext === 'jpg' ? 'jpeg' : ext; // sharp에서는 jpg 대신 jpeg사용합니다
  try {
    const s3Object = await S3.send(new GetObjectCommand({ // S3에서 이미지를 받아 옵니다.
      Bucket,
      Key,
    }));
    const original = Buffer.from(await s3Object.Body.transformToByteArray());
    console.log('original', original.length);
    const resizedImage = await Sharp(original)
      .resize(800, 800, {
        fit: 'inside',
      })
      .toFormat(requiredFormat)
      .toBuffer();
    console.log('resize', resizedImage.length);
    await S3.send(new PutObjectCommand({
      Body: resizedImage,
      Bucket,
      Key: `thumb/${filename}`,
    }));
    console.log('put');
    return callback(null, `thumb/${filename}`);
  } catch (error) {
    console.error(error);
    return callback(error);
  }
};

