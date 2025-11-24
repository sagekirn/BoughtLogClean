import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

type RankingItem = {
  rank: number;
  name: string;
  score: number;
};

type FeedItem = {
  id: string;
  username: string;
  time: string;
  imageUrl: string;
  caption: string;
};

const RANKING: RankingItem[] = Array.from({ length: 20 }).map((_, index) => ({
  rank: index + 1,
  name: index === 0 ? '화이트 스니커즈' : index === 1 ? '블랙 슬랙스' : `아이템 ${index + 1}`,
  score: 100 - index * 2,
}));

const FEED: FeedItem[] = [
  {
    id: '1',
    username: 'song_eun',
    time: '오늘 · 10:23',
    imageUrl: 'https://via.placeholder.com/300x300.png?text=BoughtLog+1',
    caption: '이번 주 실사용템 체크.',
  },
  {
    id: '2',
    username: 'minimal_user',
    time: '오늘 · 09:10',
    imageUrl: 'https://via.placeholder.com/300x300.png?text=BoughtLog+2',
    caption: '화이트 스니커즈 비교중.',
  },
  {
    id: '3',
    username: 'street_lover',
    time: '어제 · 21:41',
    imageUrl: 'https://via.placeholder.com/300x300.png?text=BoughtLog+3',
    caption: '스트릿 코디 기록.',
  },
];

const CommunityFeedScreen: React.FC = () => {
  const [input, setInput] = React.useState('');

  const onPressUpload = () => {
    Alert.alert('준비 중', '사진 업로드 기능은 이후 버전에서 구현될 예정입니다.');
  };

  const renderRankingItem = ({ item }: { item: RankingItem }) => (
    <View style={styles.rankRow}>
      <Text style={styles.rankIndex}>{item.rank}위</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.rankName}>{item.name}</Text>
      </View>
      <Text style={styles.rankScore}>{item.score}</Text>
    </View>
  );

  const renderFeedItem = ({ item }: { item: FeedItem }) => (
    <View style={styles.feedBubble}>
      <Text style={styles.feedUser}>{item.username}</Text>
      <Text style={styles.feedTime}>{item.time}</Text>
      <Image source={{ uri: item.imageUrl }} style={styles.feedImage} />
      <Text style={styles.feedCaption}>{item.caption}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 90 }}>
        <Text style={styles.title}>커뮤니티 피드</Text>

        {/* 랭킹 TOP 20 */}
        <View style={styles.rankCard}>
          <Text style={styles.rankTitle}>이번 주 Top 20</Text>
          <Text style={styles.rankSubtitle}>BoughtLog 실사용 랭킹 더미 데이터</Text>
          <FlatList
            data={RANKING}
            keyExtractor={(item) => String(item.rank)}
            renderItem={renderRankingItem}
            scrollEnabled={false}
          />
        </View>

        {/* 채팅형 피드 */}
        <View style={styles.feedContainer}>
          <Text style={styles.feedTitle}>사람들이 올린 사진</Text>
          <FlatList
            data={FEED}
            keyExtractor={(item) => item.id}
            renderItem={renderFeedItem}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>

      {/* 하단 입력 영역 */}
      <View style={styles.inputBar}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="메모나 캡션을 적어둘 수 있어요 (더미)"
          style={styles.textInput}
        />
        <TouchableOpacity style={styles.uploadButton} onPress={onPressUpload}>
          <Text style={styles.uploadText}>사진 올리기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CommunityFeedScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 32 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  rankCard: {
    backgroundColor: '#f7f7f7',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  rankTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  rankSubtitle: { fontSize: 12, color: '#777', marginBottom: 10 },
  rankRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  rankIndex: { width: 40, fontWeight: '600' },
  rankName: { fontSize: 14, color: '#333' },
  rankScore: { width: 40, textAlign: 'right', fontSize: 13, color: '#555' },
  feedContainer: { marginBottom: 20 },
  feedTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  feedBubble: {
    backgroundColor: '#f2f2f2',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  feedUser: { fontWeight: '600', marginBottom: 2 },
  feedTime: { fontSize: 11, color: '#777', marginBottom: 6 },
  feedImage: { width: '100%', height: 220, borderRadius: 12, marginBottom: 8 },
  feedCaption: { fontSize: 13, color: '#333' },
  inputBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontSize: 13,
    marginRight: 8,
  },
  uploadButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#000',
    justifyContent: 'center',
  },
  uploadText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});
