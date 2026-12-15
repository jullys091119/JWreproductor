import { Image } from 'react-native';

interface ImagesProps {
  img: string;
}

function ImageCovers({ img }: ImagesProps) {
  return (
    <Image
      source={{ uri: img }}
      style={{
        width: '100%',
        height: '100%',
      }}
      resizeMode="contain"
    />
  );
}

export default ImageCovers;