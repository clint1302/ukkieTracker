import { Image, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { FeedEntry } from '../types/FeedEntry';
import { formatDate, formatTime } from '../utils/date';

type FeedCardProps = {
  entry: FeedEntry;
  onPress: (entryId: number) => void;
};

export const FeedCard = ({ entry, onPress }: FeedCardProps) => {
  const entryDate = new Date(entry.dateTime);

  return (
    <Animated.View entering={FadeInUp.duration(220)}>
      <Card style={styles.card} onPress={() => onPress(entry.id)}>
        {entry.photoUri ? (
          <Image source={{ uri: entry.photoUri }} style={styles.cover} />
        ) : null}
        <Card.Title
          title={entry.title}
          subtitle={`${formatDate(entryDate)} • ${formatTime(entryDate)}`}
        />
        {entry.description ? (
          <Card.Content>
            <Text numberOfLines={2}>{entry.description}</Text>
          </Card.Content>
        ) : null}
      </Card>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  cover: {
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
});
