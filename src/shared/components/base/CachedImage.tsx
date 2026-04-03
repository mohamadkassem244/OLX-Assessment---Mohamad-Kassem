import React, { memo, useState } from 'react';
import { Image, ImageProps, View, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '@core/theme';

interface CachedImageProps extends Omit<ImageProps, 'source'> {
  uri: string;
  fallback?: React.ReactNode;
}

const CachedImageComponent: React.FC<CachedImageProps> = ({
  uri,
  style,
  fallback,
  ...rest
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  if (error && fallback) {
    return <>{fallback}</>;
  }

  return (
    <View style={[imgStyles.wrapper, style]}>
      <Image
        source={{ uri, cache: 'default' }}
        style={[imgStyles.image, style]}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
        {...rest}
      />
      {loading && (
        <View style={imgStyles.loader}>
          <ActivityIndicator size="small" color={colors.textTertiary} />
        </View>
      )}
    </View>
  );
};

export const CachedImage = memo(CachedImageComponent);

const imgStyles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.skeletonBase,
  },
});
