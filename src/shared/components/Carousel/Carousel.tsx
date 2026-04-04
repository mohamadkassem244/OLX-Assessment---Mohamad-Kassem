import React, { useRef, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  Image,
  Dimensions,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { colors } from '@core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_HEIGHT = Math.round(SCREEN_WIDTH * (623 / 1567));
const AUTO_SCROLL_INTERVAL = 4000;
const LOOP_MULTIPLIER = 100;

interface CarouselProps {
  images: string[];
}

export const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const flatListRef = useRef<FlatList<string>>(null);
  const activeIndexRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Create a virtually infinite list by repeating images many times
  const loopedData = useMemo(() => {
    if (images.length === 0) return [];
    const arr: string[] = [];
    for (let i = 0; i < LOOP_MULTIPLIER; i++) {
      arr.push(...images);
    }
    return arr;
  }, [images]);

  const initialIndex = useMemo(
    () => Math.floor(LOOP_MULTIPLIER / 2) * images.length,
    [images.length],
  );

  const scrollToIndex = useCallback(
    (index: number) => {
      if (flatListRef.current && loopedData.length > 0) {
        flatListRef.current.scrollToOffset({
          offset: index * SCREEN_WIDTH,
          animated: true,
        });
      }
    },
    [loopedData.length],
  );

  const startAutoScroll = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (images.length <= 1) return;

    intervalRef.current = setInterval(() => {
      activeIndexRef.current += 1;
      scrollToIndex(activeIndexRef.current);
    }, AUTO_SCROLL_INTERVAL);
  }, [images.length, scrollToIndex]);

  useEffect(() => {
    if (images.length > 0) {
      activeIndexRef.current = initialIndex;
      setTimeout(() => {
        flatListRef.current?.scrollToOffset({
          offset: initialIndex * SCREEN_WIDTH,
          animated: false,
        });
      }, 50);
    }
    startAutoScroll();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [images.length, initialIndex, startAutoScroll]);

  const handleScrollBegin = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    activeIndexRef.current = Math.round(offsetX / SCREEN_WIDTH);
    startAutoScroll();
  };

  const renderItem = ({ item }: { item: string }) => (
    <Image
      source={{ uri: item }}
      style={carouselStyles.image}
      resizeMode="cover"
    />
  );

  if (images.length === 0) return null;

  return (
    <View style={carouselStyles.container}>
      <FlatList
        ref={flatListRef}
        data={loopedData}
        renderItem={renderItem}
        keyExtractor={(_, index) => String(index)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScrollBeginDrag={handleScrollBegin}
        onMomentumScrollEnd={handleMomentumEnd}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
        initialScrollIndex={initialIndex}
      />
    </View>
  );
};

const carouselStyles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: CAROUSEL_HEIGHT,
    backgroundColor: colors.skeletonBase,
  },
  image: {
    width: SCREEN_WIDTH,
    height: CAROUSEL_HEIGHT,
  },
});
