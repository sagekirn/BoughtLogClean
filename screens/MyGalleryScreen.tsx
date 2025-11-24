import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';

type GalleryItem = {
  id: string;
  imageUrl: string;
  caption: string;
};

const MY_GALLERY: GalleryItem[] = Array.from({ length: 12 }).map((_, index) => ({
  id: String(index + 1),
  imageUrl: `https://via.placeholder.com/300x300.png?text=My+${index + 1}`,
  caption: `내 기록 ${index + 1}`,
}));

const MyGalleryScreen: React.FC = () => {
  const renderItem = ({ item }: { item: GalleryItem }) => (
    <View style={styles.imageWrapper}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.captionOverlay}>
        <Text style={styles.captionText} numberOfLines={1}>
          {item.caption}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>내가 올린 사진</Text>
      <Text style={styles.subtitle}>실제 업로드 기능이 붙기 전까지는 더미 갤러리로 사용.</Text>
      <FlatList
        data={MY_GALLERY}
        keyExtractor={(item) => item.id}
        numColumns={3}
        renderItem={renderItem}
        columnWrapperStyle={{ gap: 6 }}
        contentContainerStyle={styles.grid}
      />
    </View>
  );
};

export default MyGalleryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 32,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
  subtitle: { fontSize: 12, color: '#777', marginBottom: 12 },
  grid: { paddingBottom: 20, gap: 6 },
  imageWrapper: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 6,
  },
  image: { width: '100%', height: '100%' },
  captionOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 4,
    paddingVertical: 2,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  captionText: { fontSize: 10, color: '#fff' },
});
