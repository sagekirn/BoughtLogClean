import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const TAGS = [
  '미니멀룩',
  '스트릿',
  '테크웨어',
  '북유럽 인테리어',
  '반려동물 용품',
  '여행 가방',
  '스니커즈',
  '하이엔드 브랜드',
  '빈티지샵',
  '홈카페',
];

const TagCategoryScreen: React.FC = () => {
  const handlePress = (tag: string) => {
    alert(`${tag} 카테고리 준비 중`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>정보 태그 카테고리</Text>
      <Text style={styles.subtitle}>
        지금은 태그 구조만 잡는 단계야. 나중에 각 태그별 피드/추천을 붙일 예정이야.
      </Text>
      <ScrollView contentContainerStyle={styles.tagContainer}>
        {TAGS.map((tag) => (
          <TouchableOpacity key={tag} style={styles.tagChip} onPress={() => handlePress(tag)}>
            <Text style={styles.tagText}>{tag}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default TagCategoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 16,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 14,
    color: '#333',
  },
});
